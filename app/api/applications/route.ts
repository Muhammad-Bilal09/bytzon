import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET() {
  try {
    const applications = await prisma.jobApplication.findMany({
      orderBy: {
        createdAt: "desc",
      },
      include: {
        job: true,
      },
    });

    return NextResponse.json(applications, { status: 200 });
  } catch (error) {
    console.error("Error fetching applications:", error);
    return NextResponse.json(
      { error: "An error occurred while fetching applications." },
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

    const {
      fullName,
      fatherName,
      gender,
      phone,
      email,
      position,
      resume,
      coverLetter,
      jobId,
    } = body;

    if (
      !fullName ||
      !fatherName ||
      !gender ||
      !phone ||
      !email ||
      !position ||
      !resume
    ) {
      return NextResponse.json(
        { error: "All fields are required." },
        { status: 400 }
      );
    }

    let jobConnectData = {};
    if (jobId) {
      const job = await prisma.job.findUnique({
        where: { id: jobId },
      });

      if (!job) {
        return NextResponse.json(
          { error: "Selected job could not be found." },
          { status: 404 }
        );
      }

      jobConnectData = {
        job: {
          connect: { id: jobId },
        },
      };
    }

    const newApplication = await prisma.jobApplication.create({
      data: {
        fullName,
        fatherName,
        gender,
        phone,
        email,
        position,
        resume,
        coverLetter,
        ...jobConnectData,
      },
    });

    return NextResponse.json(newApplication, { status: 201 });
  } catch (error) {
    console.error("Error creating application:", error);
    return NextResponse.json(
      { error: "An error occurred while creating the application." },
      { status: 500 }
    );
  }
}