import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/utils";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const search = searchParams.get("search") || undefined;
  const tag = searchParams.get("tag") || undefined;
  const status = searchParams.get("status") || undefined;
  const country = searchParams.get("country") || undefined;
  const role = searchParams.get("role") || undefined;
  const page = Number(searchParams.get("page") || "1");
  const take = 20;
  const skip = (page - 1) * take;

  const where: any = {};
  if (search) where.OR = [
    { title: { contains: search, mode: "insensitive" } },
    { summary: { contains: search, mode: "insensitive" } },
  ];
  if (status) where.status = status as any;
  if (country) where.country = country;
  if (tag) where.tagsCsv = { contains: tag, mode: "insensitive" };
  if (role) where.rolesCsv = { contains: role, mode: "insensitive" };

  const [items, total] = await Promise.all([
    prisma.idea.findMany({
      where, orderBy: { createdAt: "desc" }, skip, take,
    }),
    prisma.idea.count({ where }),
  ]);

  // map CSV -> arrays
const mapped = items.map((i: any) => ({
  ...i,
  author: {
    name: i.authorName || "Guest",
    handle: i.authorHandle || "guest",
  },
  tags: i.tagsCsv.split(",").map((s: string) => s.trim()).filter(Boolean),
  rolesNeeded: i.rolesCsv.split(",").map((s: string) => s.trim()).filter(Boolean),
}));



  return NextResponse.json({ items: mapped, page, total });
}

export async function POST(req: NextRequest) {
  const data = await req.json();
  if (!data?.title || !data?.summary || !data?.description) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  const slug = data.slug ? slugify(data.slug) : slugify(data.title);

  const created = await prisma.idea.create({
    data: {
      title: data.title,
      slug,
      summary: data.summary,
      description: data.description,
      tagsCsv: (Array.isArray(data.tags) ? data.tags : []).join(","),
      rolesCsv: (Array.isArray(data.rolesNeeded) ? data.rolesNeeded : []).join(","),
      country: data.country || null,
      coverUrl: data.coverUrl || null,
      status: "idea",
      authorName: "Guest",        // пока без авторизации
      authorHandle: "guest",
    },
  });

  return NextResponse.json({
  ...created,
    author: { name: created.authorName, handle: created.authorHandle },
    tags: created.tagsCsv.split(",").map((s: string) => s.trim()).filter(Boolean),
    rolesNeeded: created.rolesCsv.split(",").map((s: string) => s.trim()).filter(Boolean),
}, { status: 201 });
}