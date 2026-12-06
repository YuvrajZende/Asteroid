"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { AsteroidMark } from "./AsteroidMark";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

// Strictly real providers configured in services/Shared.jsx & app/api/ai/route.js
const REAL_MODELS = [
    {
        id: "groq",
        name: "Groq",
        model: "Llama 3.3 70B",
        role: "Low-latency synthesis for rapid web answers and multi-language code generation.",
        endpoint: "llama-3.3-70b-versatile",
    },
    {
        id: "gemini",
        name: "Gemini",
        model: "2.0 Flash",
        role: "Fast multimodal reasoning across web context, structured takeaways, and code.",
        endpoint: "gemini-2.0-flash-exp",
    },
    {
        id: "openrouter",
        name: "OpenRouter",
        model: "Multi-Model",
        role: "Unified model routing layer for flexible cross-provider evaluation.",
        endpoint: "openrouter/multi-model",
    },
    {
        id: "zai",
        name: "z.ai",
        model: "Advanced Reasoning",
        role: "Deep analytical synthesis for multi-step research and comparative queries.",
        endpoint: "api.zeroai.link",
    },
];

/**
 * Phase 7 — Multi-Model Intelligence (Selective #151515 Dark Contrast Section)
 * Refined technical illustration of Asteroid's actual 4-provider orchestration.
 */
