"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
    AnimatePresence,
    motion,
    useInView,
    useMotionValue,
    useReducedMotion,
    useScroll,
    useSpring,
    useTransform,
} from "motion/react";
import {
    BookOpen,
    Check,
    ChevronDown,
    Code2,
    Compass,
    Copy,
    ExternalLink,
    GalleryHorizontalEnd,
    Globe,
    Image as ImageIcon,
    MessageSquare,
    RotateCcw,
    Search,
    SendHorizontal,
    Share2,
    Sparkles,
} from "lucide-react";
import { AsteroidMark } from "./AsteroidMark";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];
const DEMO_QUERY = "How does sparse attention scale context?";

const SHOWCASE_SOURCES = [
    {
        number: 1,
        domain: "arxiv.org",
        title: "Attention Is All You Need — Sparse & Linear Variants",
        snippet:
            "Survey of sub-quadratic attention formulations and memory footprint reduction across long context lengths.",
    },
    {
        number: 2,
        domain: "pytorch.org",
        title: "Scaled Dot-Product Attention & FlashAttention Kernels",
        snippet:
            "Tiling memory-hierarchy execution reduces HBM reads and scales sequence lengths without materializing N×N matrices.",
    },
    {
        number: 3,
        domain: "huggingface.co",
        title: "Long-Context Transformer Benchmarks & KV Cache Compression",
        snippet:
            "Practical trade-offs between sliding window attention, grouped-query attention, and ring-attention routing.",
    },
    {
        number: 4,
        domain: "research.google",
        title: "Efficient Transformers: A Survey of Memory Complexity",
        snippet:
            "Taxonomy of fixed patterns, learnable sparsity, and low-rank projections in modern sequence models.",
    },
];

const CODE_SNIPPETS = {
    Python: `def sliding_window_mask(seq_len: int, window: int):
    """Builds a causal local attention mask of shape (seq_len, seq_len)."""
    mask = []
    for i in range(seq_len):
        row = [1 if 0 <= i - j <= window else 0 for j in range(seq_len)]
        mask.append(row)
    return mask`,
    "C++": `#include <vector>

std::vector<std::vector<int>> slidingWindowMask(int seqLen, int window) {
    std::vector<std::vector<int>> mask(seqLen, std::vector<int>(seqLen, 0));
    for (int i = 0; i < seqLen; ++i) {
        for (int j = std::max(0, i - window); j <= i; ++j) mask[i][j] = 1;
    }
    return mask;
}`,
    JavaScript: `export function slidingWindowMask(seqLen, window) {
  return Array.from({ length: seqLen }, (_, i) =>
    Array.from({ length: seqLen }, (_, j) => (j <= i && i - j <= window ? 1 : 0))
  );
}`,
    Java: `public static int[][] slidingWindowMask(int seqLen, int window) {
    int[][] mask = new int[seqLen][seqLen];
    for (int i = 0; i < seqLen; i++) {
        for (int j = Math.max(0, i - window); j <= i; j++) mask[i][j] = 1;
    }
    return mask;
}`,
};

const RESEARCH_PREVIEW_PAPERS = [
    {
        category: "AI & ML",
        icon: "/icons/ai.png",
        title: "FlashAttention-3: Fast and Accurate Attention with Asynchrony",
        authors: "J. Shah, G. Bikshandi, Y. Zhang, V. Thakkar, T. Dao",
        year: "2024",
    },
    {
        category: "Physics",
        icon: "/icons/physics.png",
        title: "Topological Quantum Error Correction on Planar Lattices",
        authors: "M. Hastings, J. Haah",
        year: "2024",
    },
    {
        category: "Biology",
        icon: "/icons/biology.png",
        title: "Accurate Structure Prediction of Biomolecular Interactions",
        authors: "J. Abramson, J. Adler, J. Dunger et al.",
        year: "2024",
    },
];

const DISCOVER_PREVIEW_NEWS = [
    {
        category: "Technology",
        icon: "/icons/technology.png",
        source: "MIT Technology Review",
        time: "2h ago",
        title: "Open-weight reasoning models narrow the inference gap on local clusters",
    },
    {
        category: "Science",
        icon: "/icons/science.png",
        source: "Nature",
        time: "5h ago",
        title: "New interferometry baselines resolve protoplanetary dust rings in unprecedented detail",
    },
    {
        category: "AI & ML",
        icon: "/icons/ai.png",
        source: "Ars Technica",
        time: "7h ago",
        title: "Multi-source citation grounding reduces hallucination rates in technical synthesis",
    },
];

const STORY_LABELS = [
    "1. Question",
    "2. Expand",
    "3. Sources",
    "4. Synthesis",
    "5. Workspace",
];

/**
 * Phase 5 & Advanced Motion Section 3 + 4 — Immersive Product Showcase:
 * Mirrors Asteroid's real workspace:
 * - Interactive AppSidebar views (Answer Thread, Home / ChatInputBox, Discover, Research)
 * - Answer / Links / Images / Code tabs + CodeResponseUI + Sources + Community Feedback
 * - Scroll-linked Product Frame Expansion + 5-Stage Product Storytelling Animation
 */
