import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowRight, ChevronDown, FileText } from "lucide-react";
import { profile, publications } from "@/data/site";
import { PublicationCard } from "@/components/publication-card";

const SITE_URL = "https://mridul3301.github.io";

export const Route = createFileRoute("/research")({
  head: () => ({
    meta: [
      { title: "Research — Mridul Sharma | World Models, Causality & Probabilistic AI" },
      {
        name: "description",
        content:
          "Research by Mridul Sharma on POMDP world models, causal and probabilistic reasoning, model-based RL, multimodal evaluation, and AI oversight. Publications at NeurIPS, EMNLP, AAAI, and more.",
      },
      {
        name: "keywords",
        content:
          "Mridul Sharma research, POMDP world models, causal inference, probabilistic reasoning, model-based reinforcement learning, AI evaluation, AI alignment",
      },
      { property: "og:title", content: "Research — Mridul Sharma" },
      {
        property: "og:description",
        content:
          "World models, causal and probabilistic reasoning, model-based RL, and AI oversight.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/research` },
      { property: "og:image", content: `${SITE_URL}/preview.png` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/research` }],
  }),
  component: PublicationsPage,
});

function PublicationsPage() {
  const [year, setYear] = useState<"all" | number>("all");
  const [type, setType] = useState<"all" | string>("all");

  const years = useMemo(
    () => Array.from(new Set(publications.map((p) => p.year))).sort((a, b) => b - a),
    [],
  );
  const types = useMemo(() => Array.from(new Set(publications.map((p) => p.type))), []);
  const hasUnderReview = useMemo(
    () => publications.some((p) => p.type === "Preprint" && p.underReview),
    [],
  );

  const filtered = publications
    .filter((p) => (year === "all" ? true : p.year === year))
    .filter((p) =>
      type === "all"
        ? true
        : type === "Under review"
          ? p.type === "Preprint" && p.underReview
          : p.type === type,
    )
    .sort((a, b) => b.year - a.year);

  return (
    <div className="mx-auto max-w-5xl px-6 pt-16 pb-12">
      <header className="mb-8 max-w-3xl">
        <h1 className="font-serif text-5xl tracking-tight text-foreground">Research</h1>
        <p className="mt-4 text-[1.0625rem] leading-relaxed text-foreground/80">
          I study how agents can learn <b>causal and probabilistic world models</b> from limited
          interaction, and how those models can support reliable planning, generalization, and
          cooperation. My current work induces executable <b>POMDP</b> models with language-model
          priors, designs benchmarks for open-ended learning, and evaluates the limits of multimodal
          foundation models.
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
        <p className="mt-6 text-sm text-muted-foreground">
          {publications.length} works across journals, conferences, workshops, and preprints.
        </p>
      </header>

      <div className="mb-8 flex flex-wrap items-center gap-6 border-y border-border/60 py-4">
        <div className="flex items-center gap-2">
          <span className="text-xs uppercase tracking-wider text-muted-foreground">Year</span>
          <div className="relative">
            <select
              value={String(year)}
              onChange={(e) => setYear(e.target.value === "all" ? "all" : Number(e.target.value))}
              className="appearance-none rounded-md border border-border bg-card py-1.5 pl-3 pr-8 text-sm text-foreground transition-colors hover:bg-accent focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="all">All years</option>
              {years.map((y) => (
                <option key={y} value={String(y)}>
                  {y}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-2 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          </div>
        </div>
        <Filter
          label="Type"
          value={type}
          options={[
            { v: "all", l: "All" },
            ...types.map((t) => ({ v: t, l: t })),
            ...(hasUnderReview ? [{ v: "Under review", l: "Under review" }] : []),
          ]}
          onChange={(v) => setType(v)}
        />
        <span className="ml-auto text-sm text-muted-foreground">Showing {filtered.length}</span>
      </div>

      <div className="grid gap-5">
        {filtered.map((p) => (
          <PublicationCard key={p.title} pub={p} />
        ))}
        {filtered.length === 0 && (
          <p className="py-12 text-center text-muted-foreground">
            No publications match these filters.
          </p>
        )}
      </div>
    </div>
  );
}

function Filter({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: { v: string; l: string }[];
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-xs uppercase tracking-wider text-muted-foreground">{label}</span>
      <div className="flex flex-wrap gap-1">
        {options.map((o) => (
          <button
            key={o.v}
            onClick={() => onChange(o.v)}
            className={`rounded-full px-3 py-1 text-xs transition-colors ${
              value === o.v
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground hover:bg-accent"
            }`}
          >
            {o.l}
          </button>
        ))}
      </div>
    </div>
  );
}
