/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },

  // 👇 Add these to produce an `out/` folder for static hosting
  output: 'export',
  images: {
    unoptimized: true, // next/image can't optimize on a static host
  },
  trailingSlash: true, // optional: helps with some hosts (Nginx, S3, GitHub Pages)
}

export default nextConfig