import type { ReactNode } from "react"
import { Check } from "lucide-react"
import { BookButton } from "@/components/book-button"
import { JsonLd } from "@/components/json-ld"
import { Navigation } from "@/components/navigation"
import { PageSEO } from "@/components/page-seo"
import { Footer } from "@/components/sections/footer"
import { SERVICE_LINKS, type ServiceKey } from "@/content/service-links"
import { organizationSchema, buildBreadcrumbSchema, buildFAQPageSchema, buildServiceSchema, buildWebPageSchema } from "@/lib/schema"
import { ServiceCards } from "./service-cards"
import { ServiceFaq } from "./service-faq"
import "@/components/home/home.css"
import "./service.css"

export interface ServicePageData {
  service: ServiceKey
  seo: { title: string; description: string; serviceName: string; serviceType: string }
  hero: { title: string; sub: string; image: string }
  choices: {
    title: string
    intro: string
    items: { title: string; desc: string; points: string[]; image: string }[]
    note?: string
  }
  /** Interactive section. Each service has its own. */
  demo: ReactNode
  layout?: {
    /** Show the interactive section straight after the first screen. */
    demoFirst?: boolean
    /** cards: two side by side. rows: full-width, photo on alternating sides. */
    choices?: "cards" | "rows"
    /** photo: beside a photo. columns: text only, in two columns. */
    included?: "photo" | "photo-right" | "columns"
  }
  included: { title: string; image: string; items: { title: string; desc: string }[] }
  faq: { q: string; a: string }[]
  related: ServiceKey[]
  cta: { title: string; sub: string; image: string }
}

/** Shared layout for the service pages. Each page supplies its own ServicePageData. */
export function ServicePage({ data }: { data: ServicePageData }) {
  const layout = data.layout ?? {}
  const included = layout.included ?? "photo"
  const { label, path } = SERVICE_LINKS[data.service]
  const { title, description, serviceName, serviceType } = data.seo
  const breadcrumb = [{ name: "Home", url: "/" }, { name: label, url: path }]
  const schemas = [
    organizationSchema,
    buildServiceSchema({ name: serviceName, description, url: path, serviceType }),
    buildWebPageSchema({ name: title, description, url: path, breadcrumb }),
    buildBreadcrumbSchema(breadcrumb),
    buildFAQPageSchema(data.faq.map((item) => ({ question: item.q, answer: item.a }))),
  ]

  return (
    <>
      <PageSEO title={title} description={description} canonicalPath={path} />
      <JsonLd schema={schemas} />
      <Navigation />
    <main className="bv-home bv-service">
      <section className="shero">
        <img src={data.hero.image} alt="" width="1408" height="768" fetchPriority="high" />
        <div className="wrap">
          <h1>{data.hero.title}</h1>
          <p>{data.hero.sub}</p>
          <div className="acts">
            <BookButton />
            {layout.demoFirst
              ? <a className="btn ghost" href="#example">See an example</a>
              : <a className="btn ghost" href="#options">See your options</a>}
          </div>
        </div>
      </section>

      {layout.demoFirst && data.demo}

      <section className="choices" id="options">
        <div className="wrap">
          <h2>{data.choices.title}</h2>
          <p className="intro">{data.choices.intro}</p>
          <div className={layout.choices === "rows" ? "pair rows" : "pair"}>
            {data.choices.items.map((item) => (
              <article key={item.title}>
                <img src={item.image} alt="" loading="lazy" decoding="async" />
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                  <ul>{item.points.map((point) => <li key={point}><Check size={18} aria-hidden="true" />{point}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>
          {data.choices.note && <p className="aside">{data.choices.note}</p>}
        </div>
      </section>

      {!layout.demoFirst && data.demo}

      <section className={`incl ${included}`}>
        <div className="wrap">
          {included !== "columns" && <img src={data.included.image} alt="" loading="lazy" decoding="async" />}
          <div>
            <h2>{data.included.title}</h2>
            <dl>
              {data.included.items.map((item) => (
                <div key={item.title}><dt>{item.title}</dt><dd>{item.desc}</dd></div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <ServiceFaq items={data.faq} />
      <ServiceCards title="Works well with" services={data.related} />

      <section className="cta" style={{ "--cta-image": `url(${data.cta.image})` } as React.CSSProperties}>
        <div className="wrap">
          <h2>{data.cta.title}</h2>
          <p>{data.cta.sub}</p>
          <div className="acts"><BookButton /></div>
        </div>
      </section>
    </main>
      <Footer />
    </>
  )
}
