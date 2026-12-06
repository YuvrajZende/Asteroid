"use client";

import React from "react";
import Link from "next/link";
import { AsteroidWordmark } from "./AsteroidMark";

const FOOTER_COLUMNS = [
    {
        heading: "Product",
        links: [
            { label: "Web Search", href: "/search" },
            { label: "Deep Think", href: "/search" },
            { label: "Discover", href: "/discover" },
            { label: "Library", href: "/library" },
        ],
    },
    {
        heading: "Research",
        links: [
            { label: "Research Papers", href: "/research" },
            { label: "Workspace Preview", href: "#showcase" },
            { label: "Workflow", href: "#workflow" },
        ],
    },
    {
        heading: "Resources",
        links: [
            { label: "Capabilities", href: "#capabilities" },
            { label: "Multi-Model Architecture", href: "#models" },
            { label: "Sign in", href: "/sign-in" },
            { label: "Create account", href: "/sign-up" },
        ],
    },
    {
        heading: "Company",
        links: [
            { label: "Asteroid", href: "/" },
            { label: "Get started", href: "/search" },
        ],
    },
];

/**
 * Phase 9 — Minimal Footer
 * Includes only real routes and section destinations present in the app.
 */
export default function Footer() {
    return (
        <footer
            id="resources"
            className="bg-[#F7F5F0] text-[#111111] border-t border-[#E7E3DC] py-16 sm:py-20"
        >
            <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-12 border-b border-[#E7E3DC]">
                    {/* Brand mark */}
                    <div className="lg:col-span-4 space-y-4">
                        <Link
                            href="/"
                            className="inline-block text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111] rounded-sm"
                        >
                            <AsteroidWordmark />
                        </Link>
                        <p className="font-interface text-[0.875rem] leading-[1.6] text-[#77746F] max-w-xs">
                            AI-powered search, research, and creation grounded in real sources and multiple models.
                        </p>
                    </div>

                    {/* Columns */}
                    <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
                        {FOOTER_COLUMNS.map((col) => (
                            <div key={col.heading}>
                                <p className="font-technical text-[0.6875rem] uppercase tracking-[0.12em] text-[#77746F] mb-4">
                                    {col.heading}
                                </p>
                                <ul className="space-y-2.5">
                                    {col.links.map((item) => (
                                        <li key={item.label}>
                                            <Link
                                                href={item.href}
                                                prefetch={item.href.startsWith("/") && item.href !== "/" ? false : undefined}
                                                className="nav-link-underline inline-block font-interface text-[0.875rem] text-[#111111]/85 hover:text-[#111111] transition-colors"
                                            >
                                                {item.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[0.8125rem] text-[#77746F]">
                    <p>© {new Date().getFullYear()} Asteroid. All rights reserved.</p>
                    <p className="font-technical text-[0.75rem]">
                        Groq · Gemini · OpenRouter · z.ai
                    </p>
                </div>
            </div>
        </footer>
    );
}
