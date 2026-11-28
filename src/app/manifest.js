// Served at /manifest.webmanifest and linked from <head> automatically.
export default function manifest() {
  return {
    name: 'Muhammad Suhaib | Full Stack Developer',
    short_name: 'M Suhaib',
    description: 'Portfolio of Muhammad Suhaib, full stack web developer.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#181615',
    theme_color: '#181615',
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  }
}
