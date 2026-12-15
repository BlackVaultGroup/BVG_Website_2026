import { Link } from "react-router-dom"
import { AreaPage } from "@/components/area/area-page"

const CITIES = [
  { name: "Norfolk", focus: "Cleaner handoffs between the people who talk to customers, run the office and do the work." },
  { name: "Chesapeake", focus: "Estimates, scheduling and follow-up for teams who spend the day in the field." },
  { name: "Hampton", focus: "Dependable steps for work with a lot of process, with a person checking what matters." },
  { name: "Newport News", focus: "One place to see jobs, updates and what customers have been told." },
  { name: "Williamsburg", focus: "Steady replies to customers when visitor season gets busy." },
]

const FAQ = [
  { q: "What does an AI consultant do for a local business?", a: "We find a problem worth fixing, map how the work happens today and choose the simplest thing that would help. Sometimes that's AI. Often it's a better setup of tools you already pay for." },
  { q: "Do you only work with businesses in Norfolk?", a: "No. Part of our team is in Norfolk, and we work throughout Hampton Roads. We also work with businesses elsewhere in the United States." },
  { q: "Can we meet in person?", a: "Yes. We can meet in Norfolk or come to you when it helps to see how the work gets done." },
  { q: "What should we automate first?", a: "Something that happens often and costs you time, leads or mistakes. Sending new leads to the right person, reminders and keeping records up to date are common first projects." },
]

export function HamptonRoadsPage() {
  return (
    <AreaPage
      name="Hampton Roads"
      state="Virginia"
      path="/hampton-roads-ai-consulting"
      title="AI Consulting and Automation in Hampton Roads | BlackVault Group"
      description="Custom CRMs, websites, automations and AI agents for Hampton Roads businesses, from AI consultants in Norfolk, Virginia."
      hero={{
        title: "AI consulting for Hampton\u00a0Roads businesses.",
        sub: "Part of our team works right here in Norfolk. We find the work that slows your business down, then build the CRM, website, automation or AI agent that fixes it.",
        image: "/services/agents-hero.webp",
      }}
      faq={FAQ}
      services={["crm", "followUp", "agents"]}
      cta={{
        title: "Show us the part that keeps getting stuck.",
        sub: "We'll help you decide whether it needs AI, an automation, a clearer rule or nothing new at all.",
        image: "/services/follow-up-hero.webp",
      }}
    >
      <section className="region">
        <div className="wrap">
          <h2>One region, a lot of handoffs</h2>
          <div>
            <p>A customer calls from Norfolk, the office is in Portsmouth and the crew is out on the Peninsula. Every handoff is a chance for something to get lost.</p>
            <p>It usually shows up the same way. New leads wait for a reply, calls and web inquiries live in different places, and the next step depends on someone remembering it.</p>
            <p>A good system gets the right details to the right person, wherever they are that day.</p>
          </div>
        </div>
      </section>

      <section className="cities">
        <div className="wrap">
          <h2>Different cities, different pressure</h2>
          <p className="intro">Here's where we'd often look first. Your business may need something else, so we always start by asking.</p>
          <dl>
            {CITIES.map((city) => <div key={city.name}><dt>{city.name}</dt><dd>{city.focus}</dd></div>)}
          </dl>
          <p className="aside">
            We work across the rest of the region too, including Virginia Beach, Portsmouth and Suffolk.{" "}
            <Link to="/ai-consulting-norfolk">More about our work in Norfolk</Link>
          </p>
        </div>
      </section>

      <section className="visit">
        <div className="wrap">
          <img src="/services/websites-hero.webp" alt="" width="1600" height="900" loading="lazy" decoding="async" />
          <div>
            <h2>We can come and see it</h2>
            <p>Some problems are easier to spot in person. We can meet in Norfolk or visit your business to watch how the work really gets done.</p>
            <p className="trades">A good fit for professional services, home and field services, hospitality, logistics, health offices, manufacturing and skilled trades.</p>
          </div>
        </div>
      </section>
    </AreaPage>
  )
}
