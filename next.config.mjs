/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static HTML export: deploy the `out/` folder to any static host (Netlify, Vercel, S3, cPanel…)
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
