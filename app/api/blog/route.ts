import { NextRequest, NextResponse } from 'next/server';
import clientPromise from '@/lib/mongodb';

interface BlogPost {
  id: number;
  title: string;
  content: string;
  author: string;
  createdAt: string;
  updatedAt: string;
}

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db();
    const collection = db.collection<BlogPost>('blog-posts');

    const posts = await collection.find({}).sort({ id: 1 }).toArray();
    return NextResponse.json(posts);
  } catch (error) {
    console.error('Error fetching posts:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, content, author } = body;

    if (!title || !content || !author) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db();
    const collection = db.collection<BlogPost>('blog-posts');

    const lastPost = await collection.find({}).sort({ id: -1 }).limit(1).toArray();
    const newId = lastPost.length > 0 ? lastPost[0].id + 1 : 1;
    const now = new Date().toISOString();

    const newPost: BlogPost = {
      id: newId,
      title,
      content,
      author,
      createdAt: now,
      updatedAt: now,
    };

    await collection.insertOne(newPost);

    return NextResponse.json(newPost, { status: 201 });
  } catch (error) {
    console.error('Error creating post:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}