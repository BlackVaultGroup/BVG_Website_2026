import { JsonLd } from "@/components/json-ld"
import { Navigation } from "@/components/navigation"
import { PageSEO } from "@/components/page-seo"
import { Footer } from "@/components/sections/footer"
import { buildWebPageSchema } from "@/lib/schema"
import "@/components/home/home.css"
import "./legal.css"

interface LegalPageProps {
  name: string
  path: string
  description: string
  schemaDescription: string
  effective: string
  sections: { h: string; body: string[] }[]
}

/** Plain reading layout for the privacy policy and terms. */
export function LegalPage({ name, path, description, schemaDescription, effective, sections }: LegalPageProps) {
  return (
    <>
      <PageSEO title={`${name} | BlackVault Group LLC`} description={description} canonicalPath={path} />
      <JsonLd schema={buildWebPageSchema({ name, description: schemaDescription, url: path })} />
      <Navigation />
      <main className="bv-home bv-legal">
        <div className="wrap">
          <header>
            <h1>{name}</h1>
            <p>{effective}</p>
          </header>
          {sections.map((section) => (
            <section key={section.h}>
              <h2>{section.h}</h2>
              <div>{section.body.map((text) => <p key={text}>{text}</p>)}</div>
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </>
  )
}
