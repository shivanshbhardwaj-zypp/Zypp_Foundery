/** Static export: `next build` writes plain HTML/CSS/JS to out/. No Node server is needed in production. */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '' // e.g. "/foundery" to host at zypp.app/foundery

const nextConfig = {
  output: 'export',
  basePath,
  trailingSlash: true,          // /page/ → /page/index.html, works on every static host
  images: { unoptimized: true }, // no image server in a static export
  poweredByHeader: false,
  reactStrictMode: true,
}
export default nextConfig