export default function ProductShowcase() {
    const [sidebarView, setSidebarView] = useState("thread"); // 'thread' | 'home' | 'discover' | 'research'
    const [activeTab, setActiveTab] = useState("answer"); // 'answer' | 'links' | 'images' | 'code'
    const [activeLang, setActiveLang] = useState("Python");
    const [copied, setCopied] = useState(false);

    const prefersReducedMotion = useReducedMotion();
    const sectionRef = useRef(null);
    const frameRef = useRef(null);
    const inView = useInView(frameRef, { once: true, amount: 0.08 });

    const [storyStage, setStoryStage] = useState(prefersReducedMotion ? 5 : 1);
    const [typedCount, setTypedCount] = useState(prefersReducedMotion ? DEMO_QUERY.length : 0);
    const [replayKey, setReplayKey] = useState(0);

    // Scroll-linked Product Frame Expansion
    const { scrollYProgress: frameScroll } = useScroll({
        target: sectionRef,
        offset: ["start 0.92", "start 0.3"],
    });
    const smoothExpand = useSpring(frameScroll, { stiffness: 120, damping: 24, mass: 0.35 });
    const frameScale = useTransform(smoothExpand, [0, 1], [0.94, 1]);
    const frameY = useTransform(smoothExpand, [0, 1], [28, 0]);
    const frameClip = useTransform(
        smoothExpand,
        [0, 1],
        ["inset(2% 2% 2% 2% round 22px)", "inset(0% 0% 0% 0% round 16px)"]
    );

    // Subtle pointer responsiveness
    const pointerX = useMotionValue(0);
    const pointerY = useMotionValue(0);
    const smoothX = useSpring(pointerX, { stiffness: 140, damping: 24 });
    const smoothY = useSpring(pointerY, { stiffness: 140, damping: 24 });
    const rotateY = useTransform(smoothX, [-0.5, 0.5], [-0.9, 0.9]);
    const rotateX = useTransform(smoothY, [-0.5, 0.5], [0.8, -0.8]);

    useEffect(() => {
        if (prefersReducedMotion) {
            setStoryStage(5);
            setTypedCount(DEMO_QUERY.length);
            return;
        }
        if (!inView && replayKey === 0) return;

        setSidebarView("thread");
        setActiveTab("answer");
        setStoryStage(1);
        setTypedCount(0);

        let charIdx = 0;
        const typeTimer = setInterval(() => {
            charIdx += 2;
            if (charIdx >= DEMO_QUERY.length) {
                setTypedCount(DEMO_QUERY.length);
                clearInterval(typeTimer);
            } else {
                setTypedCount(charIdx);
            }
        }, 26);

        const t2 = setTimeout(() => setStoryStage(2), 480);
        const t3 = setTimeout(() => setStoryStage(3), 880);
        const t4 = setTimeout(() => setStoryStage(4), 1340);
        const t5 = setTimeout(() => setStoryStage(5), 1820);

        return () => {
            clearInterval(typeTimer);
            clearTimeout(t2);
            clearTimeout(t3);
            clearTimeout(t4);
            clearTimeout(t5);
        };
    }, [inView, replayKey, prefersReducedMotion]);

    const handlePointerMove = (e) => {
        if (prefersReducedMotion || !frameRef.current) return;
        const rect = frameRef.current.getBoundingClientRect();
        pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
        pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
    };

    const handlePointerLeave = () => {
        pointerX.set(0);
        pointerY.set(0);
    };

    const handleCopy = () => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1600);
    };

    const handleReplay = () => {
        setReplayKey((k) => k + 1);
    };

    const displayedQuery = DEMO_QUERY.slice(0, typedCount);

    return (
        <section id="showcase" ref={sectionRef} className="py-16 sm:py-24 lg:py-28">
            <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
                {/* Editorial framing header + single-row storytelling telemetry */}
                <div className="flex flex-col xl:flex-row xl:items-end xl:justify-between gap-6 mb-10 sm:mb-14">
                    <motion.div
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.35 }}
                        transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
                        className="max-w-xl"
                    >
                        <p className="font-technical text-[0.75rem] uppercase tracking-[0.14em] text-[#77746F] mb-3">
                            The Workspace
                        </p>
                        <h2 className="font-editorial text-[#111111] text-[clamp(2rem,4vw,3.25rem)] leading-[1.06]">
                            Answers anchored in{" "}
                            <em className="italic font-normal">verifiable</em> context.
                        </h2>
                    </motion.div>

                    {/* Compact single-row telemetry + Replay */}
                    <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0">
                        <div className="inline-flex flex-wrap sm:flex-nowrap items-center gap-1 p-1 rounded-full bg-[#EFECE5]/80 border border-[#E7E3DC]">
                            {STORY_LABELS.map((label, idx) => {
                                const stageNum = idx + 1;
                                const active = storyStage >= stageNum;
                                return (
                                    <button
                                        key={label}
                                        type="button"
                                        onClick={() => {
                                            setSidebarView("thread");
                                            setStoryStage(stageNum);
                                            setTypedCount(DEMO_QUERY.length);
                                        }}
                                        className={`px-2.5 py-1 rounded-full font-technical text-[0.65rem] whitespace-nowrap transition-colors ${
                                            active
                                                ? "bg-[#FFFFFF] text-[#111111] shadow-2xs"
                                                : "text-[#77746F] hover:text-[#111111]"
                                        }`}
                                    >
                                        {label}
                                    </button>
                                );
                            })}
                        </div>

                        {!prefersReducedMotion && (
                            <button
                                type="button"
                                onClick={handleReplay}
                                aria-label="Replay workspace sequence"
                                title="Replay sequence"
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#E7E3DC] bg-[#FFFFFF] text-[0.75rem] font-medium text-[#77746F] hover:text-[#111111] hover:border-[#111111]/30 transition-colors whitespace-nowrap shrink-0"
                            >
                                <RotateCcw className="w-3 h-3" />
                                <span>Replay</span>
                            </button>
                        )}
                    </div>
                </div>

                {/* Scroll-linked Product Frame Expansion */}
                <motion.div
                    ref={frameRef}
                    onPointerMove={handlePointerMove}
                    onPointerLeave={handlePointerLeave}
                    style={
                        prefersReducedMotion
                            ? undefined
                            : {
                                  scale: frameScale,
                                  y: frameY,
                                  clipPath: frameClip,
                                  rotateX,
                                  rotateY,
                                  transformPerspective: 1400,
                              }
                    }
                    className="rounded-2xl border border-[#E7E3DC] bg-[#FFFFFF] shadow-showcase overflow-hidden"
                >
                    {/* Minimal Browser Chrome */}
                    <div className="flex items-center justify-between px-4 sm:px-5 py-3 border-b border-[#E7E3DC] bg-[#FAF9F6]">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-[#DED9D0]" />
                            <span className="w-2.5 h-2.5 rounded-full bg-[#DED9D0]" />
                            <span className="w-2.5 h-2.5 rounded-full bg-[#DED9D0]" />
                        </div>

                        <div className="px-3.5 py-1 rounded-md bg-[#F7F5F0] border border-[#E7E3DC] font-technical text-[0.6875rem] text-[#77746F] truncate max-w-[220px] sm:max-w-xs">
                            {sidebarView === "home"
                                ? "asteroid / search"
                                : sidebarView === "discover"
                                ? "asteroid / discover"
                                : sidebarView === "research"
                                ? "asteroid / research"
                                : "asteroid / search / thread"}
                        </div>

                        <div className="hidden sm:flex items-center gap-1.5 font-technical text-[0.6875rem] text-[#77746F]">
                            <span
                                className={`w-1.5 h-1.5 rounded-full transition-colors ${
                                    storyStage >= 2 ? "bg-[#111111]" : "bg-[#BDB8AF]"
                                }`}
                            />
                            <span>Deep Think</span>
                        </div>
                    </div>

                    {/* Real Application Layout: Interactive AppSidebar + Workspace Pane */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[560px]">
                        {/* Left Sidebar mirroring AppSidebar.jsx */}
                        <aside className="hidden lg:flex lg:col-span-3 flex-col justify-between border-r border-[#E7E3DC] bg-[#FAF9F6] p-5">
                            <div>
                                <div className="flex items-center gap-2.5 px-2 pb-5 mb-4 border-b border-[#E7E3DC]">
                                    <AsteroidMark className="w-6 h-6 text-[#111111]" />
                                    <span className="font-interface font-semibold text-[0.9375rem] tracking-tight text-[#111111]">
                                        Asteroid
                                    </span>
                                </div>

                                <div className="space-y-1 text-[0.875rem]">
                                    {[
                                        { id: "home", label: "Home", icon: Search },
                                        { id: "discover", label: "Discover", icon: Compass },
                                        { id: "research", label: "Research", icon: BookOpen },
                                        { id: "thread", label: "Library Thread", icon: GalleryHorizontalEnd },
                                    ].map((item) => {
                                        const Icon = item.icon;
                                        const isActive = sidebarView === item.id;
                                        return (
                                            <button
                                                key={item.id}
                                                type="button"
                                                onClick={() => {
                                                    setSidebarView(item.id);
                                                    setStoryStage(5);
                                                    setTypedCount(DEMO_QUERY.length);
                                                }}
                                                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors ${
                                                    isActive
                                                        ? "bg-[#EFECE5] text-[#111111] font-medium"
                                                        : "text-[#77746F] hover:text-[#111111] hover:bg-[#EFECE5]/50"
                                                }`}
                                            >
                                                <Icon className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                                                <span>{item.label}</span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            <div className="pt-4 border-t border-[#E7E3DC]">
                                <p className="font-technical text-[0.6875rem] uppercase tracking-[0.1em] text-[#9E9A93] mb-2">
                                    Active Model
                                </p>
                                <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-[#FFFFFF] border border-[#E7E3DC]">
                                    <span className="text-[0.8125rem] font-medium text-[#111111]">
                                        Gemini 2.0 Flash
                                    </span>
                                    <span className="font-technical text-[0.6875rem] text-[#77746F]">
                                        4 models
                                    </span>
                                </div>
                            </div>
                        </aside>

                        {/* Main Workspace Pane */}
                        <div className="lg:col-span-9 flex flex-col justify-between bg-[#FFFFFF]">
                            {/* Mobile quick-switcher for real app views */}
                            <div className="flex lg:hidden items-center gap-1.5 px-4 pt-3 overflow-x-auto">
                                {[
                                    { id: "thread", label: "Search Thread" },
                                    { id: "home", label: "Home" },
                                    { id: "research", label: "Research" },
                                    { id: "discover", label: "Discover" },
                                ].map((item) => (
                                    <button
                                        key={item.id}
                                        type="button"
                                        onClick={() => {
                                            setSidebarView(item.id);
                                            setStoryStage(5);
                                            setTypedCount(DEMO_QUERY.length);
                                        }}
                                        className={`px-3 py-1 rounded-full text-[0.75rem] font-medium whitespace-nowrap border ${
                                            sidebarView === item.id
                                                ? "bg-[#111111] text-[#F7F5F0] border-[#111111]"
                                                : "bg-[#F7F5F0] text-[#77746F] border-[#E7E3DC]"
                                        }`}
                                    >
                                        {item.label}
                                    </button>
                                ))}
                            </div>

                            {/* VIEW A: SEARCH THREAD (/search/[libId]) */}
                            {sidebarView === "thread" && (
                                <>
                                    {/* Result Header Tabs + Query Pill + Share */}
                                    <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-7 py-3.5 border-b border-[#E7E3DC]">
                                        <motion.div
                                            role="tablist"
                                            aria-label="Product showcase view"
                                            animate={{ opacity: storyStage >= 2 ? 1 : 0.45 }}
                                            transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                                            className="inline-flex items-center gap-1 p-1 rounded-full bg-[#F7F5F0] border border-[#E7E3DC]"
                                        >
                                            {[
                                                { id: "answer", label: "Answer", icon: Sparkles },
                                                { id: "links", label: "Links", icon: Globe },
                                                { id: "images", label: "Images", icon: ImageIcon },
                                                { id: "code", label: "Code", icon: Code2 },
                                            ].map((tab) => {
                                                const Icon = tab.icon;
                                                const isActive = activeTab === tab.id;
                                                return (
                                                    <button
                                                        key={tab.id}
                                                        role="tab"
                                                        aria-selected={isActive}
                                                        type="button"
                                                        onClick={() => {
                                                            setStoryStage(5);
                                                            setTypedCount(DEMO_QUERY.length);
                                                            setActiveTab(tab.id);
                                                        }}
                                                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[0.8125rem] font-medium transition-all ${
                                                            isActive
                                                                ? "bg-[#FFFFFF] text-[#111111] shadow-xs border border-[#E7E3DC]"
                                                                : "text-[#77746F] hover:text-[#111111]"
                                                        }`}
                                                    >
                                                        <Icon className="w-3.5 h-3.5" strokeWidth={1.75} />
                                                        <span>{tab.label}</span>
                                                    </button>
                                                );
                                            })}
                                        </motion.div>

                                        <div className="hidden sm:flex items-center gap-2.5">
                                            <motion.div
                                                layout
                                                transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
                                                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111111] text-[#F7F5F0] text-[0.75rem] font-medium max-w-[280px]"
                                            >
                                                <span className="truncate">{displayedQuery || " "}</span>
                                                {storyStage === 1 && !prefersReducedMotion && (
                                                    <span className="inline-block w-[1.5px] h-3.5 bg-[#F7F5F0] animate-pulse" />
                                                )}
                                            </motion.div>

                                            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#E7E3DC] text-[0.75rem] font-medium text-[#77746F]">
                                                <Share2 className="w-3.5 h-3.5" />
                                                <span>Share</span>
                                            </span>
                                        </div>
                                    </div>

                                    {/* Tab Body */}
                                    <div className="p-5 sm:p-7 lg:p-8 flex-1 space-y-6">
                                        <div className="flex justify-end sm:hidden">
                                            <div className="px-4 py-2 rounded-2xl bg-[#111111] text-[#F7F5F0] text-[0.8125rem] font-medium">
                                                {displayedQuery}
                                            </div>
                                        </div>

                                        {activeTab === "answer" && (
                                            <div className="space-y-5">
                                                <motion.div
                                                    animate={{
                                                        opacity: storyStage >= 2 ? 1 : 0.3,
                                                        y: storyStage >= 2 ? 0 : 6,
                                                    }}
                                                    transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
                                                    className="flex items-center gap-2 text-[0.75rem] font-technical text-[#77746F]"
                                                >
                                                    <Sparkles className="w-3.5 h-3.5 text-[#111111]" />
                                                    <span>
                                                        {storyStage < 3
                                                            ? "SEARCHING WEB & RESEARCH SOURCES..."
                                                            : "AI-POWERED ANSWER · 4 VERIFIED SOURCES"}
                                                    </span>
                                                </motion.div>

                                                <AnimatePresence mode="wait">
                                                    {storyStage >= 4 ? (
                                                        <motion.div
                                                            key="answer-body"
                                                            initial={
                                                                prefersReducedMotion
                                                                    ? false
                                                                    : {
                                                                          opacity: 0,
                                                                          y: 12,
                                                                          clipPath: "inset(0 0 18% 0)",
                                                                      }
                                                            }
                                                            animate={{
                                                                opacity: 1,
                                                                y: 0,
                                                                clipPath: "inset(0 0 0% 0)",
                                                            }}
                                                            transition={{
                                                                duration: 0.6,
                                                                ease: EASE_EDITORIAL,
                                                            }}
                                                            className="space-y-5"
                                                        >
                                                            <div className="space-y-2.5">
                                                                <h3 className="font-interface font-semibold text-[1.125rem] text-[#111111]">
                                                                    Overview
                                                                </h3>
                                                                <p className="text-[0.9375rem] leading-[1.68] text-[#3B3936]">
                                                                    Standard self-attention computes pairwise weights
                                                                    across every token, requiring{" "}
                                                                    <code className="font-technical text-[0.8125rem] px-1.5 py-0.5 rounded bg-[#F7F5F0] border border-[#E7E3DC]">
                                                                        O(N²)
                                                                    </code>{" "}
                                                                    memory as context length grows{" "}
                                                                    <span className="inline-flex items-center justify-center w-4 h-4 rounded bg-[#EFECE5] text-[#111111] font-technical text-[0.625rem] align-middle">
                                                                        1
                                                                    </span>
                                                                    . Sparse attention restricts each token to a
                                                                    structured subset of neighbors—such as sliding local
                                                                    windows paired with periodic global anchors—reducing
                                                                    memory complexity toward{" "}
                                                                    <code className="font-technical text-[0.8125rem] px-1.5 py-0.5 rounded bg-[#F7F5F0] border border-[#E7E3DC]">
                                                                        O(N√N)
                                                                    </code>{" "}
                                                                    or linear{" "}
                                                                    <code className="font-technical text-[0.8125rem] px-1.5 py-0.5 rounded bg-[#F7F5F0] border border-[#E7E3DC]">
                                                                        O(N·w)
                                                                    </code>{" "}
                                                                    scaling while preserving long-range propagation
                                                                    across layers{" "}
                                                                    <span className="inline-flex items-center justify-center w-4 h-4 rounded bg-[#EFECE5] text-[#111111] font-technical text-[0.625rem] align-middle">
                                                                        2
                                                                    </span>{" "}
                                                                    <span className="inline-flex items-center justify-center w-4 h-4 rounded bg-[#EFECE5] text-[#111111] font-technical text-[0.625rem] align-middle">
                                                                        4
                                                                    </span>
                                                                    .
                                                                </p>
                                                            </div>

                                                            <div className="p-4 rounded-xl bg-[#F7F5F0] border border-[#E7E3DC]">
                                                                <h4 className="font-technical text-[0.75rem] uppercase tracking-[0.1em] text-[#111111] mb-2 flex items-center gap-2">
                                                                    <Sparkles className="w-3.5 h-3.5" />
                                                                    Key Takeaways
                                                                </h4>
                                                                <ul className="space-y-1.5 text-[0.875rem] text-[#3B3936]">
                                                                    <li className="flex items-start gap-2">
                                                                        <span className="text-[#77746F]">•</span>
                                                                        <span>
                                                                            Local windowing captures immediate syntactic
                                                                            dependencies at constant cost per token [1].
                                                                        </span>
                                                                    </li>
                                                                    <li className="flex items-start gap-2">
                                                                        <span className="text-[#77746F]">•</span>
                                                                        <span>
                                                                            Tiled SRAM kernels avoid materializing the
                                                                            full attention matrix in GPU HBM [2].
                                                                        </span>
                                                                    </li>
                                                                </ul>
                                                            </div>
                                                        </motion.div>
                                                    ) : (
                                                        <motion.div
                                                            key="answer-skeleton"
                                                            initial={{ opacity: 0.4 }}
                                                            animate={{ opacity: 1 }}
                                                            exit={{ opacity: 0 }}
                                                            className="space-y-3 py-2"
                                                            aria-hidden="true"
                                                        >
                                                            <div className="h-4 w-28 rounded bg-[#EFECE5]" />
                                                            <div className="h-3.5 w-full rounded bg-[#F7F5F0]" />
                                                            <div className="h-3.5 w-5/6 rounded bg-[#F7F5F0]" />
                                                            <div className="h-3.5 w-2/3 rounded bg-[#F7F5F0]" />
                                                        </motion.div>
                                                    )}
                                                </AnimatePresence>

                                                {/* Stage 3: Sources Grid */}
                                                <div className="pt-4 border-t border-[#E7E3DC]">
                                                    <p className="font-technical text-[0.6875rem] uppercase tracking-[0.12em] text-[#77746F] mb-3">
                                                        Sources
                                                    </p>
                                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                                        {SHOWCASE_SOURCES.map((source, idx) => (
                                                            <motion.div
                                                                key={source.number}
                                                                initial={false}
                                                                animate={{
                                                                    opacity: storyStage >= 3 ? 1 : 0.18,
                                                                    y: storyStage >= 3 ? 0 : 8,
                                                                }}
                                                                transition={{
                                                                    duration: 0.42,
                                                                    delay: storyStage >= 3 ? idx * 0.06 : 0,
                                                                    ease: EASE_EDITORIAL,
                                                                }}
                                                                className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-[#FAF9F6] border border-[#E7E3DC]/80"
                                                            >
                                                                <span className="inline-flex items-center justify-center w-5 h-5 rounded bg-[#EFECE5] text-[#111111] font-technical text-[0.6875rem] font-medium shrink-0">
                                                                    {source.number}
                                                                </span>
                                                                <div className="min-w-0 flex-1">
                                                                    <p className="text-[0.8125rem] font-medium text-[#111111] truncate">
                                                                        {source.title}
                                                                    </p>
                                                                    <p className="font-technical text-[0.6875rem] text-[#77746F] truncate">
                                                                        {source.domain}
                                                                    </p>
                                                                </div>
                                                            </motion.div>
                                                        ))}
                                                    </div>
                                                </div>

                                                {/* What People Are Saying strip mirroring search/[libId]/page.js */}
                                                <motion.div
                                                    animate={{ opacity: storyStage >= 5 ? 1 : 0.2 }}
                                                    transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
                                                    className="pt-4 border-t border-[#E7E3DC]"
                                                >
                                                    <div className="flex items-center gap-2 font-technical text-[0.6875rem] uppercase tracking-[0.12em] text-[#77746F] mb-2.5">
                                                        <MessageSquare className="w-3.5 h-3.5" />
                                                        <span>What People Are Saying</span>
                                                    </div>
                                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                                        <div className="px-3 py-2 rounded-lg border-l-2 border-[#111111]/40 bg-[#FAF9F6]">
                                                            <span className="font-technical text-[0.625rem] text-[#77746F]">
                                                                r/MachineLearning
                                                            </span>
                                                            <p className="text-[0.8125rem] text-[#111111] truncate">
                                                                Sliding window + sink tokens cut KV cache memory cleanly
                                                            </p>
                                                        </div>
                                                        <div className="px-3 py-2 rounded-lg border-l-2 border-[#77746F]/40 bg-[#FAF9F6]">
                                                            <span className="font-technical text-[0.625rem] text-[#77746F]">
                                                                X / Engineering
                                                            </span>
                                                            <p className="text-[0.8125rem] text-[#111111] truncate">
                                                                Ring attention & FlashAttention-3 benchmarks at 128k context
                                                            </p>
                                                        </div>
                                                    </div>
                                                </motion.div>
                                            </div>
                                        )}

                                        {activeTab === "links" && (
                                            <div className="space-y-3">
                                                {SHOWCASE_SOURCES.map((source) => (
                                                    <div
                                                        key={source.number}
                                                        className="p-4 rounded-xl border border-[#E7E3DC] bg-[#FAF9F6] flex items-start justify-between gap-4"
                                                    >
                                                        <div className="min-w-0">
                                                            <div className="flex items-center gap-2 mb-1">
                                                                <span className="font-technical text-[0.6875rem] text-[#77746F]">
                                                                    {source.domain}
                                                                </span>
                                                                <ExternalLink className="w-3 h-3 text-[#9E9A93]" />
                                                            </div>
                                                            <h4 className="font-medium text-[0.9375rem] text-[#111111] mb-1">
                                                                {source.title}
                                                            </h4>
                                                            <p className="text-[0.8125rem] text-[#77746F] leading-relaxed">
                                                                {source.snippet}
                                                            </p>
                                                        </div>
                                                        <span className="font-technical text-[0.75rem] text-[#77746F] shrink-0">
                                                            [{source.number}]
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>
                                        )}

                                        {activeTab === "images" && (
                                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                                {[
                                                    { title: "Dense N×N Matrix", note: "Quadratic memory growth" },
                                                    { title: "Sliding Local Window", note: "Linear O(N·w) footprint" },
                                                    { title: "Strided + Global Routing", note: "Long-range bridge tokens" },
                                                ].map((diagram, idx) => (
                                                    <div
                                                        key={diagram.title}
                                                        className="rounded-xl border border-[#E7E3DC] bg-[#FAF9F6] p-4 flex flex-col justify-between"
                                                    >
                                                        <div className="aspect-[4/3] rounded-lg bg-[#FFFFFF] border border-[#E7E3DC] p-3 mb-3 flex items-center justify-center">
                                                            <div className="grid grid-cols-6 gap-1 w-28 h-28">
                                                                {Array.from({ length: 36 }).map((_, cell) => {
                                                                    const r = Math.floor(cell / 6);
                                                                    const c = cell % 6;
                                                                    const active =
                                                                        idx === 0
                                                                            ? c <= r
                                                                            : idx === 1
                                                                            ? c <= r && r - c <= 1
                                                                            : (c <= r && r - c <= 1) || c === 0;
                                                                    return (
                                                                        <span
                                                                            key={cell}
                                                                            className={`rounded-[2px] ${
                                                                                active
                                                                                    ? "bg-[#111111]"
                                                                                    : "bg-[#EFECE5]"
                                                                            }`}
                                                                        />
                                                                    );
                                                                })}
                                                            </div>
                                                        </div>
                                                        <div>
                                                            <p className="text-[0.8125rem] font-medium text-[#111111]">
                                                                {diagram.title}
                                                            </p>
                                                            <p className="font-technical text-[0.6875rem] text-[#77746F]">
                                                                {diagram.note}
                                                            </p>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        )}

                                        {activeTab === "code" && (
                                            <div className="space-y-3">
                                                <div className="flex flex-wrap gap-2">
                                                    {Object.keys(CODE_SNIPPETS).map((lang) => (
                                                        <button
                                                            key={lang}
                                                            type="button"
                                                            onClick={() => setActiveLang(lang)}
                                                            className={`px-3 py-1.5 rounded-lg text-[0.8125rem] font-medium transition-colors ${
                                                                activeLang === lang
                                                                    ? "bg-[#111111] text-[#F7F5F0]"
                                                                    : "bg-[#F7F5F0] text-[#77746F] hover:text-[#111111]"
                                                            }`}
                                                        >
                                                            {lang}
                                                        </button>
                                                    ))}
                                                </div>

                                                <div className="rounded-xl overflow-hidden border border-[#2B2A27] bg-[#151515] text-[#F7F5F0]">
                                                    <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#2B2A27]">
                                                        <span className="font-technical text-[0.75rem] text-[#A39F98]">
                                                            {activeLang.toLowerCase()}
                                                        </span>
                                                        <button
                                                            type="button"
                                                            onClick={handleCopy}
                                                            className="inline-flex items-center gap-1.5 text-[0.75rem] text-[#A39F98] hover:text-[#F7F5F0] transition-colors"
                                                        >
                                                            {copied ? (
                                                                <>
                                                                    <Check className="w-3.5 h-3.5" />
                                                                    <span>Copied</span>
                                                                </>
                                                            ) : (
                                                                <>
                                                                    <Copy className="w-3.5 h-3.5" />
                                                                    <span>Copy</span>
                                                                </>
                                                            )}
                                                        </button>
                                                    </div>
                                                    <pre className="p-4 overflow-x-auto font-technical text-[0.8125rem] leading-[1.65] text-[#EDEAE3]">
                                                        <code>{CODE_SNIPPETS[activeLang]}</code>
                                                    </pre>
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    <motion.div
                                        animate={{ opacity: storyStage >= 5 ? 1 : 0.45 }}
                                        transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
                                        className="px-5 sm:px-7 py-4 border-t border-[#E7E3DC] bg-[#FAF9F6]"
                                    >
                                        <div className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-[#FFFFFF] border border-[#E7E3DC]">
                                            <div className="flex items-center gap-2.5 text-[#9E9A93] text-[0.875rem]">
                                                <Search className="w-4 h-4 shrink-0" />
                                                <span>Ask a follow-up...</span>
                                            </div>
                                            <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[#111111] text-[#F7F5F0]">
                                                <SendHorizontal className="w-3.5 h-3.5" />
                                            </span>
                                        </div>
                                    </motion.div>
                                </>
                            )}

                            {/* VIEW B: REAL CHATINPUTBOX HOME (/search) */}
                            {sidebarView === "home" && (
                                <div className="p-6 sm:p-10 flex-1 flex flex-col items-center justify-center text-center">
                                    <div className="mb-5 inline-flex items-center gap-3">
                                        <AsteroidMark className="w-9 h-9 text-[#111111]" />
                                        <span className="font-interface font-semibold tracking-[0.14em] text-[1.25rem] text-[#111111]">
                                            ASTEROID
                                        </span>
                                    </div>
                                    <h3 className="font-interface font-semibold text-[1.75rem] text-[#111111] mb-6">
                                        Hi, researcher
                                    </h3>
                                    <div className="w-full max-w-xl rounded-2xl border border-[#E7E3DC] bg-[#FFFFFF] shadow-paper overflow-hidden text-left">
                                        <div className="px-5 py-4 text-[#9E9A93] text-[1rem]">
                                            How can I help you today?
                                        </div>
                                        <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5 border-t border-[#E7E3DC] bg-[#FAF9F6]">
                                            <div className="flex items-center gap-2">
                                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFFFFF] border border-[#E7E3DC] text-[0.75rem] font-medium text-[#111111]">
                                                    <Globe className="w-3.5 h-3.5" />
                                                    Web Search
                                                </span>
                                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[0.75rem] font-medium text-[#77746F]">
                                                    <Sparkles className="w-3.5 h-3.5" />
                                                    Deep Think
                                                </span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <span className="inline-flex items-center gap-1 text-[0.75rem] font-medium text-[#77746F]">
                                                    Groq (Llama 3.1)
                                                    <ChevronDown className="w-3 h-3" />
                                                </span>
                                                <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[#111111] text-[#F7F5F0]">
                                                    <SendHorizontal className="w-3.5 h-3.5" />
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* VIEW C: REAL RESEARCH PAPERS (/research) */}
                            {sidebarView === "research" && (
                                <div className="p-6 sm:p-8 flex-1 space-y-6">
                                    <div>
                                        <div className="flex items-center gap-2.5 mb-1">
                                            <BookOpen className="w-5 h-5 text-[#111111]" />
                                            <h3 className="font-interface font-semibold text-[1.25rem] text-[#111111]">
                                                Research Papers
                                            </h3>
                                        </div>
                                        <p className="text-[0.8125rem] text-[#77746F]">
                                            Top research papers from Google Scholar • Updated weekly
                                        </p>
                                    </div>

                                    <div className="flex flex-wrap gap-2">
                                        {[
                                            { label: "AI & ML", icon: "/icons/ai.png", active: true },
                                            { label: "Technology", icon: "/icons/technology.png" },
                                            { label: "Physics", icon: "/icons/physics.png" },
                                            { label: "Mathematics", icon: "/icons/math.png" },
                                            { label: "Biology", icon: "/icons/biology.png" },
                                        ].map((cat) => (
                                            <span
                                                key={cat.label}
                                                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[0.75rem] font-medium border ${
                                                    cat.active
                                                        ? "bg-[#111111] text-[#F7F5F0] border-[#111111]"
                                                        : "bg-[#FAF9F6] text-[#77746F] border-[#E7E3DC]"
                                                }`}
                                            >
                                                <Image
                                                    src={cat.icon}
                                                    alt=""
                                                    width={14}
                                                    height={14}
                                                    className="w-3.5 h-3.5 object-contain"
                                                />
                                                {cat.label}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="space-y-3">
                                        {RESEARCH_PREVIEW_PAPERS.map((paper) => (
                                            <div
                                                key={paper.title}
                                                className="p-4 rounded-xl border border-[#E7E3DC] bg-[#FAF9F6] flex items-start justify-between gap-4"
                                            >
                                                <div className="flex items-start gap-3">
                                                    <Image
                                                        src={paper.icon}
                                                        alt=""
                                                        width={20}
                                                        height={20}
                                                        className="w-5 h-5 object-contain mt-0.5 shrink-0"
                                                    />
                                                    <div>
                                                        <h4 className="font-medium text-[0.9375rem] text-[#111111]">
                                                            {paper.title}
                                                        </h4>
                                                        <p className="text-[0.8125rem] text-[#77746F] mt-0.5">
                                                            {paper.authors} · {paper.year}
                                                        </p>
                                                    </div>
                                                </div>
                                                <span className="font-technical text-[0.6875rem] text-[#77746F] shrink-0">
                                                    {paper.category}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* VIEW D: REAL DISCOVER NEWS (/discover) */}
                            {sidebarView === "discover" && (
                                <div className="p-6 sm:p-8 flex-1 space-y-6">
                                    <div>
                                        <div className="flex items-center gap-2.5 mb-1">
                                            <Compass className="w-5 h-5 text-[#111111]" />
                                            <h3 className="font-interface font-semibold text-[1.25rem] text-[#111111]">
                                                Discover
                                            </h3>
                                        </div>
                                        <p className="text-[0.8125rem] text-[#77746F]">
                                            Explore trending news and topics from around the web
                                        </p>
                                    </div>

                                    <div className="flex flex-wrap gap-2">
                                        {[
                                            { label: "Top Stories", icon: "/icons/general.png", active: true },
                                            { label: "Technology", icon: "/icons/technology.png" },
                                            { label: "Science", icon: "/icons/science.png" },
                                            { label: "Business", icon: "/icons/business.png" },
                                        ].map((cat) => (
                                            <span
                                                key={cat.label}
                                                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[0.75rem] font-medium border ${
                                                    cat.active
                                                        ? "bg-[#111111] text-[#F7F5F0] border-[#111111]"
                                                        : "bg-[#FAF9F6] text-[#77746F] border-[#E7E3DC]"
                                                }`}
                                            >
                                                <Image
                                                    src={cat.icon}
                                                    alt=""
                                                    width={14}
                                                    height={14}
                                                    className="w-3.5 h-3.5 object-contain"
                                                />
                                                {cat.label}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="space-y-3">
                                        {DISCOVER_PREVIEW_NEWS.map((article) => (
                                            <div
                                                key={article.title}
                                                className="p-4 rounded-xl border border-[#E7E3DC] bg-[#FAF9F6] flex items-start gap-3"
                                            >
                                                <Image
                                                    src={article.icon}
                                                    alt=""
                                                    width={20}
                                                    height={20}
                                                    className="w-5 h-5 object-contain mt-0.5 shrink-0"
                                                />
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex items-center gap-2 font-technical text-[0.6875rem] text-[#77746F] mb-1">
                                                        <span>{article.source}</span>
                                                        <span>·</span>
                                                        <span>{article.time}</span>
                                                    </div>
                                                    <h4 className="font-medium text-[0.9375rem] text-[#111111]">
                                                        {article.title}
                                                    </h4>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
