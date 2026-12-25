import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  distDir: process.env.NEXT_BUILD_DIR || ".next",
  async redirects() {
    const site = new URL(
      process.env.NEXT_PUBLIC_SITE_URL || "https://churchofchrist.mw",
    );
    const alias = site.hostname.startsWith("www.")
      ? site.hostname.slice(4)
      : "www." + site.hostname;
    return [
      {
        source: "/:path*",
        has: [{ type: "host" as const, value: alias.replace(/\./g, "\\.") }],
        destination: `${site.origin}/:path*`,
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
