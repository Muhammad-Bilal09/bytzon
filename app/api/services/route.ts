import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { services } from "@/data/services";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    for (let order = 0; order < services.length; order += 1) {
      const service = services[order];
      await prisma.service.upsert({
        where: { slug: service.slug },
        create: {
            slug: service.slug,
            title: service.name,
            summary: service.summary,
            description: service.description,
            metaTitle: service.metaTitle,
            metaDescription: service.metaDescription,
            order,
        },
        update: { title: service.name },
      });
    }

    const result = await prisma.service.findMany({
      orderBy: { order: "asc" },
    });
    return NextResponse.json(result, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    console.error("Error fetching services:", error);
    return NextResponse.json(
      { error: "Unable to load services." },
      { status: 500 },
    );
  }
}
