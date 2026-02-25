
"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { heroContent } from "@/constants";

export default function Hero() {
    return (
        <section className="min-h-screen flex flex-col justify-center px-6 pt-20 relative overflow-hidden">
            {/* Background gradients */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] bg-accent/20 blur-[120px] rounded-full opacity-20 pointer-events-none" />

            <div className="container mx-auto max-w-4xl text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <span className="inline-block px-3 py-1 mb-6 text-sm font-medium tracking-wide text-accent border border-accent/20 rounded-full bg-accent/5">
                        METEHAN YILDIRIM
                    </span>

                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
                        <span className="block text-white">Full-stack Developer</span>
                    </h1>

                    <p className="text-lg md:text-xl text-text-muted max-w-2xl mx-auto mb-10 leading-relaxed">
                        {heroContent.subheadline}
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link
                            href="#projects"
                            className="px-8 py-3.5 text-base font-semibold text-black bg-accent rounded-full hover:bg-accent-hover transition-all glow hover:scale-105 active:scale-95 flex items-center gap-2"
                        >
                            View Work
                            <ArrowRight size={18} />
                        </Link>
                        <Link
                            href={heroContent.ctaLink}
                            download
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-8 py-3.5 text-base font-semibold text-white border border-white/20 rounded-full hover:bg-white/5 transition-all hover:scale-105 active:scale-95"
                        >
                            {heroContent.ctaText}
                        </Link>
                    </div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text-muted"
            >
                <span className="text-xs uppercase tracking-widest">Scroll</span>
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="w-px h-12 bg-gradient-to-b from-transparent via-accent to-transparent"
                />
            </motion.div>
        </section>
    );
}
