import { asc, desc, eq } from "drizzle-orm";
import { db } from "@/drizzle/db";
import { experience, projects, socialMedia } from "@/drizzle/schema";
import {
  FALLBACK_EXPERIENCE,
  FALLBACK_PROJECTS,
  FALLBACK_SOCIAL,
} from "@/lib/fallback-data";

export async function getProjects(options?: { featuredOnly?: boolean }) {
  try {
    const rows = options?.featuredOnly
      ? await db
          .select()
          .from(projects)
          .where(eq(projects.featured, true))
          .orderBy(asc(projects.sortOrder), desc(projects.id))
      : await db
          .select()
          .from(projects)
          .orderBy(asc(projects.sortOrder), desc(projects.id));

    if (rows.length > 0) return rows;
  } catch {
    // Turso unavailable or schema not pushed yet
  }

  if (options?.featuredOnly) {
    return FALLBACK_PROJECTS.filter((p) => p.featured);
  }
  return FALLBACK_PROJECTS;
}

export async function getExperience() {
  try {
    const rows = await db.select().from(experience).orderBy(asc(experience.id));
    if (rows.length > 0) return rows;
  } catch {
    // ignore
  }
  return FALLBACK_EXPERIENCE;
}

export async function getSocialLinks() {
  try {
    const rows = await db.select().from(socialMedia).orderBy(asc(socialMedia.id));
    if (rows.length > 0) return rows;
  } catch {
    // ignore
  }
  return FALLBACK_SOCIAL;
}
