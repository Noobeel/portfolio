import type { ReactNode } from "react";
import { siGmail, siGithub } from "simple-icons";

const brandMark = (path: string) => (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current">
        <path d={path} />
    </svg>
);

interface NavLink {
    [key: string]: string;
}

interface Social {
    name: string;
    url: string;
    icon: ReactNode;
}

interface Project {
    title: string;
    description: string;
    image: string;
    github?: string;
    demo?: string;
}

export const navLinks: NavLink = {
    Home: "/",
    About: "/#about",
    Projects: "/#projects",
    Contact: "/#contact",
    Résumé: "/resume",
};

export const socials: Social[] = [
    {
        name: "Email",
        url: "mailto:nabeelasim0250@gmail.com",
        icon: brandMark(siGmail.path),
    },
    {
        name: "GitHub",
        url: "https://github.com/noobeel",
        icon: brandMark(siGithub.path),
    },
    {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/mnabeelasim/",
        icon: <i aria-hidden="true" className="devicon-linkedin-plain text-xl" />,
    },
];

export const projects: Project[] = [
    {
        title: "Portfolio Website",
        description: "A personal portfolio built with Next.js and TypeScript.",
        image: "/images/projects/portfolio.webp",
        github: "https://github.com/Noobeel/portfolio",
        demo: "https://nabeelasim.net",
    },
    {
        title: "Project Task Management Tool",
        description: "A Kanban task manager built with React, FastAPI, MongoDB, and Firebase.",
        image: "/images/projects/project-task-management-tool.webp",
        github: "https://github.com/Noobeel/University-Assignments/tree/master/Project%20Task%20Management%20Tool",
    },
    {
        title: "Document Search Engine",
        description: "A search engine for a 27 GB document corpus, using BM25, Word2Vec, and classification models.",
        image: "/images/projects/document-search-engine.webp",
        github: "https://github.com/Noobeel/University-Assignments/tree/master/Search%20Engine",
    },
    {
        title: "Cypress Web Application",
        description: "A Django and Google Maps app for residents to report local civic issues.",
        image: "/images/projects/cypress-web-application.webp",
        github: "https://github.com/Noobeel/University-Assignments/tree/master/Cypress%20Web%20App",
    },
];

export const skills: Record<string, string[]> = {
    Languages: ["Python", "JavaScript", "TypeScript", "HTML", "CSS", "MySQL", "PL/SQL", "MongoDB"],
    Frameworks: ["React", "Next.js", "Tailwind"],
    Tools: ["Visual Studio Code", "Git/GitHub", "Docker", "OpenAI Codex", "Claude Code"],
    Personal: ["Problem Solving", "Critical Thinking", "Communication", "Collaboration"],
};
