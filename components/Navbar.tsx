"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { Menu, X, Download } from "lucide-react";
import { navLinks } from "@/constants";
import { cn } from "@/lib/utils";
import Lenis from "lenis";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState("");
    const { scrollY } = useScroll();

    useMotionValueEvent(scrollY, "change", (latest) => {
        if (latest > 50) setScrolled(true);
        else if (!isOpen) setScrolled(false);

        const sections = ['about', 'experience', 'expertise', 'projects'];
        for (const section of sections.reverse()) {
            const el = document.getElementById(section);
            if (el && latest >= el.offsetTop - 150) {
                setActiveSection(section);
                break;
            }
        }
    });

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        const lenis = (window as any).lenis;
        if (lenis) {
            lenis.on('scroll', (e: any) => {
                setScrolled(e.scroll > 20);
            });
        }
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => {
            window.removeEventListener("scroll", handleScroll);
            if (lenis) lenis.off('scroll');
        };
    }, [isOpen]);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
            document.body.style.touchAction = "none";
        } else {
            document.body.style.overflow = "unset";
            document.body.style.touchAction = "auto";
        }
    }, [isOpen]);


    const handleScroll = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, href: string) => {
        e.preventDefault();
        if (href.startsWith("#")) {
            const target = document.querySelector(href);
            if (target) {
                const lenis = (window as any).lenis as Lenis;
                const offset = 100;

                if (lenis) {
                    lenis.scrollTo(href, { offset: -offset });
                } else {
                    const top = target.getBoundingClientRect().top + window.scrollY - offset;
                    window.scrollTo({ top, behavior: "smooth" });
                }
                setIsOpen(false);
            }
        }
    };

    return (
        <header className="relative w-full z-[1000]">
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                style={{ overflow: "visible" }}
                className={cn(
                    "fixed top-0 left-0 right-0 z-[150] transition-all duration-300",
                    scrolled || isOpen ? "bg-black/90 backdrop-blur-xl py-4 border-b border-white/10" : "bg-transparent py-6"
                )}
            >
                <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
                    {/* LOGO */}
                    <Link
                        href="/"
                        className="text-xl font-bold tracking-tighter hover:text-accent transition-colors whitespace-nowrap relative"
                        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                    >
                        Metehan Yıldırım<span className="text-accent">.</span>
                    </Link>

                    {/* DESKTOP NAV */}
                    <div className="hidden md:flex items-center gap-1 bg-black/40 backdrop-blur-sm px-2 py-1.5 rounded-full border border-white/5">
                        {navLinks.map((link) => {
                            const isActive = activeSection === link.href.substring(1);
                            return (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    onClick={(e) => handleScroll(e, link.href)}
                                    className={cn(
                                        "relative px-4 py-2 text-sm font-medium transition-colors z-10",
                                        isActive ? "text-black" : "text-zinc-400 hover:text-white"
                                    )}
                                >
                                    {isActive && (
                                        <motion.div
                                            layoutId="activePill"
                                            className="absolute inset-0 bg-accent rounded-full -z-10"
                                            transition={{ type: "spring", stiffness: 350, damping: 30 }}
                                        />
                                    )}
                                    {link.name}
                                </Link>
                            )
                        })}
                    </div>

                    {/* DESKTOP CV BUTTON */}
                    <div className="hidden md:flex items-center">
                        <Link
                            href="/MetehanYILDIRIM CVEnglish.pdf"
                            download
                            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-black bg-white rounded-full hover:bg-zinc-200 transition-colors"
                        >
                            <Download size={16} />
                            Download CV
                        </Link>
                    </div>

                    {/* MOBİL BUTON */}
                    <button
                        type="button"
                        className="md:hidden text-white w-10 h-10 flex items-center justify-center flex-shrink-0 relative z-[160]"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label="Menu Toggle"
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </motion.nav>

            {/* MOBİL MENÜ PERDESİ */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: "100%" }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: "100%" }}
                        transition={{ type: "tween", duration: 0.3 }}
                        className="fixed inset-0 z-[140] bg-black/98 backdrop-blur-2xl md:hidden flex flex-col items-center justify-center"
                    >
                        <div className="flex flex-col gap-10 items-center">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className={cn(
                                        "text-4xl font-bold tracking-tight transition-colors block",
                                        activeSection === link.href.substring(1) ? "text-accent" : "text-white"
                                    )}
                                    onClick={(e) => handleScroll(e, link.href)}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <Link
                                href="/MetehanYILDIRIM CVEnglish.pdf"
                                download
                                className="flex items-center justify-center gap-3 px-12 py-5 text-xl font-bold text-black bg-accent rounded-full mt-6 shadow-lg shadow-accent/20"
                                onClick={() => setIsOpen(false)}
                            >
                                <Download size={24} />
                                Download CV
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}