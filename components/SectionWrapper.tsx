
"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { transitions } from "@/constants/transitions";
import { cn } from "@/lib/utils";

interface SectionWrapperProps {
    children: ReactNode;
    id?: string;
    className?: string;
}

export default function SectionWrapper({ children, id, className }: SectionWrapperProps) {
    return (
        <section id={id} className={cn("relative py-24 scroll-mt-20", className)}>
            <motion.div
                variants={transitions.stagger.container}
                initial="hidden"
                whileInView="show"
                viewport={transitions.viewport}
                className="container mx-auto px-6"
            >
                {children}
            </motion.div>
        </section>
    );
}
