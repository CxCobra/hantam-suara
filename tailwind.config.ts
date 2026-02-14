import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#DE3163",
                dark: "#0B0B0B",
                light: "#F5F5F5",
            },
            fontFamily: {
                gilland: ["var(--font-gilland)"],
                helvetica: ["var(--font-helvetica)"],
                young: ["var(--font-young-bezt)"],
            },
        },
    },
    plugins: [],
}

export default config;