"use client";

import { motion } from "framer-motion";
import { experience } from "@/constants";
import SectionWrapper from "./SectionWrapper";
import { transitions } from "@/constants/transitions";

const ExperienceItem = ({ item, index }: { item: typeof experience[0]; index: number }) => {
    const isLeft = index % 2 === 0;

    return (
        <motion.div
            variants={transitions.stagger.item}
            className="relative pl-8 md:pl-0"
        >
            {/* Timeline Line & Dot */}
            <div className="hidden md:flex flex-col items-center absolute left-[50%] -translate-x-[50%] h-full top-0">
                <div className="w-px h-full bg-border relative">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-zinc-300 border-4 border-black z-10" />
                </div>
            </div>

            {/* Mobile Line */}
            <div className="md:hidden absolute left-0 top-0 h-full w-px bg-border">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-zinc-300 border-2 border-black" />
            </div>

            {/* Container: İçerik ve Tarihi Noktaya Yaklaştıran Yapı */}
            <div className={`md:flex items-start ${isLeft ? "md:flex-row" : "md:flex-row-reverse"}`}>

                {/* İçerik Alanı (Genişlik Kaplar) */}
                <div className={`w-full md:w-1/2 ${isLeft ? "md:pr-12 md:text-left" : "md:pl-12 md:text-right"}`}>
                    <h3 className="text-xl font-bold text-white mb-1">{item.role}</h3>
                    <h4 className="text-lg text-zinc-400 mb-4">{item.company}</h4>
                    <p className="text-text-muted leading-relaxed text-sm md:text-base">
                        {item.description}
                    </p>
                </div>

                {/* Tarih Alanı (Noktanın Hemen Yanında Durur) */}
                <div className={`w-full md:w-1/2 flex ${isLeft ? "justify-start md:pl-12" : "justify-end md:pr-12"}`}>
                    <span className="text-sm font-medium text-accent tracking-wider uppercase whitespace-nowrap">
                        {item.period}
                    </span>
                </div>

            </div>
        </motion.div>
    );
};
export default function Experience() {
    return (
        <SectionWrapper id="experience">
            <motion.div
                variants={transitions.stagger.item}
                className="mb-16 text-center"
            >
                <span className="text-accent font-medium tracking-widest text-sm uppercase block mb-2">My Journey</span>
                <h2 className="text-3xl md:text-4xl font-bold">Professional Experience</h2>
            </motion.div>

            <div className="relative max-w-4xl mx-auto space-y-12 md:space-y-24">
                {experience.map((item, index) => (
                    <ExperienceItem key={index} item={item} index={index} />
                ))}
            </div>
        </SectionWrapper>
    );
}
