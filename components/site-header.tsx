import { ThemeToggle } from "@/components/theme-toggle"
import { copy, pagePath, type Language } from "@/lib/portfolio"

export function SiteHeader({ lang, cv = false }: { lang: Language; cv?: boolean }) {
  const t = copy[lang]
  const home = pagePath(lang)
  return (
    <header className="border-b border-border print:hidden">
      <a className="sr-only focus:not-sr-only" href="#main">{lang === "cs" ? "Přejít na obsah" : "Skip to content"}</a>
      <div className="frame flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-4">
        <a href={home} className="flex items-center gap-3 text-lg font-semibold tracking-tight">
          <span aria-hidden className="grid size-9 place-items-center rounded-md bg-foreground text-sm text-background">MG</span>Michal Gut
        </a>
        <nav aria-label={lang === "cs" ? "Navigace" : "Navigation"} className="flex flex-wrap items-center gap-4 text-sm sm:gap-6">
          <a href={home + "#what-i-do"}>{t.work}</a><a href={pagePath(lang, true)} aria-current={cv ? "page" : undefined}>CV</a>
          <a href={home + "#contact"}>{t.contact}</a>
          <span className="flex gap-2 border-l border-border pl-4">
            {(["en", "cs"] as const).map(locale => (
              <a key={locale} lang={locale} hrefLang={locale} aria-label={locale === "en" ? "English" : "Čeština"}
                href={pagePath(locale, cv)} aria-current={lang === locale ? "true" : undefined}
                className={lang === locale ? "font-bold text-primary underline underline-offset-4" : ""}>{locale.toUpperCase()}</a>
            ))}
          </span>
          <ThemeToggle lang={lang} />
        </nav>
      </div>
    </header>
  )
}
