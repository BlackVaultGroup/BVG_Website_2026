import { Check } from "lucide-react"
import { BookButton } from "@/components/book-button"
import { JsonLd } from "@/components/json-ld"
import { Navigation } from "@/components/navigation"
import { PageSEO } from "@/components/page-seo"
import { Footer } from "@/components/sections/footer"
import { ServiceCards } from "@/components/service/service-cards"
import { ServiceFaq } from "@/components/service/service-faq"
import { organizationSchema, buildBreadcrumbSchema, buildFAQPageSchema, buildWebPageSchema } from "@/lib/schema"
import "@/components/home/home.css"
import "@/components/service/service.css"

const URL_PATH = "/how-it-works"
const TITLE = "How We Work: Audit, Design, Build, Run | BlackVault Group"
const DESCRIPTION =
  "How a project with BlackVault Group runs, from the first call to handover: what we do at each step, what we need from you and what you get."

const STEPS = [
  {
    title: "Audit",
    desc: "We learn how the work gets done today. We talk to the people who do it, look at the tools you use and find where leads, time and information get lost.",
    need: "A few conversations and a look at your tools",
    get: "A plain list of what's slowing you down and what's worth fixing",
  },
  {
    title: "Design",
    desc: "We pick the right fix, which may be simpler than you expected. You see what we'd build, what it connects to and what it will cost before you commit.",
    need: "Decisions on what matters most, and a person to own it",
    get: "A written scope, a price and an agreed definition of done",
  },
  {
    title: "Build",
    desc: "We build in stages and show you as we go, so you can change course early. Then we test it with your team on real work.",
    need: "Access to the tools involved, and honest feedback",
    get: "A working system, tested before you depend on it",
  },
  {
    title: "Run",
    desc: "We train your team, hand over the notes and make sure someone knows what to do when something changes. We can stay on to improve it, if you want us to.",
    need: "Time for your team to learn it",
    get: "Training, documentation and control of your own accounts",
  },
]

const FAQ = [
  { q: "What happens on the first call?", a: "You tell us how things work today and what's bothering you. We ask questions and say whether we think we can help. You don't need to prepare anything." },
  { q: "How long does a project take?", a: "It depends on what we're building, how many tools are involved and how quickly decisions get made. We give you a schedule after the audit, because any date before that would be a guess." },
  { q: "How do you handle our data and passwords?", a: "We ask only for the access the work needs. You keep ownership of your accounts, and we write down who has access to what." },
  { q: "Do you work with businesses outside Virginia and Arizona?", a: "Yes. Our team works from Norfolk, Virginia and the Phoenix, Arizona area, and works with businesses across the U.S. remotely." },
  { q: "What if we only need advice?", a: "That's fine. The audit and plan can stand on their own, and you can take them to anyone you like." },
]

const breadcrumb = [{ name: "Home", url: "/" }, { name: "How It Works", url: URL_PATH }]

const schemas = [
  organizationSchema,
  buildWebPageSchema({ name: TITLE, description: DESCRIPTION, url: URL_PATH, breadcrumb }),
  buildBreadcrumbSchema(breadcrumb),
  buildFAQPageSchema(FAQ.map((item) => ({ question: item.q, answer: item.a }))),
]

export function HowItWorksPage() {
  return (
    <>
      <PageSEO title={TITLE} description={DESCRIPTION} canonicalPath={URL_PATH} />
      <JsonLd schema={schemas} />
      <Navigation />
      <main className="bv-home bv-service">
        <section className="shero">
          <img src="/services/process-hero.webp" alt="" width="1408" height="768" fetchPriority="high" />
          <div className="wrap">
            <h1>We start with your business, not the tool.</h1>
            <p>Four steps, from the first look to a system your team runs. You know what happens next, and what it costs, before each part begins.</p>
            <div className="acts">
              <BookButton />
              <a className="btn ghost" href="#steps">See the steps</a>
            </div>
          </div>
        </section>

        <section className="steps" id="steps">
          <div className="wrap">
            <div className="side">
              <h2>From first look to handover</h2>
              <p className="intro">Small jobs move through these quickly. Bigger ones take longer, but the order stays the same.</p>
              <img src="/services/strategy-hero.webp" alt="" width="1408" height="768" loading="lazy" decoding="async" />
            </div>
            <ol>
              {STEPS.map((step, i) => (
                <li key={step.title}>
                  <b aria-hidden="true">{i + 1}</b>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.desc}</p>
                    <dl>
                      <div><dt>We need from you</dt><dd>{step.need}</dd></div>
                      <div><dt>You get</dt><dd>{step.get}</dd></div>
                    </dl>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="straight">
          <div className="wrap">
            <div>
              <h2>When we'd tell you to wait</h2>
              <ul>
                <li><Check size={18} aria-hidden="true" />The process itself isn't clear yet</li>
                <li><Check size={18} aria-hidden="true" />Nobody on your side can own it</li>
                <li><Check size={18} aria-hidden="true" />The information it needs doesn't exist</li>
                <li><Check size={18} aria-hidden="true" />A simpler change would fix it</li>
              </ul>
            </div>
            <div>
              <h2>What's yours at the end</h2>
              <ul>
                <li><Check size={18} aria-hidden="true" />Your accounts, in your name</li>
                <li><Check size={18} aria-hidden="true" />Your data, where you can reach it</li>
                <li><Check size={18} aria-hidden="true" />Notes on how everything works</li>
                <li><Check size={18} aria-hidden="true" />A team that knows how to use it</li>
              </ul>
            </div>
          </div>
        </section>

        <ServiceFaq items={FAQ} />
        <ServiceCards title="What we can build" services={["crm", "websites", "automations", "followUp", "agents", "strategy"]} />

        <section className="cta" style={{ "--cta-image": "url(/home/harbor.webp)" } as React.CSSProperties}>
          <div className="wrap">
            <h2>Step one is a conversation.</h2>
            <p>Tell us how things run today. We'll tell you where we'd look first.</p>
            <div className="acts"><BookButton /></div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
