import { NextRequest, NextResponse } from "next/server";
import { asc } from "drizzle-orm";
import { db } from "@/drizzle/db";
import { experience } from "@/drizzle/schema";
import { isAdminAuthenticated } from "@/lib/auth";

export async function GET() {
  try {
    const rows = await db.select().from(experience).orderBy(asc(experience.id));
    return NextResponse.json(rows);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to load experience" }, { status: 500 });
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
    const className = String(body.className ?? "default").trim() || "default";
    const thumbnail = String(body.thumbnail ?? "").trim() || "/placeholder.svg";

    if (!title || !des) {
      return NextResponse.json(
        { error: "title and des are required" },
        { status: 400 }
      );
    }

    const inserted = await db
      .insert(experience)
      .values({ title, des, className, thumbnail })
      .returning();

    return NextResponse.json(inserted[0], { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to create experience" }, { status: 500 });
  }
}
