import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const projects = sqliteTable("projects", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  title: text("title").notNull(),
  des: text("des").notNull(),
  img: text("img").notNull(),
  iconLists: text("icon_list", { mode: "json" }).notNull().$type<string[]>(),
  link: text("link").notNull(),
  githubUrl: text("github_url").notNull().default(""),
  featured: integer("featured", { mode: "boolean" }).notNull().default(false),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const experience = sqliteTable("experience", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  title: text("title").notNull(),
  des: text("des").notNull(),
  className: text("class_name").notNull(),
  thumbnail: text("thumbnail").notNull(),
});

export const socialMedia = sqliteTable("social_media", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  img: text("img").notNull(),
  link: text("link").notNull(),
  label: text("label").notNull().default(""),
});
