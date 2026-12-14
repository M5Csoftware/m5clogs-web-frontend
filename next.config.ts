import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  basePath: "/korea",
  async redirects() {
    return [
      {
        source: "/",
        destination: "/korea",
        basePath: false,
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
