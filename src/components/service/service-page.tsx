import { useState } from "react"
import { Link } from "react-router-dom"
import { Check, Plus, type LucideIcon } from "lucide-react"
import { BookButton } from "@/components/book-button"
import "@/components/home/home.css"
import "./service.css"

export interface ServiceStage {
  name: string
  /** What happens at this stage, in one or two sentences. */
  desc: string
  /** Rows shown on the example record. */
  record: [label: string, value: string][]
  /** Newest activity line added at this stage. */
  activity: string
}

export interface ServicePageData {
  hero: { title: string; sub: string; image: string }
  choices: {
    title: string
    intro: string
    items: { title: string; desc: string; points: string[]; image: string }[]
    note?: string
  }
  walkthrough: { title: string; intro: string; recordTitle: string; stages: ServiceStage[] }
  included: { title: string; image: string; items: { title: string; desc: string }[] }
  faq: { q: string; a: string }[]
  related: { title: string; desc: string; path: string; image: string; icon: LucideIcon }[]
  cta: { title: string; sub: string; image: string }
}

function Walkthrough({ data }: { data: ServicePageData["walkthrough"] }) {
  const [active, setActive] = useState(0)
  const stage = data.stages[active]

  return (
    <section className="walk">
      <div className="wrap">
        <h2>{data.title}</h2>
        <p className="intro">{data.intro}</p>
        <div className="stages">
          {data.stages.map((item, i) => (
            <button key={item.name} type="button" aria-pressed={i === active} className={i < active ? "past" : undefined} onClick={() => setActive(i)}>
              {item.name}
            </button>
          ))}
        </div>
        <div className="panel">
          <div className="say" aria-live="polite">
            <h3>{stage.name}</h3>
            <p>{stage.desc}</p>
            {active < data.stages.length - 1 && (
              <button type="button" className="btn ghost" onClick={() => setActive(active + 1)}>Next stage</button>
            )}
          </div>
          <div className="record">
            <header><b>{data.recordTitle}</b><span>Example</span></header>
            <dl>
              {stage.record.map(([label, value]) => (
                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
              ))}
            </dl>
            <ul>
              {data.stages.slice(0, active + 1).reverse().map((item) => (
                <li key={item.name}><Check size={16} aria-hidden="true" />{item.activity}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

/** Shared layout for the service pages. Each page supplies its own ServicePageData. */
export function ServicePage({ data }: { data: ServicePageData }) {
  return (
    <main className="bv-home bv-service">
      <section className="shero">
        <img src={data.hero.image} alt="" width="1408" height="768" fetchPriority="high" />
        <div className="wrap">
          <h1>{data.hero.title}</h1>
          <p>{data.hero.sub}</p>
          <div className="acts">
            <BookButton />
            <a className="btn ghost" href="#options">See your options</a>
          </div>
        </div>
      </section>

      <section className="choices" id="options">
        <div className="wrap">
          <h2>{data.choices.title}</h2>
          <p className="intro">{data.choices.intro}</p>
          <div className="pair">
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

      <Walkthrough data={data.walkthrough} />

      <section className="incl">
        <div className="wrap">
          <img src={data.included.image} alt="" loading="lazy" decoding="async" />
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

      <section className="faq">
        <div className="wrap">
          <h2>Common questions</h2>
          <div>
            {data.faq.map((item) => (
              <details key={item.q}>
                <summary>{item.q}<Plus size={20} aria-hidden="true" /></summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="svc">
        <div className="wrap">
          <div className="head"><h2>Works well with</h2></div>
          <div className="grid">
            {data.related.map((item) => (
              <Link key={item.path} to={item.path} className="card">
                <img src={item.image} alt="" loading="lazy" decoding="async" />
                <div>
                  <item.icon size={26} aria-hidden="true" />
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="cta" style={{ "--cta-image": `url(${data.cta.image})` } as React.CSSProperties}>
        <div className="wrap">
          <h2>{data.cta.title}</h2>
          <p>{data.cta.sub}</p>
          <div className="acts"><BookButton /></div>
        </div>
      </section>
    </main>
  )
}
