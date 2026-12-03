import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, FileText } from "lucide-react";
import { profile } from "@/data/site";

const SITE_URL = "https://mridul3301.github.io";

export const Route = createFileRoute("/research")({
  head: () => ({
    meta: [
      { title: "Research — Mridul Sharma | Research Philosophy" },
      {
        name: "description",
        content:
          "Mridul Sharma's research philosophy: learning executable causal and probabilistic world models, tractable reasoning under uncertainty, rigorous evaluation, and cooperative AI.",
      },
      {
        name: "keywords",
        content:
          "Mridul Sharma research philosophy, world models, causal inference, probabilistic reasoning, POMDPs, model-based reinforcement learning, AI evaluation, cooperative AI",
      },
      { property: "og:title", content: "Research — Mridul Sharma" },
      {
        property: "og:description",
        content:
          "A research philosophy centred on executable world models, tractable probabilistic reasoning, rigorous evaluation, and cooperative AI.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/research` },
      { property: "og:image", content: `${SITE_URL}/preview.png` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/research` }],
  }),
  component: ResearchPage,
});

function ResearchPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 pt-16 pb-12">
      <header className="max-w-3xl">
        <h1 className="font-serif text-5xl tracking-tight text-foreground">Research</h1>
        <p className="mt-4 text-[1.0625rem] leading-relaxed text-foreground/80">
          I study how agents can learn <b>causal and probabilistic world models</b> from limited
          interaction, and how those models can support reliable planning, generalization, and
          cooperation. My work sits between model-based reinforcement learning, probabilistic
          reasoning, and the evaluation of intelligent systems.
        </p>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {profile.researchKeywords.map((keyword) => (
            <span
              key={keyword}
              className="rounded-full border border-border/70 bg-card px-2.5 py-0.5 text-xs text-muted-foreground"
            >
              {keyword}
            </span>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/publications"
            className="group inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Full publication list
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <a
            href={profile.links.cv}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-foreground/25 bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent dark:border-foreground/35"
          >
            <FileText className="size-4" />
            CV
          </a>
        </div>
      </header>

      <section className="mt-12 border-t border-border/60 py-12">
        <h2 className="font-serif text-3xl text-foreground">Research philosophy</h2>
        <div className="mt-5 grid max-w-3xl gap-4 text-[1.0625rem] leading-relaxed text-foreground/80">
          {profile.researchPhilosophy.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="border-t border-border/60 py-12">
        <div className="max-w-2xl">
          <h2 className="font-serif text-3xl text-foreground">Questions I want to pursue</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            The directions I hope to explore during a PhD, and the communities I want to contribute
            to.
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

      <section className="border-t border-border/60 py-12">
        <h2 className="font-serif text-3xl text-foreground">How I approach research</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {profile.researchPrinciples.map((principle) => (
            <div key={principle.title} className="rounded-xl border border-border bg-card p-5">
              <h3 className="font-serif text-lg leading-snug text-foreground">{principle.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {principle.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-border/60 py-12">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-serif text-3xl text-foreground">Publications</h2>
            <p className="mt-2 max-w-xl text-sm text-muted-foreground">
              Browse the full list of peer-reviewed papers, workshop papers, and preprints.
            </p>
          </div>
          <Link
            to="/publications"
            className="group inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
          >
            Browse publications
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
