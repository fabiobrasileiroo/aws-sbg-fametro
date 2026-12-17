import { Inter, JetBrains_Mono } from "next/font/google"

import "@/app/globals.css"
import { CookieConsent } from "@/components/site/cookie-consent"
import { type Locale, htmlLang } from "@/lib/i18n"
import { cn } from "@/lib/utils"

// Fallback explícito: evita serif padrão em ambientes sem fontes proprietárias Amazon Ember
const fontSans = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  fallback: [
    "Amazon Ember Display",
    "system-ui",
    "Segoe UI",
    "Roboto",
    "Helvetica Neue",
    "Arial",
    "sans-serif",
  ],
})

const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  fallback: [
    "Ember Modern Mono",
    "ui-monospace",
    "SFMono-Regular",
    "Menlo",
    "Consolas",
    "monospace",
  ],
})

// Script mínimo anti-FOUC posicionado logo após <meta name="color-scheme">
const COLOR_SCHEME_INIT = `(function(){try{var s=localStorage.getItem("color-scheme");var m=document.querySelector('meta[name="color-scheme"]');if(m)m.content=(s==="dark"||s==="light")?s:"light dark";var d=s==="dark"||(s!=="light"&&window.matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",d);}catch(e){}})();`

/** HTML base dos dois idiomas (cada idioma tem o próprio layout raiz, com o lang certo). */
export function RootLayout({
  locale,
  children,
}: Readonly<{ locale: Locale; children: React.ReactNode }>) {
  return (
    <html
      lang={htmlLang[locale]}
      suppressHydrationWarning
      className={cn("antialiased", fontSans.variable, fontMono.variable)}
    >
      {/* eslint-disable-next-line @next/next/no-head-element -- App Router: meta color-scheme + script anti-FOUC */}
      <head>
        <meta name="color-scheme" content="light dark" />
        <script dangerouslySetInnerHTML={{ __html: COLOR_SCHEME_INIT }} />
      </head>
      <body>
        {children}
        <CookieConsent locale={locale} />
      </body>
    </html>
  )
}
