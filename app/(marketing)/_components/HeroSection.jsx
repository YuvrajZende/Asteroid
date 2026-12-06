"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import HeroSearch from "./HeroSearch";
import AsteroidHeroArtwork from "./AsteroidHeroArtwork";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];
const ITALIC_CHARS = "thought.".split("");

/**
 * Section 2 — Cinematic Hero
 * - Minimal Hero Reveal choreography:
 *   1. Eyebrow rule & label
 *   2. Masked line-by-line headline with subtle character-staggered italic word
 *   3. Supporting copy
 *   4. Interactive search bar
 *   5. Action CTAs + expanding asteroid specimen
 * - Pinned / Shrinking Hero scroll transition (on lg+):
 *   Smoothly shrinks and dissolves the hero cleanly *before* the sticky
 *   runway unpins, keeping text safely clear of the fixed 64px navbar.
 */
export default function HeroSection({ introDone = true }) {
    const heroRunwayRef = useRef(null);
    const prefersReducedMotion = useReducedMotion();

    const { scrollYProgress } = useScroll({
        target: heroRunwayRef,
        offset: ["start start", "end start"],
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 140,
        damping: 30,
        mass: 0.3,
    });

    // Shrinking Hero scroll transforms — dissolves cleanly inside the sticky frame before unpin
    const stageScale = useTransform(smoothProgress, [0, 0.68], [1, 0.94]);
    const stageOpacity = useTransform(smoothProgress, [0, 0.36, 0.64], [1, 0.42, 0]);
    const copyY = useTransform(smoothProgress, [0, 0.68], [0, 18]);
    const searchY = useTransform(smoothProgress, [0, 0.68], [0, 24]);
    const artworkScale = useTransform(smoothProgress, [0, 0.68], [1, 0.84]);
    const artworkY = useTransform(smoothProgress, [0, 0.68], [0, 28]);

    const handleExploreClick = (e) => {
        e.preventDefault();
        const showcase = document.querySelector("#showcase");
        if (showcase) {
            showcase.scrollIntoView({
                behavior: prefersReducedMotion ? "auto" : "smooth",
                block: "start",
            });
        }
    };

    return (
        <section
            ref={heroRunwayRef}
            className="relative lg:min-h-[144vh]"
        >
            <motion.div
                style={
                    prefersReducedMotion
                        ? undefined
                        : { scale: stageScale, opacity: stageOpacity }
                }
                className="lg:sticky lg:top-0 pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-20 lg:pb-8 lg:min-h-screen flex items-center origin-center will-change-transform"
            >
                <div className="max-w-[1280px] w-full mx-auto px-5 sm:px-8 lg:px-12">
                    <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-8">
                        {/* Left Column: Eyebrow + Editorial Headline + Search + CTAs */}
                        <motion.div
                            style={prefersReducedMotion ? undefined : { y: copyY }}
                            className="lg:col-span-7 flex flex-col items-start text-left"
                        >
                            {/* Minimal Eyebrow with drawing rule */}
                            <motion.div
                                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                                animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                                transition={{ duration: 0.5, delay: 0.05, ease: EASE_EDITORIAL }}
                                className="inline-flex items-center gap-3 mb-5"
                            >
                                <motion.span
                                    initial={prefersReducedMotion ? false : { scaleX: 0 }}
                                    animate={introDone ? { scaleX: 1 } : { scaleX: 0 }}
                                    transition={{ duration: 0.55, delay: 0.08, ease: EASE_EDITORIAL }}
                                    className="w-6 h-px bg-[#111111]/45 origin-left"
                                />
                                <span className="font-technical text-[0.71875rem] uppercase tracking-[0.16em] text-[#77746F]">
                                    Multi-Model AI Search
                                </span>
                            </motion.div>

                            {/* Headline — Clipping-mask line reveal + character-staggered italic word */}
                            <h1 className="font-editorial text-[#111111] text-[clamp(2.85rem,6.3vw,5.5rem)] leading-[0.98] tracking-[-0.03em] mb-6">
                                <span className="block overflow-hidden pb-1">
                                    <motion.span
                                        className="block"
                                        initial={
                                            prefersReducedMotion
                                                ? false
                                                : {
                                                    y: "108%",
                                                    opacity: 0,
                                                    clipPath: "inset(0 0 100% 0)",
                                                }
                                        }
                                        animate={
                                            introDone
                                                ? {
                                                    y: "0%",
                                                    opacity: 1,
                                                    clipPath: "inset(0 0 0% 0)",
                                                }
                                                : {
                                                    y: "108%",
                                                    opacity: 0,
                                                    clipPath: "inset(0 0 100% 0)",
                                                }
                                        }
                                        transition={{
                                            duration: 0.72,
                                            delay: 0.12,
                                            ease: EASE_EDITORIAL,
                                        }}
                                    >
                                        Search at the
                                    </motion.span>
                                </span>

                                <span className="block overflow-hidden pb-2">
                                    <motion.span
                                        className="block"
                                        initial={
                                            prefersReducedMotion
                                                ? false
                                                : {
                                                    y: "108%",
                                                    opacity: 0,
                                                    clipPath: "inset(0 0 100% 0)",
                                                }
                                        }
                                        animate={
                                            introDone
                                                ? {
                                                    y: "0%",
                                                    opacity: 1,
                                                    clipPath: "inset(0 0 0% 0)",
                                                }
                                                : {
                                                    y: "108%",
                                                    opacity: 0,
                                                    clipPath: "inset(0 0 100% 0)",
                                                }
                                        }
                                        transition={{
                                            duration: 0.74,
                                            delay: 0.2,
                                            ease: EASE_EDITORIAL,
                                        }}
                                    >
                                        speed of{" "}
                                        <em className="italic font-normal inline-flex">
                                            {ITALIC_CHARS.map((char, idx) => (
                                                <motion.span
                                                    key={idx}
                                                    className="inline-block"
                                                    initial={
                                                        prefersReducedMotion
                                                            ? false
                                                            : { y: 14, opacity: 0 }
                                                    }
                                                    animate={
                                                        introDone
                                                            ? { y: 0, opacity: 1 }
                                                            : { y: 14, opacity: 0 }
                                                    }
                                                    transition={{
                                                        duration: 0.52,
                                                        delay: 0.28 + idx * 0.022,
                                                        ease: EASE_EDITORIAL,
                                                    }}
                                                >
                                                    {char}
                                                </motion.span>
                                            ))}
                                        </em>
                                    </motion.span>
                                </span>
                            </h1>

                            {/* Supporting copy */}
                            <motion.p
                                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                                animate={
                                    introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }
                                }
                                transition={{ duration: 0.62, delay: 0.36, ease: EASE_EDITORIAL }}
                                className="font-interface text-[1.0625rem] sm:text-[1.1875rem] leading-[1.55] text-[#77746F] max-w-[34rem] mb-8"
                            >
                                Search, reason, and create with multiple models, real sources, and deeper context.
                            </motion.p>

                            {/* Search Interface */}
                            <motion.div
                                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                                animate={
                                    introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }
                                }
                                transition={{ duration: 0.62, delay: 0.44, ease: EASE_EDITORIAL }}
                                style={prefersReducedMotion ? undefined : { y: searchY }}
                                className="w-full mb-7"
                            >
                                <HeroSearch />
                            </motion.div>

                            {/* CTAs */}
                            <motion.div
                                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                                animate={
                                    introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }
                                }
                                transition={{ duration: 0.58, delay: 0.52, ease: EASE_EDITORIAL }}
                                className="flex flex-wrap items-center gap-4 sm:gap-6"
                            >
                                <Link
                                    href="/search"
                                    prefetch={false}
                                    className="group inline-flex items-center gap-2 rounded-full bg-[#111111] text-[#F7F5F0] px-6 py-3 text-[0.9375rem] font-medium transition-colors duration-200 hover:bg-[#292826] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
                                >
                                    <span>Get started</span>
                                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                                </Link>

                                <a
                                    href="#showcase"
                                    onClick={handleExploreClick}
                                    className="nav-link-underline inline-flex items-center gap-1.5 text-[0.9375rem] font-medium text-[#111111] py-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111] rounded-sm"
                                >
                                    <span>Explore Asteroid</span>
                                </a>
                            </motion.div>
                        </motion.div>

                        {/* Right Column: Monochromatic Asteroid Artwork */}
                        <motion.div
                            style={
                                prefersReducedMotion
                                    ? undefined
                                    : {
                                        scale: artworkScale,
                                        y: artworkY,
                                    }
                            }
                            className="lg:col-span-5 flex items-center justify-center lg:justify-end"
                        >
                            <AsteroidHeroArtwork ready={introDone} />
                        </motion.div>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}
