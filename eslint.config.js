import eslint from "@eslint/js";
import eslintConfigPrettier from "eslint-config-prettier/flat";
import eslintPluginAstro from "eslint-plugin-astro";
import jsxA11y from "eslint-plugin-jsx-a11y";
import playwright from "eslint-plugin-playwright";
import reactPlugin from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import testingLibrary from "eslint-plugin-testing-library";
import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";
import tseslint from "typescript-eslint";

export default defineConfig(
  globalIgnores([
    ".astro/",
    "**/dist/",
    "**/playwright-report/",
    // Python virtualenvs (e.g. scripts/nkr-data/.venv) bundle huge minified
    // JS assets that aren't part of this project and are extremely slow to lint.
    "**/.venv/",
  ]),
  // Astro
  eslintPluginAstro.configs.recommended,
  {
    files: ["src/pages/**/*.astro"],
    rules: {
      "astro/no-exports-from-components": "off", // to use `export const frontmatter` w/ astro-route-generator
    },
  },
  // React & TypeScript
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      eslint.configs.recommended,
      tseslint.configs.recommendedTypeChecked,
      reactPlugin.configs.flat.recommended,
      reactPlugin.configs.flat["jsx-runtime"],
      reactHooks.configs.flat.recommended,
      jsxA11y.flatConfigs.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: { parserOptions: { projectService: true } },
    settings: { react: { version: "detect" } },
    rules: {
      "@typescript-eslint/no-unused-vars": [
        "error",
        { varsIgnorePattern: "^_" },
      ],
    },
  },
  // Unit tests (Vitest)
  {
    files: ["src/**/*.{spec,test}.tsx"],
    extends: [testingLibrary.configs["flat/react"]],
  },
  // E2E and a11y tests (Playwright)
  {
    files: ["tests/{a11y,e2e}/*.spec.ts"],
    extends: [playwright.configs["flat/recommended"]],
    rules: {
      "playwright/no-conditional-expect": "off",
      "playwright/no-conditional-in-test": "off",
      "playwright/no-skipped-test": "off",
    },
  },
  // Config files in root folder
  {
    files: ["*.{js,mjs}"],
    extends: [eslint.configs.recommended],
    languageOptions: { globals: globals.node },
  },
  eslintConfigPrettier, // should be the last one in the list
);