export default function MultiModelSection() {
    const [activeId, setActiveId] = useState("groq");
    const prefersReducedMotion = useReducedMotion();
    const activeModel = REAL_MODELS.find((m) => m.id === activeId) || REAL_MODELS[0];

    return (
        <section
            id="models"
            className="bg-[#151515] text-[#F7F5F0] py-20 sm:py-28 lg:py-32 border-y border-[#2B2A27]"
        >
            <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
                {/* Header */}
                <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.72, ease: EASE_EDITORIAL }}
                    className="max-w-3xl mb-14 sm:mb-20"
                >
                    <p className="font-technical text-[0.75rem] uppercase tracking-[0.14em] text-[#A39F98] mb-3">
                        Multi-Model Intelligence
                    </p>
                    <h2 className="font-editorial text-[#F7F5F0] text-[clamp(2.2rem,4.8vw,4rem)] leading-[1.04] mb-5">
                        Different models.{" "}
                        <em className="italic font-normal">One intelligent</em> workspace.
                    </h2>
                    <p className="font-interface text-[1.0625rem] sm:text-[1.125rem] leading-[1.6] text-[#A39F98] max-w-2xl">
                        Bring multiple AI capabilities into one environment and choose the right approach for the task.
                    </p>
                </motion.div>

                {/* Technical Orchestration Diagram */}
                <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.78, ease: EASE_EDITORIAL }}
                    className="rounded-2xl border border-[#2B2A27] bg-[#1A1A19] p-6 sm:p-10 lg:p-12"
                >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
                        {/* Left: 4 Real Model Nodes */}
                        <div className="lg:col-span-4 space-y-3">
                            {REAL_MODELS.map((provider) => {
                                const selected = provider.id === activeId;
                                return (
                                    <button
                                        key={provider.id}
                                        type="button"
                                        onClick={() => setActiveId(provider.id)}
                                        className={`w-full text-left px-4 py-3.5 rounded-xl border transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7F5F0] ${selected
                                            ? "bg-[#232321] border-[#F7F5F0]/45"
                                            : "bg-[#151515]/70 border-[#2B2A27] hover:border-[#4A4843]"
                                            }`}
                                    >
                                        <div className="flex items-center justify-between gap-3">
                                            <div>
                                                <p className="font-interface font-medium text-[0.9375rem] text-[#F7F5F0]">
                                                    {provider.name}
                                                </p>
                                                <p className="font-technical text-[0.75rem] text-[#A39F98] mt-0.5">
                                                    {provider.model}
                                                </p>
                                            </div>
                                            <span
                                                className={`w-2 h-2 rounded-full transition-colors ${selected ? "bg-[#F7F5F0]" : "bg-[#3C3A36]"
                                                    }`}
                                            />
                                        </div>
                                    </button>
                                );
                            })}
                        </div>

                        {/* Centre: Connecting Lines + Asteroid Orchestration Hub */}
                        <div className="lg:col-span-4 flex flex-col items-center justify-center py-2 lg:py-0">
                            {/* Desktop horizontal orchestration paths */}
                            <div className="hidden lg:flex relative w-full max-w-[320px] h-[220px] items-center justify-center">
                                <svg
                                    viewBox="0 0 320 220"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="w-full h-full"
                                    aria-hidden="true"
                                >
                                    {[32, 84, 136, 188].map((y, idx) => {
                                        const isActive = REAL_MODELS[idx].id === activeId;
                                        const pathD = `M 8 ${y} C 84 ${y}, 94 110, 152 110`;
                                        return (
                                            <g key={y}>
                                                <motion.path
                                                    d={pathD}
                                                    stroke={isActive ? "#F7F5F0" : "#3A3834"}
                                                    strokeOpacity={isActive ? 0.68 : 0.7}
                                                    strokeWidth={isActive ? 1.5 : 1}
                                                    initial={prefersReducedMotion ? false : { pathLength: 0 }}
                                                    whileInView={{ pathLength: 1 }}
                                                    viewport={{ once: true, amount: 0.3 }}
                                                    transition={{
                                                        duration: 0.85,
                                                        delay: idx * 0.08,
                                                        ease: EASE_EDITORIAL,
                                                    }}
                                                />
                                                {!prefersReducedMotion && isActive && (
                                                    <circle r="3" fill="#F7F5F0">
                                                        <animateMotion
                                                            dur="2.2s"
                                                            repeatCount="indefinite"
                                                            path={pathD}
                                                        />
                                                    </circle>
                                                )}
                                            </g>
                                        );
                                    })}

                                    <motion.path
                                        d="M 172 110 L 312 110"
                                        stroke="#F7F5F0"
                                        strokeOpacity="0.45"
                                        strokeWidth="1.25"
                                        initial={prefersReducedMotion ? false : { pathLength: 0 }}
                                        whileInView={{ pathLength: 1 }}
                                        viewport={{ once: true, amount: 0.3 }}
                                        transition={{ duration: 0.75, delay: 0.3, ease: EASE_EDITORIAL }}
                                    />
                                    {!prefersReducedMotion && (
                                        <circle r="2.5" fill="#F7F5F0">
                                            <animateMotion
                                                dur="2.2s"
                                                begin="0.6s"
                                                repeatCount="indefinite"
                                                path="M 172 110 L 312 110"
                                            />
                                        </circle>
                                    )}
                                </svg>

                                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-[#151515] border border-[#F7F5F0]/35 flex items-center justify-center shadow-[0_0_0_8px_#1A1A19]">
                                    <AsteroidMark
                                        className="w-8 h-8 text-[#F7F5F0]"
                                        strokeColor="#F7F5F0"
                                    />
                                </div>
                            </div>

                            {/* Mobile vertical orchestration connector */}
                            <div className="flex lg:hidden flex-col items-center gap-2 py-2" aria-hidden="true">
                                <span className="w-px h-6 bg-[#3A3834]" />
                                <div className="w-12 h-12 rounded-full bg-[#151515] border border-[#F7F5F0]/35 flex items-center justify-center">
                                    <AsteroidMark
                                        className="w-6 h-6 text-[#F7F5F0]"
                                        strokeColor="#F7F5F0"
                                    />
                                </div>
                                <span className="w-px h-6 bg-[#3A3834]" />
                            </div>

                            <span className="font-technical text-[0.6875rem] uppercase tracking-[0.14em] text-[#A39F98]">
                                /api/ai · /api/search · /api/code
                            </span>
                        </div>

                        {/* Right: Unified Output Node */}
                        <div className="lg:col-span-4 rounded-xl border border-[#2B2A27] bg-[#151515] p-5 sm:p-6 space-y-4">
                            <div className="flex items-center justify-between border-b border-[#2B2A27] pb-3">
                                <span className="font-technical text-[0.75rem] text-[#F7F5F0]">
                                    {activeModel.name} · {activeModel.model}
                                </span>
                                <span className="font-technical text-[0.6875rem] text-[#A39F98]">
                                    Active Route
                                </span>
                            </div>

                            <p className="font-interface text-[0.9375rem] leading-[1.6] text-[#DDD9D0]">
                                {activeModel.role}
                            </p>

                            <div className="pt-2 space-y-2 border-t border-[#2B2A27]">
                                <div className="flex items-center justify-between text-[0.75rem]">
                                    <span className="text-[#A39F98]">Grounding</span>
                                    <span className="font-technical text-[#F7F5F0]">
                                        Serper Web + Scholar
                                    </span>
                                </div>
                                <div className="flex items-center justify-between text-[0.75rem]">
                                    <span className="text-[#A39F98]">Output Format</span>
                                    <span className="font-technical text-[#F7F5F0]">
                                        Cited Synthesis & Code
                                    </span>
                                </div>
                                <div className="flex items-center justify-between text-[0.75rem]">
                                    <span className="text-[#A39F98]">Identifier</span>
                                    <span className="font-technical text-[#A39F98]">
                                        {activeModel.endpoint}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
