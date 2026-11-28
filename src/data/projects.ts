export type Project = {
  slug: string; // case study lives at /projects/[slug]
  title: string;
  tags: string[];
  image: string; // also the poster while a video loads
  video?: string; // optional short looping MP4, under 500KB
  liveUrl?: string; // omit when there is no live demo
  githubUrl?: string;
  impact: string; // one line
};

export const projects: Project[] = [
  {
    slug: "ai-voice-recruiter",
    title: "AI Voice Recruiter",
    tags: ["Next.js", "TypeScript", "Vapi AI", "Groq", "Stripe"],
    image: "/images/projects/ai.png",
    liveUrl: "https://ai-recruter-five.vercel.app",
    githubUrl: "https://github.com/M-SuhaibGM",
    impact: "Automates HR screening with voice interviews in 3 languages, anti-cheat monitoring and AI-graded feedback.",
  },
  {
    slug: "clickup-clone",
    title: "ClickUp Clone",
    tags: ["Next.js", "Express", "Prisma", "PostgreSQL", "Socket.IO"],
    image: "/images/projects/clickup.png",
    liveUrl: "https://clickup-fontend.vercel.app/",
    githubUrl: "https://github.com/M-SuhaibGM/clickup_backend",
    impact: "Multi-tenant workspaces with real-time sync, role-based access and a full audit log.",
  },
  {
    slug: "ludo-multiplayer",
    title: "Ludo Multiplayer",
    tags: ["Next.js", "TypeScript", "Socket.IO", "Node.js"],
    image: "/images/projects/ludo.png",
    liveUrl: "https://ludo-real-time-frontend.vercel.app/",
    githubUrl: "https://github.com/M-SuhaibGM",
    impact: "Friends play together in real time from any device with just a room code, no account needed.",
  },
  {
    slug: "lms-pro",
    title: "LMS Pro",
    tags: ["Next.js", "Prisma", "MySQL", "Stripe"],
    image: "/images/projects/lms.png",
    liveUrl: "https://lms-seven-sand.vercel.app/",
    githubUrl: "https://github.com/M-SuhaibGM/lms.git",
    impact: "Instructors create, publish and sell courses with progress tracking and sales analytics.",
  },
  {
    slug: "messenger-chat",
    title: "Messenger",
    tags: ["Next.js", "Pusher", "Prisma", "MongoDB"],
    image: "/images/projects/messanger.png",
    liveUrl: "https://messenger-smoky-three.vercel.app/",
    githubUrl: "https://github.com/M-SuhaibGM/Messenger.git",
    impact: "Instant messaging with group chats and live presence tracking.",
  },
  {
    slug: "graphix-canva-clone",
    title: "Graphix",
    tags: ["Next.js", "Fabric.js", "Stability AI", "Prisma"],
    image: "/images/projects/canva.png",
    liveUrl: "https://canva-clone-xi-jet.vercel.app/",
    githubUrl: "https://github.com/M-SuhaibGM/canva-clone.git",
    impact: "Canvas design editor with AI image generation and cloud-based asset management.",
  },
  {
    slug: "taskify",
    title: "Taskify",
    tags: ["Next.js", "Prisma", "Neon", "Clerk"],
    image: "/images/projects/trelo.png",
    liveUrl: "https://taskify-lyart-psi.vercel.app/",
    githubUrl: "https://github.com/M-SuhaibGM/Taskify.git",
    impact: "Task workspaces with real-time activity tracking and drag-and-drop boards.",
  },
  {
    slug: "spotify-clone",
    title: "Spotify 2.0",
    tags: ["Next.js", "Prisma", "MySQL", "Tailwind CSS"],
    image: "/images/projects/spotify.png",
    githubUrl: "https://github.com/M-SuhaibGM/Spotify-Clone.git",
    impact: "Music player with a personal library you upload and manage yourself.",
  },
  {
    slug: "ai-presentation-generator",
    title: "AI Presentation Generator",
    tags: ["Next.js", "Inngest", "Groq", "Prisma", "Zod"],
    image: "/images/projects/ppt-to-text.jpg",
    githubUrl: "https://github.com/M-SuhaibGM/text-to-ppt.git",
    impact: "Turns prompts and meeting notes into slide decks in seconds, using background jobs for 10-15s LLM calls.",
  },
];
