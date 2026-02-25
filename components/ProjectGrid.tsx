"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { projects } from "@/constants";
import SectionWrapper from "./SectionWrapper";
import { transitions } from "@/constants/transitions";
import Image from "next/image";

export default function ProjectGrid() {
    return (
        <SectionWrapper id="projects">
            <motion.div
                variants={transitions.stagger.item}
                className="flex items-end justify-between mb-16"
            >
                <div>
                    <h2 className="text-3xl md:text-4xl font-bold mb-6">Selected Projects</h2>
                    <div className="h-1 w-20 bg-accent rounded-full" />
                </div>

                <Link
                    href="/all-projects"
                    className="flex items-center gap-1 text-accent font-medium text-sm md:text-base hover:opacity-80 transition-opacity"
                >
                    All Projects
                    <ArrowUpRight size={18} />
                </Link>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project, index) => (
                    <motion.div
                        key={project.title}
                        variants={transitions.stagger.item}
                        whileHover={{ y: -10 }}
                        className="group relative rounded-2xl overflow-hidden bg-card border border-border"
                    >
                        <div className="aspect-video w-full bg-zinc-800 relative overflow-hidden">
                            <Image
                                src={project.image}
                                alt={project.title}
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            />

                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                                {project.link && (
                                    <Link
                                        href={project.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="p-3 bg-white text-black rounded-full hover:scale-110 transition-transform"
                                    >
                                        <ExternalLink size={20} />
                                    </Link>
                                )}
                                {project.github && (
                                    <Link
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="p-3 bg-black text-white border border-white/20 rounded-full hover:scale-110 transition-transform"
                                    >
                                        <Github size={20} />
                                    </Link>
                                )}
                            </div>
                        </div>

                        <div className="p-6">
                            <h3 className="text-xl font-bold text-white mb-3 group-hover:text-accent transition-colors">
                                {project.title}
                            </h3>
                            <p className="text-text-muted mb-6 leading-relaxed">
                                {project.description}
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {project.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="px-3 py-1 text-xs font-medium text-accent bg-accent/10 rounded-full"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </SectionWrapper>
    );
}
