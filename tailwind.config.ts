import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        sm: "1.5rem",
        lg: "2rem",
        xl: "2.5rem",
        "2xl": "3rem",
      },
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "Plus Jakarta Sans", "Inter", "sans-serif"],
        serif: ["var(--font-serif)", "Playfair Display", "Cormorant Garamond", "serif"],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        gold: {
          50: "#FAF7F0",
          100: "#F4ECDC",
          200: "#E9D8B6",
          300: "#DBC18C",
          400: "#CEA964",
          500: "#C5A059",
          600: "#AA853D",
          700: "#86672E",
          800: "#6B5226",
          900: "#554221",
          DEFAULT: "#C5A059",
        },
        champagne: {
          50: "#FAF8F5",
          100: "#F5EFEB",
          200: "#EBE0D6",
          300: "#DFCDBC",
          400: "#CEB59E",
          500: "#B89B80",
          DEFAULT: "#F5EFEB",
        },
        cream: {
          50: "#FDFBF7",
          100: "#FAF5ED",
          DEFAULT: "#FAF5ED",
        },
        onyx: {
          DEFAULT: "#171513",
          light: "#2C2825",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        fadeIn: {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        shimmer: "shimmer 2.5s infinite linear",
        fadeIn: "fadeIn 0.4s ease-out forwards",
      },
      boxShadow: {
        luxury: "0 10px 30px -10px rgba(197, 160, 89, 0.12), 0 4px 12px -2px rgba(0, 0, 0, 0.03)",
        "luxury-hover": "0 20px 40px -15px rgba(197, 160, 89, 0.2), 0 8px 16px -4px rgba(0, 0, 0, 0.05)",
        gold: "0 0 25px rgba(197, 160, 89, 0.25)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
