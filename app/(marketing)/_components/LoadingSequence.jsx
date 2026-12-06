"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { AsteroidMark } from "./AsteroidMark";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

/**
 * Animation A — Short, non-blocking initial loading sequence.
 * Renders an ivory veil over the already-laid-out hero (zero layout shift),
 * reveals the Asteroid symbol and wordmark, waits briefly for critical fonts
 * with a strict timeout fallback, and transitions seamlessly into the hero.
 */
export default function LoadingSequence({ onComplete }) {
    const prefersReducedMotion = useReducedMotion();
    const [visible, setVisible] = useState(true);

    useEffect(() => {
        if (prefersReducedMotion) {
            setVisible(false);
            onComplete?.();
            return;
        }

        let settled = false;
        const finish = () => {
            if (settled) return;
            settled = true;
            setVisible(false);
            onComplete?.();
        };

        // Wait for critical fonts, capped by a crisp 620ms ceiling so visitors never wait
        const minHold = new Promise((resolve) => setTimeout(resolve, 480));
        const maxFallback = setTimeout(finish, 780);
        const fontsReady =
            typeof document !== "undefined" && document.fonts?.ready
                ? document.fonts.ready.catch(() => undefined)
                : Promise.resolve();

        Promise.all([minHold, fontsReady]).then(() => {
            clearTimeout(maxFallback);
            finish();
        });

        return () => {
            clearTimeout(maxFallback);
        };
    }, [prefersReducedMotion, onComplete]);

    if (prefersReducedMotion) return null;

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    key="asteroid-intro-veil"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.42, ease: EASE_EDITORIAL }}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-[#F7F5F0] pointer-events-none select-none"
                    aria-hidden="true"
                >
                    <div className="flex items-center gap-3">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.86 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.36, ease: EASE_EDITORIAL }}
                        >
                            <AsteroidMark className="w-8 h-8 text-[#111111]" />
                        </motion.div>

                        <div className="overflow-hidden">
                            <motion.span
                                initial={{ opacity: 0, x: -12 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.38, delay: 0.1, ease: EASE_EDITORIAL }}
                                className="block font-interface font-semibold tracking-[-0.02em] text-xl text-[#111111]"
                            >
                                Asteroid
                            </motion.span>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
