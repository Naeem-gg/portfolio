import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { SITE, STACK } from "@/lib/constants";
import { getExperience } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "About — Mohammed Naeem",
  description: SITE.bio,
};

export default async function AboutPage() {
  const experience = await getExperience();

  return (
    <div className="container-narrow section-pad py-16 sm:py-20">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal>
          <div className="relative aspect-[4/5] overflow-hidden bg-secondary">
            <Image
              src={SITE.avatar}
              alt={SITE.name}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
              priority
            />
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="mono text-xs uppercase tracking-[0.2em] text-signal">
              About
            </p>
            <h1 className="display mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
              {SITE.name}
            </h1>
            <p className="mt-2 mono text-sm text-muted-foreground">
              @{SITE.handle} · {SITE.location}
            </p>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {SITE.bio}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={SITE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-ink transition hover:text-signal"
              >
                GitHub
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={SITE.blog}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition hover:text-signal"
              >
                Blog
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="display mt-12 text-2xl font-semibold tracking-tight">
              Stack
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {STACK.map((item) => (
                <li
                  key={item}
                  className="mono rounded-md border border-border/70 px-2.5 py-1.5 text-[11px] uppercase tracking-[0.14em] text-muted-foreground"
                >
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>

      <section className="mt-20 border-t border-border/60 pt-12">
        <Reveal>
          <p className="mono text-xs uppercase tracking-[0.2em] text-signal">
            Experience
          </p>
          <h2 className="display mt-2 text-3xl font-bold tracking-tight">
            Where I&apos;ve been building
          </h2>
        </Reveal>

        <div className="mt-8 space-y-0">
          {experience.length > 0 ? (
            experience.map((item, index) => (
              <Reveal key={item.id} delay={Math.min(index * 0.05, 0.25)}>
                <article className="border-b border-border/60 py-6">
                  <h3 className="display text-xl font-semibold">{item.title}</h3>
                  <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {item.des}
                  </p>
                </article>
              </Reveal>
            ))
          ) : (
            <p className="text-sm text-muted-foreground">
              Experience entries will show here once you add them in{" "}
              <Link href="/admin" className="text-signal hover:underline">
                /admin
              </Link>
              .
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
