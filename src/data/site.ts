export const profile = {
  name: "Mridul Sharma",
  role: "Research Collaborator · Max Planck Institute for Intelligent Systems",
  tagline: "World models, causal & probabilistic reasoning, and cooperative intelligence.",
  phdLabel: "PhD applications · Fall 2027",
  phdNote: `I am preparing applications for PhD programs starting Fall 2027. My goal is to build agents that learn causal, probabilistic world models and use them to reason, plan, and cooperate reliably with humans. I am especially excited about causal inference, tractable probabilistic reasoning, POMDPs, and rigorous evaluation of generalization and discovery.`,
  researchKeywords: [
    "World Models",
    "Causal Inference",
    "Probabilistic Reasoning",
    "POMDPs",
    "Probabilistic Programming",
    "Model-Based Reinforcement Learning",
    "Cooperative AI",
    "AI Alignment",
    "Benchmark Design",
  ],
  education: {
    degree: "B.E. in Computer Engineering",
    institution: "Institute of Engineering, Tribhuvan University",
    location: "Kathmandu, Nepal",
    year: "2023",
  },
  introI: `I’m interested in building intelligent, reliable agents that can learn, reason, and interact with the world in ways that resemble human intelligence. I seek to understand the foundations of general intelligence, decision-making, and collective intelligence in AI systems. I like following topics:`,
  introII: `Currently, I am a Research Collaborator at the <a href="https://is.mpg.de/en" target="_blank"><b>Max Planck Institute for Intelligent Systems</b></a> in Tübingen, where I work with <a href="https://www.lancelotdacosta.com/home" target="_blank"><b>Lancelot Da Costa</b></a> on designing benchmarks for methods/models capable of open ended learning & discovery. Recently, we introduced <a href="https://atomresearch.github.io/blog/pinductor" target="_blank"><b>Pinductor</b></a>, a method that induces executable <b>POMDP world models</b> from observation-action trajectories using language model priors, without hidden state supervision. For an easy-to-follow walkthrough, see our <a href="https://atomresearch.ai//blog/pinductor" target="_blank"><b>blog post</b></a> and <a href="https://mtsfj.github.io/articles/pinductor.html" target="_blank"><b>interactive explainer by Mathis</b></a>.
    `,

  introIII: `Previously, I was a Research Fellow at <a href="https://www.manifoldrg.com/" target="_blank"><b>Manifold Research Group</b></a>, where I studied how well <b>Vision-Language-Action</b> and <b>generalist models</b> perform across robotic control, multi-agent coordination, and tool use. I've also worked with <a href="https://gabrielrecchia.com/" target="_blank"><b>Gabriel Recchia</b></a> at <a href="https://moduloresearch.com/" target="_blank"><b>Modulo Research</b></a> , investigating <b>confirmation bias in AI oversight</b> and <b>factual consistency in long-form generation</b>, and with <a href="https://ku.edu.np/contact-detail/bal-krishna-bal" target="_blank"> <b>Prof. Bal Krishna Bal</b></a> at <a href="http://ilprl.ku.edu.np/" target="_blank"><b>ILPRL</b></a> on Cross-lingual differences in model performance, <b>Natural Language Understanding Evaluation</b> benchmark and <b>pre-trained transformer</b> based models for Nepali language.
    `,
  researchPhilosophy: [

    `What does it mean to understand something?`,
    `We usually judge intelligence by performance. Can a system solve the task? Does it give the right answer? 
    Does it complete the goal? But performance only shows what a system did, not why. Does it know why something happens? 
    Can it make sense of a situation it has never seen? And when its expectations turn out to be wrong, can it figure out 
    why and revise them? These are the directions I like the most.`,
    `Everything we know comes from incomplete observations and limited experience. 
    We form ideas about how the world works, use them to interpret new situations, and change them when they stop holding up. 
    Understanding is never fully complete. 
    An explanation that works in one setting can fail in another, and something we've overlooked can always overturn what we thought we knew.`,
    `Experience matters here too. 
    We can only learn so much by watching from a distance. \
    To understand how something works, we often have to poke at it, try things, and see what happens, and a failed attempt can teach more than a successful one. 
    I believe AI systems should be developed with this principle. 
    Actions aren't only a way to reach a goal; they're also how an agent learns. 
    Sometimes an agent has to explore because it doesn't yet know enough to decide well, or because it needs an experience that separates 
    two competing explanations. How learning, exploration, understanding, and decision-making fit together is something I like to study.`,
    `Intelligence doesn't exist in isolation, either. 
    Much of the world is shaped by other people and other agents, each with their own goals, knowledge, and ways of deciding. 
    They're hard to predict, and our actions change what they do next. That adds another layer to learning and decision-making, 
    and it raises questions about cooperation, communication, and collaboration. 
    As AI systems take on bigger roles in shared environments, they will need to model people and their intentions well.
    That leads to a harder question: how do we measure these qualities? 
    Before we can measure understanding, cooperation or communication, we have to define what they actually are, 
    and what it means for an agent to have them. Only then can we tell which agents possess them, and to what degree.`,
    `Science itself is a big source of inspiration for me. We observe, explain, test, run into evidence that doesn't fit, and work out what we got wrong. 
    It's rarely a straight line, and progress often comes from questioning assumptions that once seemed obvious. I'd like to study and develop similar 
    learning approaches in machines: systems that build an understanding of their surroundings, put it to use, and improve it through experience. 
    It's also exciting that studying this computationally might teach us something about learning and intelligence more broadly.`,
    `My long-term goal is to understand how systems develop useful knowledge about the world and how that knowledge shapes what they do. 
    I want to explore how agents can learn from limited experience, make sense of unfamiliar situations, and adapt when their current 
    understanding falls short, and how all of this extends to environments with other agents, especially people. I don't see these as separate problems. 
    They're pieces of one much larger question about intelligence, and the best part is I have no idea how I'm going to do it.`,    
     ],
  researchPrinciples: [
    {
      title: "Executable, testable models",
      description:
        "I prefer models that can be run, inspected, and falsified — not just fitted to a benchmark.",
    },
    {
      title: "Evaluation as a contribution",
      description:
        "I build benchmarks that expose failure modes in generalization, reasoning, and oversight.",
    },
    {
      title: "Structure plus flexibility",
      description:
        "I combine the structure of causal and probabilistic models with the flexibility of language models.",
    },
    {
      title: "Cooperation by design",
      description:
        "I want agents that model other agents and remain aligned with human goals and norms.",
    },
  ],
  interestGroups: [
    {
      title: "World Models and Learning",
      description:
        "Learning executable models of how the world works from limited interaction, with causal structure and calibrated uncertainty.",
      topics: ["Reinforcement Learning", "World Models", "Active Inference"],
    },

    {
      title: "Reasoning, Planning & Discovery",
      description:
        "Using language models and program structure to plan, induce models, and evaluate generalization.",
      topics: ["Causality", "Probabilities", "Large Language Models"],
    },
        {
      title: "Cooperation and Multi-Agent Intelligence",
      description:
        "Agents that model other agents, coordinate, and remain aligned with human goals and norms.",
      topics: ["Multi-Agent Systems", "AI Safety and Alignment"],
    },
  ],
  links: {
    email: "mailto:mridulsharma3301@gmail.com",
    twitter: "https://x.com/mriiidullll",
    github: "https://github.com/mridul3301",
    scholar:
      "https://scholar.google.com/citations?hl=en&user=TSC8VqkAAAAJ&view_op=list_works&sortby=pubdate",
    semantic: "https://www.semanticscholar.org/author/Mridul-Sharma/2332894534",
    cv: "/Mridul_CV.pdf",
  },
};

