import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      // Static export with images.unoptimized=true uses native <picture>/<img> for exact responsive GIF/WebP selection.
      "@next/next/no-img-element": "off",
    },
  },
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "_site/**",
    "assets/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
