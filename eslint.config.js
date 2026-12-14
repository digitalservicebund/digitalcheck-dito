import eslintReact from "@eslint-react/eslint-plugin";
import eslint from "@eslint/js";
import eslintConfigPrettier from "eslint-config-prettier/flat";
import eslintPluginAstro from "eslint-plugin-astro";
import jsxA11y from "eslint-plugin-jsx-a11y";
import playwright from "eslint-plugin-playwright";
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
      eslintReact.configs["recommended-typescript"],
      reactHooks.configs.flat.recommended,
      eslintReact.configs["disable-conflict-eslint-plugin-react-hooks"],
      jsxA11y.flatConfigs.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      parserOptions: { projectService: true },
    },
    rules: {
      "@typescript-eslint/no-unused-vars": [
        "error",
        { varsIgnorePattern: "^_" },
      ],
      // Extra rules to match the previous configuration:
      // Rules not present in previous eslint-plugin-react config
      "@eslint-react/dom-no-dangerously-set-innerhtml": "off",
      "@eslint-react/naming-convention-ref-name": "off",
      "@eslint-react/no-array-index-key": "off",
      // Rules present in react-hooks config (missing in @eslint-react)
      "@eslint-react/immutability": "error",
      "@eslint-react/globals": "error",
      "@eslint-react/refs": "error",
      // Severity mismatch between react-hooks and @eslint-react
      "@eslint-react/purity": "error",
      "@eslint-react/set-state-in-effect": "error",
      "@eslint-react/unsupported-syntax": "warn",
      // Rules present in eslint-plugin-react config (missing in @eslint-react)
      "@eslint-react/dom-no-unknown-property": "error",
      "@eslint-react/dom-no-unsafe-target-blank": "error",
      "@eslint-react/no-missing-component-display-name": "error",
      "@eslint-react/jsx-no-comment-textnodes": "error",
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
