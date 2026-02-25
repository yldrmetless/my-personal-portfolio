
import { Github, Linkedin, Mail, FileText } from "lucide-react";

export const navLinks = [
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Expertise", href: "#expertise" },
    { name: "Projects", href: "#projects" },
];

export const heroContent = {
    headline: "Senior Software Engineer",
    subheadline:
        "Architecting scalable systems and high-performance technical solutions with a focus on seamless user experiences and robust backend infrastructure.",
    ctaText: "Download CV",
    ctaLink: "/MetehanYILDIRIM CVEnglish.pdf",
};

export const aboutContent = {
    stats: [
        { value: "4+", label: "Years Experience" },
        { value: "20+", label: "System Deployments" },
    ],
    description:
        "I specialize in building high-performance web applications and scalable backend systems. With a strong foundation in both frontend and backend technologies, I bridge the gap between complex engineering and intuitive user interfaces.",
};

export const skills = {
    Backend: ["Django Rest Framework", "Redis", "PostgreSQL", "Python"],
    Frontend: ["Next.js", "TypeScript"],
    Intelligence: ["OpenAI API", "Claude API", "Vector DB"],
    Cloud: ["AWS", "Vercel"],
    DevOps: ["GitHub Actions", "CI/CD", "Docker"],
};

export const projects = [
    {
        title: "DocuMind AI App",
        description: "An end-to-end AI platform powered by Django, Next.js, and LLM integration for complex PDF analysis, automated summarization, and context-aware intelligent Q&A.",
        tags: ["Django", "Next.js", "OpenAI", "Vector DB", "Redis"],
        image: "/projects/pdfanalysis.png",
        link: "https://pdf-analysis-frontend.vercel.app/",
        github: "https://github.com/yldrmetless/DocuMindAIApp",
    },
    {
        title: "Logic Check AI APP",
        description: "A specialized service platform for pet grooming, featuring a modern user interface, intuitive appointment discovery, and a mobile-optimized experience tailored for pet owners.",
        tags: ["Django", "Groq AI", "Tavily AI", "Next.js", "Typescript"],
        image: "/projects/logiccheckai.png",
        link: "https://logic-check-ai-frontend.vercel.app/",
        github: "https://github.com/yldrmetless/LogicCheckAIAPP",
    },
    {
        title: "Morfoni Furniture",
        description: "A high-performance e-commerce and furniture catalog platform featuring a seamless user experience, dynamic product management, and a robust backend architecture for scalable retail operations.",
        tags: ["Django", "Next.js", "PostgreSQL", "Typescript"],
        image: "/projects/morfoni.png", // Placeholder
        link: "https://morfoni.com/",
    },
];

export const experience = [
    {
        company: "ViziM Agency",
        role: "Co-Founder & Full-stack Developer",
        period: "2026 - Present",
        description: "Co-founding and leading the technical development of a digital agency. Architecting end-to-end web solutions using Next.js, TypeScript, and Django REST Framework. Focused on delivering high-performance SaaS products, custom AI integrations, and scalable cloud architectures while managing client relations and project roadmaps.",
    },
    {
        company: "40AYAKCOM",
        role: "Backend Developer",
        period: "2024 - 2026",
        description: "Engineered mission-critical SaaS and TMS modules for large-scale logistics, managing 35,000+ monthly shipments. Specialized in architecting complex Django REST APIs that reduced manual processing by 40% and improved data consistency by 50% through optimized PostgreSQL modeling and Redis caching. Expert in streamlining end-to-end workflows by integrating SAP TM and Excel data into high-availability backend architectures.",
    },
    {
        company: "Freelance / Self-Employed",
        role: "Full-Stack Developer",
        period: "2023 - Present",
        description: "Architected and delivered end-to-end web solutions using Django REST Framework and Next.js with TypeScript. Specialized in building high-performance APIs and modern UIs, integrating LLM-based tools, NumPy, and Pandas to accelerate data processing and development workflows. Managed full project lifecycles, from initial client needs analysis and PostgreSQL data modeling to technical documentation and final delivery.",
    },
];

export const socialLinks = [
    { icon: Github, href: "https://github.com/yldrmetless", label: "GitHub" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/metehan-y%C4%B1ld%C4%B1r%C4%B1m-54aa5219a/", label: "LinkedIn" },
    { icon: "/medium.png", href: "https://medium.com/@metehan480", label: "Medium", isCustom: true }, // isCustom flag'i ekledik
    { icon: Mail, href: "mailto:metehan480@gmail.com", label: "Email" },
    { icon: FileText, href: "/MetehanYILDIRIM CVEnglish.pdf", label: "Resume" },
];