import { NextRequest, NextResponse } from "next/server";
import { asc, desc } from "drizzle-orm";
import { db } from "@/drizzle/db";
import { projects } from "@/drizzle/schema";
import { isAdminAuthenticated } from "@/lib/auth";

export async function GET() {
  try {
    const rows = await db
      .select()
      .from(projects)
      .orderBy(asc(projects.sortOrder), desc(projects.id));
    return NextResponse.json(rows);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to load projects" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const title = String(body.title ?? "").trim();
    const des = String(body.des ?? "").trim();
    const img = String(body.img ?? "").trim();
    const link = String(body.link ?? "").trim();
    const githubUrl = String(body.githubUrl ?? "").trim();
    const featured = Boolean(body.featured);
    const sortOrder = Number(body.sortOrder ?? 0);
    const iconLists = Array.isArray(body.iconLists)
      ? body.iconLists.map(String)
      : String(body.iconLists ?? "")
          .split(",")
          .map((s: string) => s.trim())
          .filter(Boolean);

    if (!title || !des || !img || !link) {
      return NextResponse.json(
        { error: "title, des, img, and link are required" },
        { status: 400 }
      );
    }

    const inserted = await db
      .insert(projects)
      .values({
        title,
        des,
        img,
        link,
        githubUrl,
        featured,
        sortOrder: Number.isFinite(sortOrder) ? sortOrder : 0,
        iconLists,
      })
      .returning();

    return NextResponse.json(inserted[0], { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to create project" }, { status: 500 });
  }
}
