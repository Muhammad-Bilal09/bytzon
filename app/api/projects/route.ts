import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";


export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");

    const projects = await prisma.project.findMany({
      where: {
        AND: [
          category ? { category } : {},
        ],
      },
      orderBy: [
        { featured: "desc" },
        { createdAt: "desc" },
      ],
    });

    return NextResponse.json(projects, { status: 200 });
  } catch (error) {
    console.error("Error fetching portfolio projects:", error);
    return NextResponse.json(
      { error: "Failed to load projects" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      title,
      summary,
      description,
      category,
      imageUrl,
      liveUrl,
      tags,
      featured = false,
    } = body;

    if (
      !title ||
      !summary ||
      !category ||
      !imageUrl
    ) {
      return NextResponse.json(
        { error: "Required fields are missing." },
        { status: 400 }
      );
    }

    const project = await prisma.project.create({
      data: {
        title,
        summary,
        description,
        category,
        imageUrl,
        liveUrl,
        tags: Array.isArray(tags)
          ? tags
          : typeof tags === "string" && tags.length > 0
          ? tags.split(",").map((tag: string) => tag.trim())
          : [],
        featured,
      },
    });

    return NextResponse.json(project, { status: 201 });
  } catch (error) {
    console.error("Error creating portfolio project:", error);
    return NextResponse.json(
      { error: "Failed to create project" },
      { status: 500 }
    );
  }
}

