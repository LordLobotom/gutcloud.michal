"use client"

import { useState, type FormEvent } from "react"
import { copy, email, github, linkedIn, type Language } from "@/lib/portfolio"

export function Contact({ lang }: { lang: Language }) {
  const cs = lang === "cs"
  const [prepared, setPrepared] = useState(false)
  const name = cs ? "Jméno" : "Name"
  const company = cs ? "Společnost" : "Company"

  function prepareDraft(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const subject = (cs ? "Dotaz z portfolia" : "Portfolio inquiry") + " – " + data.get("name")
    const body = [name + ": " + data.get("name"), "E-mail: " + data.get("email"), data.get("company") ? company + ": " + data.get("company") : "", "", data.get("message")].join("\n")
    window.location.href = "mailto:" + email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body)
    setPrepared(true)
  }

  return <section id="contact" className="border-t border-border bg-card">
    <div className="frame section-space grid gap-8 md:grid-cols-2">
      <div><h2>{copy[lang].contact}</h2><p className="section-lead">{copy[lang].availability}</p>
        <div className="mt-5 flex flex-wrap gap-4 text-sm font-medium underline underline-offset-4"><a href={"mailto:" + email}>{email}</a><a href={linkedIn}>LinkedIn</a><a href={github}>GitHub</a></div>
      </div>
      <form className="contact-form" onSubmit={prepareDraft}>
        <label>{name}<input required name="name" autoComplete="name" /></label>
        <label>E-mail<input required type="email" name="email" autoComplete="email" /></label>
        <label>{company} ({cs ? "volitelné" : "optional"})<input name="company" autoComplete="organization" /></label>
        <label>{cs ? "Zpráva" : "Message"}<textarea required name="message" rows={3} /></label>
        <button className="action" type="submit">{cs ? "Otevřít koncept e-mailu" : "Open email draft"}</button>
        {prepared && <p role="status">{cs ? "Zprávu odešlete v e-mailové aplikaci. Text je stále dostupný zde." : "Send the draft in your email app. Your message is still available here."}</p>}
      </form>
    </div>
  </section>
}
