import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#6610f2",
        secondary: "#17a2b8",
        futuristic: {
          light: "#f8f9fa",
          glass: "rgba(255, 255, 255, 0.7)",
        },
      },
      backgroundImage: {
        'futuristic-gradient': "radial-gradient(circle at top right, #6610f2, #17a2b8)",
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
} satisfies Config;
