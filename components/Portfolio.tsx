import Image from "next/image"
import { ArrowDownToLine, ArrowUpRight, MapPin } from "lucide-react"
import { copy, pagePath, pdfPath, type Language } from "@/lib/portfolio"
import { SiteHeader } from "./site-header"
import { Numblop, ProfileData } from "./ProfileDetails"
import { Contact } from "./contact"
import { WorkMilestones, WorkProfile } from "./WorkProfile"

export function Portfolio({ lang }: { lang: Language }) {
  const t = copy[lang]
  return (
    <>
      <SiteHeader lang={lang} />
      <main id="main">
        <ProfileData lang={lang} />
        <section id="hero" className="frame">
          <div className="grid items-center gap-8 pb-9 pt-12 md:grid-cols-[1fr_1.05fr] md:gap-12 md:py-16">
            <div>
              <p className="eyebrow flex items-center gap-2"><MapPin size={14} />{t.location}</p>
              <h1 className="mt-5 text-6xl font-semibold tracking-[-.065em] sm:text-7xl">Michal Gut</h1>
              <p className="mt-3 text-2xl font-medium tracking-tight text-primary">{t.role}</p>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">{t.intro}</p>
              <div className="mt-7 flex flex-wrap items-center gap-5">
                <a className="action" href={pagePath(lang, true)}>{t.read}<ArrowUpRight size={17} /></a>
                <a className="inline-flex items-center gap-2 text-sm font-semibold" href={pdfPath(lang)} download><ArrowDownToLine size={16} />{t.download}</a>
              </div>
            </div>
            <Image priority src="/fractal-network.webp" width={1400} height={933} alt="" className="w-full rounded-xl border border-border" />
          </div>
          <dl className="metrics">
            {[[t.plants, "2"], [t.portfolio, "≈150"], [t.years, "2015"]].map(([label, value]) => (
              <div key={label} className="flex flex-col-reverse"><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        </section>
        <WorkProfile lang={lang} />
        <section className="frame pb-12" id="projects">
          <h2>{t.projects}</h2>
          <div className="mt-6"><Numblop lang={lang} /></div>
          <div className="grid gap-x-10 sm:grid-cols-2">
            {t.initiatives.map(([title, body]) => <article key={title} className="detail-row"><h3>{title}</h3><p>{body}</p></article>)}
          </div>
        </section>
        <section className="frame pb-12" id="about">
          <div className="grid gap-6 border-t border-border pt-8 md:grid-cols-[1fr_2fr]">
            <h2>{lang === "cs" ? "Od vývoje k architektuře" : "From development to architecture"}</h2>
            <div className="space-y-4">
              <p>{t.summary}</p>
              <p id="how-i-work">{lang === "cs"
                ? "S výrobou nejprve projdu, co by výpadek rozhraní znamenal pro obsluhu linky. Pak porovnám varianty s vývojáři a dodavateli a zaznamenám, proč jsme řešení vybrali."
                : "I start by asking plant teams what a failed interface would mean for the people running the line. Then I compare options with developers and suppliers and record why we chose a design."}</p>
              <a id="skills" className="font-medium text-primary underline underline-offset-4" href={pagePath(lang, true) + "#skills"}>{t.skills}</a>
            </div>
          </div>
          <WorkMilestones lang={lang} />
        </section>
        <Contact lang={lang} />
      </main>
    </>
  )
}
