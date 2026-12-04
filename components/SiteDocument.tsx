import { IBM_Plex_Sans } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import type { Language } from "@/lib/portfolio"
import "@/app/globals.css"

const plex = IBM_Plex_Sans({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "600", "700"] })

export function SiteDocument({ lang, children }: { lang: Language; children: React.ReactNode }) {
  return (
    <html lang={lang} suppressHydrationWarning>
      <body className={plex.className}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
