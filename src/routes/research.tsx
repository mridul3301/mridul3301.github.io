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
    <div className="mx-auto max-w-5xl px-6">

      <section className="mx-auto max-w-3xl pt-12 pb-4 sm:pt-16">
        <h2 className="font-serif text-3xl text-foreground">Research philosophy</h2>
        <div className="mt-5 grid max-w-5xl gap-4 text-[1.0625rem] leading-relaxed text-foreground/80">
          {profile.researchPhilosophy.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </section>

    </div>
  );
}
