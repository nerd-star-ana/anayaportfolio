export type DoorCategory = {
  slug: string;
  index: number;
  /** Tailwind-friendly hex used for the door paint + accents */
  color: string;
  /** rgb triplet for inline styles / glows */
  rgb: string;
  name: string;
  short: string;
  strapline: string;
  heading: string;
  intro: string;
  checklist: string[];
};

export const DOORS: DoorCategory[] = [
  {
    slug: "web-development",
    index: 0,
    color: "#2B44D6",
    rgb: "43 68 214",
    name: "Web Development",
    short: "Web Dev",
    strapline: "FROM FIRST SKETCH TO LAUNCH",
    heading: "Web Development",
    intro:
      "Responsive, modern, user-focused builds — from community platforms and dashboards to full business and ecommerce websites.",
    checklist: [
      "Responsive websites",
      "React & Next.js builds",
      "UI/UX design",
      "Dashboards & platforms",
      "Business & ecommerce sites",
    ],
  },
  {
    slug: "graphic-design",
    index: 1,
    color: "#9676EB",
    rgb: "150 118 235",
    name: "Graphic Design",
    short: "Design",
    strapline: "BRANDS PEOPLE REMEMBER",
    heading: "Graphic Design",
    intro:
      "Visual identity, social media design and promotional graphics that keep a brand consistent and impossible to ignore.",
    checklist: [
      "Brand identity",
      "Social media design",
      "Promotional graphics",
      "Photoshop & Canva work",
      "Marketing campaigns",
    ],
  },
  {
    slug: "mun-leadership",
    index: 2,
    color: "#2DBE8C",
    rgb: "45 190 140",
    name: "MUN & Leadership",
    short: "MUN",
    strapline: "ALL IS FAIR IN DEBATE AND DIPLOMACY",
    heading: "MUN & Leadership",
    intro:
      "Delegate training, conference organisation and public speaking — building award-winning delegations and running a society.",
    checklist: [
      "Delegate training & mentorship",
      "Conference organisation",
      "Public speaking",
      "Award-winning delegations",
      "Society operations & social media",
    ],
  },
  {
    slug: "advocacy-photography",
    index: 3,
    color: "#DB622B",
    rgb: "219 98 43",
    name: "Advocacy & Photography",
    short: "Advocacy",
    strapline: "EVERY VOICE MATTERS",
    heading: "Advocacy & Photography",
    intro:
      "Youth-led advocacy campaigns, research and writing, paired with portrait and event photography that tells a story.",
    checklist: [
      "Youth-led advocacy campaigns",
      "Research & writing",
      "Awareness design",
      "Portrait & event photography",
      "Visual storytelling",
    ],
  },
];

export type Project = {
  title: string;
  label: string;
  strapline: string;
  description: string;
  tags: string[];
  image?: string;
  privateDemo?: boolean;
};

