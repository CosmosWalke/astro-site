import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: false,
  },
  images: {
    unoptimized: true,
  },
  turbopack: {
    root: dirname(fileURLToPath(import.meta.url)),
  },
  // страницы продуктов сняты с сайта (лежат в app/_archive): старые адреса ведут на главную
  async redirects() {
    return [
      ...['/cargobay', '/vape', '/prerolls', '/flowers', '/panorama'].map((source) => ({ source, destination: '/', permanent: false })),
      // старые страницы-заглушки сняты: лор теперь на странице Домов, карта одна, карта войны
      { source: '/lore', destination: '/houses', permanent: false },
      { source: '/galaxy-map-demo', destination: '/warmap', permanent: false },
    ]
  },
  allowedDevOrigins: ['192.168.0.25', 'localhost', '127.0.0.1'],
}

export default nextConfig
