"use client";

import Image from "next/image";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { projects } from "@/data/constants";

export default function Projects() {
    const [currentProjectIndex, setCurrentProjectIndex] = useState(0);
    const touchStartX = useRef<number | null>(null);
    const currentProject = projects[currentProjectIndex];

    const showProject = (index: number) => {
        setCurrentProjectIndex((index + projects.length) % projects.length);
    };

    return (
        <section id="projects" className="overflow-hidden px-6 py-20 sm:px-10 lg:py-24">
            <div className="w-full max-w-6xl">
                <h2 className="mb-9 font-poppins text-3xl font-bold text-primary sm:mb-12 sm:text-4xl">
                    Projects
                </h2>

                <div
                    className="grid items-center gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14"
                    onTouchStart={(event) => {
                        touchStartX.current = event.touches[0]?.clientX ?? null;
                    }}
                    onTouchEnd={(event) => {
                        const startX = touchStartX.current;
                        touchStartX.current = null;
                        if (startX === null) return;
                        const delta = event.changedTouches[0].clientX - startX;
                        if (Math.abs(delta) > 45) {
                            showProject(currentProjectIndex + (delta < 0 ? 1 : -1));
                        }
                    }}
                >
                    <div className="project-preview relative aspect-[16/10] overflow-hidden rounded-xl border shadow-lg shadow-slate-900/10 dark:shadow-black/30">
                        <motion.div
                            className="flex h-full w-full"
                            animate={{ x: `-${currentProjectIndex * 100}%` }}
                            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                            aria-live="polite"
                        >
                            {projects.map((project, index) => (
                                <div key={project.title} className="relative h-full min-w-full">
                                    <Image
                                        src={project.image}
                                        alt={`${project.title} preview`}
                                        fill
                                        sizes="(max-width: 1024px) 90vw, 720px"
                                        priority={index === 0}
                                        className="object-contain p-2 sm:p-4"
                                    />
                                </div>
                            ))}
                        </motion.div>

                        <div className="project-control-dock absolute bottom-4 right-4 z-10 flex items-center gap-1 rounded-full border p-1 sm:bottom-5 sm:right-5">
                            <button
                                type="button"
                                onClick={() => showProject(currentProjectIndex - 1)}
                                aria-label="Previous project"
                                className="project-control grid h-10 w-10 place-items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:h-11 sm:w-11"
                            >
                                <ChevronLeft size={20} />
                            </button>
                            <button
                                type="button"
                                onClick={() => showProject(currentProjectIndex + 1)}
                                aria-label="Next project"
                                className="project-control grid h-10 w-10 place-items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:h-11 sm:w-11"
                            >
                                <ChevronRight size={20} />
                            </button>
                        </div>
                    </div>

                    <div className="flex min-h-52 flex-col justify-center lg:min-h-64">
                        <motion.div
                            key={currentProject.title}
                            initial={{ opacity: 0, y: 7 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.28 }}
                        >
                            <h3 className="text-2xl font-bold leading-tight text-primary sm:text-3xl">
                                {currentProject.title}
                            </h3>
                            <p className="mt-4 max-w-lg text-base leading-relaxed text-secondary sm:text-lg">
                                {currentProject.description}
                            </p>
                            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
                                {currentProject.github && (
                                    <a
                                        href={currentProject.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 border-b border-primary/35 pb-1 text-sm font-semibold text-primary transition-colors hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                                    >
                                        Source code <ArrowUpRight size={16} />
                                    </a>
                                )}
                                {currentProject.demo && (
                                    <a
                                        href={currentProject.demo}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 border-b border-primary/35 pb-1 text-sm font-semibold text-primary transition-colors hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                                    >
                                        Visit project <ArrowUpRight size={16} />
                                    </a>
                                )}
                            </div>
                        </motion.div>

                        <div className="mt-8 flex items-center gap-2" aria-label="Choose a project">
                            {projects.map((project, index) => (
                                <button
                                    key={project.title}
                                    type="button"
                                    onClick={() => showProject(index)}
                                    aria-label={`Show ${project.title}`}
                                    aria-current={index === currentProjectIndex ? "true" : undefined}
                                    className="grid h-7 w-7 place-items-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                                >
                                    <span className={`h-2 w-2 rounded-full transition-all ${index === currentProjectIndex ? "w-6 bg-primary" : "bg-primary/30 hover:bg-primary/60"}`} />
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
