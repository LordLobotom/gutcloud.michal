const projects = [
  {
    name: "Numblop",
    description:
      "I built Numblop, a multiplication game for children. It brings back the facts a child finds difficult and revisits familiar ones as they progress from choosing an answer to recalling it independently.",
    outcome: "I designed the practice logic, tested and localized the game, and published it through GutCloud Games.",
    links: [
      { label: "Numblop website", href: "https://numblop.gutcloud.cz/" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=cz.gutcloud.numblop" },
      { label: "App Store", href: "https://apps.apple.com/app/numblop-multiplication-game/id6840947873" },
    ],
  },
  {
    name: "ERP ↔ Data Warehouse Integration",
    description:
      "Designed contracts and pipelines to reconcile data across SAP and satellite systems. Normalised semantics, aligned schedules, and packaged load jobs for operators.",
    outcome:
      "Reporting became predictable, query performance improved, and analysts stopped spelunking through ad-hoc SQL to explain mismatches.",
  },
  {
    name: "Industrial Telemetry & Integrations",
    description:
      "Architected secure ingestion from MES/SCADA into enterprise services. Covered buffering, sequence guarantees, logging, and alerting.",
    outcome:
      "Fault isolation improved, downtime during incidents dropped, and OT events now land in downstream systems without manual babysitting.",
  },
  {
    name: "Code Review & Quality Discipline",
    description:
      "Stood up review cadence, GitLab CI/CD checks, and SonarQube gates across the team. Templates emphasise ownership and regression checks.",
    outcome:
      "Teams close feedback loops faster, quality issues surface earlier, and releases land with fewer surprises.",
  },
]

export function SelectedProjects() {
  return (
    <section id="projects" className="px-6 py-20">
      <div className="mx-auto max-w-[900px]">
        <h2 className="text-3xl font-semibold text-foreground">Selected Projects</h2>
        <p className="mt-4 max-w-2xl text-base text-muted-foreground">
          Outcome-focused work that shows how I balance architecture decisions with hands-on delivery.
        </p>
        <div className="mt-10 space-y-8">
          {projects.map((project) => (
            <article key={project.name} className="rounded-3xl border border-border bg-card p-8 shadow-sm">
              <h3 className="text-xl font-semibold text-foreground">{project.name}</h3>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
              <p className="mt-4 text-sm font-medium text-foreground">{project.outcome}</p>
              {project.links ? (
                <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-primary">
                  {project.links.map(({ href, label }) => (
                    <li key={href}><a className="underline underline-offset-4" href={href}>{label}</a></li>
                  ))}
                </ul>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
