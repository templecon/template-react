import createBase from "@concertypin/config/oxlint";
import createFrontendOxlintConfig from "@concertypin/config/oxlint/frontend";
import { type OxlintConfig, defineConfig } from "oxlint";

import reactConfig from "./scripts/linter/oxlint-react.ts";

const frontend = createFrontendOxlintConfig({
    tailwind: { entryPoint: "src/index.css" },
});

// Annotate with the exported `OxlintConfig` type: the inferred type would reference
// oxlint's unexported `OxlintPluginSettings`, which breaks declaration emit (TS4082).
const config: OxlintConfig = defineConfig({
    plugins: ["react"],
    env: {
        builtin: true,
    },
    options: {
        denyWarnings: true,
        typeAware: true,
        typeCheck: true,
        reportUnusedDisableDirectives: "error",
    },
    ignorePatterns: [
        "**/node_modules/**",
        "**/dist/**",
        "**/dist-ts/**",
        "**/coverage/**",
        "**/.cache/**",
        "**/.vscode/**",
        "**/.git/**",
        // Broken on purpose; `lint:canary` lints these.
        "tests/lint-canary/**",
    ],
    settings: frontend.settings,
    extends: [createBase(), frontend, reactConfig],
});

export default config;
