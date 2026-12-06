import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

function read(relPath) {
    return fs.readFileSync(path.join(ROOT, relPath), "utf8");
}

describe("Landing design tokens & typography", () => {
    it("defines the exact Quietly Intelligent colour palette in landing.css", () => {
        const css = read("app/(marketing)/landing.css");
        for (const token of ["#F7F5F0", "#FFFFFF", "#111111", "#77746F", "#E7E3DC", "#151515"]) {
            assert.ok(css.includes(token), `Missing colour token ${token} in landing.css`);
        }
        assert.ok(
            css.includes("@media (prefers-reduced-motion: reduce)"),
            "landing.css must disable CSS animations under prefers-reduced-motion"
        );
    });

    it("configures Instrument Serif, Geist, and Geist Mono in marketing layout", () => {
        const layout = read("app/(marketing)/layout.jsx");
        assert.ok(layout.includes("Instrument_Serif"));
        assert.ok(layout.includes("Geist"));
        assert.ok(layout.includes("Geist_Mono"));
        assert.ok(layout.includes("asteroid-marketing"));
    });
});

describe("Landing modular component architecture & copy contract", () => {
    const componentsDir = path.join(ROOT, "app/(marketing)/_components");

    it("keeps all required landing modules separated cleanly", () => {
        const expected = [
            "AsteroidMark.jsx",
            "LoadingSequence.jsx",
            "LandingNav.jsx",
            "HeroSection.jsx",
            "HeroSearch.jsx",
            "AsteroidHeroArtwork.jsx",
            "ProductShowcase.jsx",
            "CapabilitiesSection.jsx",
            "MultiModelSection.jsx",
            "WorkflowSection.jsx",
            "FinalCtaSection.jsx",
            "Footer.jsx",
        ];
        for (const file of expected) {
            assert.ok(fs.existsSync(path.join(componentsDir, file)), `Missing component ${file}`);
        }
    });

    it("renders required navigation, hero, capabilities, workflow, and CTA copy", () => {
        const page = read("app/(marketing)/page.js");
        const nav = read("app/(marketing)/_components/LandingNav.jsx");
        const hero = read("app/(marketing)/_components/HeroSection.jsx");
        const search = read("app/(marketing)/_components/HeroSearch.jsx");
        const showcase = read("app/(marketing)/_components/ProductShowcase.jsx");
        const capabilities = read("app/(marketing)/_components/CapabilitiesSection.jsx");
        const workflow = read("app/(marketing)/_components/WorkflowSection.jsx");
        const cta = read("app/(marketing)/_components/FinalCtaSection.jsx");

        assert.ok(page.includes('<MotionConfig reducedMotion="user">'));

        for (const navLabel of ["Product", "Research", "Models", "Resources", "Sign in", "Get started"]) {
            assert.ok(nav.includes(navLabel), `Missing nav item ${navLabel}`);
        }

        assert.match(hero, /Research at the|Search at the/);
        assert.ok(hero.includes("speed of"));
        assert.ok(hero.includes("thought."));
        assert.ok(
            hero.includes("Search, reason, and create with multiple models, real sources, and deeper context.")
        );
        assert.ok(hero.includes("Get started"));
        assert.ok(hero.includes("Explore Asteroid"));
        assert.ok(search.includes('placeholder="Ask anything..."'));
        assert.ok(search.includes('key.toLowerCase() === "k"'));

        for (const viewTab of ["Answer", "Links", "Images", "Code"]) {
            assert.ok(showcase.includes(viewTab), `Missing showcase tab ${viewTab}`);
        }

        assert.ok(capabilities.includes("One environment."));
        for (const cap of ["Search", "Research", "Create"]) {
            assert.ok(capabilities.includes(cap), `Missing capability ${cap}`);
        }

        assert.ok(workflow.includes("From a question to a"));
        for (const stage of ["Ask", "Explore", "Understand", "Create"]) {
            assert.ok(workflow.includes(stage), `Missing workflow stage ${stage}`);
        }

        assert.ok(cta.includes("Curiosity has"));
        assert.ok(cta.includes("no limits."));
    });

    it("includes only real Asteroid AI providers and no fabricated accuracy/latency stats", () => {
        const models = read("app/(marketing)/_components/MultiModelSection.jsx");
        for (const provider of ["Groq", "Gemini", "OpenRouter", "z.ai"]) {
            assert.ok(models.includes(provider), `Missing real provider ${provider}`);
        }
        assert.ok(!models.includes("Anthropic") && !models.includes("Claude"));

        const allMarketing = fs
            .readdirSync(componentsDir)
            .map((f) => fs.readFileSync(path.join(componentsDir, f), "utf8"))
            .join("\n");
        assert.ok(!allMarketing.includes("99%"));
        assert.ok(!allMarketing.includes("500ms"));
    });

    it("verifies all referenced local image/icon assets exist under public/", () => {
        const allMarketing = fs
            .readdirSync(componentsDir)
            .map((f) => fs.readFileSync(path.join(componentsDir, f), "utf8"))
            .join("\n");

        const assetRefs = Array.from(
            allMarketing.matchAll(/["'](\/(?:images|icons)\/[^"']+\.(?:png|jpg|jpeg|webp|svg))["']/g),
            (m) => m[1]
        );
        assert.ok(assetRefs.length >= 6, "Expected real image/icon references in landing components");

        for (const rel of new Set(assetRefs)) {
            const full = path.join(ROOT, "public", rel.replace(/^\//, ""));
            assert.ok(fs.existsSync(full), `Referenced public asset missing: public${rel}`);
        }
    });

    it("verifies footer links contain no empty '#' placeholders", () => {
        const footer = read("app/(marketing)/_components/Footer.jsx");
        assert.ok(!/href:\s*["']#["']/.test(footer), "Footer should not contain dead '#' links");
    });

    it("ensures middleware.js keeps '/' public and skips mp4/static assets", () => {
        const mw = read("middleware.js");
        assert.ok(mw.includes("'/'"));
        assert.ok(mw.includes("mp4"));
    });
});

describe("Built static shell (.next/server/app/index.html)", () => {
    const builtHtmlPath = path.join(ROOT, ".next/server/app/index.html");

    it("includes marketing metadata, font preloads, and asteroid-marketing root wrapper", (t) => {
        if (!fs.existsSync(builtHtmlPath)) {
            t.skip("Run `npm run build` first to verify prerendered HTML output");
            return;
        }
        const html = fs.readFileSync(builtHtmlPath, "utf8");
        assert.ok(html.includes("<title>Asteroid — Research at the speed of thought</title>"));
        assert.ok(html.includes("asteroid-marketing"));
        assert.ok(html.includes('as="font"'));
        assert.ok(html.includes("instrument_serif"));
        assert.ok(html.includes("geist"));
    });
});
