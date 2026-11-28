export type Experience = {
  role: string;
  company: string;
  dates: string;
  bullets: [string, string]; // exactly two
};

// Newest first.
export const experience: Experience[] = [
  {
    role: "Full Stack Developer",
    company: "Start Solutions",
    dates: "Nov 2026 – Present",
    bullets: [
      "Building web application features with React, Next.js, Node.js and TypeScript.",
      "Developing backend APIs and database integrations.",
    ],
  },
  {
    role: "Full Stack Developer Intern",
    company: "Naviquis",
    dates: "Oct 2026",
    bullets: [
      "Built responsive interfaces with React and Next.js.",
      "Developed REST APIs with Node.js and Express.",
    ],
  },
  {
    role: "Full Stack Developer Intern",
    company: "Allainet",
    dates: "Aug – Sep 2026",
    bullets: [
      "Developed modular REST APIs with NestJS, PostgreSQL and Prisma.",
      "Containerized apps with Docker and shipped them to AWS through automated CI/CD pipelines.",
    ],
  },
  {
    role: "Full Stack Developer",
    company: "Freelance",
    dates: "Aug 2025 – May 2026",
    bullets: [
      "Built a car-rental web app with Next.js, TypeScript and Node.js.",
      "Developed an AI-powered voice recruiter agent with Vapi AI, Groq and Stripe.",
    ],
  },
  {
    role: "Full Stack Development",
    company: "NIT-SERVICES",
    dates: "2025",
    bullets: [
      "Mastered production-grade Next.js workflows and server-side rendering.",
      "Optimized database queries and schema designs using Prisma and PostgreSQL.",
    ],
  },
];
