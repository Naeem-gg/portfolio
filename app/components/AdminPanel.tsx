"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { Projects, SocialMedia, WorkExperience } from "@/drizzle/types";

type ProjectForm = {
  id?: number;
  title: string;
  des: string;
  img: string;
  link: string;
  githubUrl: string;
  iconLists: string;
  featured: boolean;
  sortOrder: number;
};

type ExperienceForm = {
  id?: number;
  title: string;
  des: string;
  className: string;
  thumbnail: string;
};

type SocialForm = {
  id?: number;
  label: string;
  link: string;
  img: string;
};

const emptyProject = (): ProjectForm => ({
  title: "",
  des: "",
  img: "",
  link: "",
  githubUrl: "",
  iconLists: "",
  featured: false,
  sortOrder: 0,
});

const emptyExperience = (): ExperienceForm => ({
  title: "",
  des: "",
  className: "default",
  thumbnail: "",
});

const emptySocial = (): SocialForm => ({
  label: "",
  link: "",
  img: "",
});

function toProjectForm(p: Projects): ProjectForm {
  return {
    id: p.id,
    title: p.title,
    des: p.des,
    img: p.img,
    link: p.link,
    githubUrl: p.githubUrl ?? "",
    iconLists: (p.iconLists ?? []).join(", "),
    featured: Boolean(p.featured),
    sortOrder: p.sortOrder ?? 0,
  };
}

