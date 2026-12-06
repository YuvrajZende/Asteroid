"use client";

import React, { useCallback, useState } from "react";
import { MotionConfig } from "motion/react";
import "./landing.css";
import LoadingSequence from "./_components/LoadingSequence";
import LandingNav from "./_components/LandingNav";
import HeroSection from "./_components/HeroSection";
import ProductShowcase from "./_components/ProductShowcase";
import CapabilitiesSection from "./_components/CapabilitiesSection";
import MultiModelSection from "./_components/MultiModelSection";
import WorkflowSection from "./_components/WorkflowSection";
import FinalCtaSection from "./_components/FinalCtaSection";
import Footer from "./_components/Footer";

export default function Home() {
    const [introDone, setIntroDone] = useState(false);

    const handleIntroComplete = useCallback(() => {
        setIntroDone(true);
    }, []);

    return (
        <MotionConfig reducedMotion="user">
            <div className="asteroid-landing min-h-screen flex flex-col">
                <LoadingSequence onComplete={handleIntroComplete} />
                <LandingNav introDone={introDone} />
                <main className="flex-1">
                    <HeroSection introDone={introDone} />
                    <ProductShowcase />
                    <CapabilitiesSection />
                    <MultiModelSection />
                    <WorkflowSection />
                    <FinalCtaSection />
                </main>
                <Footer />
            </div>
        </MotionConfig>
    );
}
