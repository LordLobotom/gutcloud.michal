import { Layers3, Network, Workflow, Wrench } from "lucide-react"
import { copy, type Language } from "@/lib/portfolio"

const areas = [
  {
    icon: Layers3,
    cs: ["Koncepce a architektura", [
      "Navrhuji cílovou architekturu a plán postupné modernizace.",
      "Mapuji životní cyklus aplikací, jejich vlastníky a vazby.",
      "Stanovuji technické standardy a vedu dokumentaci pro bezpečnostní kontroly a audity.",
    ]],
    en: ["Strategy and architecture", [
      "Define target architectures and plan modernization in stages.",
      "Map application lifecycles, owners and dependencies.",
      "Set technical standards and maintain documentation for security reviews and audits.",
    ]],
  },
  {
    icon: Workflow,
    cs: ["Projekty a realizace", [
      "S výrobou rozebírám požadavky a porovnávám varianty řešení.",
      "Navrhuji propojení SAP, K2 a výrobních systémů přes API a datové toky.",
      "Řeším, jak dostat výrobní data do SQL a datového skladu pro reporting a BI.",
    ]],
    en: ["Projects and delivery", [
      "Work through requirements with production teams and compare design options.",
      "Design APIs and data flows between SAP, K2 and manufacturing systems.",
      "Plan how production data reaches SQL databases and the data warehouse for reporting and BI.",
    ]],
  },
  {
    icon: Wrench,
    cs: ["Provoz a kontinuita", [
      "Podporuji starší aplikace a workflow v K2.",
      "Při incidentech hledám příčinu napříč aplikacemi a výrobním IT/OT.",
      "Předávám znalosti o vazbách mezi MES, SCADA, Ignition, Kepware a PLC.",
    ]],
    en: ["Operations and continuity", [
      "Support legacy applications and K2 workflows.",
      "Investigate incidents across applications and manufacturing IT/OT.",
      "Share knowledge of how MES, SCADA, Ignition, Kepware and PLCs fit together.",
    ]],
  },
  {
    icon: Network,
    cs: ["Koordinace a spolupráce", [
      "Slaďuji požadavky výroby a byznysu s možnostmi interního IT a dodavatelů.",
      "Na workshopech s projektovými týmy řeším návaznosti mezi změnami.",
      "Při eskalaci dávám dohromady lidi, kteří znají dotčené systémy.",
    ]],
    en: ["Coordination and collaboration", [
      "Align production and business needs with what internal IT and suppliers can deliver.",
      "Work through dependencies between changes in project workshops.",
      "Bring the right system owners together when an incident escalates.",
    ]],
  },
] as const

const allocation = [
  { percent: 30, cs: "Architektura a koncepce", en: "Architecture and planning" },
  { percent: 20, cs: "Projekty a iniciativy", en: "Projects and initiatives" },
  { percent: 20, cs: "Koordinace a schůzky", en: "Coordination and meetings" },
  { percent: 15, cs: "Analýza a řešení požadavků", en: "Requirements analysis and design" },
  { percent: 10, cs: "Operativa a eskalace", en: "Operations and escalations" },
  { percent: 5, cs: "Compliance, audity a revize", en: "Compliance, audits and reviews" },
]

const milestones = [
  { year: 2016, cs: ["Aplikace v K2 Nintex", "Vyvíjel jsem workflow a převáděl podnikové agendy do aplikací v K2."], en: ["K2 Nintex applications", "I built workflows and turned business processes into K2 applications."] },
  { year: 2021, cs: ["Od aplikace k týmu", "Vedle vlastní implementace jsem se víc věnoval koordinaci vývoje a společnému dodání klíčových aplikací."], en: ["From applications to team delivery", "Alongside implementation, I took on more development coordination and helped the team deliver key applications."] },
  { year: 2025, cs: ["Architektura napříč závody", "Do popředí se dostaly vazby mezi systémy, dlouhodobý rozvoj portfolia a dopady změn na výrobu v ADFORS CZ."], en: ["Architecture across plants", "My focus broadened to system dependencies, the long-term application portfolio and the impact of changes on production at ADFORS CZ."] },
]

export function WorkProfile({ lang }: { lang: Language }) {
  const cs = lang === "cs"
  return (
    <section className="frame section-space" id="what-i-do">
      <h2>{copy[lang].scope}</h2>
      <p className="section-lead">{copy[lang].scopeIntro}</p>
      <div className="mt-7 grid gap-4 md:grid-cols-2">
        {areas.map(({ icon: Icon, ...area }) => {
          const [title, duties] = area[lang]
          return (
            <article key={title} className="scope-card">
              <div className="flex items-center gap-3"><Icon aria-hidden="true" className="shrink-0 text-primary" size={23} /><h3>{title}</h3></div>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-primary">
                {duties.map(duty => <li key={duty}>{duty}</li>)}
              </ul>
            </article>
          )
        })}
      </div>
      <div className="mt-10 grid gap-8 border-y border-border py-8 md:grid-cols-[1fr_1.4fr]">
        <div>
          <h3 className="text-2xl font-semibold tracking-tight">{cs ? "Jak rozděluji čas" : "How I spend my time"}</h3>
          <p className="section-lead">{cs
            ? "Jde o můj orientační odhad. Činnosti se často překrývají a jejich podíl se mění podle projektu, incidentů a priorit ve výrobě."
            : "These are my estimates. Activities often overlap, and the mix changes with project demands, incidents and plant priorities."}</p>
        </div>
        <dl className="space-y-3">
          {allocation.map(row => (
            <div key={row.en} className="grid grid-cols-[1fr_auto] items-baseline gap-x-3 gap-y-1">
              <dt className="text-sm">{row[lang]}</dt><dd className="text-sm font-semibold tabular-nums">{row.percent}{cs ? " %" : "%"}</dd>
              <div aria-hidden="true" className="col-span-2 h-2 overflow-hidden rounded-sm bg-primary/10">
                <div className="h-full rounded-sm bg-primary" style={{ width: row.percent + "%" }} />
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

export function WorkMilestones({ lang }: { lang: Language }) {
  return (
    <ol className="mt-7 grid gap-y-5 sm:grid-cols-3">
      {milestones.map(({ year, ...milestone }) => {
        const [title, description] = milestone[lang]
        return (
          <li key={year} className="relative border-l border-primary/40 pl-5 sm:border-t sm:border-l-0 sm:pt-4 sm:pr-5 sm:pl-0">
            <span aria-hidden="true" className="absolute top-2 -left-1 size-2 rounded-full bg-primary sm:-top-1 sm:left-0" />
            <time className="text-2xl font-semibold tabular-nums text-primary">{year}</time>
            <h3 className="mt-2 text-lg font-semibold">{title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{description}</p>
          </li>
        )
      })}
    </ol>
  )
}
