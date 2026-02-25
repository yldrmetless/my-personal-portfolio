"use client";

import Link from "next/link";
import Image from "next/image"; // Image import edildi
import { socialLinks } from "@/constants";

export default function Footer() {
    return (
        <footer className="py-12 border-t border-white/10 relative overflow-hidden">
            <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="text-center md:text-left">
                    <Link href="/" className="text-xl font-bold tracking-tighter hover:text-accent transition-colors">
                        Metehan Yıldırım<span className="text-accent">.</span>
                    </Link>
                    <p className="text-sm text-text-muted mt-2">
                        © {new Date().getFullYear()} All rights reserved.
                    </p>
                </div>

                <div className="flex items-center gap-6">
                    {socialLinks.map((link) => {
                        const isResume = link.label === "Resume";
                        // Medium gibi özel ikonlar için kontrol
                        const isCustomIcon = typeof link.icon === "string";

                        return (
                            <Link
                                key={link.label}
                                href={link.href}
                                className="text-text-muted hover:text-white hover:scale-110 transition-all flex items-center justify-center"
                                aria-label={link.label}
                                download={isResume ? true : undefined}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                {isCustomIcon ? (
                                    <div className="relative w-5 h-5 grayscale hover:grayscale-0 transition-all">
                                        <Image
                                            src={link.icon as string}
                                            alt={link.label}
                                            fill
                                            className="object-contain"
                                        />
                                    </div>
                                ) : (
                                    <link.icon size={20} />
                                )}
                            </Link>
                        );
                    })}
                </div>
            </div>
        </footer>
    );
}