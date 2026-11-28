import './globals.css'
// import { Inter } from 'next/font/google'
import { ThemeProvider } from "./components/ThemeProvider";
import SmoothScroll from "./components/SmoothScroll";
import CustomCursor from "./components/CustomCursor";
// const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  // Resolves the relative OG/Twitter image URLs below. Placeholder domain until the real one exists.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://portfolio.com'),
  title: 'Muhammad Suhaib | Full Stack Web Developer',
  description: 'Full stack web developer specializing in React, Node.js, and modern web technologies. Explore my portfolio and projects.',
  keywords: ['web developer', 'full stack developer', 'React', 'Node.js', 'JavaScript', 'portfolio'],
  authors: [{ name: 'Muhammad Suhaib' }],
  openGraph: {
    title: 'Muhammad Suhaib | Full Stack Web Developer',
    description: 'Full stack web developer specializing in React, Node.js, and modern web technologies. Explore my portfolio and projects.',
    url: 'https://portfolio.com',
    siteName: 'Muhammad Suhaib Portfolio',
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Muhammad Suhaib Portfolio',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Muhammad Suhaib | Full Stack Web Developer',
    description: 'Full stack web developer specializing in React, Node.js, and modern web technologies.',
    images: ['/images/og-image.png'],
  },
  robots: 'index, follow',
  canonical: 'https://portfolio.com',
}

export default function RootLayout({ children }) {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Muhammad Suhaib',
    url: 'https://portfolio.com',
    jobTitle: 'Full Stack Web Developer',
    description: 'Full stack web developer specializing in React, Node.js, and modern web technologies',
    sameAs: [
      'https://twitter.com',
      'https://github.com',
      'https://linkedin.com',
    ],
  }

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <SmoothScroll>{children}</SmoothScroll>
          <CustomCursor />
        </ThemeProvider>
      </body>
    </html>
  )
}
