import { Link } from "react-router-dom"
import { ArrowRight, CalendarCheck, MessageSquare, Plus, Repeat } from "lucide-react"
import { VaultExplorer } from "@/components/home/vault-explorer"
import { useScheduleCall } from "@/components/schedule-call-provider"
import { FAQ_ITEMS } from "@/content/faqs"
import { SERVICES, type HomeService } from "@/content/home-services"
import "./home.css"

const CARD_ORDER = ["CRMs", "Websites", "Automations", "AI agents", "Strategy"]
const CARDS = CARD_ORDER.map((name) => SERVICES.find((service) => service.name === name)!)

const LEAD_STEPS = [
  { icon: MessageSquare, title: "It responds", desc: "New inquiries get a reply and the right questions, even when your team is busy." },
  { icon: Repeat, title: "It follows up", desc: "Email, text and voice follow-up that continues until the lead replies or opts out." },
  { icon: CalendarCheck, title: "It hands over", desc: "Qualified leads are offered a time, and your team sees the whole conversation." },
]

const PROCESS = [
  { title: "Audit", desc: "We look at your workflows and find where leads, time and information get lost." },
  { title: "Design", desc: "We agree the scope and what success means, in writing, before anything is built." },
  { title: "Build", desc: "We build it, connect it to the tools you use and test it with your team." },
  { title: "Run", desc: "We show your team how it works and who owns what, and stay on to improve it if you want us to." },
]

const INDUSTRIES = ["Real Estate & Hospitality", "Marketing & Media", "Robotics", "Consumer Brands"]

function BookButton() {
  const { openModal } = useScheduleCall()
  return (
    <button type="button" className="btn" onClick={openModal}>
      Book a call <ArrowRight size={18} aria-hidden="true" />
    </button>
  )
}

function ServiceCard({ service, wide }: { service: HomeService; wide: boolean }) {
  const { openModal } = useScheduleCall()
  const className = wide ? "card w" : "card"
  const content = (
    <>
      <img src={service.image} alt="" loading="lazy" decoding="async" />
      <div>
        <service.icon size={26} aria-hidden="true" />
        <h3>{service.name}</h3>
        <p>{service.desc}</p>
      </div>
    </>
  )
  return service.path ? (
    <Link to={service.path} className={className}>{content}</Link>
  ) : (
    <button type="button" className={className} onClick={openModal}>{content}</button>
  )
}

export function HomeSections() {
  return (
    <main className="bv-home">
      <section className="hero">
        <div className="wrap">
          <div>
            <h1>We design and build the systems your business runs on.</h1>
            <p className="sub">
              BlackVault Group is an AI consultancy. CRMs, websites, automations and AI agents, custom
              built for any kind of business.
            </p>
            <div className="acts">
              <BookButton />
              <a className="btn ghost" href="#services">See what we build</a>
            </div>
          </div>
          <VaultExplorer />
        </div>
      </section>

      <section className="lev">
        <div className="wrap">
          <div>
            <h2>Less chaos.<br />More leverage.</h2>
            <p>We help businesses run better, waste less time and put systems in place that hold up as they grow.</p>
            <p>Hire us for one piece or the whole system. If a simpler change would solve it, we&apos;ll say so.</p>
            <div className="acts">
              <Link className="btn ghost" to="/how-it-works">How it works</Link>
            </div>
          </div>
          <img src="/home/leverage.webp" alt="" width="1100" height="581" loading="lazy" decoding="async" />
        </div>
      </section>

      <section className="svc" id="services">
        <div className="wrap">
          <div className="head">
            <h2>What we build</h2>
            <p>Most of our work is custom, so it&apos;s shaped by your business and not by a package.</p>
          </div>
          <div className="grid">
            {CARDS.map((service, i) => <ServiceCard key={service.name} service={service} wide={i < 2} />)}
          </div>
        </div>
      </section>

      <section className="lead">
        <div className="wrap">
          <h2>When a new lead comes in, the system takes it from there.</h2>
          <div className="g">
            {LEAD_STEPS.map((step) => (
              <div key={step.title}>
                <step.icon size={26} aria-hidden="true" />
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
          <div className="acts">
            <Link className="btn ghost" to="/lead-follow-up-automation">See lead follow-up</Link>
          </div>
        </div>
      </section>

      <section className="how" id="how-it-works">
        <div className="wrap">
          <h2>We start with the business, not the tool.</h2>
          <ol>
            {PROCESS.map((step, i) => (
              <li key={step.title}>
                <b aria-hidden="true">{i + 1}</b>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="demo" id="demo">
        <div className="wrap">
          <div className="box">
            <div className="pic" />
            <div className="tx">
              <h2>One thing we built</h2>
              <p>
                Ava is a voice agent for a hair salon. She answers questions, checks open times and texts a
                booking link. Yours could do a completely different job.
              </p>
              <div className="talk">
                <p><b>Caller</b>Do you have anything on Friday?</p>
                <p><b>Ava</b>Let me take a peek at her calendar. Friday at nine or eleven are open. Does either one work?</p>
              </div>
              <p className="note">Sample conversation</p>
              <div className="acts">
                <Link className="btn ghost" to="/voice-ai-systems">See voice AI</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ind">
        <div className="wrap">
          <h2>Built for operators across industries.</h2>
          <ul>{INDUSTRIES.map((name) => <li key={name}>{name}</li>)}</ul>
          <p>
            Including work with Hierarchy Media, Sabai Glampground and{" "}
            <a href="https://www.saridewipenthouse.com/" target="_blank" rel="noopener noreferrer">Saridewi Penthouse</a>.
          </p>
        </div>
      </section>

      <section className="faq">
        <div className="wrap">
          <div>
            <h2>Questions people ask us</h2>
            <div className="acts">
              <Link className="btn ghost" to="/articles">Read our articles</Link>
            </div>
          </div>
          <div>
            {FAQ_ITEMS.map((item) => (
              <details key={item.q}>
                <summary>{item.q}<Plus size={20} aria-hidden="true" /></summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="cta" id="contact">
        <div className="wrap">
          <h2>Tell us what you want fixed or built.</h2>
          <p>Bring the problem, even if you don&apos;t know what the answer looks like yet.</p>
          <div className="acts"><BookButton /></div>
        </div>
      </section>
    </main>
  )
}
