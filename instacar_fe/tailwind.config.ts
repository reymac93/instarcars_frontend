import type { Config } from "tailwindcss";
import defaultTheme from "tailwindcss/defaultTheme";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    screens: {
      xs: "390px",

      sm: "433px",

      md: "640px",

      lg: "768px",

      xl: "1024px",
      details: "1280px",

      "2xl": "1280px",
      "3xl": "1536px",
    },
    fontSize: {
      xs: ["0.75rem", { lineHeight: "1rem" }],
      sm: ["0.875rem", { lineHeight: "1.5rem" }],
      base: ["1rem", { lineHeight: "1.75rem" }],
      lg: ["1.125rem", { lineHeight: "1.75rem" }],
      xl: ["1.25rem", { lineHeight: "2rem" }],
      "2xl": ["1.5rem", { lineHeight: "2.25rem" }],
      "3xl": ["1.75rem", { lineHeight: "2.25rem" }],
      "4xl": ["2rem", { lineHeight: "2.5rem" }],
      "5xl": ["2.5rem", { lineHeight: "3rem" }],
      "6xl": ["3rem", { lineHeight: "3.5rem" }],
      "7xl": ["4rem", { lineHeight: "4.5rem" }],
    },
    extend: {
      backgroundImage: {
        "body-gradient":
          "linear-gradient(0deg, #000 0%, #121317 100%)",
        "menu-gradient": "linear-gradient(180deg, #29292E 100%, #27272B 45%)",
        "heading-gradient":
          "linear-gradient(145.09deg, #FFFFFF 18.27%, #107CFE 77.36%)",
        topicCardGradient:
          "linear-gradient(180deg, #29292E 1.04%, rgba(39, 39, 43, 0.45) 100.52%)",
        overlayGradient:
          "linear-gradient(180deg, #121317 28.66%, rgba(0, 0, 0, 0) 119.77%)",
        buttonGradient: "linear-gradient(to right, #004ca7 0%, #0869E1 90%)",
        formButtonGradient:
          "linear-gradient(to right, #004ca7 0%, #0068e5 60%)",
      },
      colors: {
        "border-footer": "#2D4046",
        "border-filter-chat": "#8D8D8E",
        "bot-chat-bubble": "#28282C",
        "user-chat-bubble": "#0869E1",
        "card-border": "#2A2A2F",
        "card-blue": "#107CFE",
        divider: "#626268",
        primary: "#121317",
        "detailed-stroke": "#223135",
      },
      fontFamily: {
        sans: ["Poppins", ...defaultTheme.fontFamily.sans],
        display: [
          ["Poppins", ...defaultTheme.fontFamily.sans],
          { fontVariationSettings: '"wdth" 125' },
        ],
      },
      textShadow: {
        h1: '0 0 6px rgba(18, 18, 21, 0.5)', // Add custom text shadow
      },
    },
  },
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  plugins: [
    require("tailwind-scrollbar"),
    require('tailwindcss-textshadow')
  ],
};
export default config;
