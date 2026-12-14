import { NextRequest, NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { prisma } from "@/lib/prisma";
import { hasAdminSession } from "@/lib/admin-session";

type RouteParams = { params: { id: string } };

export async function PUT(request: NextRequest, { params }: RouteParams) {
  try {
    if (!(await hasAdminSession())) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }
    if (!ObjectId.isValid(params.id)) {
      return NextResponse.json({ error: "Invalid service ID." }, { status: 400 });
    }

    const body = await request.json();
    const fields = ["summary", "description", "metaTitle", "metaDescription"] as const;
    for (const field of fields) {
      if (typeof body[field] !== "string" || !body[field].trim()) {
        return NextResponse.json(
          { error: `${field} is required.` },
          { status: 400 },
        );
      }
    }

    const service = await prisma.service.update({
      where: { id: params.id },
      data: {
        summary: body.summary.trim(),
        description: body.description.trim(),
        metaTitle: body.metaTitle.trim(),
        metaDescription: body.metaDescription.trim(),
      },
    });
    return NextResponse.json(service);
  } catch (error) {
    console.error("Error updating service:", error);
    return NextResponse.json(
      { error: "Unable to update service." },
      { status: 500 },
    );
  }
}
