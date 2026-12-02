import Link from "next/link";
import ProjectRow from "../components/ProjectRow";
import { Reveal } from "../components/Reveal";
import { getProjects } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Work — Mohammed Naeem",
  description: "Selected projects and experiments by Mohammed Naeem.",
};

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <div className="container-narrow section-pad py-16 sm:py-20">
      <Reveal>
        <p className="mono text-xs uppercase tracking-[0.2em] text-signal">
          Work
        </p>
        <h1 className="display mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
          Projects
        </h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          A curated set of apps, templates, and experiments — managed from the
          admin panel and linked out to demos and GitHub.
        </p>
      </Reveal>

      <div className="mt-10">
        {projects.length > 0 ? (
          projects.map((project, index) => (
            <ProjectRow key={project.id} project={project} index={index} />
          ))
        ) : (
          <p className="rounded-md border border-dashed border-border px-4 py-8 text-sm text-muted-foreground">
            No projects yet. Add them in{" "}
            <Link href="/admin" className="text-signal hover:underline">
              /admin
            </Link>
            .
          </p>
        )}
      </div>
    </div>
  );
}
