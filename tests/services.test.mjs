import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import {
    isCodeRequest,
    extractCodingTask,
    isFixRequest,
    extractPreferredLanguages,
} from "../services/intentDetector.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

function loadSharedModels() {
    const src = fs.readFileSync(path.join(ROOT, "services/Shared.jsx"), "utf8");
    const transformed = src.replace("export const AIModelsOptions", "const AIModelsOptions") + "\nAIModelsOptions;";
    return JSON.parse(JSON.stringify(vm.runInNewContext(transformed)));
}

describe("services/intentDetector", () => {
    it("detects explicit coding queries and ignores factual research queries", () => {
        assert.equal(isCodeRequest("write python code for binary search"), true);
        assert.equal(isCodeRequest("implement algorithm for merge sort"), true);
        assert.equal(isCodeRequest("```js\nconsole.log(1)\n```"), true);
        assert.equal(isCodeRequest("What are the latest advances in sparse attention?"), false);
        assert.equal(isCodeRequest(""), false);
        assert.equal(isCodeRequest(null), false);
    });

    it("detects debugging/fix requests accurately", () => {
        assert.equal(isFixRequest("fix this code please"), true);
        assert.equal(isFixRequest("my function is not working"), true);
        assert.equal(isFixRequest("explain how transformers scale"), false);
        assert.equal(isFixRequest(undefined), false);
    });

    it("extracts coding task and preferred programming languages", () => {
        assert.equal(
            extractCodingTask("write a script to parse JSON files"),
            "parse JSON files"
        );
        assert.deepEqual(
            extractPreferredLanguages("Compare binary search in Python and Go"),
            ["python", "go"]
        );
        const cppLangs = extractPreferredLanguages("Compare binary search in Python and C++");
        assert.ok(cppLangs.includes("python") && cppLangs.includes("cpp"));
        assert.deepEqual(extractPreferredLanguages("Rust vs TypeScript"), ["typescript", "rust"]);
    });
});

describe("services/Shared AIModelsOptions", () => {
    it("exposes the four configured Asteroid providers without extra fake entries", () => {
        const models = loadSharedModels();
        const ids = models.map((m) => m.id);
        assert.deepEqual(ids, ["groq", "gemini", "openrouter", "zai"]);
        for (const model of models) {
            assert.ok(model.name && model.provider && model.description);
        }
    });
});
