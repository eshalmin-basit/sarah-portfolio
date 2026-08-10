import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* The dev overlay badge sits exactly on top of the Start button, so move it
     out of the way while developing. It never ships to production anyway. */
  devIndicators: {
    position: "top-left",
  },
};

export default nextConfig;
