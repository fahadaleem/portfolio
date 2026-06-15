export const site = {
  name: "M.FahadAleem",
  tagline: "Senior software engineer · React, Next.js, TypeScript",
  scanLine: ["Karachi, PK", "AI / LLM", "Open to remote"],
  title: "I build AI-native products and the interfaces that make them usable.",
  summary:
    "Senior software engineer building frontend-leaning full-stack products — where clean UI meets real AI integration.",
  email: "faleem396@gmail.com",
  footerCta: "Let's build something —",
  resumePath: "/resume.pdf",
  copyright: `© ${new Date().getFullYear()} Muhammad Fahad Aleem. All rights reserved.`,
} as const;

export const navLinks = [
  { label: "Experience", href: "#experience" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Education", href: "#education" },
] as const;

export const socialLinks = [
  { label: "GitHub", href: "https://github.com/fahadaleem" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/muhammad-fahad-aleem/",
  },
] as const;

export const testimonials = [
  {
    quote:
      "Have hired and directly managed Fahad at Securiti.ai and it was a good memorable time with him. He always offloaded work for me whenever I asked in tough workload situations. A good technical mind and a gold medalist from his University. Wishing him more success in future endeavors.",
    author: "Abdul Wahab",
    role: "Full stack engineer · Nexora",
    initials: "AW",
  },
  {
    quote:
      "Fahad is a brilliant full-stack developer with deep expertise in React, Vue, and Node.js. During our time at Indus Valley Labs, he consistently delivered high-quality solutions and was always proactive in solving challenges. He's reliable, innovative, and a true team player. Any team would be lucky to have him.",
    author: "Muhammad Madni",
    role: "Senior software engineer · Indus Valley Labs (PVT) LTD.",
    initials: "MM",
  },
] as const;

export const projects = [
  {
    title: "Loopkit",
    href: "https://loopkit.vercel.app/",
    description:
      "AI interview-prep platform — async job pipeline with live status, per-user rate limiting, and Gemini-to-Groq LLM fallback.",
    role: "Solo · full-stack",
    tags: ["BullMQ", "Redis", "Gemini", "MongoDB"],
  },
  {
    title: "LoadMe",
    href: "https://loadmeboard.com/",
    description:
      "AI-powered freight TMS at loadmeboard.com — lead frontend on onboarding, Persona KYB/KYC, and the full load-to-invoice lifecycle.",
    role: "Lead frontend · client project",
    tags: ["Next.js", "React", "TypeScript"],
  },
] as const;

export const experience = [
  {
    period: "Jan 2026 — present",
    startDate: "2026-01",
    endDate: null,
    role: "Senior software engineer",
    company: "LoadMe via Rebiz",
    description:
      "Designed and built from scratch a B2B freight marketplace platform that connects Shippers and Carriers directly, eliminating traditional brokers. Lead frontend on an AI-powered freight TMS in Next.js and TypeScript, from multi-step onboarding and Persona KYB/KYC through load posting to invoice settlement.",
  },
  {
    period: "Apr 2022 — Dec 2025",
    startDate: "2022-04",
    endDate: "2025-12",
    role: "Software development engineer",
    company: "Securiti.ai",
    description:
      "Built new features and a reusable Vue.js component library, improving maintainability and UX across the data-privacy platform.",
  },
  {
    period: "Dec 2021 — Mar 2022",
    startDate: "2021-12",
    endDate: "2022-03",
    role: "Software engineer",
    company: "Indus Valley Labs",
    description:
      "Developed reusable React and TypeScript components and optimized e-commerce storefronts for performance and scale.",
  },
] as const;

export const about = {
  paragraphs: [
    "I'm Fahad, a frontend and full-stack developer passionate about building scalable, intuitive, and reliable web applications.",
    "With over 4 years of experience, I started my journey focused on creating clean and engaging frontend experiences and gradually expanded into full-stack development by working across the entire product lifecycle. I've built scalable component libraries at Securiti.ai, a Silicon Valley-based company, and currently work on a freight logistics platform where I transform complex business processes like invoicing, proof of delivery, and carrier management into smooth, efficient user experiences.",
    "My core strength lies in frontend engineering with React, Next.js, TypeScript, and modern UI technologies, but I also enjoy working on backend systems using Node.js, APIs, databases, and cloud integrations. I focus on building applications that are maintainable, performant, and designed with real users in mind.",
    "Over time, I became interested in AI-driven products and how intelligent features can enhance user experiences. This led me to build Loopkit, an interview preparation platform that uses AI to analyze resumes and job descriptions and generate personalized preparation plans.",
    "I enjoy working at the intersection of great frontend experiences and solid backend architecture, creating products that are not only technically strong but also simple, useful, and enjoyable to use.",
  ],
  skills: [
    "React",
    "Next.js",
    "Vue.js",
    "TypeScript",
    "Node.js",
    "Redis",
    "MongoDB",
    "Firebase",
    "LLM integration",
    "Tailwind CSS",
  ],
} as const;

export const education = [
  {
    period: "2018 — 2021",
    degree: "Bachelor of Science in Computer Science (BSCS)",
    institution: "University of Karachi",
    highlight: "Gold Medal · CGPA 3.7 · First Position",
    description: "",
  },
] as const;
