import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CalendarDays,
  FileText,
  Github,
  GraduationCap,
  Mail,
  MapPin,
  Twitter,
} from "lucide-react";
import { profile, publications } from "@/data/site";
import { PublicationCard } from "@/components/publication-card";

const SITE_URL = "https://mridul3301.github.io";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "Mridul Sharma — AI Researcher | World Models, Causal & Probabilistic Reasoning",
      },
      {
        name: "description",
        content:
          "Mridul Sharma is an AI researcher and PhD applicant (Fall 2027) working on causal and probabilistic world models, POMDPs, model-based RL, and cooperative AI at the Max Planck Institute for Intelligent Systems.",
      },
      {
        name: "keywords",
        content:
          "Mridul Sharma, AI researcher, PhD applicant, world models, causal inference, POMDPs, probabilistic reasoning, probabilistic circuits, model-based reinforcement learning, AI alignment, cooperative AI, Max Planck Institute for Intelligent Systems",
      },
      { property: "og:title", content: "Mridul Sharma — AI Researcher" },
      {
        property: "og:description",
        content:
          "PhD applicant (Fall 2027) working on causal and probabilistic world models, POMDPs, model-based RL, and cooperative AI.",
      },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: `${SITE_URL}/` },
      { property: "og:image", content: `${SITE_URL}/preview.png` },
      { property: "profile:first_name", content: "Mridul" },
      { property: "profile:last_name", content: "Sharma" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Mridul Sharma — AI Researcher" },
      {
        name: "twitter:description",
        content:
          "PhD applicant (Fall 2027) working on causal and probabilistic world models, POMDPs, model-based RL, and cooperative AI.",
      },
      { name: "twitter:image", content: `${SITE_URL}/preview.png` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/` }],
  }),
  component: Index,
});

function Index() {
  const featured = publications.filter((p) => p.featured);
  return (
    <div className="mx-auto max-w-5xl px-6">
      <section className="mx-auto max-w-3xl pt-12 pb-20 sm:pt-16">
        <h1 className="font-serif text-3xl leading-[1.05] tracking-tight text-foreground sm:text-4xl">
          Hey, I'm {profile.name.split(" ")[0]}.
        </h1>
        <p
          className="mt-6 max-w-none text-justify text-[1.0625rem] leading-relaxed text-foreground/80 [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4 [&_a]:transition [&_a:hover]:brightness-75 dark:[&_a:hover]:brightness-125 whitespace-pre-line"
          dangerouslySetInnerHTML={{ __html: profile.introI }}
        />
        <ul className="mt-2 grid gap-1.5 text-[1.0625rem] leading-relaxed text-foreground/80 sm:grid-cols-2">
          {profile.interestGroups.map((group) => (
            <li key={group.title} className="flex gap-2">
              <span className="mt-[0.55rem] size-1.5 shrink-0 rounded-full bg-primary" />
              <span>
                <span className="font-semibold text-foreground">{group.title}:</span>{" "}
                {group.topics.join(", ")}.
              </span>
            </li>
          ))}
        </ul>
        <p
          className="mt-6 max-w-none text-justify text-[1.0625rem] leading-relaxed text-foreground/80 [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4 [&_a]:transition [&_a:hover]:brightness-75 dark:[&_a:hover]:brightness-125 whitespace-pre-line"
          dangerouslySetInnerHTML={{ __html: profile.introII }}
        />
        <p
          className="mt-8 max-w-none text-justify text-[1.0625rem] leading-relaxed text-foreground/80 [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4 [&_a]:transition [&_a:hover]:brightness-75 dark:[&_a:hover]:brightness-125 whitespace-pre-line"
          dangerouslySetInnerHTML={{ __html: profile.introIII }}
        />

        <div className="mt-8 rounded-2xl border border-primary/25 bg-primary/[0.04] p-5 sm:p-6">
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-primary">
            {profile.phdLabel}
          </p>
          <p className="mt-2 text-[1.0125rem] leading-relaxed text-foreground/85">
            {profile.phdNote}
          </p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {profile.researchKeywords.map((keyword) => (
              <span
                key={keyword}
                className="rounded-full border border-border/70 bg-card px-2.5 py-0.5 text-xs text-muted-foreground"
              >
                {keyword}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link
            to="/research"
            className="group inline-flex items-center gap-2 rounded-full border border-foreground/15 bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:opacity-90 dark:border-foreground/25"
          >
            View Research
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <a
            href={profile.links.cv}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-foreground/25 bg-card px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent dark:border-foreground/35"
          >
            <FileText className="size-4" />
            View CV
          </a>
          <a
            href={profile.links.email}
            className="inline-flex items-center gap-2 rounded-full border border-foreground/25 bg-card px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent dark:border-foreground/35"
          >
            <Mail className="size-4" />
            Email me
          </a>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-lg text-foreground/80">
          <a
            href={profile.links.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex origin-left items-center gap-2 transition-transform hover:scale-105 hover:text-foreground"
          >
            <Twitter className="size-6" /> X / Twitter
          </a>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex origin-left items-center gap-2 transition-transform hover:scale-105 hover:text-foreground"
          >
            <Github className="size-6" /> GitHub
          </a>
          <a
            href={profile.links.scholar}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex origin-left items-center gap-2 transition-transform hover:scale-105 hover:text-foreground"
          >
            <GraduationCap className="size-6" /> Google Scholar
          </a>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-2">
            <GraduationCap className="size-4" />
            {profile.education.degree}, {profile.education.institution} ({profile.education.year})
          </span>
          <span className="inline-flex items-center gap-2">
            <MapPin className="size-4" />
            {profile.education.location}
          </span>
        </div>
      </section>

      <section className="mx-auto max-w-3xl border-t border-border/60 py-16">
        <div className="max-w-2xl">
          <h2 className="font-serif text-3xl text-foreground">Research focus</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            The questions I want to pursue in a PhD, and the communities I hope to contribute to.
          </p>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {profile.interestGroups.map((group) => (
            <div
              key={group.title}
              className="rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/40"
            >
              <h3 className="font-serif text-lg leading-snug text-foreground">{group.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {group.description}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {group.topics.map((topic) => (
                  <span
                    key={topic}
                    className="rounded-md bg-secondary px-2 py-0.5 text-xs text-secondary-foreground"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl border-t border-border/60 py-16">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-serif text-3xl text-foreground">Featured publications</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Selected works on world models, evaluation, and AI oversight.
            </p>
          </div>
          <Link
            to="/publications"
            className="shrink-0 text-sm text-primary hover:underline"
            aria-label="View all publications"
          >
            View all →
          </Link>
        </div>
        <div className="mt-8 grid gap-5">
          {featured.map((p) => (
            <PublicationCard key={p.title} pub={p} />
          ))}
        </div>
        <div className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
          <CalendarDays className="size-4" />
          Actively applying for PhD programs starting Fall 2027.
        </div>
      </section>
    </div>
  );
}
