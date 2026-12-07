import '../hero.css'
import '../global.css'

export const metadata = {
  title: 'Midhula Farm Hut | Ornamental Fish Farm — Thrissur, Kerala',
  description:
    'Midhula Farm Hut (@midhula_farm_hut) — Ornamental fish farm in Nootuvatty, Thrissur, Kerala. Fancy Guppies, Bettas, Platies, Electric Blue Crayfish, and Neocaridina Shrimp shipped across India.',
  icons: {
    icon: [
      { url: '/favicon.png?v=2', type: 'image/png', sizes: '64x64' },
      { url: '/favicon.ico?v=2', sizes: '32x32' },
    ],
    shortcut: '/favicon.png?v=2',
    apple: '/apple-touch-icon.png?v=2',
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#0b0f14',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+Malayalam:wght@500;600;700&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
