"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@clerk/nextjs";
import { ArrowRight, Loader2, Search } from "lucide-react";
import { v4 as uuidv4 } from "uuid";
import { supabase } from "@/services/supabase";

/**
 * Interactive Hero Search Bar.
 * - Real ⌘K / Ctrl+K keyboard shortcut wired to focus the input.
 * - Real submission: when signed in, saves to Supabase Library & routes
 *   straight to /search/[libId]; when signed out, routes to /search
 *   (which Clerk redirects cleanly into the real sign-in flow).
 */
export default function HeroSearch() {
    const [query, setQuery] = useState("");
    const [focused, setFocused] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [shortcutLabel, setShortcutLabel] = useState("⌘K");
    const inputRef = useRef(null);
    const router = useRouter();
    const { user, isSignedIn } = useUser();

    useEffect(() => {
        if (typeof navigator !== "undefined") {
            const isMac = /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent);
            setShortcutLabel(isMac ? "⌘K" : "Ctrl K");
        }

        const handleGlobalKeyDown = (e) => {
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
                e.preventDefault();
                inputRef.current?.focus();
            }
        };

        window.addEventListener("keydown", handleGlobalKeyDown);
        return () => window.removeEventListener("keydown", handleGlobalKeyDown);
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const trimmed = query.trim();

        if (!isSignedIn) {
            router.push("/search");
            return;
        }

        if (!trimmed) {
            router.push("/search");
            return;
        }

        setSubmitting(true);
        try {
            const libId = uuidv4();
            const { error } = await supabase.from("Library").insert([
                {
                    searchInput: trimmed,
                    userEmail: user?.primaryEmailAddress?.emailAddress,
                    type: "Search",
                    libId,
                    aiModel: "groq",
                },
            ]);

            if (error) {
                console.error("Landing search insert error:", error);
                router.push("/search");
                return;
            }

            router.push(`/search/${libId}?model=groq`);
        } catch (err) {
            console.error("Landing search error:", err);
            router.push("/search");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            role="search"
            aria-label="Search Asteroid"
            className="w-full max-w-[540px]"
        >
            <div
                onClick={() => inputRef.current?.focus()}
                className={`group relative flex items-center gap-3 rounded-2xl bg-[#FFFFFF] border px-4 py-3 sm:px-5 sm:py-3.5 transition-all duration-200 cursor-text ${
                    focused
                        ? "border-[#111111]/45 shadow-paper-focus"
                        : "border-[#E7E3DC] shadow-paper hover:border-[#111111]/25"
                }`}
            >
                <Search
                    className={`w-[18px] h-[18px] shrink-0 transition-colors duration-200 ${
                        focused ? "text-[#111111]" : "text-[#77746F]"
                    }`}
                    strokeWidth={1.75}
                    aria-hidden="true"
                />

                <input
                    ref={inputRef}
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onFocus={() => setFocused(true)}
                    onBlur={() => setFocused(false)}
                    placeholder="Ask anything..."
                    aria-label="Ask anything"
                    className="flex-1 min-w-0 bg-transparent text-[0.9375rem] sm:text-[1rem] text-[#111111] placeholder:text-[#9E9A93] outline-none font-interface font-normal"
                />

                <div className="flex items-center gap-2 shrink-0">
                    <kbd
                        className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-md bg-[#F7F5F0] border border-[#E7E3DC] font-technical text-[0.6875rem] text-[#77746F] tracking-wide select-none"
                        title="Focus search"
                    >
                        {shortcutLabel}
                    </kbd>

                    <button
                        type="submit"
                        disabled={submitting}
                        aria-label="Submit search"
                        className={`inline-flex items-center justify-center w-8 h-8 rounded-xl transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] ${
                            query.trim().length > 0
                                ? "bg-[#111111] text-[#F7F5F0] hover:bg-[#292826]"
                                : "bg-[#F7F5F0] text-[#77746F] hover:bg-[#E7E3DC] hover:text-[#111111]"
                        }`}
                    >
                        {submitting ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                            <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                        )}
                    </button>
                </div>
            </div>
        </form>
    );
}
