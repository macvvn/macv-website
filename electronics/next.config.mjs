import { fileURLToPath } from "node:url"

// Same rule as lib/site.ts: draft only when NEXT_PUBLIC_DRAFT_MODE is exactly "true".
const isDraft = process.env.NEXT_PUBLIC_DRAFT_MODE === "true"

// This app lives in electronics/ inside the macv-website repo, which has its own
// lockfile one level up. Pin the root so Next does not treat the parent as the workspace.
const root = fileURLToPath(new URL(".", import.meta.url))

/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: { root },
  outputFileTracingRoot: root,
  // Draft: noindex on every response, images included, on top of the meta tag and robots.txt.
  async headers() {
    return isDraft ? [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noimageindex" }] }] : []
  },
  // The quality and industries pages were merged into /gioi-thieu
  async redirects() {
    return [
      { source: "/quan-ly-chat-luong", destination: "/gioi-thieu#chat-luong", permanent: true },
      { source: "/linh-vuc", destination: "/gioi-thieu#linh-vuc", permanent: true },
    ]
  },
}
export default nextConfig
