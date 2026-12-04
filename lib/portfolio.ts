import type { Metadata } from "next"

export type Language = "en" | "cs"
export const origin = "https://michal.gutcloud.cz"
export const linkedIn = "https://www.linkedin.com/in/michal-gut-71791250/"
export const github = "https://github.com/LordLobotom"
export const email = "emichalgut@gmail.com"

export function pagePath(lang: Language, cv = false): string {
  return (lang === "cs" ? "/cs/" : "/") + (cv ? "cv/" : "")
}

export function pdfPath(lang: Language): string {
  return lang === "cs" ? "/Michal-Gut-CV.pdf?v=2" : "/Michal-Gut-CV-EN.pdf"
}

export const copy = {
  en: {
    role: "Enterprise & Solution Architect",
    intro: "I connect the factory floor with enterprise IT. At Saint-Gobain ADFORS CZ, I design how manufacturing systems, people and data work together across two Czech plants.",
    scope: "My work at ADFORS",
    scopeIntro: "A change to a production application reaches beyond its code. My work follows that change from the first design decision to the people who operate the line.",
    projects: "Selected projects",
    personal: "Personal project",
    numblop: "I designed and published Numblop, an adaptive multiplication game. Children move from choosing answers to recalling them independently, with extra practice on the facts they find difficult.",
    initiatives: [
      ["Modernizing a live MES", "I design the phased move from a Delphi and Oracle manufacturing system to Ignition, accounting for data migration, plant interfaces and continuity of production."],
      ["From PLCs to business systems", "I design how PLC signals travel through Kepware and OPC UA into MES. Separate interfaces carry manufacturing data into enterprise applications."],
      ["Connecting SAP and manufacturing", "I assess dependencies between SAP S/4HANA, production systems, workflows and the data warehouse before a change reaches the plant."],
      ["Mapping the application portfolio", "I am designing a repository for about 150 applications to record system owners, integration dependencies, architecture decisions and standards."],
    ],
    cv: "Curriculum vitae", read: "Read my CV", download: "Download PDF", contact: "Contact", work: "Work",
    profile: "Professional profile",
    summary: "I have worked in enterprise and manufacturing IT since 2015, moving from software development through team leadership into architecture. I specialize in system integration, legacy modernization and IT/OT, with a focus on safe changes to continuously operating plants.",
    experience: "Experience", since: "May 2015 – present", roles: [
      ["Feb 2026 – present", "Enterprise & Solution Architect", "Design application and integration architecture for the Litomyšl and Hodonice plants. Assess operational risks, compare modernization options and coordinate decisions with production, IT/OT and development teams."],
      ["From Apr 2022", "Software Development Team Lead", "Led the development team through design, implementation and deployment. Standardized code review, CI/CD and automated quality checks, and worked with users on requirements and incidents."],
      ["From May 2015", "Software Developer", "Designed, built and supported internal applications and workflows with K2 Nintex, C#/.NET and SQL Server."],
    ],
    skills: "Technologies and methods", stack: [
      ["Manufacturing and integration", "Ignition, Kepware, OPC UA, SAP S/4HANA, K2 Nintex, APIs"],
      ["Engineering and data", "C#/.NET, Python, SQL Server, Godot, GitLab CI/CD, SonarQube"],
      ["Architecture and delivery", "UML, architecture decision records, risk analysis, technology roadmaps, AI-assisted development"],
    ],
    education: "Education and languages", degree: "BSc in Applied Informatics, Masaryk University · 2011–2015",
    languages: "Czech · native language　/　English · professional working proficiency",
    plants: "manufacturing plants", portfolio: "applications in scope", years: "first year in manufacturing IT",
    location: "Svitavy, Czechia", availability: "Based in Svitavy. Available for hybrid or remote collaboration across Czechia and the EU.",
  },
  cs: {
    role: "Enterprise a solution architekt",
    intro: "Propojuji výrobu s podnikovým IT. Ve společnosti Saint-Gobain ADFORS CZ navrhuji, jak spolu mají ve dvou českých závodech fungovat výrobní systémy, lidé a data.",
    scope: "Moje práce v ADFORS",
    scopeIntro: "Změna výrobní aplikace se promítá i do práce lidí na lince. Provázím ji od prvního návrhu přes integraci až po každodenní provoz.",
    projects: "Vybrané projekty",
    personal: "Vlastní projekt",
    numblop: "Navrhl a vydal jsem Numblop, hru pro adaptivní procvičování násobilky. Děti postupují od výběru odpovědi k samostatnému vybavování výsledků. Obtížnější příklady se vracejí častěji.",
    initiatives: [
      ["Modernizace MES za provozu", "Navrhuji postupný přechod z výrobního systému v Delphi a Oracle na platformu Ignition. Řeším migraci dat, návazné integrace a zachování nepřetržitého provozu."],
      ["Od PLC k podnikovým aplikacím", "Navrhuji přenos signálů z PLC přes Kepware a OPC UA do MES. Pro přenos výrobních dat do podnikových aplikací navrhuji samostatná rozhraní."],
      ["Propojení SAP a výroby", "Posuzuji vazby mezi SAP S/4HANA, výrobními systémy, workflow a datovým skladem, aby byly dopady změn známé před nasazením."],
      ["Mapa aplikačního portfolia", "Připravuji koncepci repozitáře pro přibližně 150 aplikací. Má zachytit odpovědnosti, integrační vazby, architektonická rozhodnutí a standardy."],
    ],
    cv: "Profesní životopis", read: "Zobrazit životopis", download: "Stáhnout PDF", contact: "Kontakt", work: "Moje práce",
    profile: "Profesní profil",
    summary: "V podnikovém a výrobním IT pracuji od roku 2015. Od vývoje softwaru jsem přes vedení týmu přešel k návrhu architektury. Specializuji se na integrace systémů, modernizaci starších aplikací a propojení IT a OT. Při změnách řeším bezpečnost a kontinuitu nepřetržité výroby.",
    experience: "Pracovní zkušenosti", since: "květen 2015 – současnost", roles: [
      ["od února 2026", "Enterprise & Solution Architect", "Navrhuji aplikační a integrační architekturu závodů v Litomyšli a Hodonicích. Posuzuji provozní rizika a varianty modernizace. Technická rozhodnutí koordinuji s výrobou, IT/OT a vývojem."],
      ["od dubna 2022", "Vedoucí vývojového týmu", "Vedl jsem tým při návrhu, implementaci a nasazování aplikací. Zavedl jsem společné postupy pro code review, CI/CD a automatizované kontroly kvality. S uživateli jsem řešil požadavky i provozní problémy."],
      ["od května 2015", "Vývojář softwaru", "Navrhoval, vyvíjel a podporoval jsem interní aplikace a workflow v prostředí K2 Nintex, C#/.NET a SQL Server."],
    ],
    skills: "Technologie a metody", stack: [
      ["Výroba a integrace", "Ignition, Kepware, OPC UA, SAP S/4HANA, K2 Nintex, API"],
      ["Vývoj a data", "C#/.NET, Python, SQL Server, Godot, GitLab CI/CD, SonarQube"],
      ["Architektura a realizace", "UML, záznamy architektonických rozhodnutí, analýza rizik, technologické plány, vývoj s podporou AI"],
    ],
    education: "Vzdělání a jazyky", degree: "Bc., Aplikovaná informatika, Masarykova univerzita · 2011–2015",
    languages: "Čeština · rodný jazyk　/　Angličtina · pracovní úroveň",
    plants: "výrobní závody", portfolio: "aplikací v portfoliu", years: "začátek praxe ve výrobním IT",
    location: "Svitavy, Česko", availability: "Žiji ve Svitavách. Jsem otevřený hybridní spolupráci i práci na dálku v Česku a EU.",
  },
}

export function pageMetadata(lang: Language, cv = false): Metadata {
  const t = copy[lang]
  const title = cv ? `Michal Gut | ${t.cv} · ${t.role}` : `Michal Gut | ${t.role} · IT/OT`
  const description = cv ? t.summary : t.intro
  const path = pagePath(lang, cv)
  const images = [cv ? "/manufacturing.webp" : "/fractal-network.webp"]
  return {
    metadataBase: new URL(origin), title, description, authors: [{ name: "Michal Gut" }],
    alternates: { canonical: path, languages: { en: pagePath("en", cv), cs: pagePath("cs", cv), "x-default": pagePath("en", cv) } },
    openGraph: { type: "website", siteName: "Michal Gut", title, description, url: path, locale: lang === "cs" ? "cs_CZ" : "en_US", images },
    twitter: { card: "summary_large_image", title, description, images },
  }
}
