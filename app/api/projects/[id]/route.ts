import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/drizzle/db";
import { projects } from "@/drizzle/schema";
import { isAdminAuthenticated } from "@/lib/auth";

type Params = { params: Promise<{ id: string }> };

export async function PUT(request: NextRequest, { params }: Params) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id: rawId } = await params;
  const id = Number(rawId);
  if (!Number.isFinite(id)) {
    return NextResponse.json({ error: "Invalid id" }, { status: 400 });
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

    const updated = await db
      .update(projects)
      .set({
        title,
        des,
        img,
        link,
        githubUrl,
        featured,
        sortOrder: Number.isFinite(sortOrder) ? sortOrder : 0,
        iconLists,
      })
      .where(eq(projects.id, id))
      .returning();

    if (!updated[0]) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    return NextResponse.json(updated[0]);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to update project" }, { status: 500 });
  }
}

export async function DELETE(_request: NextRequest, { params }: Params) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id: rawId } = await params;
  const id = Number(rawId);
  if (!Number.isFinite(id)) {
    return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  }

  try {
    const deleted = await db
      .delete(projects)
      .where(eq(projects.id, id))
      .returning();

    if (!deleted[0]) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to delete project" }, { status: 500 });
  }
}