export const PROJECTS: Record<string, Project[]> = {
  "web-development": [
    {
      title: "Twin Colony Community Platform",
      label: "WEB DEVELOPMENT",
      strapline: "A local directory and marketplace for a whole community.",
      description:
        "A community-focused web platform featuring skilled-person and professional directories alongside a local marketplace, designed to connect residents with services, opportunities, and one another.",
      tags: [
        "React",
        "Tailwind CSS",
        "JavaScript",
        "UI/UX Design",
        "Community Platform",
        "Marketplace",
      ],
      image: "https://anayaportfolio.vercel.app/images/amanat.png",
    },
    {
      title: "Scalefire.io",
      label: "AI SAAS & WEB DEVELOPMENT",
      strapline: "Intelligent pricing, advertising and margin analysis.",
      description:
        "An AI-powered ecommerce optimization platform designed to help online businesses improve profitability through intelligent pricing, advertising, traffic, conversion, and margin analysis.",
      tags: [
        "React",
        "Next.js",
        "Tailwind CSS",
        "AI SaaS",
        "Dashboard UI",
        "Data Visualization",
        "Ecommerce",
      ],
      privateDemo: true,
      image: "https://anayaportfolio.vercel.app/images/scalefire.png",
    },
    {
      title: "Store Engine",
      label: "HEADLESS CMS",
      strapline: "Content managed in one place, rendered anywhere.",
      description:
        "A headless content management and ecommerce platform that separates content management from the frontend, allowing structured data and products to be managed through a centralized backend.",
      tags: [
        "React",
        "Next.js",
        "Headless CMS",
        "JavaScript",
        "Ecommerce",
        "API Integration",
        "Dashboard UI",
      ],
      privateDemo: true,
      image: "https://anayaportfolio.vercel.app/images/storeengine.png",
    },
    {
      title: "MSEC – Renewables First",
      label: "EDUCATION & WEB DEVELOPMENT",
      strapline: "An education platform for energy transition and climate.",
      description:
        "A digital platform developed for the Margalla School on Energy & Climate, supporting an educational and professional development program focused on energy transition, climate, leadership, and practical learning.",
      tags: [
        "Web Development",
        "UI/UX Design",
        "Education Platform",
        "Responsive Design",
        "Forms",
        "User Management",
      ],
      privateDemo: true,
      image: "https://anayaportfolio.vercel.app/images/msec.png",
    },
    {
      title: "ST EAGLE",
      label: "INDUSTRIAL & B2B WEB DEVELOPMENT",
      strapline: "A corporate site for an industrial manufacturer.",
      description:
        "A modern corporate website for an industrial manufacturing business, designed to present its products, capabilities, and services through a professional B2B-focused digital experience.",
      tags: [
        "Web Development",
        "UI/UX Design",
        "B2B",
        "Responsive Design",
        "Corporate Website",
      ],
      image: "https://anayaportfolio.vercel.app/images/st.png",
    },
    {
      title: "Web Development Portfolio",
      label: "WEB DEVELOPMENT",
      strapline: "Responsive, business-focused web applications.",
      description:
        "A collection of responsive and business-focused web applications showcasing modern UI/UX, frontend development, and real-world digital solutions.",
      tags: [
        "React",
        "Tailwind CSS",
        "JavaScript",
        "Responsive Design",
        "UI/UX",
      ],
    },
    {
      title: "Physics With Asim",
      label: "WEB DEVELOPMENT",
      strapline: "A clean home for physics resources and courses.",
      description:
        "Designed and developed a modern educational website for Physics With Asim, focused on presenting physics resources, courses, and educational content through a clean and responsive interface.",
      tags: [
        "React",
        "Tailwind CSS",
        "JavaScript",
        "UI/UX Design",
        "Responsive Design",
      ],
      image: "https://anayaportfolio.vercel.app/images/physics.png",
    },
  ],
  "graphic-design": [
    {
      title: "BookStork Branding",
      label: "GRAPHIC DESIGN",
      strapline: "Identity and promotion for a reading platform.",
      description:
        "Designed visual identity and promotional graphics for BookStork reading platform, including social media content and promotional materials.",
      tags: ["Photoshop", "Canva", "Branding", "Social Media Design"],
      image: "https://anayaportfolio.vercel.app/images/book.jpg",
    },
    {
      title: "Fashion Brand Graphics",
      label: "SOCIAL MEDIA DESIGN",
      strapline: "Campaign graphics for a fashion brand.",
      description:
        "Created promotional and marketing graphics for LoveMyStyle fashion brand, maintaining brand consistency across digital platforms.",
      tags: ["Canva", "Photoshop", "Branding", "Marketing Design"],
      image: "https://anayaportfolio.vercel.app/images/fashion.jpg",
    },
  ],
  "mun-leadership": [
    {
      title: "APSIS MUN Society Leadership",
      label: "LEADERSHIP & PUBLIC SPEAKING",
      strapline: "Coaching delegates, running a society.",
      description:
        "Serving as a Director at APSIS MUN Society, mentoring delegates, conducting training sessions, managing social media, and helping students develop public speaking, diplomacy, and research skills.",
      tags: [
        "Leadership",
        "Public Speaking",
        "Delegate Training",
        "Social Media Management",
        "Mentorship",
      ],
      image: "https://anayaportfolio.vercel.app/images/ams.jpg",
    },
  ],
  "advocacy-photography": [
    {
      title: "Male Harassment Awareness Initiative",
      label: "ADVOCACY & DESIGN",
      strapline: "Research-based awareness, design and campaigns.",
      description:
        "A research-based advocacy initiative addressing male harassment through writing, graphic design, and public awareness campaigns.",
      tags: ["Research", "Graphic Design", "Writing", "Advocacy"],
      image: "https://anayaportfolio.vercel.app/images/mha.jpg",
    },
    {
      title: "Photography Portfolio",
      label: "PHOTOGRAPHY & VISUAL ARTS",
      strapline: "Landscapes, architecture and everyday moments.",
      description:
        "A curated collection of photographs capturing landscapes, architecture, nature, and everyday moments, showcasing composition, lighting, and visual storytelling.",
      tags: [
        "Photography",
        "Composition",
        "Photo Editing",
        "Visual Storytelling",
      ],
      image: "https://anayaportfolio.vercel.app/images/nature.png",
    },
  ],
};

export const MUN_STATS = [
  { value: 5, suffix: "", label: "MUNs" },
  { value: 2, suffix: "", label: "Best Delegate" },
  { value: 1, suffix: "", label: "High Commendation" },
  { value: 2, suffix: "", label: "Special Mention" },
];

export const ABOUT_STATS = [
  { value: 4, suffix: "+", label: "Major MUN Awards" },
  { value: 1, suffix: "", label: "Founder & Director" },
  { value: 3, suffix: "+", label: "Web Projects" },
  { value: 1, suffix: "", label: "Advocacy & Tech" },
];

