import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import { globalIgnores } from "eslint/config";

// Spread into one flat list: ESLint 10 rejects nested arrays in the config.
/** @type {import("eslint").Linter.Config[]} */
const config = [
  globalIgnores([
    ".next/**",
    "out/**",
    "next-env.d.ts",
    ".vercel/**",
    "node_modules/**",
  ]),
  ...nextVitals,
  ...nextTs,
];

export default config;
