const { oldSiteRedirects } = require("./lib/oldSiteRedirects");

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "**.monday.com" },
      { protocol: "https", hostname: "www.rentbolt.ca" },
    ],
  },
  // Revalidate building data every 15 minutes
  experimental: {},
  // The old WordPress site's addresses -> the closest new page (see the file).
  async redirects() {
    return oldSiteRedirects();
  },
};

module.exports = nextConfig;