export type PubType = "Journal" | "Conference" | "Workshop" | "Preprint" | "Technical Report";

export interface PublicationResources {
  arxiv?: string;
  page?: string;
  blogs?: string[];
  code?: string;
  data?: string;
  models?: string;
  video?: string;
}

export interface Publication {
  title: string;
  authors: string;
  venue: string;
  year: number;
  type: PubType;
  abstract: string;
  tags: string[];
  pdf?: string;
  code?: string;
  doi?: string;
  featured?: boolean;
  underReview?: boolean;
  citation?: string;
  resources?: PublicationResources;
}

import publicationsData from "./publications.json";

export const publications: Publication[] = publicationsData as unknown as Publication[];

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  cover: string;
  url: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "bayes",
    title: "Bayesian Statistics — Introduction",
    date: "Oct 12, 2023",
    excerpt:
      "A gentle introduction to Bayesian reasoning, priors, likelihoods, and posteriors — and why they matter for modern ML.",
    cover:
      "https://raw.githubusercontent.com/maxdecplanck/blog-images/refs/heads/main/bayes_images/cover.png",
    url: "https://mridul3301.github.io/blog/bayes",
  },
  {
    slug: "eigen-vectors",
    title: "Eigenvalues and Eigenvectors",
    date: "Feb 18, 2023",
    excerpt:
      "Building geometric intuition for eigenvalues and eigenvectors, and how they appear across linear algebra and ML.",
    cover:
      "https://raw.githubusercontent.com/maxdecplanck/blog-images/refs/heads/main/eigen/cover.png",
    url: "https://mridul3301.github.io/blog/eigen-vectors",
  },
];

export interface LearnItem {
  title: string;
  description: string;
  topics: string[];
}

export const learnItems: LearnItem[] = [
  {
    title: "Reinforcement Learning",
    description: "Notes and resources from working through Sutton & Barto and modern RL papers.",
    topics: ["MDPs", "Policy Gradients", "Model-based RL", "World Models"],
  },
  {
    title: "Program Synthesis",
    description:
      "Exploring inductive program synthesis, neuro-symbolic methods, and LLM-driven code generation.",
    topics: ["DSLs", "Search", "Neuro-symbolic", "LLM Agents"],
  },
  {
    title: "Vision-Language-Action Models",
    description: "Tracking the latest VLA architectures, benchmarks, and evaluation methodology.",
    topics: ["OpenVLA", "RT-2", "Benchmarks", "Generalization"],
  },
  {
    title: "Probability & Statistics",
    description: "Foundational notes on probability, Bayesian inference, and statistical learning.",
    topics: ["Bayesian", "MCMC", "Information Theory"],
  },
];
