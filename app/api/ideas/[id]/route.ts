import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

function nonEmptyString(v: string | undefined | null): v is string {
  return typeof v === "string" && v.trim().length > 0;
}

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  const { id } = params;
  const idea = await prisma.idea.findFirst({
    where: { OR: [{ id }, { slug: id }] },
  });
  if (!idea) return NextResponse.json({ error: "Not found" }, { status: 404 });

  return NextResponse.json({
    ...idea,
    author: { name: idea.authorName || "Guest", handle: idea.authorHandle || "guest" },
    tags: idea.tagsCsv.split(",").map((s: string) => s.trim()).filter(nonEmptyString),
    rolesNeeded: idea.rolesCsv.split(",").map((s: string) => s.trim()).filter(nonEmptyString),
  });
}
