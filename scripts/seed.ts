import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import { experience, projects, socialMedia } from "../drizzle/schema";
import { loadEnvFiles } from "../lib/load-env";

loadEnvFiles();

const url = process.env.DATABASE_URL;
const authToken = process.env.AUTH_TOKEN;

if (!url) {
  console.error("DATABASE_URL is required");
  process.exit(1);
}

const client = createClient({ url, authToken });
const db = drizzle(client);

const seedProjects = [
  {
    title: "Udharwale",
    des: "Full-stack web app for tracking credits and dues — built and shipped on Vercel.",
    img: "https://opengraph.githubassets.com/1/Naeem-gg/udharwale",
    link: "https://udharwale-navy.vercel.app",
    githubUrl: "https://github.com/Naeem-gg/udharwale",
    iconLists: ["TypeScript", "Next.js", "Vercel"],
    featured: true,
    sortOrder: 1,
  },
  {
    title: "Realtime Q&A",
    des: "Realtime question-and-answer experience with a live Vercel deployment.",
    img: "https://opengraph.githubassets.com/1/Naeem-gg/realtimeqna",
    link: "https://realtimeqna.vercel.app",
    githubUrl: "https://github.com/Naeem-gg/realtimeqna",
    iconLists: ["TypeScript", "Next.js", "Realtime"],
    featured: true,
    sortOrder: 2,
  },
  {
    title: "Special Day",
    des: "A polished interactive web experience for a special occasion.",
    img: "https://opengraph.githubassets.com/1/Naeem-gg/special-day",
    link: "https://special-day-alpha.vercel.app",
    githubUrl: "https://github.com/Naeem-gg/special-day",
    iconLists: ["TypeScript", "Next.js"],
    featured: true,
    sortOrder: 3,
  },
  {
    title: "AI Integration Aptitude",
    des: "Aptitude-focused web app exploring practical AI integration patterns.",
    img: "https://opengraph.githubassets.com/1/Naeem-gg/ai-integration-aptitude",
    link: "https://ai-integration-aptitude.vercel.app",
    githubUrl: "https://github.com/Naeem-gg/ai-integration-aptitude",
    iconLists: ["TypeScript", "AI", "Next.js"],
    featured: true,
    sortOrder: 4,
  },
  {
    title: "Finance Tracker",
    des: "Personal finance tracker for logging and reviewing spending.",
    img: "https://opengraph.githubassets.com/1/Naeem-gg/finance-tracker",
    link: "https://finance-tracker-psi-tawny.vercel.app",
    githubUrl: "https://github.com/Naeem-gg/finance-tracker",
    iconLists: ["TypeScript", "Next.js"],
    featured: false,
    sortOrder: 5,
  },
  {
    title: "URL Shortener",
    des: "Link shortener with a clean web UI and Vercel hosting.",
    img: "https://opengraph.githubassets.com/1/Naeem-gg/url-shortner",
    link: "https://link-shortner-sigma.vercel.app",
    githubUrl: "https://github.com/Naeem-gg/url-shortner",
    iconLists: ["TypeScript", "Next.js"],
    featured: false,
    sortOrder: 6,
  },
  {
    title: "drizzle-init",
    des: "Minimalist starter template for Drizzle ORM.",
    img: "https://opengraph.githubassets.com/1/Naeem-gg/drizzle-init",
    link: "https://github.com/Naeem-gg/drizzle-init",
    githubUrl: "https://github.com/Naeem-gg/drizzle-init",
    iconLists: ["JavaScript", "Drizzle", "Template"],
    featured: false,
    sortOrder: 7,
  },
  {
    title: "tauri-next",
    des: "Minimalist Tauri + Next.js desktop starter template.",
    img: "https://opengraph.githubassets.com/1/Naeem-gg/tauri-next",
    link: "https://github.com/Naeem-gg/tauri-next",
    githubUrl: "https://github.com/Naeem-gg/tauri-next",
    iconLists: ["TypeScript", "Tauri", "Next.js"],
    featured: false,
    sortOrder: 8,
  },
];

const seedExperience = [
  {
    title: "Full-stack web developer",
    des: "Building product-facing web apps with React, Next.js, Svelte, and modern data layers (Drizzle, Postgres).",
    className: "default",
    thumbnail: "https://avatars.githubusercontent.com/u/91608646?v=4",
  },
  {
    title: "Open-source templates",
    des: "Published starter kits for Drizzle ORM, Next + Postgres, and Tauri + Next to help others bootstrap faster.",
    className: "default",
    thumbnail: "https://avatars.githubusercontent.com/u/91608646?v=4",
  },
];

const seedSocial = [
  {
    label: "GitHub",
    link: "https://github.com/Naeem-gg",
    img: "github",
  },
  {
    label: "Twitter",
    link: "https://x.com/_naeemgg",
    img: "twitter",
  },
  {
    label: "LinkedIn",
    link: "https://in.linkedin.com/in/mohammed-naeem-72625a21b",
    img: "linkedin",
  },
];

async function main() {
  console.log("Seeding portfolio database…");

  await db.delete(projects);
  await db.delete(experience);
  await db.delete(socialMedia);

  await db.insert(projects).values(seedProjects);
  await db.insert(experience).values(seedExperience);
  await db.insert(socialMedia).values(seedSocial);

  console.log(
    `Done. Inserted ${seedProjects.length} projects, ${seedExperience.length} experience rows, ${seedSocial.length} social links.`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
