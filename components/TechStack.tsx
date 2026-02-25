"use client";

import { motion } from "framer-motion";
import { skills } from "@/constants";
import SectionWrapper from "./SectionWrapper";
import { transitions } from "@/constants/transitions";

// Sub-stagger for chips
const chipContainer = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.05,
        },
    },
};

const chipItem = {
    hidden: { opacity: 0, scale: 0.9 },
    show: { opacity: 1, scale: 1 },
};


export default function TechStack() {
    return (
        <SectionWrapper id="expertise" className="scroll-mt-32 block">
            <motion.div
                variants={transitions.stagger.item}
                className="mb-16"
            >
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Technical Expertise</h2>
                <div className="h-1 w-20 bg-accent rounded-full" />
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {Object.entries(skills).map(([category, items], index) => (
                    <motion.div
                        key={category}
                        variants={transitions.stagger.item}
                        className="p-6 rounded-2xl bg-card border border-border hover:border-accent/30 transition-colors group"
                    >
                        <h3 className="text-xl font-semibold mb-6 text-white group-hover:text-accent transition-colors">
                            {category}
                        </h3>
                        <motion.div
                            variants={chipContainer}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true }} // Inner chips animate once
                            className="flex flex-wrap gap-3"
                        >
                            {items.map((skill) => (
                                <motion.span
                                    key={skill}
                                    variants={chipItem}
                                    className="px-3 py-1.5 text-sm font-medium text-text-muted bg-white/5 rounded-md hover:text-white hover:bg-white/10 transition-all cursor-default"
                                >
                                    {skill}
                                </motion.span>
                            ))}
                        </motion.div>
                    </motion.div>
                ))}
            </div>
        </SectionWrapper>
    );
}
