"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

/**
 * Hero monochromatic asteroid visual:
 * - Expanding Hero Reveal inside a circular clip-path mask.
 * - Studio background normalized to #F7F5F0 + direct mix-blend-multiply
 *   (no isolated mask stacking context) so zero edge halo appears.
 * - SVG pathLength stroke-drawing reveals the delicate elliptical orbital track
 *   and brings the single subtle orbital light point onto its trajectory.
 */
export default function AsteroidHeroArtwork({ ready = true }) {
    const prefersReducedMotion = useReducedMotion();

    return (
        <motion.div
            initial={
                prefersReducedMotion
                    ? false
                    : {
                          opacity: 0,
                          scale: 0.88,
                          clipPath: "circle(24% at 50% 50%)",
                      }
            }
            animate={
                ready
                    ? {
                          opacity: 1,
                          scale: 1,
                          clipPath: "circle(78% at 50% 50%)",
                      }
                    : prefersReducedMotion
                    ? { opacity: 1, scale: 1 }
                    : {
                          opacity: 0,
                          scale: 0.88,
                          clipPath: "circle(24% at 50% 50%)",
                      }
            }
            transition={{ duration: 1.05, delay: 0.34, ease: EASE_EDITORIAL }}
            className="relative w-full aspect-square max-w-[330px] sm:max-w-[420px] lg:max-w-[540px] mx-auto select-none pointer-events-none"
            aria-hidden="true"
        >
            {/* Monochromatic asteroid specimen blended directly into #F7F5F0 */}
            <Image
                src="/images/hero-asteroid.jpg"
                alt="Monochromatic sculpted asteroid"
                width={960}
                height={960}
                priority
                sizes="(max-width: 640px) 330px, (max-width: 1024px) 420px, 540px"
                className="w-full h-full object-contain mix-blend-multiply"
            />

            {/* Delicate vector orbital path with SVG pathLength drawing + orbital light point */}
            <svg
                viewBox="0 0 600 600"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="absolute inset-0 w-full h-full overflow-visible"
            >
                <g transform="rotate(-21 300 300)">
                    {/* Primary orbital stroke drawn with pathLength */}
                    <motion.path
                        d="M 32 300 A 268 102 0 1 0 568 300 A 268 102 0 1 0 32 300"
                        stroke="#111111"
                        strokeOpacity="0.24"
                        strokeWidth="1"
                        initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
                        animate={
                            ready
                                ? { pathLength: 1, opacity: 1 }
                                : prefersReducedMotion
                                ? { pathLength: 1, opacity: 1 }
                                : { pathLength: 0, opacity: 0 }
                        }
                        transition={{ duration: 1.2, delay: 0.45, ease: EASE_EDITORIAL }}
                    />

                    {/* Secondary dashed inclination arc */}
                    <motion.ellipse
                        cx="300"
                        cy="300"
                        rx="268"
                        ry="102"
                        stroke="#111111"
                        strokeOpacity="0.08"
                        strokeWidth="1"
                        strokeDasharray="3 7"
                        transform="rotate(9 300 300)"
                        initial={prefersReducedMotion ? false : { opacity: 0 }}
                        animate={ready ? { opacity: 1 } : { opacity: 0 }}
                        transition={{ duration: 0.9, delay: 0.85, ease: EASE_EDITORIAL }}
                    />

                    {/* Single subtle orbital light point gliding along the path */}
                    <motion.g
                        initial={prefersReducedMotion ? false : { opacity: 0 }}
                        animate={ready ? { opacity: 1 } : { opacity: 0 }}
                        transition={{ duration: 0.6, delay: 1.0, ease: EASE_EDITORIAL }}
                    >
                        {!prefersReducedMotion ? (
                            <motion.g
                                initial={{ offsetDistance: "14%" }}
                                animate={{ offsetDistance: "114%" }}
                                transition={{
                                    duration: 28,
                                    repeat: Infinity,
                                    ease: "linear",
                                }}
                                style={{
                                    offsetPath:
                                        "path('M 32 300 A 268 102 0 1 0 568 300 A 268 102 0 1 0 32 300')",
                                }}
                            >
                                <circle cx="0" cy="0" r="8" fill="#111111" fillOpacity="0.07" />
                                <circle
                                    cx="0"
                                    cy="0"
                                    r="3.2"
                                    fill="#FFFFFF"
                                    stroke="#111111"
                                    strokeOpacity="0.55"
                                    strokeWidth="1"
                                />
                            </motion.g>
                        ) : (
                            <g transform="translate(528 248)">
                                <circle cx="0" cy="0" r="8" fill="#111111" fillOpacity="0.07" />
                                <circle
                                    cx="0"
                                    cy="0"
                                    r="3.2"
                                    fill="#FFFFFF"
                                    stroke="#111111"
                                    strokeOpacity="0.55"
                                    strokeWidth="1"
                                />
                            </g>
                        )}
                    </motion.g>
                </g>
            </svg>
        </motion.div>
    );
}
