import "./globals.css";
import "@/public/devicon.min.css";
import type { Metadata } from "next";
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from "@vercel/speed-insights/next"
import { Montserrat, Poppins } from "next/font/google";
import { Navbar } from "@/components/sections";
import { ThemeProvider } from "@/components/theme-provider";

const poppins = Poppins({
    weight: ["700"],
    subsets: ["latin"],
    variable: "--poppins",
});

const montserrat = Montserrat({
    weight: ["400", "500", "600", "700"],
    subsets: ["latin"],
    variable: "--montserrat",
});

export const viewport = {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
};

export const metadata: Metadata = {
    authors: [{ name: "Nabeel Asim" }],
    creator: "Nabeel Asim",
    title: {
        template: "Nabeel Asim - %s",
        default: "Nabeel Asim - Portfolio",
    },
    description:
        "IT Support professional in Toronto interested in systems analysis, workflow improvement, and software development.",
    referrer: "origin",
    verification: {
        google: "A3r4pybo8cM9nV9Z5d5rOVBPB24qDJYtHJipnQezbn4",
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html
            lang="en"
            className="lg:landscape:snap-y lg:landscape:snap-mandatory"
            suppressHydrationWarning
        >
            <body
                className={`${poppins.variable} ${montserrat.variable} font-montserrat bg-background text-primary min-h-screen max-w-screen overflow-x-hidden`}
            >
                <ThemeProvider
                    attribute="class"
                    defaultTheme="system"
                    enableSystem
                >
                    <div aria-hidden="true" className="site-gradient" />
                    <Analytics />
                    <SpeedInsights />
                    <Navbar />
                    <div className="relative z-10">{children}</div>
                </ThemeProvider>
            </body>
        </html>
    );
}
