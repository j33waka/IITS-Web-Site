/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  images: {
    remotePatterns: [
      // AWS S3 bucket for blog images
      {
        protocol: "https",
        hostname: "iits-blog-images.s3.ap-south-1.amazonaws.com",
        pathname: "/blog/**",
      },
      // Allow any S3 region subdomain as a fallback
      {
        protocol: "https",
        hostname: "*.s3.*.amazonaws.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;