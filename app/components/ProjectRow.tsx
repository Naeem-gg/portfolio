"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "./SocialIcons";
import { Reveal } from "./Reveal";
import type { Projects } from "@/drizzle/types";

export default function ProjectRow({
  project,
  index,
}: {
  project: Projects;
  index: number;
}) {
  return (
    <Reveal delay={Math.min(index * 0.06, 0.3)}>
      <article className="group grid gap-5 border-b border-border/70 py-8 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.4fr)] md:gap-10 md:py-10">
        <div className="relative aspect-[2/1] overflow-hidden border border-border/50 bg-secondary/60">
          <Image
            src={project.img}
            alt={project.title}
            fill
            className="object-contain object-left transition duration-700 group-hover:scale-[1.02]"
            sizes="(max-width: 768px) 100vw, 45vw"
            unoptimized
          />
        </div>

        <div className="flex flex-col justify-center">
          <div className="mono mb-2 flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-muted-foreground">
            <span>{String(index + 1).padStart(2, "0")}</span>
            {project.featured ? <span className="text-signal">Featured</span> : null}
          </div>
          <h3 className="display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            {project.title}
          </h3>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {project.des}
          </p>
          {project.iconLists?.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.iconLists.map((tag) => (
                <li
                  key={tag}
                  className="mono rounded-sm bg-secondary/80 px-2 py-1 text-[11px] uppercase tracking-wide text-muted-foreground"
                >
                  {tag}
                </li>
              ))}
            </ul>
          )}
          <div className="mt-6 flex flex-wrap gap-3">
            {project.link ? (
              <Link
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-ink transition hover:text-signal"
              >
                Live
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            ) : null}
            {project.githubUrl ? (
              <Link
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition hover:text-signal"
              >
                <GithubIcon className="h-4 w-4" />
                Source
              </Link>
            ) : null}
          </div>
        </div>
      </article>
    </Reveal>
  );
}
