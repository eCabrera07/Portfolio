import { Orb } from "@/components/Orb";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, Orbit, ArrowUpRight, Download, Github, Linkedin, Mail } from "lucide-react";
import heroImage from "@/assets/space-hero.jpg";
import { featuredProjects, profile } from "@/data/projects";
import { useState } from "react";
import { ProjectRow } from "@/components/ProjectRow";
import { useReveal } from "@/hooks/use-reveal";

const mailtoUrl = `mailto:${profile.email}?subject=${encodeURIComponent(profile.emailSubject)}`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${profile.name} | ${profile.title}` },
      { name: "description", content: profile.bio },
      { property: "og:title", content: `${profile.name} | ${profile.title}` },
      { property: "og:description", content: profile.bio },
    ],
  }),
  component: Portfolio,
});

function ResumeLink({
  className,
  variant = "default",
}: {
  className: string;
  variant?: "default" | "pill";
}) {
  const hasResumeUrl = Boolean(profile.resume.url);
  return (
    <a
      href={profile.resume.url || mailtoUrl}
      target={hasResumeUrl ? "_blank" : undefined}
      rel={hasResumeUrl ? "noopener noreferrer" : undefined}
      aria-label={hasResumeUrl ? profile.resume.label : "Request resume by email"}
      className={className}
    >
      {variant === "default" && <Download className="h-4 w-4" />}
      {variant === "pill" ? (
        <>
          Resume <ArrowUpRight size={14} />
        </>
      ) : hasResumeUrl ? (
        profile.resume.label
      ) : (
        profile.resume.fallbackLabel
      )}
    </a>
  );
}

function Portfolio() {
  const [openProjectIndex, setOpenProjectIndex] = useState<number | null>(null);
  const profileRef = useReveal<HTMLElement>();
  const projectsRef = useReveal<HTMLElement>();
  const skillsRef = useReveal<HTMLElement>();
  const approachRef = useReveal<HTMLElement>();
  const contactRef = useReveal<HTMLElement>();
  return (
    <div className="min-h-screen">
      <nav className="fixed inset-x-0 top-0 z-50 border-b border-primary/12 bg-background/60 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-6">
          <a
            href="#top"
            className="flex items-center gap-2 text-sm font-bold tracking-[0.18em] text-foreground"
          >
            <Orbit className="size-6 text-primary" />
            {profile.navLogo}
          </a>
          <div className="flex items-center gap-3 md:gap-8">
            <div className="flex gap-3 text-xs sm:text-sm text-muted-foreground md:gap-7">
              <a href="#projects" className="transition-colors hover:text-foreground">
                Work
              </a>
              <a href="#about" className="transition-colors hover:text-foreground">
                About
              </a>
              <a href="#contact" className="transition-colors hover:text-foreground">
                Contact
              </a>
            </div>
            <ResumeLink
              variant="pill"
              className="inline-flex items-center gap-1.5 rounded border border-primary/40 bg-primary/20 px-3 py-1.5 text-xs font-semibold text-primary transition-shadow hover:shadow-glow"
            />
          </div>
        </div>
      </nav>

      <main id="content">
        <header id="top" className="relative isolate overflow-hidden">
          <img
            src={heroImage}
            alt=""
            className="absolute inset-0 -z-10 size-full object-cover opacity-30 [mask-image:linear-gradient(black_55%,transparent)]"
          />
          <div className="hero mx-auto max-w-6xl px-5 md:px-6">
            <h1>
              Eddie J. <em className="text-gradient-aurora">Cabrera León</em>
            </h1>
            <div className="intro">
              <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[.16em] text-stardust">
                <span className="h-px w-9 bg-stardust" />
                Full-stack engineer
              </p>

              <p className="text-lg font-semibold text-foreground md:text-3xl">
                {profile.title} at {profile.company}
              </p>
              <p className="mt-3 max-w-md text-base leading-relaxed text-muted-foreground md:text-lg">
                I build database-backed web and mobile apps that help teams work more efficiently.
                I’m also exploring AI engineering.
              </p>
              <div className="mt-8 flex gap-3 text-sm font-semibold">
                <a
                  href="#projects"
                  className="flex items-center gap-3 rounded-lg bg-primary px-5 py-3 text-primary-foreground shadow-glow transition hover:-translate-y-1 hover:brightness-110"
                >
                  View work <ArrowDown size={17} />
                </a>
                <a
                  href={mailtoUrl}
                  className="flex items-center gap-2 rounded-lg border border-primary/40 bg-background/50 px-5 py-3 transition hover:border-stardust"
                >
                  <Mail size={17} /> Email me
                </a>
              </div>
            </div>
            <div className="orb-stage">
              <Orb />
              <p className="pointer-events-none text-center font-mono text-xs tracking-widest text-stardust/80">
                Drag to rotate
              </p>
            </div>
            <div className="hero-links flex items-center gap-5 text-muted-foreground">
              <a href={profile.github} aria-label="GitHub">
                <Github size={20} />
              </a>
              <a href={profile.linkedin} aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
              <div className="h-px grow bg-gradient-to-r from-primary/30 to-stardust/20" />
              <a
                href="#about"
                className="flex items-center gap-3 font-mono text-[11px] tracking-widest uppercase"
              >
                Scroll to explore <ArrowDown size={15} />
              </a>
            </div>
          </div>
        </header>
        <section
          ref={profileRef}
          id="about"
          className="reveal-on-scroll mx-auto max-w-6xl px-5 py-20 md:px-6"
        >
          <div className="divider-cosmic mb-10" />
          <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:items-start">
            <div>
              <p className="font-mono text-xs tracking-[0.4em] uppercase text-stardust/85 mb-3">
                Profile
              </p>
              <h2 className="text-4xl font-bold text-foreground md:text-5xl">
                From full-stack development to{" "}
                <em className="italic text-gradient-aurora">AI engineering</em>
              </h2>
            </div>
            <div className="relative border-l border-primary/25 pl-6">
              <div className="absolute -left-px top-0 h-10 w-px bg-gradient-to-b from-stardust/70 to-transparent" />
              <p className="text-base leading-[1.85] text-muted-foreground">
                {profile.profileIntro}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {profile.profileHighlights.map((highlight) => (
                  <span
                    key={highlight}
                    className="rounded-full border border-primary/35 bg-card/45 px-3 py-1 text-sm text-stardust/80"
                  >
                    {highlight}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          ref={projectsRef}
          id="projects"
          className="reveal-on-scroll relative mx-auto max-w-6xl px-5 pb-24 pt-8 md:px-6"
        >
          <div className="divider-cosmic mb-10" />
          <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs tracking-[0.4em] uppercase text-stardust/85 mb-3">
                Featured work
              </p>
              <h2 className="text-4xl font-bold text-foreground md:text-5xl">
                Selected <em className="italic text-gradient-aurora">Work</em>
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-6 text-muted-foreground">
              Explore each project for implementation details, tools, and available demos.
            </p>
          </div>

          <div className="flex flex-col">
            {featuredProjects.map((project, index) => (
              <ProjectRow
                key={project.title}
                project={project}
                index={index}
                isOpen={openProjectIndex === index}
                onToggle={() => setOpenProjectIndex(openProjectIndex === index ? null : index)}
              />
            ))}
            <div className="divider-cosmic" />
          </div>
        </section>

        <section ref={skillsRef} className="reveal-on-scroll mx-auto max-w-6xl px-5 py-20 md:px-6">
          <div className="divider-cosmic mb-10" />
          <div className="mb-8">
            <div>
              <p className="font-mono text-xs tracking-[0.4em] uppercase text-stardust/85 mb-3">
                Toolbox
              </p>
              <h2 className="text-4xl font-bold text-foreground md:text-5xl">
                Engineering <em className="italic text-gradient-aurora">Toolbox</em>
              </h2>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            {profile.skillGroups.map((group) => (
              <div key={group.label} className="flex items-baseline gap-4 flex-wrap">
                <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-stardust/85 min-w-[72px]">
                  {group.label}
                </span>
                <div className="flex gap-2 flex-wrap">
                  {group.items.map((item) => (
                    <span key={item} className={`badge badge-${group.color}`}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section
          ref={approachRef}
          id="approach"
          className="reveal-on-scroll mx-auto max-w-6xl px-5 py-24 md:px-6"
        >
          <div className="divider-cosmic mb-10" />
          <div className="grid gap-8 md:grid-cols-[1fr_1.2fr] md:items-start">
            <div>
              <p className="font-mono text-xs tracking-[0.4em] uppercase text-stardust/85 mb-3">
                Approach
              </p>
              <h2 className="text-4xl font-bold text-foreground md:text-5xl">
                Built for real teams and <em className="italic text-gradient-aurora">real users</em>
              </h2>
            </div>
            <div className="relative border-l border-primary/25 pl-6">
              <div className="absolute -left-px top-0 h-10 w-px bg-gradient-to-b from-stardust/70 to-transparent" />
              <div className="space-y-6 text-base leading-[1.85] text-muted-foreground">
                <p>
                  I care about the full path from idea to production: shaping the interface,
                  choosing practical architecture, designing the data model, and leaving the
                  codebase easier to work in than I found it.
                </p>
                <div className="flex flex-wrap gap-2">
                  {profile.strengths.map((strength) => (
                    <span
                      key={strength}
                      className="rounded-full border border-primary/35 bg-card/45 px-3 py-1 text-sm text-stardust/80"
                    >
                      {strength}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          ref={contactRef}
          id="contact"
          className="reveal-on-scroll relative mx-auto max-w-4xl overflow-hidden px-5 py-24 text-center md:px-6"
        >
          <div className="pointer-events-none absolute bottom-0 left-1/2 h-[200px] w-[400px] -translate-x-1/2 rounded-full bg-primary/20 blur-[60px]" />
          <div className="pointer-events-none absolute left-[5%] top-[20%] h-px w-20 -rotate-[15deg] bg-gradient-to-r from-transparent via-stardust/50 to-transparent blur-[0.5px]" />

          <p className="font-mono text-xs tracking-[0.45em] uppercase text-stardust/85 mb-3">
            Contact
          </p>
          <h2 className="mt-3 text-4xl font-bold text-foreground md:text-5xl">
            Let&apos;s build something <em className="italic text-gradient-aurora">useful.</em>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-muted-foreground">
            {profile.availability}. The fastest way to reach me is email.
          </p>

          <div className="relative mt-9 flex flex-wrap justify-center gap-3">
            <a
              href={mailtoUrl}
              className="inline-flex items-center gap-2 rounded-md border border-primary/50 bg-primary/25 px-5 py-3 text-sm font-semibold text-foreground shadow-glow transition-transform hover:-translate-y-0.5"
            >
              <Mail className="h-4 w-4" />
              Email me
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-background/45 px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-stardust hover:text-stardust"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-background/45 px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-stardust hover:text-stardust"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-primary/10 py-8 text-center">
        <p className="font-mono text-xs text-muted-foreground">
          {new Date().getFullYear()} {profile.name}. Built with React, TanStack, and Tailwind.
        </p>
      </footer>
    </div>
  );
}
