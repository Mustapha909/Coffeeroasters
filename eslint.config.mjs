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
    "build/**",
    "next-env.d.ts",
  ]),
  {
    rules: {
      // The design is art-directed: About swaps whole crops per breakpoint via
      // <picture>, which next/image can't express. Assets are local and
      // pre-sized, so the optimisation next/image buys us is marginal here.
      // Revisit if Lighthouse (Phase 6) says otherwise.
      "@next/next/no-img-element": "off",
    },
  },
]);

export default eslintConfig;
