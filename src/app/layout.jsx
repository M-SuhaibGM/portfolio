import './globals.css'
import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google'
import { ThemeProvider } from "./components/ThemeProvider";
import SmoothScroll from "./components/SmoothScroll";
import CustomCursor from "./components/CustomCursor";
import Preloader from "./components/Preloader";
import AskSuhaib from "./components/AskSuhaib";
const body = Inter({ subsets: ['latin'], variable: '--font-body', display: 'swap' })
const display = Space_Grotesk({ subsets: ['latin'], variable: '--font-display', display: 'swap' })
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' })

export const metadata = {
  // Resolves relative metadata URLs. The OG/Twitter images are the static opengraph-image.png / twitter-image.png.
  metadataBase: new URL('https://msuhaibgm.vercel.app'),
  title: 'Muhammad Suhaib | Full Stack Web Developer',
  description: 'Full stack web developer specializing in React, Node.js, and modern web technologies. Explore my portfolio and projects.',
  keywords: ['web developer', 'full stack developer', 'React', 'Node.js', 'JavaScript', 'portfolio'],
  authors: [{ name: 'Muhammad Suhaib' }],
  openGraph: {
    title: 'Muhammad Suhaib | Full Stack Web Developer',
    description: 'Full stack web developer specializing in React, Node.js, and modern web technologies. Explore my portfolio and projects.',
    url: 'https://msuhaibgm.vercel.app',
    siteName: 'Muhammad Suhaib Portfolio',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Muhammad Suhaib | Full Stack Web Developer',
    description: 'Full stack web developer specializing in React, Node.js, and modern web technologies.',
  },
  themeColor: '#181615',
  icons: { apple: '/icons/apple-touch-icon.png' },
  robots: 'index, follow',
  alternates: { canonical: 'https://msuhaibgm.vercel.app' },
}

export default function RootLayout({ children }) {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Muhammad Suhaib',
    url: 'https://msuhaibgm.vercel.app',
    image: 'https://msuhaibgm.vercel.app/images/mypic.jpeg',
    jobTitle: 'Full Stack Web Developer',
    description: 'Full stack web developer specializing in React, Node.js, and modern web technologies',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Lahore',
      addressCountry: 'PK',
    },
    sameAs: [
      'https://github.com/M-SuhaibGM',
      'https://www.linkedin.com/in/muhammad-suhaib-811452326/',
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
      <body className={`${body.variable} ${display.variable} ${mono.variable}`}>
        <ThemeProvider attribute="class" defaultTheme="dark" forcedTheme="dark" enableSystem={false}>
          <Preloader />
          <SmoothScroll>
            {children}
            <AskSuhaib />
          </SmoothScroll>
          <CustomCursor />
        </ThemeProvider>
      </body>
    </html>
  )
}
