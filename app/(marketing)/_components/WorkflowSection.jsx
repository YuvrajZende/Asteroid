"use client";

import React, { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

const STAGES = [
    {
        number: "01",
        title: "Ask",
        description:
            "Start with a direct question, a complex research topic, or a coding problem in plain language.",
    },
    {
        number: "02",
        title: "Explore",
        description:
            "Choose Web Search for rapid answers or Deep Think to inspect sources, images, and multiple models.",
    },
    {
        number: "03",
        title: "Understand",
        description:
            "Read synthesized overviews, background context, and key takeaways anchored to numbered citations.",
    },
    {
        number: "04",
        title: "Create",
        description:
            "Follow up in context, generate or debug code across languages, and revisit saved threads in your library.",
    },
];

/**
 * Phase 8 — Research Workflow
 * Four connected editorial stages with scroll-progressive connecting line reveal.
 */
export default function WorkflowSection() {
    const sectionRef = useRef(null);
    const prefersReducedMotion = useReducedMotion();

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start 0.78", "center 0.52"],
    });

    const lineProgress = useTransform(scrollYProgress, [0, 1], [0, 1]);

    return (
        <section
            id="workflow"
            ref={sectionRef}
            className="py-20 sm:py-28 lg:py-32 bg-[#F7F5F0]"
        >
            <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
                {/* Section Header */}
                <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
                    className="max-w-3xl mb-16 sm:mb-20"
                >
                    <p className="font-technical text-[0.75rem] uppercase tracking-[0.14em] text-[#77746F] mb-3">
                        Workflow
                    </p>
                    <h2 className="font-editorial text-[#111111] text-[clamp(2.2rem,4.8vw,4rem)] leading-[1.04]">
                        From a question to a{" "}
                        <em className="italic font-normal">deeper</em> understanding.
                    </h2>
                </motion.div>

                {/* Connected Editorial Journey */}
                <div className="relative">
                    {/* Desktop connecting track + scroll-progressive fill */}
                    <div
                        className="hidden lg:block absolute top-5 left-0 right-0 h-px bg-[#E7E3DC]"
                        aria-hidden="true"
                    >
                        <motion.div
                            style={
                                prefersReducedMotion
                                    ? { scaleX: 1 }
                                    : { scaleX: lineProgress }
                            }
                            className="h-full bg-[#111111] origin-left"
                        />
                    </div>

                    {/* Mobile vertical connecting track */}
                    <div
                        className="lg:hidden absolute top-4 bottom-4 left-[15px] w-px bg-[#E7E3DC]"
                        aria-hidden="true"
                    >
                        <motion.div
                            style={
                                prefersReducedMotion
                                    ? { scaleY: 1 }
                                    : { scaleY: lineProgress }
                            }
                            className="w-full h-full bg-[#111111] origin-top"
                        />
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-10 lg:gap-8">
                        {STAGES.map((stage, idx) => (
                            <motion.div
                                key={stage.number}
                                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.3 }}
                                transition={{
                                    duration: 0.65,
                                    delay: prefersReducedMotion ? 0 : idx * 0.08,
                                    ease: EASE_EDITORIAL,
                                }}
                                className="relative pl-10 lg:pl-0 lg:pt-12"
                            >
                                {/* Stage Node Marker */}
                                <div className="absolute left-0 top-0 lg:top-[10px] lg:left-0 w-8 h-8 lg:w-5 lg:h-5 rounded-full bg-[#F7F5F0] border border-[#111111] flex items-center justify-center">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#111111]" />
                                </div>

                                <span className="block font-technical text-[0.75rem] text-[#77746F] mb-2">
                                    {stage.number}
                                </span>

                                <h3 className="font-editorial text-[2rem] sm:text-[2.25rem] leading-[1.08] text-[#111111] mb-3 font-normal">
                                    {stage.title}
                                </h3>

                                <p className="font-interface text-[0.9375rem] leading-[1.6] text-[#77746F]">
                                    {stage.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