export default function AdminPanel({
  initialProjects,
  initialExperience,
  initialSocial,
}: {
  initialProjects: Projects[];
  initialExperience: WorkExperience[];
  initialSocial: SocialMedia[];
}) {
  const router = useRouter();
  const [tab, setTab] = useState<"projects" | "experience" | "social">("projects");
  const [projects, setProjects] = useState(initialProjects);
  const [experience, setExperience] = useState(initialExperience);
  const [social, setSocial] = useState(initialSocial);
  const [projectForm, setProjectForm] = useState<ProjectForm>(emptyProject());
  const [experienceForm, setExperienceForm] = useState<ExperienceForm>(emptyExperience());
  const [socialForm, setSocialForm] = useState<SocialForm>(emptySocial());
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  const sortedProjects = useMemo(
    () =>
      [...projects].sort(
        (a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0) || b.id - a.id
      ),
    [projects]
  );

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.refresh();
  }

  async function saveProject(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setStatus("");
    const payload = {
      title: projectForm.title,
      des: projectForm.des,
      img: projectForm.img,
      link: projectForm.link,
      githubUrl: projectForm.githubUrl,
      iconLists: projectForm.iconLists,
      featured: projectForm.featured,
      sortOrder: projectForm.sortOrder,
    };
    const res = await fetch(
      projectForm.id ? `/api/projects/${projectForm.id}` : "/api/projects",
      {
        method: projectForm.id ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }
    );
    const data = await res.json();
    setBusy(false);
    if (!res.ok) {
      setStatus(data.error || "Failed to save project");
      return;
    }
    setProjects((prev) => {
      const next = projectForm.id
        ? prev.map((p) => (p.id === data.id ? data : p))
        : [data, ...prev];
      return next;
    });
    setProjectForm(emptyProject());
    setStatus(projectForm.id ? "Project updated" : "Project created");
    router.refresh();
  }

  async function deleteProject(id: number) {
    if (!confirm("Delete this project?")) return;
    setBusy(true);
    const res = await fetch(`/api/projects/${id}`, { method: "DELETE" });
    setBusy(false);
    if (!res.ok) {
      const data = await res.json();
      setStatus(data.error || "Failed to delete");
      return;
    }
    setProjects((prev) => prev.filter((p) => p.id !== id));
    if (projectForm.id === id) setProjectForm(emptyProject());
    setStatus("Project deleted");
    router.refresh();
  }

  async function saveExperience(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setStatus("");
    const payload = { ...experienceForm };
    const res = await fetch(
      experienceForm.id
        ? `/api/experience/${experienceForm.id}`
        : "/api/experience",
      {
        method: experienceForm.id ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }
    );
    const data = await res.json();
    setBusy(false);
    if (!res.ok) {
      setStatus(data.error || "Failed to save experience");
      return;
    }
    setExperience((prev) =>
      experienceForm.id
        ? prev.map((item) => (item.id === data.id ? data : item))
        : [...prev, data]
    );
    setExperienceForm(emptyExperience());
    setStatus(experienceForm.id ? "Experience updated" : "Experience created");
    router.refresh();
  }

  async function deleteExperience(id: number) {
    if (!confirm("Delete this experience entry?")) return;
    setBusy(true);
    const res = await fetch(`/api/experience/${id}`, { method: "DELETE" });
    setBusy(false);
    if (!res.ok) {
      const data = await res.json();
      setStatus(data.error || "Failed to delete");
      return;
    }
    setExperience((prev) => prev.filter((item) => item.id !== id));
    if (experienceForm.id === id) setExperienceForm(emptyExperience());
    setStatus("Experience deleted");
    router.refresh();
  }

  async function saveSocial(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setStatus("");
    const payload = { ...socialForm };
    const res = await fetch(
      socialForm.id ? `/api/social/${socialForm.id}` : "/api/social",
      {
        method: socialForm.id ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }
    );
    const data = await res.json();
    setBusy(false);
    if (!res.ok) {
      setStatus(data.error || "Failed to save social link");
      return;
    }
    setSocial((prev) =>
      socialForm.id
        ? prev.map((item) => (item.id === data.id ? data : item))
        : [...prev, data]
    );
    setSocialForm(emptySocial());
    setStatus(socialForm.id ? "Social link updated" : "Social link created");
    router.refresh();
  }

  async function deleteSocial(id: number) {
    if (!confirm("Delete this social link?")) return;
    setBusy(true);
    const res = await fetch(`/api/social/${id}`, { method: "DELETE" });
    setBusy(false);
    if (!res.ok) {
      const data = await res.json();
      setStatus(data.error || "Failed to delete");
      return;
    }
    setSocial((prev) => prev.filter((item) => item.id !== id));
    if (socialForm.id === id) setSocialForm(emptySocial());
    setStatus("Social link deleted");
    router.refresh();
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="mono text-xs uppercase tracking-[0.2em] text-signal">
            Dashboard
          </p>
          <h1 className="display text-3xl font-bold tracking-tight">Admin</h1>
        </div>
        <Button variant="outline" onClick={logout}>
          Log out
        </Button>
      </div>

      <div className="flex flex-wrap gap-2">
        {(["projects", "experience", "social"] as const).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={`rounded-md px-3 py-1.5 text-sm capitalize transition ${
              tab === key
                ? "bg-ink text-primary-foreground"
                : "border border-border text-muted-foreground hover:text-ink"
            }`}
          >
            {key}
          </button>
        ))}
      </div>

      {status ? (
        <p className="rounded-md border border-border bg-secondary/50 px-3 py-2 text-sm">
          {status}
        </p>
      ) : null}

      {tab === "projects" && (
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <form onSubmit={saveProject} className="space-y-3 rounded-lg border border-border/70 bg-card/60 p-4">
            <h2 className="display text-xl font-semibold">
              {projectForm.id ? "Edit project" : "New project"}
            </h2>
            <Input
              placeholder="Title"
              value={projectForm.title}
              onChange={(e) =>
                setProjectForm((f) => ({ ...f, title: e.target.value }))
              }
              required
            />
            <Textarea
              placeholder="Description"
              value={projectForm.des}
              onChange={(e) =>
                setProjectForm((f) => ({ ...f, des: e.target.value }))
              }
              required
              rows={4}
            />
            <Input
              placeholder="Image URL"
              value={projectForm.img}
              onChange={(e) =>
                setProjectForm((f) => ({ ...f, img: e.target.value }))
              }
              required
            />
            <Input
              placeholder="Live link"
              value={projectForm.link}
              onChange={(e) =>
                setProjectForm((f) => ({ ...f, link: e.target.value }))
              }
              required
            />
            <Input
              placeholder="GitHub URL"
              value={projectForm.githubUrl}
              onChange={(e) =>
                setProjectForm((f) => ({ ...f, githubUrl: e.target.value }))
              }
            />
            <Input
              placeholder="Tech tags (comma separated)"
              value={projectForm.iconLists}
              onChange={(e) =>
                setProjectForm((f) => ({ ...f, iconLists: e.target.value }))
              }
            />
            <Input
              type="number"
              placeholder="Sort order"
              value={projectForm.sortOrder}
              onChange={(e) =>
                setProjectForm((f) => ({
                  ...f,
                  sortOrder: Number(e.target.value),
                }))
              }
            />
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={projectForm.featured}
                onChange={(e) =>
                  setProjectForm((f) => ({ ...f, featured: e.target.checked }))
                }
              />
              Featured on homepage
            </label>
            <div className="flex gap-2">
              <Button type="submit" disabled={busy}>
                {projectForm.id ? "Update" : "Create"}
              </Button>
              {projectForm.id ? (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setProjectForm(emptyProject())}
                >
                  Cancel
                </Button>
              ) : null}
            </div>
          </form>

          <div className="space-y-3">
            {sortedProjects.map((project) => (
              <div
                key={project.id}
                className="rounded-lg border border-border/70 bg-card/40 p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-medium">{project.title}</p>
                    <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                      {project.des}
                    </p>
                    <p className="mono mt-2 text-[11px] text-muted-foreground">
                      order {project.sortOrder}
                      {project.featured ? " · featured" : ""}
                    </p>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setProjectForm(toProjectForm(project))}
                    >
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => deleteProject(project.id)}
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            ))}
            {sortedProjects.length === 0 ? (
              <p className="text-sm text-muted-foreground">No projects yet.</p>
            ) : null}
          </div>
        </div>
      )}

      {tab === "experience" && (
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <form
            onSubmit={saveExperience}
            className="space-y-3 rounded-lg border border-border/70 bg-card/60 p-4"
          >
            <h2 className="display text-xl font-semibold">
              {experienceForm.id ? "Edit experience" : "New experience"}
            </h2>
            <Input
              placeholder="Title"
              value={experienceForm.title}
              onChange={(e) =>
                setExperienceForm((f) => ({ ...f, title: e.target.value }))
              }
              required
            />
            <Textarea
              placeholder="Description"
              value={experienceForm.des}
              onChange={(e) =>
                setExperienceForm((f) => ({ ...f, des: e.target.value }))
              }
              required
              rows={4}
            />
            <Input
              placeholder="Class name"
              value={experienceForm.className}
              onChange={(e) =>
                setExperienceForm((f) => ({ ...f, className: e.target.value }))
              }
            />
            <Input
              placeholder="Thumbnail URL"
              value={experienceForm.thumbnail}
              onChange={(e) =>
                setExperienceForm((f) => ({ ...f, thumbnail: e.target.value }))
              }
            />
            <div className="flex gap-2">
              <Button type="submit" disabled={busy}>
                {experienceForm.id ? "Update" : "Create"}
              </Button>
              {experienceForm.id ? (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setExperienceForm(emptyExperience())}
                >
                  Cancel
                </Button>
              ) : null}
            </div>
          </form>

          <div className="space-y-3">
            {experience.map((item) => (
              <div
                key={item.id}
                className="rounded-lg border border-border/70 bg-card/40 p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-medium">{item.title}</p>
                    <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                      {item.des}
                    </p>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        setExperienceForm({
                          id: item.id,
                          title: item.title,
                          des: item.des,
                          className: item.className,
                          thumbnail: item.thumbnail,
                        })
                      }
                    >
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => deleteExperience(item.id)}
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            ))}
            {experience.length === 0 ? (
              <p className="text-sm text-muted-foreground">No experience yet.</p>
            ) : null}
          </div>
        </div>
      )}

      {tab === "social" && (
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <form
            onSubmit={saveSocial}
            className="space-y-3 rounded-lg border border-border/70 bg-card/60 p-4"
          >
            <h2 className="display text-xl font-semibold">
              {socialForm.id ? "Edit social link" : "New social link"}
            </h2>
            <Input
              placeholder="Label"
              value={socialForm.label}
              onChange={(e) =>
                setSocialForm((f) => ({ ...f, label: e.target.value }))
              }
              required
            />
            <Input
              placeholder="URL"
              value={socialForm.link}
              onChange={(e) =>
                setSocialForm((f) => ({ ...f, link: e.target.value }))
              }
              required
            />
            <Input
              placeholder="Icon key / image path"
              value={socialForm.img}
              onChange={(e) =>
                setSocialForm((f) => ({ ...f, img: e.target.value }))
              }
            />
            <div className="flex gap-2">
              <Button type="submit" disabled={busy}>
                {socialForm.id ? "Update" : "Create"}
              </Button>
              {socialForm.id ? (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setSocialForm(emptySocial())}
                >
                  Cancel
                </Button>
              ) : null}
            </div>
          </form>

          <div className="space-y-3">
            {social.map((item) => (
              <div
                key={item.id}
                className="rounded-lg border border-border/70 bg-card/40 p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-medium">{item.label || item.img}</p>
                    <p className="mt-1 truncate text-sm text-muted-foreground">
                      {item.link}
                    </p>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        setSocialForm({
                          id: item.id,
                          label: item.label ?? "",
                          link: item.link,
                          img: item.img,
                        })
                      }
                    >
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => deleteSocial(item.id)}
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            ))}
            {social.length === 0 ? (
              <p className="text-sm text-muted-foreground">No social links yet.</p>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}