export const SUBJECTS = [
  "Maths",
  "Physics",
  "Further Maths",
  "Computer Science",
  "Sociology",
  "Global Perspectives",
];

export type StoryEntry = {
  year: string;
  range: string;
  role: string;
  org: string;
  description: string;
  achievements: string[];
};

export const STORY: StoryEntry[] = [
  {
    year: "2026",
    range: "2025 — Present",
    role: "Founder & Executive Director",
    org: "Male Harassment Awareness Initiative (MHA)",
    description:
      "Founded a youth-led advocacy initiative dedicated to raising awareness about male harassment through research, public education, graphic design, and digital campaigns; leading strategic planning while preparing the initiative for TEDx Youth and future community outreach.",
    achievements: [
      "Founded the initiative",
      "Designed awareness campaigns",
      "Published research articles",
      "Built the initiative website",
    ],
  },
  {
    year: "2025",
    range: "2024 — Present",
    role: "Director",
    org: "APSIS MUN Society",
    description:
      "Lead delegate training sessions, mentor new and experienced delegates, manage society operations, oversee social media, and contribute to conference planning. Several delegates I mentored have earned Best Delegate and other awards.",
    achievements: [
      "Delegate coaching",
      "Conference organization",
      "Social media management",
      "Award-winning delegate mentorship",
    ],
  },
  {
    year: "2023",
    range: "2023 — Present",
    role: "Freelance Web Developer",
    org: "Self-Employed",
    description:
      "Design and develop websites for clients, creating responsive, modern, and user-focused digital experiences; worked with businesses on branding, UI/UX, and complete website development.",
    achievements: [
      "Client projects since 2023",
      "Responsive web development",
      "UI/UX design",
      "Business websites",
    ],
  },
  {
    year: "2023",
    range: "2023 — 2024",
    role: "Social Media Manager",
    org: "Creative & Brand Management",
    description:
      "Manage social media content, branding strategies, and digital campaigns for organizations and businesses, creating engaging visuals while maintaining a consistent brand identity.",
    achievements: [
      "Content strategy",
      "Brand identity",
      "Graphic design",
      "Audience engagement",
    ],
  },
  {
    year: "2022",
    range: "2022 — 2023",
    role: "Captain",
    org: "School Basketball Team",
    description:
      "Lead the school basketball team by organizing practices, motivating teammates, and maintaining teamwork during competitions while balancing academics and extracurricular commitments.",
    achievements: [
      "Team leadership",
      "Practice coordination",
      "Competitive tournaments",
      "Mentored younger players",
    ],
  },
  {
    year: "2021",
    range: "2021 — Present",
    role: "Photographer",
    org: "Independent Photography",
    description:
      "Capture portraits, landscapes, architecture, and event photography with a focus on composition, storytelling, and visual aesthetics.",
    achievements: [
      "Photography portfolio",
      "Photo editing",
      "Creative composition",
      "Visual storytelling",
    ],
  },
];

export const SKILL_GROUPS = [
  {
    title: "Technical",
    accent: "royal" as const,
    items: [
      "HTML & CSS",
      "JavaScript",
      "React",
      "Responsive Design",
      "WordPress",
      "UI/UX",
    ],
  },
  {
    title: "Creative",
    accent: "lavender" as const,
    items: [
      "Photoshop",
      "Illustrator",
      "Canva",
      "Branding",
      "Graphic Design",
      "Social Media Design",
    ],
  },
  {
    title: "Leadership",
    accent: "mint" as const,
    items: [
      "Public Speaking",
      "Negotiation",
      "Team Coordination",
      "Decision Making",
      "Project Management",
      "Conflict Resolution",
    ],
  },
  {
    title: "Expertise",
    accent: "burnt" as const,
    items: [
      "Research & Analysis",
      "Documentation",
      "Critical Thinking",
      "Event Management",
      "Sports Leadership",
      "Advocacy",
    ],
  },
  {
    title: "Areas of Interest",
    accent: "gold" as const,
    items: [
      "Leadership",
      "Public Speaking",
      "Model United Nations",
      "Web Development",
      "UI/UX Design",
      "Graphic Design",
      "Youth Advocacy",
      "Social Media",
      "Entrepreneurship",
      "Basketball",
    ],
  },
];

export const EMAIL = "anayawais@gmail.com";

export const NAV_LINKS = [
  { label: "Home", href: "/", kind: "home" as const },
  { label: "Web Development", href: "/door/web-development", slug: "web-development" },
  { label: "Graphic Design", href: "/door/graphic-design", slug: "graphic-design" },
  { label: "MUN & Leadership", href: "/door/mun-leadership", slug: "mun-leadership" },
  { label: "Advocacy", href: "/door/advocacy-photography", slug: "advocacy-photography" },
  { label: "My Story", href: "/#story", kind: "story" as const },
  { label: "Contact", href: "/#contact", kind: "contact" as const },
];
