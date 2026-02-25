export interface Project {
    title: string;
    description: string;
    links: {
        live: string;
        caseStudy?: string;
        github?: string;
    };
    images: string[];
    tech: { name: string }[];
    type: "FULL-STACK" | "FRONTEND" | "BACKEND" | "DATA SCIENCE" | "OTHER"; // Constrained string type for safety
    featured?: boolean;
}

export const ALL_PROJECTS: Project[] = [
    // FULL-STACK
    {
        title: "DocuMind AI App",
        description: "An end-to-end AI platform powered by Django, Next.js, and LLM integration for complex PDF analysis, automated summarization, and context-aware intelligent Q&A.",
        links: { live: "https://pdf-analysis-frontend.vercel.app/", caseStudy: "#", github: "https://github.com/yldrmetless/DocuMindAIApp" },
        images: ["/projects/pdfanalysis.png"],
        tech: [{ name: "Python" }, { name: "OpenAI" }, { name: "Vector DB" }, { name: "Next.js" }],
        type: "FULL-STACK",
        featured: true,
    },
    {
        title: "Logic Check AI APP",
        description: "An end-to-end AI platform powered by Django, Next.js, and LLM integration for complex PDF analysis, automated summarization, and context-aware intelligent Q&A.",
        links: { live: "https://logic-check-ai-frontend.vercel.app/", caseStudy: "#", github: "https://github.com/yldrmetless/LogicCheckAIAPP" },
        images: ["/projects/logiccheckai.png"],
        tech: [{ name: "Python" }, { name: "Django" }, { name: "Groq AI" }, { name: "Tavily AI" }, { name: "Next.js" }, { name: "Typescript" }],
        type: "FULL-STACK",
        featured: true,
    },
    {
        title: "Morfoni Furniture",
        description: "A high-performance e-commerce and furniture catalog platform featuring a seamless user experience, dynamic product management, and a robust backend architecture for scalable retail operations.",
        links: { live: "https://morfoni.com/" },
        images: ["/projects/morfoni.png"],
        tech: [{ name: "Django" }, { name: "Next.js" }, { name: "PostgreSQL" }],
        type: "FULL-STACK",
        featured: true,
    },
    {
        title: "Keops Pet Salon",
        description: "A specialized service platform for pet grooming, featuring a modern user interface, intuitive appointment discovery, and a mobile-optimized experience tailored for pet owners.",
        links: { live: "https://www.keopspetkuafor.com/" },
        images: ["/projects/keopspet.png"],
        tech: [{ name: "Next.js" }, { name: "Typescript" }],
        type: "FRONTEND",
    },
    {
        title: "Ayse Sama",
        description: "Aesthetic, functional, and custom interior design solutions for luxury residential and commercial spaces.",
        links: { live: "https://aysesama.com.tr/" },
        images: ["/projects/aysesama.png"],
        tech: [{ name: "Next.js" }, { name: "Typescript" }, { name: "Django" }, { name: "PostgreSQL" }],
        type: "FULL-STACK",
    },
];
