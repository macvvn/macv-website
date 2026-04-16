/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "macv-website.vercel.app" }],
        destination: "https://www.macv.com.vn/:path*",
        permanent: true,
      },
    ]
  },
}

export default nextConfig
