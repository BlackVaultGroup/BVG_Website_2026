import type { ReactNode } from "react"
import { Link } from "react-router-dom"
import { BookButton } from "@/components/book-button"
import { JsonLd } from "@/components/json-ld"
import { Navigation } from "@/components/navigation"
import { PageSEO } from "@/components/page-seo"
import { Footer } from "@/components/sections/footer"
import { ServiceCards } from "@/components/service/service-cards"
import { ServiceFaq } from "@/components/service/service-faq"
import type { ServiceKey } from "@/content/service-links"
import { organizationSchema, buildBreadcrumbSchema, buildFAQPageSchema, buildServiceSchema, buildWebPageSchema } from "@/lib/schema"
import "@/components/home/home.css"
import "@/components/service/service.css"
import "./area.css"

interface AreaPageProps {
  name: string
  path: string
  state: string
  title: string
  description: string
  /** Pages above this one, after Home. */
  parents?: { name: string; url: string }[]
  hero: { title: string; sub: string; image: string }
  faq: { q: string; a: string }[]
  services: ServiceKey[]
  cta: { title: string; sub: string; image: string }
  children: ReactNode
}

/** Frame shared by the local pages. The middle of each page is its own. */
export function AreaPage({ name, state, path, title, description, parents = [], hero, faq, services, cta, children }: AreaPageProps) {
  const above = [{ name: "Home", url: "/" }, ...parents]
  const breadcrumb = [...above, { name, url: path }]
  const schemas = [
    organizationSchema,
    buildServiceSchema({ name: `AI Consulting and Automation in ${name}`, description, url: path, serviceType: "AI Consulting and Business Automation", areaServed: `${name}, ${state}` }),
    buildWebPageSchema({ name: title, description, url: path, breadcrumb }),
    buildBreadcrumbSchema(breadcrumb),
    buildFAQPageSchema(faq.map((item) => ({ question: item.q, answer: item.a }))),
  ]

  return (
    <>
      <PageSEO title={title} description={description} canonicalPath={path} />
      <JsonLd schema={schemas} />
      <Navigation />
      <main className="bv-home bv-service bv-area">
        <section className="shero">
          <img src={hero.image} alt="" width="1600" height="900" fetchPriority="high" />
          <div className="wrap">
            <nav aria-label="Breadcrumb">
              {above.map((item) => <span key={item.url}><Link to={item.url}>{item.name}</Link> / </span>)}
              <span aria-current="page">{name}</span>
            </nav>
            <h1>{hero.title}</h1>
            <p>{hero.sub}</p>
            <div className="acts"><BookButton /></div>
          </div>
        </section>
        {children}
        <ServiceFaq items={faq} />
        <ServiceCards title="Good places to start" services={services} />
        <section className="cta" style={{ "--cta-image": `url(${cta.image})` } as React.CSSProperties}>
          <div className="wrap">
            <h2>{cta.title}</h2>
            <p>{cta.sub}</p>
            <div className="acts"><BookButton /></div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
