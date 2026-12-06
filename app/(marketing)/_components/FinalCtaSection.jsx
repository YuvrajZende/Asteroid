"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

/**
 * Phase 9 — Final CTA (Selective Dark Contrast Section)
 * Pairs bold editorial typography with a chiaroscuro dark-mode asteroid
 * specimen and SVG stroke-drawn ivory orbital path.
 */
export default function FinalCtaSection() {
    const sectionRef = useRef(null);
    const prefersReducedMotion = useReducedMotion();

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end end"],
    });
    const artworkScale = useTransform(scrollYProgress, [0, 1], [0.92, 1.02]);
    const artworkY = useTransform(scrollYProgress, [0, 1], [18, 0]);

    return (
        <section
            ref={sectionRef}
            className="relative overflow-hidden bg-[#151515] text-[#F7F5F0] py-20 sm:py-28 lg:py-32"
        >
            <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-8">
                    {/* Left: Editorial CTA Copy */}
                    <motion.div
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.78, ease: EASE_EDITORIAL }}
                        className="lg:col-span-7 max-w-2xl"
                    >
                        <h2 className="font-editorial text-[#F7F5F0] text-[clamp(2.75rem,6vw,5rem)] leading-[0.98] mb-6">
                            Curiosity has{" "}
                            <em className="italic font-normal">no limits.</em>
                        </h2>

                        <p className="font-interface text-[1.0625rem] sm:text-[1.1875rem] leading-[1.6] text-[#A39F98] max-w-xl mb-10">
                            Explore ideas, find answers and build something meaningful with Asteroid.
                        </p>

                        <Link
                            href="/search"
                            prefetch={false}
                            className="group inline-flex items-center gap-2.5 rounded-full bg-[#F7F5F0] text-[#111111] px-7 py-3.5 text-[0.9375rem] font-medium transition-colors duration-200 hover:bg-[#FFFFFF] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7F5F0]"
                        >
                            <span>Get started</span>
                            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                        </Link>
                    </motion.div>

                    {/* Right: Chiaroscuro Asteroid Specimen + Delicate Orbital Path */}
                    <motion.div
                        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{ duration: 0.95, ease: EASE_EDITORIAL }}
                        style={
                            prefersReducedMotion
                                ? undefined
                                : { scale: artworkScale, y: artworkY }
                        }
                        className="lg:col-span-5 flex items-center justify-center lg:justify-end"
                        aria-hidden="true"
                    >
                        <div className="relative w-full aspect-square max-w-[280px] sm:max-w-[360px] lg:max-w-[440px] select-none pointer-events-none">
                            <Image
                                src="/images/cta-asteroid.jpg"
                                alt=""
                                width={880}
                                height={880}
                                sizes="(max-width: 640px) 280px, (max-width: 1024px) 360px, 440px"
                                className="w-full h-full object-contain mix-blend-lighten"
                            />

                            <svg
                                viewBox="0 0 500 500"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                className="absolute inset-0 w-full h-full overflow-visible"
                            >
                                <g transform="rotate(-19 250 250)">
                                    <motion.path
                                        d="M 24 250 A 226 86 0 1 0 476 250 A 226 86 0 1 0 24 250"
                                        stroke="#F7F5F0"
                                        strokeOpacity="0.28"
                                        strokeWidth="1"
                                        initial={prefersReducedMotion ? false : { pathLength: 0 }}
                                        whileInView={{ pathLength: 1 }}
                                        viewport={{ once: true, amount: 0.25 }}
                                        transition={{ duration: 1.25, ease: EASE_EDITORIAL }}
                                    />
                                    <ellipse
                                        cx="250"
                                        cy="250"
                                        rx="226"
                                        ry="86"
                                        stroke="#F7F5F0"
                                        strokeOpacity="0.1"
                                        strokeWidth="1"
                                        strokeDasharray="3 7"
                                        transform="rotate(10 250 250)"
                                    />
                                    <circle cx="458" cy="218" r="7" fill="#F7F5F0" fillOpacity="0.12" />
                                    <circle cx="458" cy="218" r="3" fill="#F7F5F0" fillOpacity="0.92" />
                                </g>
                            </svg>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
