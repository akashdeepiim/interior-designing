/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'oaidalleapiprodscus.blob.core.windows.net' },
      { protocol: 'https', hostname: '*.googleusercontent.com' },
    ],
  },
  // Transpile Three.js packages for compatibility
  transpilePackages: ['three'],
};

export default nextConfig;
