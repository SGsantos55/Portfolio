export type NavItem = {
  label: string;
  href: string;
  activeWhen?: { exact?: string; prefix?: string };
};

export const nav: NavItem[] = [
  { label: "Home", href: "/", activeWhen: { exact: "/" } },
  {
    label: "Projects",
    href: "/#projects",
    activeWhen: { prefix: "/projects" },
  },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export type Site = {
  name: string;
  role: string;
  url: string;
  description: string;
  locale: string;
  updated: string;
  email: string | null;
  phone: string | null;
  links: { github: string | null; linkedin: string | null };
  resume: { href: string } | null;
  contact: { heading: string; prompt: string };
  hero: {
    eyebrow: string | null;
    headline: string;
    statement: string;
    location: string | null;
    availability: string | null;
  };
  about: {
    paragraphs: [string, string];
  };
};

export const site: Site = {
  name: "Santosh Gadtaula",
  role: "Python Developer | AI Engineer",
  // Set NEXT_PUBLIC_SITE_URL once the production domain exists (no trailing slash).
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(
    /\/+$/,
    "",
  ),
  description:
    "Python developer and AI/ML enthusiast based in Kathmandu, Nepal, building backend systems, machine learning solutions, and LLM-powered applications.",
  locale: "en_US",
  // Bump on content releases; used as sitemap lastModified.
  updated: "2026-11-25",
  email: "santosgadtaula@gmail.com",
  phone: "+977 9761774926",
  links: {
    github: "https://github.com/SGsantos55",
    linkedin: "https://www.linkedin.com/in/santosh-gadtaula-b928632b0/",
  },
  resume: { href: "/resume.pdf" },
  contact: {
    heading: "Get in touch",
    prompt:
      "Have a project, an opportunity, or just a question? Send me a message and I'll get back to you.",
  },
  hero: {
    eyebrow: "PYTHON DEVELOPER · AI/ML ENTHUSIAST",
    headline: "Python Developer | AI Engineer",
    statement:
      "Building software and exploring intelligent systems. Backend development, machine learning, and AI-powered applications.",
    location: "Kathmandu, Nepal",
    availability:
      "Open to internships, freelance opportunities, and collaborations.",
  },
  about: {
    paragraphs: [
      "I'm an Electronics, Communication & Information Engineering student, and most of my work happens in Python. I build backend services and applied AI projects — the kind you can actually run, from REST APIs and databases to machine-learning models and small tools built around a specific problem.",
      "I learn by exploring how things work and understanding the reasoning behind them. I enjoy working across different areas of software and AI, connecting concepts, experimenting with new technologies, and turning ideas into working solutions. For me, the most interesting part is not just writing code, but understanding the architecture, making thoughtful technical decisions, and building things that are reliable and useful.",
    ],
  },
};
