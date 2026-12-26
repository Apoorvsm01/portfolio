import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "redirects-out/**",
    // Fragments that scripts/build-site.mjs joins into one page script; they do not stand alone.
    "passport/page/**",
    "**/.wrangler/**",
    "build/**",
    "next-env.d.ts",
    // Agent worktrees are separate checkouts of this repo, not its source.
    ".claude/**",
  ]),
]);

export default eslintConfig;
