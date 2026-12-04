import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: { extend: { colors: {
    navy: "#0B192C", slatecard: "#16263B", gold: "#D4AF37",
    "gold-hover": "#E5C158", silver: "#CBD5E1"
  } } },
  plugins: []
} satisfies Config;
