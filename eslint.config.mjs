import { fixupConfigRules } from "@eslint/compat";
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import tailwind from "eslint-plugin-tailwindcss";

export default defineConfig([
  ...nextVitals,
  // Tailwind 3 rules still use the ESLint 9 context API.
  ...fixupConfigRules(tailwind.configs["flat/recommended"]),
  globalIgnores(["sanity.types.ts"]),
]);
