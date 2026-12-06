import { Instrument_Serif, Geist, Geist_Mono } from "next/font/google";
import "./landing/fonts.css";

// Editorial serif for large headlines (scoped to the marketing surface)
const instrumentSerif = Instrument_Serif({
    variable: "--landing-serif",
    subsets: ["latin"],
    weight: ["400"],
    style: ["normal", "italic"],
    display: "swap",
    preload: true,
});

// Modern sans for interface and body text
const geist = Geist({
    variable: "--landing-sans",
    subsets: ["latin"],
    display: "swap",
    preload: true,
});

// Utility mono for technical labels (model ids, shortcuts, numerals)
const geistMono = Geist_Mono({
    variable: "--landing-mono",
    subsets: ["latin"],
    display: "swap",
    preload: false,
});

export const metadata = {
    title: "Asteroid — Research at the speed of thought",
    description:
        "Search, reason, and create with multiple AI models, real sources, and deeper context.",
};

export default function MarketingLayout({ children }) {
    return (
        <div
            className={`${instrumentSerif.variable} ${geist.variable} ${geistMono.variable} asteroid-marketing`}
        >
            {children}
        </div>
    );
}
