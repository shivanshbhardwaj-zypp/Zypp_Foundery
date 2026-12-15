import './globals.css'

const base = process.env.NEXT_PUBLIC_BASE_PATH || ''
// full public URL, e.g. https://foundery.zypp.app. Needed for the share-preview image; without it no image is set.
const site = process.env.NEXT_PUBLIC_SITE_URL

export const metadata = {
  ...(site && { metadataBase: new URL(site) }),
  title: 'Zypp Foundery — Build again.',
  description: 'Zypp Foundery: for second-time founders ready to build again in EV, gig and last-mile tech.',
  referrer: 'strict-origin-when-cross-origin',
  icons: { icon: { url: base + '/favicon.svg', type: 'image/svg+xml' } },
  openGraph: {
    title: 'Zypp Foundery — Build again.',
    description: 'For second-time founders ready to build again.',
    ...(site && { images: [base + '/akash.jpg'] }),
    type: 'website',
  },
}

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#a6ff39' }

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
