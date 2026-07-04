import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import { slugify } from "@/lib/utils";

export async function GET() {
  try {
    const articles = await prisma.article.findMany({
      orderBy: {
        createdAt: 'desc'
      }
    });

    return NextResponse.json(articles, { status: 200 });
  } catch (error) {
    console.error("Error fetching articles:", error);
    return NextResponse.json(
      { error: "An error occurred while fetching articles." },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    if (!body) {
      return NextResponse.json(
        { error: "Invalid request body." },
        { status: 400 }
      );
    }

    const { time, heading, heading2, date, imgSrc, name, content, tags } = body;

    if (!time || !heading || !heading2 || !date || !imgSrc || !name || !content) {
      return NextResponse.json(
        { error: "All fields are required." },
        { status: 400 }
      );
    }

    const newArticle = await prisma.article.create({
      data: {
        time,
        slug: slugify(heading),
        heading,
        heading2,
        date,
        imgSrc,
        name,
        content,
        tags: tags || [],
      } as any,
    });

    return NextResponse.json(newArticle, { status: 201 });
  } catch (error) {
    console.error("Error creating article:", error);
    return NextResponse.json(
      { error: "An error occurred while creating the article." },
      { status: 500 }
    );
  }
}