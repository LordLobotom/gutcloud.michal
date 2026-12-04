import { ArrowDownToLine } from "lucide-react"
import { copy, email, linkedIn, pdfPath, type Language } from "@/lib/portfolio"
import { SiteHeader } from "./site-header"
import { Numblop, ProfileData } from "./ProfileDetails"

export function CurriculumVitae({ lang }: { lang: Language }) {
  const t = copy[lang]
  return (
    <>
      <SiteHeader lang={lang} cv />
      <main id="main" className="cv frame">
        <ProfileData lang={lang} cv />
        <header className="cv-heading">
          <div>
            <p className="eyebrow">{t.cv}</p><h1>Michal Gut</h1>
            <p className="text-2xl font-medium text-primary">{t.role}</p>
            <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm">{t.location}<a href={'mailto:' + email}>{email}</a><a href={linkedIn}>LinkedIn</a></p>
          </div>
          <a className="action print:hidden" href={pdfPath(lang)} download><ArrowDownToLine size={17} />{t.download}</a>
        </header>
        <section><h2>{t.profile}</h2><p>{t.summary}</p></section>
        <section><h2>{t.experience}</h2>
          <div><h3>Saint-Gobain ADFORS CZ</h3><p className="text-sm">{t.since}</p>
            {t.roles.map(([date, title, body]) => (
              <article className="timeline" key={date}><p className="eyebrow">{date}</p><h3>{title}</h3><p>{body}</p></article>
            ))}
          </div>
        </section>
        <section className="cv-page-two"><h2>{t.projects}</h2>
          <div>{t.initiatives.map(([title, body]) => <article className="cv-item" key={title}><h3>{title}</h3><p>{body}</p></article>)}
            <Numblop lang={lang} />
          </div>
        </section>
        <section id="skills"><h2>{t.skills}</h2><dl>{t.stack.map(([name, value]) => <div key={name} className="cv-item"><dt className="font-semibold">{name}</dt><dd>{value}</dd></div>)}</dl></section>
        <section><h2>{t.education}</h2><div><p>{t.degree}</p><p>{t.languages}</p></div></section>
      </main>
    </>
  )
}
