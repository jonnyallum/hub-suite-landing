import type { Config } from "tailwindcss";

const brandPreset = require("./brand/tailwind.preset.cjs");

const config: Config = {
  presets: [brandPreset],
  darkMode: ["class", "[data-theme='dark']"],
  content: [
    "./src/**/*.{ts,tsx}",
    "./brand/react/**/*.{ts,tsx}",
  ],
};

export default config;
