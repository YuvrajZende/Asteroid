"use client";

import React from "react";

/**
 * Vector rendition of Asteroid's cratered comet-ring brand symbol
 * (derived directly from public/logo.png silhouette) so it scales cleanly
 * on both light (#F7F5F0) and dark (#151515) surfaces without raster framing.
 */
export function AsteroidMark({ className = "w-7 h-7", strokeColor = "currentColor" }) {
    return (
        <svg
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            aria-hidden="true"
        >
            {/* Upper meteoric body + tail streaks */}
            <path
                d="M9 11L29 22L22 14L38 23L34 17L47 26C48.5 27.2 48.2 29.8 46.5 31.8L29.5 47.2C27.5 48.9 25 48.5 23.6 46.6L16 35.5L22 39.5L13 27.5L20 31.5L9 17.5L16.5 22L9 11Z"
                fill={strokeColor}
            />
            {/* Lower cratered head */}
            <path
                d="M27.5 51.2C32.2 54.4 39.4 56.2 45.2 52.8C50.4 49.8 54.4 43.2 53.6 36.8C53.2 33.4 51.2 31.2 49.5 32.8L30.2 50.1C29.2 51 28.4 50.8 27.5 51.2Z"
                fill={strokeColor}
            />
            {/* Sweeping orbital ring */}
            <path
                d="M20.5 49.5C17.2 52.4 18.2 55.6 22.8 54.2C29.5 52.1 40.6 43.2 48.4 33.5C53.5 27.1 55.8 21.8 53.2 19.6C51.6 18.3 48.6 18.9 45.6 20.8C48.2 20.1 49.8 20.5 50.4 21.8C51.3 23.8 48.7 28.6 43.8 34.4C36.8 42.6 27.2 49.6 21.8 50.6C20.9 50.8 20.3 50.3 20.5 49.5Z"
                fill={strokeColor}
            />
            {/* Craters */}
            <circle cx="38" cy="29" r="2.2" fill="var(--paper, #F7F5F0)" />
            <circle cx="32.5" cy="35" r="2.6" fill="var(--paper, #F7F5F0)" />
            <circle cx="44" cy="41.5" r="3.1" fill="var(--paper, #F7F5F0)" />
            <circle cx="37.5" cy="47" r="2.1" fill="var(--paper, #F7F5F0)" />
            <circle cx="48.5" cy="38" r="1.5" fill="var(--paper, #F7F5F0)" />
        </svg>
    );
}

export function AsteroidWordmark({ showMark = true, className = "", textClassName = "" }) {
    return (
        <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
            {showMark && <AsteroidMark className="w-7 h-7 shrink-0" />}
            <span
                className={`font-interface font-semibold tracking-[-0.02em] text-[1.0625rem] leading-none ${textClassName}`}
            >
                Asteroid
            </span>
        </span>
    );
}
