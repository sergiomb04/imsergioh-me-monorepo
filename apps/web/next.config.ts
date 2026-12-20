import type {NextConfig} from "next";

const allowedDevOrigins = process.env.ALLOWED_DEV_ORIGINS
    ? process.env.ALLOWED_DEV_ORIGINS.split(",").map((s) => s.trim()).filter(Boolean)
    : [];

const nextConfig: NextConfig = {
    ...(allowedDevOrigins.length > 0 ? { allowedDevOrigins } : {}),
    images: {
        formats: ["image/webp"],
        qualities: [75, 90, 95, 100],
        deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    },
};

export default nextConfig;
