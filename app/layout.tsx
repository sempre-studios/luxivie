import type { Metadata } from "next"
import Script from "next/script"
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google"
import "./globals.css"
import { CartProvider } from "@/contexts/CartContext"

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-plus-jakarta",
  weight: ["300", "400", "500", "600", "700"],
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
})

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://www.luxivie.ca"
  ),
  title: "Luxivie — Hair Care for Your Routine",
  description:
    "Choose Luxivie hair care for oily roots, normal-to-dry hair, or dry-looking lengths and ends.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${playfair.variable} scrollbar-hide`}
    >
      <head>
        <link rel="icon" href="/luxivie-favicon.ico" />
        <link rel="icon" type="image/svg+xml" href="/luxivie-favicon.svg" />
        <link rel="apple-touch-icon" href="/favicon-512.png" />
        <meta
          name="google-site-verification"
          content="ygwzXbhcNOl2BeYyStBUYyAcnNEaorH9scUSmqFRoIs"
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/@phosphor-icons/web@2.1.2/src/regular/style.css"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/@phosphor-icons/web@2.1.2/src/fill/style.css"
        />
      </head>
      <body suppressHydrationWarning className="font-sans antialiased">
        <CartProvider>{children}</CartProvider>
        {/* Google tag (gtag.js) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-5TVWENG3W2"
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());

gtag('config', 'G-5TVWENG3W2');`}
        </Script>
      </body>
    </html>
  )
}
