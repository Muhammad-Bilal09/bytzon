import { NextRequest, NextResponse } from 'next/server';
import clientPromise from '@/lib/mongodb';
import bcrypt from 'bcryptjs';

interface Admin {
  _id?: string;
  username: string;
  password: string; // Hashed password
  email: string;
  createdAt: string;
}

export async function POST(request: NextRequest) {
  try {
    const { username, password, email } = await request.json();

    if (!username || !password || !email) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db();
    const collection = db.collection<Admin>('admins');

    // Check if admin already exists
    const existingAdmin = await collection.findOne({ $or: [{ username }, { email }] });
    if (existingAdmin) {
      return NextResponse.json({ error: 'Admin already exists' }, { status: 400 });
    }

    const newAdmin: Admin = {
      username,
      password: await bcrypt.hash(password, 10), // Hash the password
      email,
      createdAt: new Date().toISOString(),
    };

    await collection.insertOne(newAdmin);

    return NextResponse.json({ message: 'Admin registered successfully' }, { status: 201 });
  } catch (error) {
    console.error('Error registering admin:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}