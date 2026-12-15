import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import { AreaPage } from "@/components/area/area-page"
import { SERVICE_LINKS, type ServiceKey } from "@/content/service-links"

const FIXES: { problem: string; fix: string; service: ServiceKey }[] = [
  { problem: "Calls come in after we've closed.", fix: "An agent answers, takes the details and offers a next step. Anything unusual waits for a person.", service: "agents" },
  { problem: "New leads sit while we look after the customers in front of us.", fix: "Each lead gets a reply and a few questions, then goes to the right person.", service: "followUp" },
  { problem: "We copy the same details from one place to another.", fix: "Your tools pass the details along, so they're only typed once.", service: "automations" },
  { problem: "I can't see where things are getting stuck.", fix: "Every lead and job has a stage and an owner, in one place you can check.", service: "crm" },
  { problem: "People visit our website, but they don't get in touch.", fix: "Clearer pages with one obvious next step, connected to your inbox or calendar.", service: "websites" },
]

const FAQ = [
  { q: "Are you really based in Norfolk?", a: "Yes. Part of our team works from Norfolk, and part from the Phoenix, Arizona area. We work with businesses across Hampton Roads and the rest of the country." },
  { q: "Can we meet in person?", a: "Yes. We can meet in Norfolk or come to your business when seeing the work in person would help." },
  { q: "Can AI answer calls for my business?", a: "It can handle common questions, take details, pass calls along or offer a time, as long as those steps are clear. Callers should always have a way to reach a person." },
  { q: "How do we know if automation would help?", a: "Pick one problem and count it for a week or two. If it happens often, follows a pattern and costs time, money or mistakes, it's worth a conversation." },
]

export function NorfolkPage() {
  return (
    <AreaPage
      name="Norfolk"
      state="Virginia"
      path="/ai-consulting-norfolk"
      title="AI Consulting and Automation in Norfolk, Virginia | BlackVault Group"
      description="AI consultants in Norfolk, Virginia. We build CRMs, websites, automations and AI agents around how your business already works."
      parents={[{ name: "Hampton Roads", url: "/hampton-roads-ai-consulting" }]}
      hero={{
        title: "Your AI consultants in Norfolk.",
        sub: "Busy phones, changing schedules and cross-town handoffs can wear a team down. We build systems that keep the work moving and the service personal.",
        image: "/home/harbor.webp",
      }}
      faq={FAQ}
      services={["crm", "websites", "strategy"]}
      cta={{
        title: "Let's talk about your business.",
        sub: "Book a call, and we can meet in Norfolk if you'd rather sit down together.",
        image: "/services/bridge-night.webp",
      }}
    >
      <section className="fixes">
        <div className="wrap">
          <h2>Does any of this sound familiar?</h2>
          <p className="intro">These are common problems for busy local businesses, and where we'd look first.</p>
          <table>
            <thead><tr><th scope="col">The problem</th><th scope="col">What could fix it</th><th scope="col"><span className="sr-only">Service</span></th></tr></thead>
            <tbody>
              {FIXES.map((row) => (
                <tr key={row.problem}>
                  <th scope="row">{row.problem}</th>
                  <td>{row.fix}</td>
                  <td><Link to={SERVICE_LINKS[row.service].path}>{SERVICE_LINKS[row.service].label}<ArrowRight size={17} aria-hidden="true" /></Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="visit">
        <div className="wrap">
          <img src="/services/websites-hero.webp" alt="" width="1600" height="900" loading="lazy" decoding="async" />
          <div>
            <h2>Not one system for everyone</h2>
            <p>A property manager and a restaurant don't work the same way, so they shouldn't get the same setup. We fit the system to your customers, your team and the tools you already use.</p>
            <p className="trades">A good fit for professional services, property and real estate, retail, hospitality, logistics, and home and field services.</p>
          </div>
        </div>
      </section>
    </AreaPage>
  )
}
