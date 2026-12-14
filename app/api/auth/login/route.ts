import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import clientPromise from '@/lib/mongodb';
import bcrypt from 'bcryptjs';
import { createHash, randomBytes } from 'crypto';

interface Admin {
  _id?: string;
  username: string;
  password: string;
  email: string;
  createdAt: string;
}

export async function POST(request: NextRequest) {
  try {
    const { username, password } = await request.json();

    if (!username || !password) {
      return NextResponse.json({ error: 'Username and password are required' }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db();
    const collection = db.collection<Admin>('admins');

    // Find admin by username
    const admin = await collection.findOne({ username });

    if (!admin || !(await bcrypt.compare(password, admin.password))) {
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    }

    const sessionToken = randomBytes(32).toString('hex');
    await collection.updateOne(
      { _id: admin._id },
      { $set: { sessionTokenHash: createHash('sha256').update(sessionToken).digest('hex') } },
    );

    const cookieStore = cookies();
    cookieStore.set('admin-session', sessionToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24, // 24 hours
      path: '/',
    });

    return NextResponse.json({ success: true, username: admin.username });
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const sessionToken = request.cookies.get('admin-session')?.value;
    if (sessionToken) {
      const client = await clientPromise;
      await client.db().collection('admins').updateOne(
        { sessionTokenHash: createHash('sha256').update(sessionToken).digest('hex') },
        { $unset: { sessionTokenHash: '' } },
      );
    }

    const response = NextResponse.json({ success: true });

    response.cookies.set({
      name: 'admin-session',
      value: '',
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      path: '/',
      maxAge: 0,
    });

    return response;
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}