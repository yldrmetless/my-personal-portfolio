"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Search, X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { ALL_PROJECTS } from "@/constants/projects";
import { cn } from "@/lib/utils";

const ITEMS_PER_PAGE = 9;
const CATEGORIES = ["ALL", "FULL-STACK", "FRONTEND", "BACKEND", "DATA SCIENCE"];

export default function AllProjects() {
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedCategory, setSelectedCategory] = useState("ALL");
    const [searchQuery, setSearchQuery] = useState("");

    // Filter Logic
    const filteredProjects = useMemo(() => {
        return ALL_PROJECTS.filter((project) => {
            // Category Match
            const matchesCategory = selectedCategory === "ALL" || project.type === selectedCategory;

            // Search Match
            const matchesSearch =
                project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                project.description.toLowerCase().includes(searchQuery.toLowerCase());

            return matchesCategory && matchesSearch;
        });
    }, [searchQuery, selectedCategory]);

    const totalPages = Math.ceil(filteredProjects.length / ITEMS_PER_PAGE);

    // Reset to page 1 when filters change
    useMemo(() => {
        setCurrentPage(1);
    }, [selectedCategory, searchQuery]);

    const currentProjects = filteredProjects.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE
    );

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <main className="min-h-screen bg-background text-foreground selection:bg-accent/20 selection:text-accent">
            <section className="pt-32 pb-24 px-6 md:px-12 max-w-[1400px] mx-auto min-h-screen flex flex-col">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="mb-12"
                >
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 mt-12">
                        All Projects
                    </h1>
                    <p className="text-lg text-text-muted leading-relaxed max-w-2xl mb-12">
                        A collection of engineering solutions, from AI agents to full-stack ecosystems.
                    </p>

                    {/* Controls Container */}
                    <div className="flex flex-col xl:flex-row gap-8 items-start xl:items-center justify-between">
                        {/* Category Filters */}
                        <div className="flex flex-wrap gap-2">
                            {CATEGORIES.map((category) => (
                                <button
                                    key={category}
                                    onClick={() => setSelectedCategory(category)}
                                    className={cn(
                                        "px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-full border transition-all",
                                        selectedCategory === category
                                            ? "bg-accent text-black border-accent"
                                            : "bg-transparent text-text-muted border-white/10 hover:border-white/30"
                                    )}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>

                        {/* Search Bar */}
                        <div className="relative w-full xl:w-80">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" size={16} />
                            <input
                                type="text"
                                placeholder="Search projects..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full bg-white/5 border border-white/10 rounded-full py-3 pl-11 pr-4 text-sm text-white focus:outline-none focus:border-accent/50 transition-colors"
                            />
                        </div>
                    </div>
                </motion.div>

                {/* Grid */}
                <motion.div
                    layout
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
                >
                    <AnimatePresence mode="popLayout">
                        {currentProjects.map((project, index) => (
                            <motion.div
                                layout
                                key={project.title}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3 }}
                                className="group relative bg-card border border-border rounded-xl overflow-hidden flex flex-col h-full hover:border-accent/30 transition-colors"
                            >
                                <div className="aspect-video w-full bg-zinc-900 relative overflow-hidden">
                                    {project.images && project.images.length > 0 ? (
                                        <Image
                                            src={project.images[0]}
                                            alt={project.title}
                                            fill
                                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                        />
                                    ) : (
                                        <div className="absolute inset-0 flex items-center justify-center text-zinc-800 bg-zinc-950 group-hover:scale-105 transition-transform duration-500">
                                            <span className="text-6xl font-bold opacity-10">{project.title.charAt(0)}</span>
                                        </div>
                                    )}

                                    {/* Tech Badges Overlay (Top Left) */}
                                    <div className="absolute top-4 left-4 flex flex-wrap gap-2 max-w-[70%]">
                                        {project.tech.slice(0, 3).map((t) => (
                                            <span key={t.name} className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-black bg-white/90 backdrop-blur-sm rounded-sm">
                                                {t.name}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Project Type Badge (Top Right) */}
                                    <div className="absolute top-4 right-4">
                                        <span className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-[#00FF94] bg-[#00FF94]/10 backdrop-blur-md border border-[#00FF94]/20 rounded-sm">
                                            {project.type}
                                        </span>
                                    </div>
                                </div>

                                <div className="p-6 flex flex-col flex-grow">
                                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-accent transition-colors">
                                        {project.title}
                                    </h3>
                                    <p className="text-sm text-text-muted mb-6 line-clamp-3 leading-relaxed">
                                        {project.description}
                                    </p>

                                    <div className="mt-auto flex gap-3">
                                        {project.links.github && (
                                            <Link
                                                href={project.links.github}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex-1 px-4 py-3 text-xs font-bold uppercase tracking-wider text-center border border-white/10 rounded hover:bg-white/5 transition-colors"
                                            >
                                                View Source Code
                                            </Link>
                                        )}
                                        <Link
                                            href={project.links.live}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={cn(
                                                "px-4 py-3 text-xs font-bold uppercase tracking-wider text-center bg-accent/10 text-accent border border-accent/20 rounded hover:bg-accent hover:text-black transition-all",
                                                project.links.github ? "flex-1" : "w-full"
                                            )}
                                        >
                                            Live Link
                                        </Link>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>

                {filteredProjects.length === 0 && (
                    <div className="text-center py-20 text-text-muted">
                        <p>No projects found matching your criteria.</p>
                        <button
                            onClick={() => { setSelectedCategory("ALL"); setSearchQuery(""); }}
                            className="mt-4 text-accent hover:underline"
                        >
                            Clear filters
                        </button>
                    </div>
                )}

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="flex justify-center items-center gap-4 mt-auto">
                        <button
                            onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                            disabled={currentPage === 1}
                            className="p-2 text-text-muted hover:text-accent disabled:opacity-30 disabled:hover:text-text-muted transition-colors"
                        >
                            <ChevronLeft size={20} />
                        </button>

                        {[...Array(totalPages)].map((_, i) => (
                            <button
                                key={i}
                                onClick={() => handlePageChange(i + 1)}
                                className={cn(
                                    "w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-all",
                                    currentPage === i + 1
                                        ? "bg-accent text-black"
                                        : "text-text-muted hover:text-white hover:bg-white/5"
                                )}
                            >
                                {String(i + 1).padStart(2, '0')}
                            </button>
                        ))}

                        <button
                            onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                            disabled={currentPage === totalPages}
                            className="p-2 text-text-muted hover:text-accent disabled:opacity-30 disabled:hover:text-text-muted transition-colors"
                        >
                            <ChevronRight size={20} />
                        </button>
                    </div>
                )}
            </section>
        </main>
    );
}
