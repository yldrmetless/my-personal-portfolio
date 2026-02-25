"use client";

import { motion } from "framer-motion";
import { aboutContent } from "@/constants";
import SectionWrapper from "./SectionWrapper";
import { transitions } from "@/constants/transitions";
import Image from "next/image";

export default function About() {
    return (
        <SectionWrapper id="about">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                {/* Visual Side */}
                <motion.div
                    variants={transitions.stagger.item}
                    className="relative"
                >
                    <div className="relative w-full max-w-md mx-auto aspect-square">
                        {/* Decorative Circles */}
                        <div className="absolute inset-0 rounded-full border border-accent/20 animate-[spin_10s_linear_infinite]" />
                        <div className="absolute inset-4 rounded-full border border-white/5 animate-[spin_15s_linear_infinite_reverse]" />

                        {/* Profile Image Container */}
                        <div className="absolute inset-8 rounded-full bg-zinc-900 overflow-hidden border border-accent glow flex items-center justify-center">
                            <Image
                                src="/pp.jpg"
                                alt="Metehan Yıldırım"
                                fill
                                priority
                                className="object-cover"
                                sizes="(max-width: 768px) 100vw, 400px"
                            />
                        </div>
                    </div>
                </motion.div>

                {/* Content Side */}
                <div className="flex flex-col gap-6">
                    <motion.h2
                        variants={transitions.stagger.item}
                        className="text-3xl md:text-4xl font-bold"
                    >
                        <span className="text-accent">About</span> Me
                    </motion.h2>

                    <motion.p
                        variants={transitions.stagger.item}
                        className="text-lg text-text-muted leading-relaxed"
                    >
                        {aboutContent.description}
                    </motion.p>

                    <div className="grid grid-cols-2 gap-8 mt-6">
                        {aboutContent.stats.map((stat, index) => (
                            <motion.div
                                key={index}
                                variants={transitions.stagger.item}
                                className="flex flex-col"
                            >
                                <span className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.value}</span>
                                <span className="text-sm md:text-base text-text-muted uppercase tracking-wider">{stat.label}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>

            </div>
        </SectionWrapper>
    );
}
