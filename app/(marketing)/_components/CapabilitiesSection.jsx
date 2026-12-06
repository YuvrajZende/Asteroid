"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Code2, Globe, Sparkles } from "lucide-react";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

const CAPABILITIES = [
    {
        index: "01",
        title: "Search",
        description:
            "Find relevant information with AI-powered search and source-grounded responses.",
        detail: "Live web indexing, knowledge panels, image results, and inline numbered citations.",
        visual: "search",
    },
    {
        index: "02",
        title: "Research",
        description:
            "Explore complex topics, compare information and develop deeper understanding.",
        detail: "Deep Think synthesis paired with weekly research papers across eight scientific disciplines.",
        visual: "research",
    },
    {
        index: "03",
        title: "Create",
        description:
            "Work with ideas, code and supported AI-powered workflows.",
        detail: "Automatic code-intent detection generating and debugging across Python, C++, Java, and JavaScript.",
        visual: "create",
    },
];

function CapabilityVisual({ type }) {
    if (type === "search") {
        return (
            <div className="rounded-xl border border-[#E7E3DC] bg-[#FFFFFF] p-5 shadow-paper space-y-3.5">
                <div className="flex items-center justify-between border-b border-[#E7E3DC] pb-3">
                    <div className="flex items-center gap-2 text-[0.8125rem] font-medium text-[#111111]">
                        <Globe className="w-4 h-4 text-[#77746F]" strokeWidth={1.75} />
                        <span>Web Search</span>
                    </div>
                    <span className="font-technical text-[0.6875rem] text-[#77746F]">
                        Answer · Links · Images
                    </span>
                </div>
                <p className="text-[0.875rem] leading-[1.6] text-[#3B3936]">
                    Synthesizes live organic results into structured sections with traceable
                    references{" "}
                    <span className="inline-block px-1.5 py-0.2 rounded bg-[#F7F5F0] border border-[#E7E3DC] font-technical text-[0.6875rem] text-[#111111]">
                        [1]
                    </span>{" "}
                    <span className="inline-block px-1.5 py-0.2 rounded bg-[#F7F5F0] border border-[#E7E3DC] font-technical text-[0.6875rem] text-[#111111]">
                        [2]
                    </span>
                    .
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                    {["nature.com", "arxiv.org", "wikipedia.org"].map((host, i) => (
                        <span
                            key={host}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#F7F5F0] border border-[#E7E3DC] font-technical text-[0.6875rem] text-[#77746F]"
                        >
                            <span className="text-[#111111]">[{i + 1}]</span>
                            {host}
                        </span>
                    ))}
                </div>
            </div>
        );
    }

    if (type === "research") {
        return (
            <div className="rounded-xl border border-[#E7E3DC] bg-[#FFFFFF] p-5 shadow-paper space-y-3.5">
                <div className="flex items-center justify-between border-b border-[#E7E3DC] pb-3">
                    <div className="flex items-center gap-2 text-[0.8125rem] font-medium text-[#111111]">
                        <Sparkles className="w-4 h-4 text-[#77746F]" strokeWidth={1.75} />
                        <span>Deep Think & Papers</span>
                    </div>
                    <span className="font-technical text-[0.6875rem] text-[#77746F]">
                        Weekly Scholar Feed
                    </span>
                </div>
                <div className="space-y-2">
                    {[
                        { tag: "AI & ML", icon: "/icons/ai.png", title: "Scaling Laws for Neural Retrieval" },
                        { tag: "Physics", icon: "/icons/physics.png", title: "Topological Phases in Optical Lattices" },
                        { tag: "Biology", icon: "/icons/biology.png", title: "Protein Folding Dynamics via Diffusion" },
                    ].map((paper) => (
                        <div
                            key={paper.title}
                            className="flex items-center justify-between gap-3 px-3 py-2 rounded-lg bg-[#F7F5F0] border border-[#E7E3DC]/70"
                        >
                            <div className="flex items-center gap-2.5 min-w-0">
                                <Image
                                    src={paper.icon}
                                    alt=""
                                    width={16}
                                    height={16}
                                    className="w-4 h-4 object-contain shrink-0"
                                />
                                <span className="text-[0.8125rem] text-[#111111] truncate">
                                    {paper.title}
                                </span>
                            </div>
                            <span className="font-technical text-[0.6875rem] text-[#77746F] shrink-0">
                                {paper.tag}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="rounded-xl border border-[#E7E3DC] bg-[#FFFFFF] p-5 shadow-paper space-y-3.5">
            <div className="flex items-center justify-between border-b border-[#E7E3DC] pb-3">
                <div className="flex items-center gap-2 text-[0.8125rem] font-medium text-[#111111]">
                    <Code2 className="w-4 h-4 text-[#77746F]" strokeWidth={1.75} />
                    <span>Code Workflow</span>
                </div>
                <div className="flex items-center gap-1.5">
                    {["Python", "C++", "Java", "JS"].map((lang, idx) => (
                        <span
                            key={lang}
                            className={`px-2 py-0.5 rounded font-technical text-[0.625rem] ${
                                idx === 0
                                    ? "bg-[#111111] text-[#F7F5F0]"
                                    : "bg-[#F7F5F0] text-[#77746F]"
                            }`}
                        >
                            {lang}
                        </span>
                    ))}
                </div>
            </div>
            <div className="rounded-lg bg-[#151515] text-[#EDEAE3] px-4 py-3 font-technical text-[0.75rem] leading-[1.6]">
                <span className="text-[#8E8A82]"># Intent detected: algorithm / debug</span>
                <br />
                <span>def binary_search(nums, target): ...</span>
            </div>
            <p className="text-[0.75rem] text-[#77746F]">
                Automatically routes implementation and debugging prompts into multi-language code blocks.
            </p>
        </div>
    );
}

function CapabilityRow({ cap }) {
    const rowRef = useRef(null);
    const prefersReducedMotion = useReducedMotion();

    const { scrollYProgress } = useScroll({
        target: rowRef,
        offset: ["start end", "center center"],
    });
    const kineticX = useTransform(scrollYProgress, [0, 1], [18, 0]);

    return (
        <motion.article
            ref={rowRef}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.72, ease: EASE_EDITORIAL }}
            className="py-10 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
        >
            {/* Index + Kinetic Editorial Heading */}
            <motion.div
                style={prefersReducedMotion ? undefined : { x: kineticX }}
                className="lg:col-span-4 flex items-baseline gap-5"
            >
                <span className="font-technical text-[0.8125rem] text-[#77746F]">
                    {cap.index}
                </span>
                <h3 className="font-editorial text-[#111111] text-[clamp(2.25rem,4vw,3.5rem)] leading-none font-normal">
                    {cap.title}
                </h3>
            </motion.div>

            {/* Concise Supporting Copy */}
            <div className="lg:col-span-4 space-y-2.5">
                <p className="font-interface text-[1.0625rem] leading-[1.55] text-[#111111]">
                    {cap.description}
                </p>
                <p className="font-interface text-[0.875rem] leading-[1.55] text-[#77746F]">
                    {cap.detail}
                </p>
            </div>

            {/* Clip-path Mask Reveal on Editorial Visual Demonstration */}
            <motion.div
                initial={
                    prefersReducedMotion
                        ? false
                        : { opacity: 0, clipPath: "inset(14% 0% 0% 0% round 12px)" }
                }
                whileInView={{ opacity: 1, clipPath: "inset(0% 0% 0% 0% round 12px)" }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.78, delay: 0.1, ease: EASE_EDITORIAL }}
                className="lg:col-span-4"
            >
                <CapabilityVisual type={cap.visual} />
            </motion.div>
        </motion.article>
    );
}

/**
 * Phase 6 — Capabilities
 * Editorial three-row layout with kinetic scroll headings & clip-path visual masks.
 */
export default function CapabilitiesSection() {
    const prefersReducedMotion = useReducedMotion();

    return (
        <section id="capabilities" className="py-20 sm:py-28 border-t border-[#E7E3DC]">
            <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
                <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
                    className="max-w-3xl mb-14 sm:mb-20"
                >
                    <p className="font-technical text-[0.75rem] uppercase tracking-[0.14em] text-[#77746F] mb-3">
                        Capabilities
                    </p>
                    <h2 className="font-editorial text-[#111111] text-[clamp(2.2rem,4.8vw,4rem)] leading-[1.03]">
                        One environment.{" "}
                        <em className="italic font-normal">More ways</em> to think.
                    </h2>
                </motion.div>

                <div className="divide-y divide-[#E7E3DC] border-t border-b border-[#E7E3DC]">
                    {CAPABILITIES.map((cap) => (
                        <CapabilityRow key={cap.index} cap={cap} />
                    ))}
                </div>
            </div>
        </section>
    );
}
