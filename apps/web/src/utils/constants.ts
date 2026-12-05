import type { ArticleCategory } from "../types/article";

export interface CategoryMeta {
  slug: ArticleCategory;
  label: string;
  description: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    slug: "ai",
    label: "AI",
    description: "Artificial intelligence, machine learning models, and applied research.",
  },
  {
    slug: "hardware",
    label: "Hardware",
    description: "Processors, GPUs, consumer devices, and semiconductor manufacturing.",
  },
  {
    slug: "software",
    label: "Software & Development",
    description: "Programming languages, developer tools, cloud infrastructure, and open source.",
  },
  {
    slug: "cybersecurity",
    label: "Cybersecurity",
    description: "Security advisories, threat intelligence, cryptography, and privacy.",
  },
  {
    slug: "startups",
    label: "Startups",
    description: "Venture funding, product launches, and emerging technology companies.",
  },
  {
    slug: "gaming",
    label: "Gaming Tech",
    description: "Graphics engines, handhelds, VR/AR, and interactive media hardware.",
  },
  {
    slug: "science",
    label: "Science & Space",
    description: "Aerospace, quantum computing, energy breakthroughs, and robotics.",
  },
];

export const CATEGORY_LABELS: Record<ArticleCategory, string> = {
  ai: "AI",
  hardware: "Hardware",
  software: "Software & Dev",
  cybersecurity: "Cybersecurity",
  startups: "Startups",
  gaming: "Gaming Tech",
  science: "Science & Space",
  other: "Other",
};

export const TRENDING_TOPICS = [
  "AI Agents",
  "RISC-V",
  "WebGPU",
  "Zero-Trust",
  "Quantum Error Correction",
  "Local LLMs",
  "Edge Inference",
  "Rust Kernel",
];

export const LANGUAGES = [
  { code: "all", label: "All Languages" },
  { code: "en", label: "English" },
  { code: "de", label: "German" },
  { code: "fr", label: "French" },
];
