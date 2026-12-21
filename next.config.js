/** @type {import("next").NextConfig} */
const nextConfig = {
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  sassOptions: {
    loadPaths: ["./styles"],
  },
  async headers() {
    return [
      {
        source: "/invoices/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400",
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
