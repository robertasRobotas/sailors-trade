import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // Admin pages opened in the last 30 seconds show at once. Saving anything there clears them.
    staleTimes: { dynamic: 30 },
  },
};

export default nextConfig;
