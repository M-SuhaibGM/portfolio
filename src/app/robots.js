export default function robots() {
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/api/' },
    sitemap: 'https://msuhaibgm.vercel.app/sitemap.xml',
  }
}
