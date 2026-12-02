import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Hero from "./components/Hero";
import ProjectRow from "./components/ProjectRow";
import { Reveal } from "./components/Reveal";
import { SITE, STACK } from "@/lib/constants";
import { getProjects } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function Home() {
  const featured = await getProjects({ featuredOnly: true });
  const all = featured.length > 0 ? featured : (await getProjects()).slice(0, 4);

  return (
    <>
      <Hero />

      <section className="container-narrow section-pad py-20 sm:py-24">
        <Reveal>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mono text-xs uppercase tracking-[0.2em] text-signal">
                Selected work
              </p>
              <h2 className="display mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                Projects worth opening
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition hover:text-signal"
            >
              All projects
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        {all.length > 0 ? (
          <div>
            {all.map((project, index) => (
              <ProjectRow key={project.id} project={project} index={index} />
            ))}
          </div>
        ) : (
          <p className="rounded-md border border-dashed border-border px-4 py-8 text-sm text-muted-foreground">
            No projects yet. Add some in{" "}
            <Link href="/admin" className="text-signal underline-offset-2 hover:underline">
              /admin
            </Link>
            .
          </p>
        )}
      </section>

      <section className="border-y border-border/60 bg-card/30">
        <div className="container-narrow section-pad py-20 sm:py-24">
          <Reveal>
            <p className="mono text-xs uppercase tracking-[0.2em] text-signal">
              Stack
            </p>
            <h2 className="display mt-2 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
              Tools I reach for when shipping product.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="mt-10 flex flex-wrap gap-3">
              {STACK.map((item) => (
                <li
                  key={item}
                  className="mono rounded-md border border-border/70 bg-background/70 px-3 py-2 text-xs uppercase tracking-[0.14em] text-muted-foreground"
                >
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="container-narrow section-pad py-20 sm:py-24">
        <Reveal>
          <p className="mono text-xs uppercase tracking-[0.2em] text-signal">
            About
          </p>
          <h2 className="display mt-2 max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl">
            {SITE.bio}
          </h2>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 rounded-md bg-ink px-5 py-2.5 text-sm font-medium text-primary-foreground transition hover:bg-ink/90"
            >
              More about me
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 rounded-md border border-border px-5 py-2.5 text-sm font-medium transition hover:border-signal/50 hover:text-signal"
            >
              Contact
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
