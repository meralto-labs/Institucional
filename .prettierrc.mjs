/** @type {import("prettier").Config} */
export default {
  plugins: ["prettier-plugin-astro", "prettier-plugin-tailwindcss"],
  tailwindStylesheet: "./src/styles/global.css",
  tailwindFunctions: ["cn", "cva", "buttonVariants"],
  overrides: [{ files: "*.astro", options: { parser: "astro" } }],
};
