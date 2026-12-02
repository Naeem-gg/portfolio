import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import ContactForm from "../components/ContactForm";
import { Reveal } from "../components/Reveal";
import {
  GithubIcon,
  LinkedinIcon,
  TwitterIcon,
} from "../components/SocialIcons";
import { SITE } from "@/lib/constants";
import { getSocialLinks } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Contact — Mohammed Naeem",
  description: `Get in touch with ${SITE.name}.`,
};

export default async function ContactPage() {
  const social = await getSocialLinks();

  const defaults = [
    { label: "GitHub", href: SITE.github, icon: GithubIcon },
    { label: "X / Twitter", href: SITE.twitter, icon: TwitterIcon },
    { label: "LinkedIn", href: SITE.linkedin, icon: LinkedinIcon },
    { label: "Email", href: `mailto:${SITE.email}`, icon: Mail },
  ];

  return (
    <div className="container-narrow section-pad py-16 sm:py-20">
      <div className="grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
        <Reveal>
          <p className="mono text-xs uppercase tracking-[0.2em] text-signal">
            Contact
          </p>
          <h1 className="display mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
            Let&apos;s build something.
          </h1>
          <p className="mt-4 max-w-xl text-muted-foreground">
            Open to freelance work, collaborations, and interesting full-stack
            problems. Reach me directly or send a short note below.
          </p>

          <a
            href={`mailto:${SITE.email}`}
            className="mt-8 inline-flex items-center gap-2 text-lg font-medium text-ink transition hover:text-signal"
          >
            {SITE.email}
            <ArrowUpRight className="h-5 w-5" />
          </a>

          <ul className="mt-10 space-y-3">
            {defaults.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  target={item.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={item.href.startsWith("mailto:") ? undefined : "noreferrer"}
                  className="inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-signal"
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {social.length > 0 ? (
            <div className="mt-8 border-t border-border/60 pt-6">
              <p className="mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                From CMS
              </p>
              <ul className="mt-3 space-y-2">
                {social.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={item.link}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm text-muted-foreground transition hover:text-signal"
                    >
                      {item.label || item.img}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-lg border border-border/70 bg-card/50 p-6 sm:p-8">
            <h2 className="display text-2xl font-semibold tracking-tight">
              Send a note
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Opens your email client — no third-party form service required.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
