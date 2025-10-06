import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();
    const ideaId = data?.ideaId as string | undefined;
    const role = data?.role as string | undefined;
    const message = data?.message as string | undefined;

    if (!ideaId || !role || !message || message.trim().length < 10) {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }

    const idea = await prisma.idea.findUnique({ where: { id: ideaId } });
    if (!idea) return NextResponse.json({ error: "Idea not found" }, { status: 404 });

    const app = await prisma.application.create({
      data: {
        ideaId,
        role,
        message,
        applicantName: "Guest",
        applicantHandle: "guest",
      },
    });

    return NextResponse.json(app, { status: 201 });
  } catch (err) {
    console.error("applications POST error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
