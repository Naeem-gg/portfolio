import { NextRequest, NextResponse } from "next/server";
import { asc } from "drizzle-orm";
import { db } from "@/drizzle/db";
import { socialMedia } from "@/drizzle/schema";
import { isAdminAuthenticated } from "@/lib/auth";

export async function GET() {
  try {
    const rows = await db.select().from(socialMedia).orderBy(asc(socialMedia.id));
    return NextResponse.json(rows);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to load social links" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const link = String(body.link ?? "").trim();
    const label = String(body.label ?? "").trim() || "Social";
    const img = String(body.img ?? "").trim() || label.toLowerCase();

    if (!link) {
      return NextResponse.json({ error: "link is required" }, { status: 400 });
    }

    const inserted = await db
      .insert(socialMedia)
      .values({ link, label, img })
      .returning();

    return NextResponse.json(inserted[0], { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to create social link" }, { status: 500 });
  }
}
