"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Menu, X } from "lucide-react";
import { useUser } from "@clerk/nextjs";
import { AsteroidWordmark } from "./AsteroidMark";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

const NAV_ITEMS = [
    { label: "Product", href: "#showcase" },
    { label: "Research", href: "#workflow" },
    { label: "Models", href: "#models" },
    { label: "Resources", href: "#resources" },
];

export default function LandingNav({ introDone = true }) {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const { isSignedIn } = useUser();
    const prefersReducedMotion = useReducedMotion();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 24);
        };
        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleNavClick = (e, href) => {
        if (href.startsWith("#")) {
            e.preventDefault();
            setMobileOpen(false);
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: prefersReducedMotion ? "auto" : "smooth",
                    block: "start",
                });
            }
        }
    };

    return (
        <motion.header
            initial={prefersReducedMotion ? false : { opacity: 0, y: -10 }}
            animate={
                introDone
                    ? { opacity: 1, y: 0 }
                    : prefersReducedMotion
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: -10 }
            }
            transition={{ duration: 0.52, ease: EASE_EDITORIAL }}
            className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
                mobileOpen
                    ? "bg-[#F7F5F0] border-b border-[#E7E3DC]"
                    : scrolled
                    ? "bg-[#F7F5F0]/96 backdrop-blur-md border-b border-[#E7E3DC]"
                    : "bg-transparent border-b border-transparent"
            }`}
        >
            <nav
                aria-label="Primary navigation"
                className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between"
            >
                {/* Left: Symbol + Wordmark */}
                <Link
                    href="/"
                    className="text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111] rounded-sm"
                    aria-label="Asteroid home"
                >
                    <AsteroidWordmark />
                </Link>

                {/* Centre: Navigation links */}
                <ul className="hidden md:flex items-center gap-8">
                    {NAV_ITEMS.map((item) => (
                        <li key={item.label}>
                            <a
                                href={item.href}
                                onClick={(e) => handleNavClick(e, item.href)}
                                className="nav-link-underline text-[0.875rem] font-medium text-[#77746F] hover:text-[#111111] transition-colors py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111] rounded-sm"
                            >
                                {item.label}
                            </a>
                        </li>
                    ))}
                </ul>

                {/* Right: Sign in + Get started */}
                <div className="hidden md:flex items-center gap-5">
                    {isSignedIn ? (
                        <Link
                            href="/library"
                            prefetch={false}
                            className="nav-link-underline text-[0.875rem] font-medium text-[#77746F] hover:text-[#111111] transition-colors py-1"
                        >
                            Library
                        </Link>
                    ) : (
                        <Link
                            href="/sign-in"
                            prefetch={false}
                            className="nav-link-underline text-[0.875rem] font-medium text-[#77746F] hover:text-[#111111] transition-colors py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111] rounded-sm"
                        >
                            Sign in
                        </Link>
                    )}

                    <Link
                        href="/search"
                        prefetch={false}
                        className="group inline-flex items-center gap-1.5 rounded-full bg-[#111111] text-[#F7F5F0] px-4 py-2 text-[0.875rem] font-medium transition-colors duration-200 hover:bg-[#292826] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
                    >
                        <span>Get started</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </Link>
                </div>

                {/* Mobile menu button */}
                <button
                    type="button"
                    onClick={() => setMobileOpen((prev) => !prev)}
                    className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full text-[#111111] hover:bg-[#E7E3DC]/60 transition-colors focus-visible:outline-2 focus-visible:outline-[#111111]"
                    aria-expanded={mobileOpen}
                    aria-label={mobileOpen ? "Close menu" : "Open menu"}
                >
                    {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
            </nav>

            {/* Mobile dropdown */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                        transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                        className="md:hidden border-t border-[#E7E3DC] bg-[#F7F5F0] overflow-hidden"
                    >
                        <div className="px-5 py-5 space-y-4">
                            <ul className="space-y-3">
                                {NAV_ITEMS.map((item) => (
                                    <li key={item.label}>
                                        <a
                                            href={item.href}
                                            onClick={(e) => handleNavClick(e, item.href)}
                                            className="block text-[0.9375rem] font-medium text-[#111111] py-1"
                                        >
                                            {item.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>

                            <div className="pt-3 border-t border-[#E7E3DC] flex items-center justify-between gap-3">
                                <Link
                                    href={isSignedIn ? "/library" : "/sign-in"}
                                    prefetch={false}
                                    onClick={() => setMobileOpen(false)}
                                    className="text-[0.9375rem] font-medium text-[#77746F] hover:text-[#111111] py-2"
                                >
                                    {isSignedIn ? "Library" : "Sign in"}
                                </Link>

                                <Link
                                    href="/search"
                                    prefetch={false}
                                    onClick={() => setMobileOpen(false)}
                                    className="inline-flex items-center gap-1.5 rounded-full bg-[#111111] text-[#F7F5F0] px-4 py-2 text-[0.875rem] font-medium"
                                >
                                    <span>Get started</span>
                                    <ArrowRight className="w-3.5 h-3.5" />
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
}
