import { Link } from "react-router-dom"
import { BookButton } from "@/components/book-button"
import { JsonLd } from "@/components/json-ld"
import { Navigation } from "@/components/navigation"
import { PageSEO } from "@/components/page-seo"
import { Footer } from "@/components/sections/footer"
import { organizationSchema, buildBreadcrumbSchema, buildWebPageSchema } from "@/lib/schema"
import "@/components/home/home.css"
import "./about.css"

const TITLE = "About BlackVault Group | AI Consultants in Norfolk and Phoenix"
const DESCRIPTION =
  "BlackVault Group builds CRMs, websites, automations and AI agents for small and mid-size businesses, from Norfolk, Virginia and the Phoenix, Arizona area."

const PLACES = ["Arizona", "California", "Bali", "Dubai"]

const PRINCIPLES = [
  { title: "Diagnosis before technology", desc: "We find where money leaks, where time disappears and where a system would help. Only then do we build." },
  { title: "Success, in writing", desc: "We agree what a finished job looks like before it starts, and we stay with it until those milestones are met." },
  { title: "You deal with the founders", desc: "We take on a small number of builds at a time, so every client gets attention from the two people who own the company." },
]

const breadcrumb = [{ name: "Home", url: "/" }, { name: "About", url: "/about" }]

const schemas = [
  organizationSchema,
  buildWebPageSchema({ name: TITLE, description: DESCRIPTION, url: "/about", breadcrumb }),
  buildBreadcrumbSchema(breadcrumb),
]

export function AboutPage() {
  return (
    <>
      <PageSEO title={TITLE} description={DESCRIPTION} canonicalPath="/about" />
      <JsonLd schema={schemas} />
      <Navigation />
      <main className="bv-home bv-about">
        <section className="opening">
          <div className="wrap">
            <h1>Big-company systems for smaller businesses.</h1>
            <p>Aidan and Karsten started BlackVault Group because smaller businesses deserve the same quality of systems that large companies use. We build them around how you already work.</p>
          </div>
        </section>

        <section className="places">
          <img src="/home/harbor.webp" alt="" width="1600" height="900" fetchPriority="high" />
          <div className="wrap">
            <h2>Where our work has taken us</h2>
            <ul>{PLACES.map((place) => <li key={place}>{place}</li>)}</ul>
          </div>
        </section>

        <section className="story">
          <div className="wrap">
            <h2>Different industries, same problem</h2>
            <div>
              <p>Before we opened to the public, we spent years behind the scenes, designing systems and automations for private companies. We worked with marketing and media firms, real estate ventures, consumer brands and companies in robotics.</p>
              <p>The pattern kept repeating. Growth stalls where the day-to-day can&apos;t keep up. Leads go cold waiting for a reply. Owners spend their evenings on work a system should be doing.</p>
              <p>Large companies have whole teams to fix that. Most businesses can&apos;t justify one, so we do that work for them.</p>
              <p className="clients">
                Our work includes projects with Hierarchy Media, Sabai Glampground and{" "}
                <a href="https://www.saridewipenthouse.com/" target="_blank" rel="noopener noreferrer">Saridewi Penthouse</a>.
              </p>
            </div>
          </div>
        </section>

        <section className="principles">
          <div className="wrap">
            <img src="/home/vault-door.webp" alt="" width="540" height="540" loading="lazy" decoding="async" />
            <div>
              <h2>What you can hold us to</h2>
              <dl>
                {PRINCIPLES.map((item) => (
                  <div key={item.title}><dt>{item.title}</dt><dd>{item.desc}</dd></div>
                ))}
              </dl>
              <div className="acts"><Link className="btn ghost" to="/how-it-works">See how we work</Link></div>
            </div>
          </div>
        </section>

        <section className="bases">
          <div className="wrap">
            <h2>Two home bases, working across the U.S.</h2>
            <p>We work from <b>Norfolk, Virginia</b> and the <b>Phoenix, Arizona</b> area. Wherever you are, the first step is a call.</p>
            <div className="acts"><BookButton /></div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
