import { defineConfig } from "drizzle-kit";
import { loadEnvFiles } from "./lib/load-env";

loadEnvFiles();

export default defineConfig({
  dialect: "turso",
  schema: "./drizzle/schema.ts",
  dbCredentials: {
    url: process.env.DATABASE_URL as string,
    authToken: process.env.AUTH_TOKEN as string,
  },
  out: "./drizzle/migrations",
});
