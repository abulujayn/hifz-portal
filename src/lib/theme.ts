import {
  createSystem,
  defaultConfig,
  defineConfig,
  defineGlobalStyles,
} from "@chakra-ui/react";

const globalCss = defineGlobalStyles({
  body: {
    bg: "bg.subtle",
    color: "fg",
    fontFamily: "'Avenir Next', 'Segoe UI', sans-serif",
  },
  code: {
    fontFamily: "'IBM Plex Mono', 'SFMono-Regular', monospace",
  },
});

const config = defineConfig({
  globalCss,
  theme: {
    tokens: {
      colors: {
        brand: {
          50: { value: "#eef7f1" },
          100: { value: "#d1ead9" },
          200: { value: "#a8d6b8" },
          300: { value: "#79bc92" },
          400: { value: "#4ea06f" },
          500: { value: "#337f54" },
          600: { value: "#266744" },
          700: { value: "#1e5137" },
          800: { value: "#183f2b" },
          900: { value: "#112c1e" },
        },
        sand: {
          50: { value: "#faf8f2" },
          100: { value: "#f1ebd8" },
          200: { value: "#e5d8b5" },
          300: { value: "#d5bf87" },
          400: { value: "#c4a55d" },
          500: { value: "#a98942" },
          600: { value: "#856b33" },
          700: { value: "#654f25" },
          800: { value: "#47371a" },
          900: { value: "#2d2210" },
        },
      },
    },
    semanticTokens: {
      colors: {
        brand: {
          solid: { value: "{colors.brand.600}" },
          contrast: { value: "white" },
          fg: { value: "{colors.brand.700}" },
          muted: { value: "{colors.brand.100}" },
          subtle: { value: "{colors.brand.50}" },
          emphasized: { value: "{colors.brand.200}" },
          focusRing: { value: "{colors.brand.500}" },
        },
      },
    },
  },
});

export const system = createSystem(defaultConfig, config);
