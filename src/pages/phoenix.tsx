import { AreaPage } from "@/components/area/area-page"

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

/** Spans are first and last month, counted from 1. */
const SEASONS = [
  {
    name: "Extreme heat",
    when: "May to September",
    spans: [[5, 9]],
    who: "Air conditioning, pool and home services",
    help: "Every call gets an answer, urgent jobs go to the front and the schedule stays in one place.",
  },
  {
    name: "Monsoon storms",
    when: "June to September",
    spans: [[6, 9]],
    who: "Roofing, landscaping and property teams",
    help: "Requests get sorted as they come in, and customers hear what happens next without having to chase you.",
  },
  {
    name: "Visitor season",
    when: "November to April",
    spans: [[1, 4], [11, 12]],
    who: "Hospitality, restaurants, events and rentals",
    help: "Common questions get quick replies, and bookings land on the right calendar.",
  },
]

const FAQ = [
  { q: "Are you in Phoenix?", a: "Part of our team works from the Phoenix area, and part from Norfolk, Virginia. We work with businesses across the country." },
  { q: "Can we meet in person?", a: "Often the first step is a call. If you'd rather meet around Phoenix, mention it when you book and we'll see what we can arrange." },
  { q: "Should we set this up before our busy season?", a: "Yes, if you can. It's easier to test a new system and train your team while things are quiet. If you're already busy, we'd start with one small piece." },
  { q: "Will your systems handle Arizona time?", a: "Yes. Most of Arizona doesn't change its clocks, so we set up and test reminders and bookings with customers in other time zones in mind." },
]

export function PhoenixPage() {
  return (
    <AreaPage
      name="Phoenix"
      state="Arizona"
      path="/ai-consulting-phoenix"
      title="AI Consulting and Automation in Phoenix, Arizona | BlackVault Group"
      description="AI consultants in the Phoenix, Arizona area. We build CRMs, websites, automations and AI agents that help your business through its busy season."
      hero={{
        title: "AI consulting for Phoenix businesses.",
        sub: "Part of our team works right here in the Valley. We build CRMs, websites, automations and AI agents that keep up when your busy season hits.",
        image: "/services/phoenix-hero.webp",
      }}
      faq={FAQ}
      services={["followUp", "automations", "crm"]}
      cta={{
        title: "Get ready before it gets busy.",
        sub: "Tell us when your rush comes and what usually slips. We'll help you pick the first thing to fix.",
        image: "/services/phoenix-dusk.webp",
      }}
    >
      <section className="year">
        <div className="wrap">
          <h2>When does your phone start ringing?</h2>
          <p className="intro">In Phoenix, the busy months depend on what you do. Here's where a better system could help in each one.</p>
          <div className="chart">
            <div className="months" aria-hidden="true">{MONTHS.map((month) => <span key={month}>{month}</span>)}</div>
            <ul>
              {SEASONS.map((season) => (
                <li key={season.name}>
                  <div>
                    <h3>{season.name}</h3>
                    <p className="when">{season.when}</p>
                  </div>
                  <div className="track" aria-hidden="true">
                    {season.spans.map(([from, to]) => <i key={from} style={{ gridColumn: `${from} / ${to + 1}` }} />)}
                  </div>
                  <p className="help"><b>{season.who}.</b> {season.help}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="region">
        <div className="wrap">
          <h2>Use the quiet months well</h2>
          <div>
            <p>Nobody wants to learn a new system in the middle of a rush. The slow part of your year is the time to fix what went wrong in the last one.</p>
            <p>We look at where leads waited, what got typed twice and which jobs slipped. Then we build around the tools you already use and test it with your team.</p>
            <p>If your work is steady all year, we start in the same place: the job that keeps getting stuck. We're glad to talk with businesses anywhere in the Valley, including Scottsdale, Tempe, Mesa, Chandler, Gilbert and Glendale.</p>
          </div>
        </div>
      </section>
    </AreaPage>
  )
}
