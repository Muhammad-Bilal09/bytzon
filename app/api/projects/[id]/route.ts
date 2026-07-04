import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

interface RouteParams {
  params: {
    id: string;
  };
}

export async function PUT(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = params;
    const body = await request.json();

    const project = await prisma.project.update({
      where: { id },
      data: {
        title: body.title,
        summary: body.summary,
        description: body.description,
        category: body.category,
        imageUrl: body.imageUrl,
        liveUrl: body.liveUrl,
        featured: body.featured ?? false,
        tags: Array.isArray(body.tags)
          ? body.tags
          : typeof body.tags === "string" && body.tags.length > 0
          ? body.tags.split(",").map((tag: string) => tag.trim())
          : [],
      },
    });

    return NextResponse.json(project, { status: 200 });
  } catch (error) {
    console.error("Error updating portfolio project:", error);
    return NextResponse.json(
      { error: "Failed to update project" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = params;
    await prisma.project.delete({
      where: { id },
    });

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("Error deleting portfolio project:", error);
    return NextResponse.json(
      { error: "Failed to delete project" },
      { status: 500 }
    );
  }
}

