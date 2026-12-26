/** @type {import('next').NextConfig} */
const nextConfig = {
    async headers() {
        const assetCache = "public, max-age=3600, stale-while-revalidate=86400";

        return [
            {
                source: "/images/:path*",
                headers: [{ key: "Cache-Control", value: assetCache }],
            },
            {
                source: "/fonts/:path*",
                headers: [{ key: "Cache-Control", value: assetCache }],
            },
            {
                source: "/devicon.min.css",
                headers: [{ key: "Cache-Control", value: assetCache }],
            },
            {
                source: "/Nabeel-Resume.pdf",
                headers: [{ key: "Cache-Control", value: "public, max-age=600, stale-while-revalidate=3600" }],
            },
        ];
    },
};

module.exports = nextConfig;
