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
};

module.exports = nextConfig;
