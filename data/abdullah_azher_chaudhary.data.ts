export type Link = {
  label: string;
  url: string;
};

export type Experience = {
  title: string;
  organization: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string;
  skills: string[];
};

export type Education = {
  degree: string;
  institution: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string;
  achievements: string[];
  cgpa?: string;
};

export type ResearchHighlight = {
  title: string;
  area: string;
  summary: string;
  tags: string[];
};

export type Project = {
  id: number;
  title: string;
  description: string;
  category: "AI" | "Full-Stack" | "Systems" | "Security" | "Tools";
  featured?: boolean;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
};

export type SkillGroup = {
  name: string;
  items: string[];
};

export type AwardOrCertification = {
  title: string;
  issuer: string;
  date: string;
};

export const abdullahAzherChaudhary = {
  identity: {
    fullName: "Abdullah Azher Chaudhary",
    headline: "AI & Full-Stack Software Engineer · M.Phil CS Scholar",
    shortTitle: "AI & Full-Stack Engineer",
    summary:
      "M.Phil Computer Science scholar at PUCIT and UET Lahore CS graduate specializing in Generative AI, Computer Vision, and full-stack web engineering. Focused on building fast, privacy-first AI applications and scalable production systems.",
    portrait: "/portrait.png",
  },

  contact: {
    location: "Lahore, Punjab, Pakistan",
    phone: "+92 327 4534352",
    email: "abdullahazherch@gmail.com",
    website: "https://abdullahch.vercel.app",
    links: [
      {
        label: "GitHub",
        url: "https://github.com/ABDULLAHAZHERCH",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/in/abdullah-azher-chaudhary-a94976260",
      },
      {
        label: "Linktree",
        url: "https://linktr.ee/abdullahazherchaudhary",
      },
    ] satisfies Link[],
  },

  experience: [
    {
      title: "Teaching Assistant — Web Technologies",
      organization: "PUCIT, University of the Punjab",
      location: "Lahore, Pakistan · On-site",
      startDate: "2026-09",
      endDate: "Present",
      description:
        "Instructing 100+ undergraduate students in 5th-semester Web Technologies lectures and labs covering HTML, CSS, JavaScript, PHP, Apache, Linux, and Django.",
      skills: ["Django", "PHP", "JavaScript", "Linux", "Apache", "Mentorship"],
    },
    {
      title: "Freelance Software & AI Engineer",
      organization: "Independent / Fiverr",
      location: "Lahore, Pakistan · Remote",
      startDate: "2025-11",
      endDate: "Present",
      description:
        "Building custom AI/ML models, conversational chatbots, voice agents, full-stack web applications, Python APIs, and desktop automation tools for international clients.",
      skills: ["Python", "Next.js", "FastAPI", "LLMs", "Full-Stack"],
    },
    {
      title: "Management Lead",
      organization: "Google Developer Groups On Campus — UET Lahore",
      location: "Lahore, Pakistan · Hybrid",
      startDate: "2024-12",
      endDate: "2025-05",
      description:
        "Led cross-functional teams to plan and execute technical workshops, hackathons, and speaker sessions while managing logistics and industry partnerships.",
      skills: ["Leadership", "Team Management", "Event Strategy", "Community"],
    },
    {
      title: "Executive Member",
      organization: "Microsoft Learn Student Ambassadors (MLSA) — UET Lahore",
      location: "Lahore, Pakistan · Hybrid",
      startDate: "2024-12",
      endDate: "2025-04",
      description:
        "Coordinated technical sessions, developer workshops, and campus tech initiatives alongside student ambassadors.",
      skills: ["Event Coordination", "Team Collaboration", "Community"],
    },
    {
      title: "Generative AI Intern",
      organization: "Xavor Corporation",
      location: "Lahore, Pakistan · Hybrid",
      startDate: "2024-06",
      endDate: "2024-08",
      description:
        "Developed LLM-driven healthcare applications and an empathetic NLP companion chatbot for elderly users, collaborating with engineering teams on real-world AI integration.",
      skills: ["Generative AI", "LLMs", "NLP", "Python", "Healthcare AI"],
    },
    {
      title: "Teaching Assistant — PF & OOP",
      organization: "University of Engineering and Technology (UET), Lahore",
      location: "Lahore, Pakistan · On-site",
      startDate: "2023-08",
      endDate: "2024-05",
      description:
        "Led tutorials and debugging labs for Programming Fundamentals and Object-Oriented Programming across a cohort of 60+ undergraduate students.",
      skills: ["C++", "Python", "OOP", "Debugging", "Mentorship"],
    },
  ] satisfies Experience[],

  education: [
    {
      degree: "M.Phil in Computer Science",
      institution: "PUCIT, University of the Punjab",
      location: "Lahore, Pakistan",
      startDate: "2026-09",
      endDate: "Present",
      description:
        "Graduate research specializing in Artificial Intelligence, Computer Vision, and Full-Stack Systems.",
      achievements: [
        "Teaching Assistant for Web Technologies (100+ students)",
        "Researching privacy-preserving decentralized federated learning over wireless networks",
      ],
    },
    {
      degree: "BS in Computer Science",
      institution: "University of Engineering and Technology (UET), Lahore",
      location: "Lahore, Pakistan",
      startDate: "2022-11",
      endDate: "2026-06",
      cgpa: "3.50",
      description:
        "Focused on Artificial Intelligence, Software Engineering, Data Science, and Computer Networks.",
      achievements: [
        "Lead TA for Programming Fundamentals & OOP",
        "Management Lead at GDG On Campus UET & Executive Member at MLSA",
        "Showcased GYMI AI Fitness Coach at UET Final-Year Project Exhibition",
      ],
    },
  ] satisfies Education[],

  research: [
    {
      title: "Resource-Constrained Decentralized Federated Learning",
      area: "Privacy-Preserving AI & Wireless Networks",
      summary:
        "Investigating communication-efficient, privacy-preserving optimization strategies for decentralized federated learning on resource-constrained wireless edge devices.",
      tags: ["Federated Learning", "Edge AI", "Wireless Networks", "Privacy"],
    },
    {
      title: "On-Device Real-Time Pose Estimation",
      area: "Computer Vision & Biomechanics",
      summary:
        "Combining MediaPipe landmarks with Kalman filtering and browser-native execution for low-latency exercise and yoga form correction without streaming video to the cloud.",
      tags: ["Computer Vision", "MediaPipe", "Kalman Filtering", "On-Device AI"],
    },
  ] satisfies ResearchHighlight[],

  projects: [
    {
      id: 1,
      title: "GYMI — AI Fitness Coach",
      description:
        "Real-time AI fitness coaching PWA with live pose estimation, biomechanical form correction, and macro tracking, showcased at the UET Lahore FYP exhibition.",
      category: "AI",
      featured: true,
      tags: ["Next.js", "FastAPI", "MediaPipe", "OpenCV", "Kalman Filter"],
      liveUrl: "https://gymii.vercel.app",
    },
    {
      id: 2,
      title: "ZenFlow AI",
      description:
        "Privacy-first, on-device AI yoga coach that delivers real-time audio form corrections while keeping video entirely on the user's device. Top 300 National Finalist (16,000+ teams) at Pakistan's Largest AI Hackathon.",
      category: "AI",
      featured: true,
      tags: ["On-Device AI", "Computer Vision", "Next.js", "Web Audio"],
      liveUrl: "https://web-kappa-liard.vercel.app",
    },
    {
      id: 3,
      title: "Receptrix",
      description:
        "AI-powered virtual receptionist and automated appointment-scheduling platform with calendar synchronization and inquiry handling.",
      category: "AI",
      featured: true,
      tags: ["Next.js", "TypeScript", "AI Agents", "Calendar Sync"],
      liveUrl: "https://receptrix.org",
    },
    {
      id: 4,
      title: "Rotodraft Suite",
      description:
        "Automated B-roll collection engine that parses voiceover scripts via an LLM and fetches matching royalty-free HD clips from Pexels and Pixabay.",
      category: "Tools",
      featured: true,
      tags: ["FastAPI", "Streamlit", "LLMs", "Python"],
    },
    {
      id: 5,
      title: "Staff-Flow",
      description:
        "AI-driven workforce and shift management platform for schedule optimization, availability tracking, and conflict resolution.",
      category: "Full-Stack",
      tags: ["Next.js", "Node.js", "MongoDB", "AI Scheduling"],
      githubUrl: "https://github.com/ABDULLAHAZHERCH/Staff-Flow",
      liveUrl: "https://v0-staff-flowmain-2i.vercel.app/",
    },
    {
      id: 6,
      title: "BitPort Marketplace",
      description:
        "Full-featured digital goods marketplace for creators to sell templates, code, and PDFs with Supabase backend and Stripe payments.",
      category: "Full-Stack",
      tags: ["React", "TypeScript", "Supabase", "Stripe"],
      githubUrl: "https://github.com/ABDULLAHAZHERCH/bitport",
      liveUrl: "https://bitportstore.vercel.app/",
    },
    {
      id: 7,
      title: "University Learning Management System (ULMS)",
      description:
        "Full-stack university LMS featuring role-based access control for students, faculty, and administrators.",
      category: "Full-Stack",
      tags: ["Next.js", "Node.js", "MongoDB", "Tailwind CSS"],
      githubUrl: "https://github.com/ABDULLAHAZHERCH/ULMS_Client",
      liveUrl: "https://ulms-client.vercel.app/",
    },
    {
      id: 8,
      title: "Slide Architect",
      description:
        "Prompt-to-deck AI presentation builder powered by Google Gemini with canvas editing and PNG, PDF, and PPTX export.",
      category: "AI",
      tags: ["React", "TypeScript", "Gemini API", "Canvas"],
      githubUrl: "https://github.com/ABDULLAHAZHERCH/SlideArchitect",
    },
    {
      id: 9,
      title: "Zero-Trust MNIST Classifier",
      description:
        "Flask ML web service applying Zero Trust Architecture, identity verification, microsegmentation, and RBAC to digit classification.",
      category: "Security",
      tags: ["Python", "Flask", "Zero Trust", "OpenCV", "ML"],
      githubUrl:
        "https://github.com/ABDULLAHAZHERCH/Zero-Trust-Architecture-MNIST-Classifier",
    },
    {
      id: 10,
      title: "Mini Operating System",
      description:
        "Simplified operating system written in C implementing command execution, process scheduling, and memory management.",
      category: "Systems",
      tags: ["C", "OS Internals", "Scheduling", "Memory Management"],
      githubUrl: "https://github.com/ABDULLAHAZHERCH/Mini-OS",
    },
  ] satisfies Project[],

  skills: [
    {
      name: "AI / ML & Computer Vision",
      items: [
        "Python",
        "TensorFlow",
        "Scikit-learn",
        "OpenCV",
        "MediaPipe",
        "LangChain",
        "LLMs & NLP",
      ],
    },
    {
      name: "Frontend & Full-Stack",
      items: [
        "Next.js",
        "React",
        "TypeScript",
        "JavaScript",
        "Tailwind CSS",
        "Framer Motion",
        "Node.js",
        "Express.js",
        "FastAPI",
        "Django",
        "Flask",
        "PHP",
      ],
    },
    {
      name: "Databases & Infrastructure",
      items: [
        "PostgreSQL",
        "MongoDB",
        "MySQL",
        "MSSQL",
        "Supabase",
        "Docker",
        "Linux",
        "Git",
        "Vercel",
      ],
    },
    {
      name: "Systems & Languages",
      items: ["C++", "C#", "C", "Java", "SQL", "Zero Trust Security", "REST APIs"],
    },
  ] satisfies SkillGroup[],

  certificationsAndAwards: [
    {
      title: "Top 300 National Finalist — Pakistan's Largest AI Hackathon (ZenFlow AI)",
      issuer: "Alibaba Cloud / UCP Lahore",
      date: "2026",
    },
    {
      title: "Google AI Essentials Specialization",
      issuer: "Coursera",
      date: "2025",
    },
    {
      title: "Google Project Management Specialization",
      issuer: "Coursera",
      date: "2025",
    },
    {
      title: "Google Business Intelligence Specialization",
      issuer: "Coursera",
      date: "2025",
    },
    {
      title: "Star Performer Award",
      issuer: "University of Engineering and Technology, Lahore",
      date: "2023",
    },
  ] satisfies AwardOrCertification[],
} as const;

export default abdullahAzherChaudhary;