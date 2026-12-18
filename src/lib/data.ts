export const site = {
  name: "Nikhil Nandakumar",
  shortName: "Nikhil",
  role: "Software Engineer",
  location: "Vadodara, Gujarat, India",
  email: "nikhilnandakumar.18@gmail.com",
  phone: "+91 76218 86295",
  github: "https://github.com/nikkkhil-here",
  githubHandle: "@nikkkhil-here",
  linkedin: "https://www.linkedin.com/in/nikhil-nandakumar",
  linkedinHandle: "/in/nikhil-nandakumar",
  resume: "/Nikhil_Nandakumar_CV.pdf",
} as const;

export type Project = {
  id: string;
  number: string;
  title: string;
  category: string;
  timeline: string;
  status: "Live" | "Built" | "In Progress";
  tagline: string;
  description: string;
  highlights: string[];
  tech: string[];
  links: { label: string; href: string; kind: "live" | "github" }[];
  visual: "browser" | "phone" | "nlp";
};

export const projects: Project[] = [
  {
    id: "apex-utility",
    number: "01",
    title: "Apex Utility",
    category: "Business website · Client project",
    timeline: "Jun 2025 – Aug 2025",
    status: "Live",
    tagline: "A complete business website, delivered end to end.",
    description:
      "Apex Utility is an industrial utility consultancy offering boiler, water treatment, cooling tower and air compressor services. I owned the build from first layout to live deployment — 14 responsive pages with an enquiry workflow that routes straight to WhatsApp.",
    highlights: [
      "Designed and developed a 14-page responsive website for an industrial utility consultancy.",
      "Integrated WhatsApp contact and enquiry flows across every page — no backend or email server needed.",
      "Handled end-to-end delivery: domain, hosting and deployment.",
      "Implemented on-page SEO to improve visibility on Google Search.",
    ],
    tech: ["HTML", "CSS", "JavaScript", "Bootstrap", "AOS.js"],
    links: [
      { label: "Visit live site", href: "https://apexutility.in", kind: "live" },
      {
        label: "View on GitHub",
        href: "https://github.com/nikkkhil-here/Apex_utility",
        kind: "github",
      },
    ],
    visual: "browser",
  },
  {
    id: "minimal-todo",
    number: "02",
    title: "Minimal Todo",
    category: "Mobile application",
    timeline: "Flutter · Dart",
    status: "Built",
    tagline: "A focused, dark-first task manager.",
    description:
      "A task-management app built with Flutter that keeps daily planning simple — priorities, reminders and progress, all stored locally on the device.",
    highlights: [
      "Low, Medium and High priorities, with high-priority tasks surfaced first.",
      "Reminders, countdowns and scheduled local notifications with timezone support.",
      "Progress tracking inside a clean, minimal dark interface.",
      "Local data persistence with Shared Preferences — offline by design.",
    ],
    tech: ["Flutter", "Dart", "Shared Preferences", "Local Notifications"],
    links: [],
    visual: "phone",
  },
  {
    id: "linkedin-generator",
    number: "03",
    title: "Text-to-LinkedIn Generator",
    category: "NLP / AI learning project",
    timeline: "Ongoing · Experiment",
    status: "In Progress",
    tagline: "Turning plain text into LinkedIn-style posts.",
    description:
      "A learning project exploring the NLP workflow end to end — from preparing a custom dataset to experimenting with small text-generation models in Google Colab.",
    highlights: [
      "Preparing a custom CSV dataset of raw text and LinkedIn-style posts.",
      "Exploring text preprocessing and dataset structure.",
      "Learning the fundamentals of model training.",
      "Experimenting with generated posts — presented honestly as work in progress.",
    ],
    tech: ["Python", "Custom CSV dataset", "Google Colab", "NLP"],
    links: [],
    visual: "nlp",
  },
];
