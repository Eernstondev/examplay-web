import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Un seul domaine indexable : les autres adresses redirigent définitivement vers examplayedu.com.
  async redirects() {
    return ["www.examplayedu.com", "examplay.vercel.app"].map((host) => ({
      source: "/:path*",
      has: [{ type: "host" as const, value: host }],
      destination: "https://examplayedu.com/:path*",
      permanent: true,
    }));
  },
  async headers() {
    return [
      {
        // Le service worker doit toujours être revérifié pour que les mises à jour arrivent.
        source: "/sw.js",
        headers: [
          { key: "Content-Type", value: "text/javascript; charset=utf-8" },
          { key: "Cache-Control", value: "no-cache, no-store, must-revalidate" },
          { key: "Service-Worker-Allowed", value: "/" },
        ],
      },
    ];
  },
};

export default nextConfig;
