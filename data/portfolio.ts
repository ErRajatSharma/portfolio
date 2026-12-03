// Saara content yahin edit karo — page isi file se render hota hai.
export const profile = {
  name: "Your Name",
  role: "Backend Engineer",
  tagline: "I build fast, reliable APIs and systems that power real businesses.",
  location: "India",
  email: "you@example.com",
  resumeUrl: "", // e.g. "/resume.pdf" (file public/ folder mein daalo)
  links: [
    { label: "GitHub", href: "https://github.com/your-handle" },
    { label: "LinkedIn", href: "https://linkedin.com/in/your-handle" },
  ],
};

export const about =
  "Write 2–3 lines about yourself: what you work on, what you care about, and what kind of problems you enjoy solving.";

export const skills = [
  { group: "Languages", items: ["PHP", "JavaScript", "SQL"] },
  { group: "Backend", items: ["CodeIgniter", "REST APIs", "Redis", "MySQL"] },
  { group: "Cloud & Tools", items: ["AWS", "Git", "Linux"] },
];

export const experience = [
  {
    company: "Company Name",
    role: "Software Engineer",
    period: "2023 — Present",
    points: [
      "What you built or improved, with a number if possible.",
      "Another impact point.",
    ],
  },
];

export const projects = [
  {
    title: "Project One",
    description: "One or two lines on what it does and why it matters.",
    tech: ["PHP", "MySQL"],
    href: "",
  },
  {
    title: "Project Two",
    description: "One or two lines on what it does and why it matters.",
    tech: ["Next.js", "Tailwind"],
    href: "",
  },
];
