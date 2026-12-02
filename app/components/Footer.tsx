"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "./SocialIcons";
import { SITE } from "@/lib/constants";

export default function Footer() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  return (
    <footer className="mt-auto border-t border-border/60">
      <div className="container-narrow section-pad flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="display text-lg font-semibold">
            {SITE.name}
            <span className="text-signal">.</span>
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Full-stack developer · {SITE.location}
          </p>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={SITE.github}
            target="_blank"
            rel="noreferrer"
            className="text-muted-foreground transition hover:text-signal"
            aria-label="GitHub"
          >
            <GithubIcon className="h-5 w-5" />
          </a>
          <a
            href={SITE.twitter}
            target="_blank"
            rel="noreferrer"
            className="text-muted-foreground transition hover:text-signal"
            aria-label="Twitter"
          >
            <TwitterIcon className="h-5 w-5" />
          </a>
          <a
            href={SITE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="text-muted-foreground transition hover:text-signal"
            aria-label="LinkedIn"
          >
            <LinkedinIcon className="h-5 w-5" />
          </a>
          <a
            href={`mailto:${SITE.email}`}
            className="text-muted-foreground transition hover:text-signal"
            aria-label="Email"
          >
            <Mail className="h-5 w-5" />
          </a>
        </div>
      </div>
      <div className="border-t border-border/40">
        <div className="container-narrow section-pad flex flex-col gap-2 py-4 text-xs text-muted-foreground sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE.name}
          </p>
          <p className="mono">
            <Link href="/admin" className="hover:text-signal">
              admin
            </Link>
            {" · "}
            <a
              href={SITE.github}
              target="_blank"
              rel="noreferrer"
              className="hover:text-signal"
            >
              @{SITE.handle}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
