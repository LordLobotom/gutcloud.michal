import { copy, github, linkedIn, origin, pagePath, type Language } from "@/lib/portfolio"

export function ProfileData({ lang, cv = false }: { lang: Language; cv?: boolean }) {
  const profile = {
    "@context": "https://schema.org", "@type": "ProfilePage",
    url: origin + pagePath(lang, cv), inLanguage: lang,
    mainEntity: {
      "@type": "Person", "@id": origin + "/#michal-gut", name: "Michal Gut",
      jobTitle: copy[lang].role, worksFor: { "@type": "Organization", name: "Saint-Gobain ADFORS CZ" },
      sameAs: [linkedIn, github],
    },
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profile) }} />
}

export function Numblop({ lang }: { lang: Language }) {
  return (
    <article className="feature-project">
      <p className="eyebrow">{copy[lang].personal}</p>
      <h3 className="mt-2 text-3xl font-semibold">Numblop</h3>
      <p className="mt-3 max-w-2xl">{copy[lang].numblop}</p>
      <div className="mt-4 flex flex-wrap gap-5 text-sm font-medium underline underline-offset-4">
        <a href="https://numblop.gutcloud.cz/">{lang === "cs" ? "Web hry" : "Game website"}</a>
        <a href="https://play.google.com/store/apps/details?id=cz.gutcloud.numblop">Google Play</a>
        <a href="https://apps.apple.com/app/numblop-multiplication-game/id6840947873">App Store</a>
      </div>
    </article>
  )
}
