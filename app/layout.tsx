import type { Metadata } from "next"
import { IBM_Plex_Sans } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import { SiteHeader } from "@/components/site-header"
import "./globals.css"

const plex = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://michal.gutcloud.cz"),
  title: "Michal Gut — Solution Architect & Tech Lead (ERP, Integrations, Data, MES/SCADA)",
  description:
    "Solution Architect & Development Team Lead with hands-on .NET, Python, SQL. ERP & SAP integrations, data platforms, MES/SCADA, integrations, CI/CD. Hybrid/remote from Svitavy, CZ.",
  keywords: [
    "Solution Architect",
    "Tech Lead",
    "ERP",
    "SAP integrations",
    "Data platforms",
    "MES",
    "SCADA",
    "Integrations",
    "Michal Gut",
  ],
  authors: [{ name: "Michal Gut" }],
  openGraph: {
    title: "Michal Gut — Solution Architect & Tech Lead",
    description:
      "Solution Architect & Development Team Lead with ERP & SAP integrations, data platforms, MES/SCADA, integrations, CI/CD.",
    url: "https://michal.gutcloud.cz",
    siteName: "Michal Gut Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Michal Gut — Solution Architect & Tech Lead",
    description:
      "Solution Architect & Development Team Lead with hands-on .NET, Python, SQL. ERP & SAP integrations, data platforms, MES/SCADA, integrations, CI/CD.",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${plex.variable} font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <div className="flex min-h-screen flex-col bg-background text-foreground">
            <SiteHeader />
            {children}
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
