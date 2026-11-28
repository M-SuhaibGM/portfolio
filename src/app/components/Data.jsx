export const projectsData = [
  {
    id: 1,
    title: "AI-Powered Voice Recruiter Agent",
    slug: "ai-voice-recruiter",
    problem:
      "First-round HR screening is repetitive and slow, and remote interviews are easy to cheat on. This project automates screening with a multilingual voice interviewer, watches for cheating during the call, and turns each conversation into structured feedback a recruiter can act on.",
    description: "An advanced full-stack autonomous AI Voice Recruiter that automates HR screening with real-time multilingual voice interviews, anti-cheat monitoring, and AI-generated candidate feedback using Vapi AI, OpenAI, and Groq.",
    role: "Full Stack Developer & System Architect",
    image: "/images/projects/ai.png",
    gitUrl: "https://github.com/M-SuhaibGM",
    previewUrl: "https://ai-recruter-five.vercel.app",
    tech: [
      "Next.js 14",
      "TypeScript",
      "Tailwind CSS",
      "Prisma ORM",
      "MySQL / TiDB",
      "Vapi AI SDK",
      "OpenAI GPT-4o-mini",
      "Groq AI Cloud",
      "Deepgram Nova-2",
      "NextAuth.js",
      "Stripe Payments",
      "Nodemailer",
      "Shadcn UI"
    ],
    features: [
      "Autonomous real-time voice interviews with Vapi AI and Deepgram speech recognition",
      "Multilingual support for English, Hindi, and Urdu with culturally appropriate AI responses",
      "Real-time anti-cheat monitoring with tab switch detection and browser fingerprinting",
      "AI-powered candidate grading using Llama 3.3 70B with structured JSON feedback",
      "Interactive recruiter dashboard with candidate analytics and selection letter generation",
      "Stripe-integrated credit-based billing system with transaction history",
      "Pre-interview device check combining microphone and camera testing"
    ],
    achievements: [
      "Built a real-time AI voice interview system with sub-second latency across 3 languages",
      "Implemented robust anti-cheat detection with tab tracking and security logging",
      "Created a multi-model AI feedback pipeline with 99.9% reliability using Groq",
      "Developed complete SaaS billing with Stripe and idempotent payment verification",
      "Engineered pre-interview device checks with waveform analysis and face detection"
    ],
    challenges: [
      {
        challenge: "TiDB JSON serialization issues",
        solution: "Used raw SQL queries with CAST operations.",
      },
      {
        challenge: "Vapi AI WebSocket lifecycle",
        solution: "Managed the connection lifecycle with proper error recovery.",
      },
      {
        challenge: "Duplicate payments",
        solution: "Added database-level idempotency and atomic transactions.",
      },
      {
        challenge: "Unreliable LLM feedback",
        solution: "Built a multi-model LLM fallback system for reliable feedback generation.",
      },
      {
        challenge: "Payment verification race conditions",
        solution: "Guarded verification with ref-based locks.",
      },
    ]
  },
  {
    id: 1,
    title: "ClickUp Clone — Project Management SaaS",
    slug: "clickup-clone",
    problem:
      "Project-management tools have to keep many users, roles and tasks in sync at once. This app rebuilds the core of that problem: multi-tenant workspaces, role-based access, real-time updates and a full audit trail of everything that happens.",
    description:
      "A production-grade, multi-tenant project management app inspired by ClickUp. Real-time collaboration, role-based access, drag-and-drop Kanban boards, file uploads, email notifications, and a full audit log.",
    role: "Full Stack Developer",
    image: "/images/projects/clickup.png",
    gitUrl: "https://github.com/M-SuhaibGM/clickup_backend",
    previewUrl: "https://clickup-fontend.vercel.app/",
    tech: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express 5",
      "Prisma 7",
      "PostgreSQL",
      "Socket.IO",
      "Tailwind CSS",
      "Shadcn UI",
      "Zustand",
      "UploadThing",
      "Resend",
      "Neon",
    ],
    features: [
      "Google OAuth 2.0 with JWT access + refresh token rotation and HttpOnly cookies",
      "Multi-tenant workspaces with Admin/Member roles enforced on both frontend and backend",
      "Full project → list → task hierarchy with subtasks, comments, and file attachments",
      "Drag-and-drop Kanban board and compact List View, powered by @dnd-kit",
      "Real-time sync via Socket.IO — tasks update across all connected clients instantly",
      "Admin-only Activity History with a full audit log of every workspace event",
      "Automations (Workflows) — IF-THEN rules that trigger on task events",
      "Command Palette (⌘K) for global search across workspaces, projects, lists, and tasks",
      "Dark mode, skeleton loaders, Sonner toasts, and a custom 404 page",
    ],
    achievements: [
      "Solved cross-domain JWT cookie issues (SameSite=None, Secure) for production deployment on Vercel + Render",
      "Built a real-time pending task count badge in the sidebar using Socket.IO broadcasting",
      "Implemented role-based access control that blocks unauthorized actions at the API level, not just the UI",
      "Designed an activity logging system that captures every CRUD action with user attribution",
      "Dockerized the backend with Prisma auto-migrations and OpenSSL for Alpine Linux",
    ],
  },
  {
    id: 3, // or your preferred sequence ID
    title: "Ludo: Real-time Multiplayer Game",
    slug: "ludo-multiplayer",
    problem:
      "Getting friends into the same online Ludo game shouldn't need accounts or installs. Players share a 6-character room code and play in real time from any device, or play alone against computer opponents.",
    description: "An online Ludo game where friends play together in real time from any device, or play alone against computer opponents. No account needed, just share a room code.",
    role: "Full Stack Developer",
    image: "/images/projects/ludo.png",
    gitUrl: "https://github.com/M-SuhaibGM", // replace with your repo
    previewUrl: "https://ludo-real-time-frontend.vercel.app/",    // replace with your live link
    tech: [
      "Next.js",
      "TypeScript",
      "Socket.IO",
      "Node.js",
      "Framer Motion",
      "Tailwind CSS",
      "SVG"
    ],
    features: [
      "Real-time Multiplayer: Create a room for 2, 3 or 4 players and join with a 6-character code, with live board updates for everyone",
      "Play vs Computer: Single-player mode with Easy, Medium and Hard bots that capture, avoid danger and chase safe cells",
      "Live Chat and Reactions: In-game chat with emoji buttons that float up from the sender's player box",
      "Online Presence: Players show as online or offline, and reconnect to the same seat after a refresh or dropped connection",
      "Auto-Landscape Mobile Layout: The game rotates itself on phones, so players never have to turn the device",
      "Custom 3D Dice and SVG Board: Animated dice roll, stacked-token handling and capture, safe-cell and home-column rules",
      "Rematch and Exit: Winner screen with confetti, a one-tap Play Again and an exit back to the home page"
    ],
    achievements: [
      "Built a server-authoritative game engine, so all moves, captures and turn order are validated on the server and players cannot cheat",
      "Learned to handle real-time state sync with Socket.IO, including rooms, acknowledgements, reconnects and secret session tokens",
      "Designed bot logic with three difficulty levels using a move-scoring system based on captures, safety and progress",
      "Created a responsive layout that works from phones to desktops using CSS transforms and container query units",
      "Kept everything in memory with automatic room cleanup, so the game runs with no database"
    ]
  },
  {
    id: 2, // or your preferred sequence ID
    title: "LMS Pro: Learning Management System",
    slug: "lms-pro",
    problem:
      "Instructors who teach online need one place to build, publish and sell courses, and to see how they are performing. LMS Pro covers that loop: course and chapter authoring, Stripe checkout for students, progress tracking and sales analytics.",
    description: "A comprehensive educational platform allowing instructors to create, publish, and sell courses with integrated progress tracking and sales analytics.",
    role: "Full Stack Developer",
    image: "/images/projects/lms.png",
    gitUrl: "https://github.com/M-SuhaibGM/lms.git",
    previewUrl: "https://lms-seven-sand.vercel.app/",
    tech: [
      "Next.js",
      "Clerk Auth",
      "Prisma",
      "MySQL",
      "Stripe",
      "ShadCN UI",
      "UploadThing",
      "Recharts",
      "Tailwind CSS"
    ],
    features: [
      "Teacher Mode: Dedicated dashboard for course creation, chapter management, and publishing",
      "Sales Analytics: Visual data representation of revenue and enrollments using Recharts",
      "Secure Payments: Complete student checkout flow integrated with Stripe",
      "Media Management: Seamless server-side video and image uploads via UploadThing",
      "Role-Based Access: Protected routes and authentication handled via Clerk"
    ],
    achievements: [
      "Mastered complex database relationships using Prisma to handle course progress and user enrollments",
      "Learned to implement secure webhook handling for real-time Stripe payment verification",
      "Improved user engagement by designing a modern, responsive UI with ShadCN primitives",
      "Architected a scalable backend structure capable of handling large video file metadata and student data"
    ]
  }, {
    id: 3,
    title: "Messenger: Real-Time Chat Experience",
    slug: "messenger-chat",
    problem:
      "A chat app has to deliver messages instantly and show who is online, in both one-to-one and group conversations. Messenger tackles real-time delivery, presence tracking and media sharing.",
    description: "A high-performance communication platform enabling seamless instant messaging, group dynamics, and live presence tracking.",
    role: "Full Stack Developer",
    image: "/images/projects/messanger.png",
    gitUrl: "https://github.com/M-SuhaibGM/Messenger.git",
    previewUrl: "https://messenger-smoky-three.vercel.app/",
    tech: [
      "Next.js",
      "Pusher",
      "TypeScript",
      "NextAuth",
      "Prisma",
      "MongoDB",
      "Tailwind CSS",
      "ShadCN UI",
      "UploadThing"
    ],
    features: [
      "Real-Time Messaging: Instant one-to-one and group conversations powered by Pusher",
      "Presence Tracking: Live 'Active/Offline' status indicators for all users",
      "Group Management: Capability to create collaborative groups and invite friends",
      "Profile Customization: User ability to update status, display names, and profile pictures",
      "NextAuth Security: Robust authentication flow featuring secure Google Provider sign-in",
      "Media Sharing: Seamless profile and chat image uploads via UploadThing"
    ],
    achievements: [
      "Implemented complex WebSocket logic with Pusher to handle real-time event broadcasting",
      "Designed a highly responsive UI that maintains 60fps animations during chat transitions",
      "Mastered NoSQL data modeling with MongoDB and Prisma to optimize message retrieval",
      "Learned to manage global state for user presence and message read-receipts efficiently"
    ]
  }, {
    id: 12,
    title: "Graphix: AI-Powered Canva Clone",
    slug: "graphix-canva-clone",
    problem:
      "Graphix brings a Canva-style canvas editor to the browser, with AI image generation and cloud asset storage, so designs can be created, saved and revisited from any device.",
    description: "A sophisticated graphic design suite featuring a full-featured canvas editor, AI image generation, and cloud-based asset management.",
    role: "Full Stack Developer",
    image: "/images/projects/canva.png",
    gitUrl: "https://github.com/M-SuhaibGM/canva-clone.git",
    previewUrl: "https://canva-clone-xi-jet.vercel.app/",
    tech: [
      "Next.js",
      "Fabric.js",
      "Stability AI",
      "NextAuth",
      "Prisma",
      "MongoDB",
      "Cloudinary",
      "ShadCN UI",
      "Tailwind CSS"
    ],
    features: [
      "Advanced Canvas Editor: Drag-and-drop design toolset powered by Fabric.js for professional layout creation",
      "AI Image Generation: Seamless integration with Stability AI to generate unique assets from text prompts",
      "Cloud Asset Management: High-performance image storage and optimization utilizing Cloudinary",
      "Secure Workspace: Individual user accounts and design saving via NextAuth Google Provider",
      "Modular Component Library: Polished and responsive interface built using ShadCN UI primitives"
    ],
    achievements: [
      "Engineered a complex state-management system to handle real-time canvas object manipulation and layer ordering",
      "Implemented server-side API routes to securely communicate with Stability AI for generative design features",
      "Optimized frontend performance to handle high-resolution image rendering within the Fabric.js workspace",
      "Learned to architect a scalable NoSQL schema for storing complex JSON representations of user canvas designs"
    ]
  }, {
    id: 4,
    title: "Taskify: Organizational Management Suite",
    slug: "taskify",
    problem:
      "Teams need to organise work across organisations and know who changed what. Taskify provides organisation workspaces, drag-and-drop boards and an activity log of every create, update and delete.",
    description: "A high-end task management system featuring dynamic organizational workspaces, real-time activity tracking, and drag-and-drop workflow automation.",
    role: "Full Stack Developer",
    image: "/images/projects/trelo.png",
    gitUrl: "https://github.com/M-SuhaibGM/Taskify.git",
    previewUrl: "https://taskify-lyart-psi.vercel.app/",
    tech: [
      "Next.js",
      "Clerk (Orgs)",
      "Prisma",
      "Neon DB",
      "@hello-pangea/dnd",
      "Unsplash API",
      "ShadCN UI",
      "Tailwind CSS"
    ],
    features: [
      "Organization Workspaces: Multi-tenant architecture using Clerk for team and organizational management",
      "Interactive Boards: Drag-and-drop lists and cards powered by @hello-pangea/dnd for seamless task movement",
      "Unsplash Integration: Dynamic board backgrounds utilizing the Unsplash API for custom aesthetics",
      "Activity Audit Log: Real-time history tracking for every database operation (Create, Update, Delete)",
      "Relational Storage: Optimized PostgreSQL performance using Neon Serverless Database",
      "Advanced UI: Responsive and accessible task cards and modals built with ShadCN UI"
    ],
    achievements: [
      "Implemented a comprehensive Activity Log system that tracks user actions across the entire workspace for accountability",
      "Optimized drag-and-drop performance for large datasets by handling optimistic UI updates",
      "Architected a complex database schema in Neon DB to support nested lists, cards, and organizational relationships",
      "Mastered the integration of third-party APIs to handle dynamic assets and real-time organizational switching"
    ]
  },
  {
    id: 5,
    title: "Spotify 2.0: Personal Music Hub",
    slug: "spotify-clone",
    problem:
      "Spotify 2.0 explores what a personal music hub needs: uploading and organising your own songs, and a responsive player with seek controls and persistent playback.",
    description: "A high-fidelity music streaming clone featuring local library management and a sleek, interactive audio player interface.",
    role: "Full Stack Developer",
    image: "/images/projects/spotify.png",
    gitUrl: "https://github.com/M-SuhaibGM/Spotify-Clone.git",
    previewUrl: "/",
    tech: ["Next.js", "Prisma", "MySQL", "React", "Tailwind CSS"],
    features: [
      "Dynamic Audio Player: Fully functional play/pause and seek controls with persistent playback",
      "Library Management: Ability for users to upload and manage their personal song collections",
      "Responsive Glassmorphism UI: High-end aesthetic inspired by the modern Spotify desktop app",
      "Relational Data: Structured MySQL schema for users, songs, and artist relationships"
    ],
    achievements: [
      "Optimized audio loading states to ensure zero-latency playback transitions",
      "Mastered the Prisma ORM for complex data fetching and song categorization",
      "Implemented custom CSS animations for smooth UI transitions between views"
    ]
  },

  {
    id: 6, // or appropriate number based on your projects array
    title: "AI-Powered Presentation Generator",
    slug: "ai-presentation-generator",
    problem:
      "Turning rough notes into a presentation is slow manual work, and an LLM call can take 10-15 seconds, longer than a request can safely wait. This project converts prompts and meeting notes into structured slide decks using background jobs and validated LLM output.",
    description: "An intelligent presentation generator that converts complex text prompts and meeting notes into fully structured slide decks in seconds using event-driven architecture and LLM orchestration.",
    role: "Full Stack Developer & System Architect",
    image: "/images/projects/ppt-to-text.jpg", // Update with your image path
    gitUrl: "https://github.com/M-SuhaibGM/text-to-ppt.git", // Update with actual URL
    previewUrl: "", // Update with live demo URL
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Prisma ORM",
      "PostgreSQL",
      "TanStack Query",
      "Inngest",
      "Vercel AI SDK",
      "Groq AI Cloud",
      "Zod"
    ],
    features: [
      "AI-Powered Generation: Converts text prompts and meeting notes into professional slide decks using Llama 3.3-70B model",
      "Event-Driven Architecture: Asynchronous background processing with Inngest serverless step functions for reliable 10-15 second generation",
      "Zero-Latency Layout: Server Components pre-fetch initial state with TanStack Query client seeding for instant UI feedback",
      "Smart Polling System: Optimized 3-second interval polling with seamless state transitions from GENERATING to COMPLETE",
      "JSON Validation Pipeline: Custom sanitization and Zod validation to handle non-deterministic LLM outputs",
      "Polymorphic Server Actions: Unified endpoint handling both initial generation and status polling requests"
    ],
    achievements: [
      "Engineered a production-grade event-driven architecture handling 10-15 second asynchronous LLM processing without HTTP timeout issues",
      "Implemented sophisticated TanStack Query polling with optimistic UI updates for seamless user experience during long-running operations",
      "Developed a robust prompt engineering and sanitization pipeline to reliably extract valid JSON from non-deterministic LLM responses",
      "Designed a scalable schema with Prisma ORM to manage generation jobs, status tracking, and error handling across distributed systems"
    ],
    challenges: [
      {
        challenge: "Non-deterministic LLM outputs",
        solution: "Combined the Vercel AI SDK's json_object mode with custom regex sanitization for markdown stripping.",
      },
      {
        challenge: "HTTP timeouts on long LLM calls",
        solution: "Moved the work to Inngest background workers for reliable long-running processing.",
      },
      {
        challenge: "Layout shift while generating",
        solution: "Pre-seeded TanStack Query with server-fetched initial data and polling updates.",
      },
      {
        challenge: "Prompt parsing edge cases",
        solution: "Handled edge cases in prompt parsing and output validation to keep the slide structure consistent across varied inputs.",
      },
    ]
  },

];
