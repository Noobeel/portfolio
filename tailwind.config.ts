/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: ["class"],
    theme: {
        screens: {
            fold: { max: "300px" },
            xs: { min: "420px", max: "639px" },
            sm: "640px",
            md: "768px",
            lg: "1024px",
            xl: "1280px",
            "2xl": "1536px",
        },
        fontFamily: {
            poppins: ["Poppins", "sans-serif"],
            montserrat: ["Montserrat", "sans-serif"],
        },
        extend: {
            colors: {
                ring: "var(--ring)",
                card: "var(--card)",
                background: "var(--background)",
                destructive: "var(--destructive)",
                primary: "var(--primary)",
                secondary: "var(--secondary)",
            },
            borderRadius: {
                lg: "var(--radius)",
                md: "calc(var(--radius) - 2px)",
                sm: "calc(var(--radius) - 4px)",
            },
        },
    },
};
