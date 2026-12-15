import { StrategyMap } from "@/components/service/demos/strategy-map"
import { ServicePage, type ServicePageData } from "@/components/service/service-page"

const data: ServicePageData = {
  service: "strategy",
  seo: {
    title: "AI Strategy Consulting for Small Business | BlackVault Group",
    description: "Find out where AI and automation fit in your business, what to do first, and whether to build, buy or wait before you spend money.",
    serviceName: "AI Strategy Consulting",
    serviceType: "AI Strategy Consulting",
  },
  hero: {
    title: "Know what's worth building first.",
    sub: "We look at how your business runs and tell you where AI and automation would help, where they wouldn't, and what to do first.",
    image: "/services/strategy-hero.webp",
  },
  choices: {
    title: "A clear plan, or someone to call",
    intro: "This is for owners of any size of business who want straight advice before they spend money.",
    items: [
      {
        title: "Audit and plan",
        desc: "For when you know something should change, but not what or in which order.",
        points: ["A review of your tools and daily work", "A short list of what's worth doing", "Advice on what to build, buy or skip", "A 90-day plan you can act on"],
        image: "/services/crm-hero.webp",
      },
      {
        title: "Ongoing advice",
        desc: "For when decisions keep coming up and you want a second opinion.",
        points: ["A regular call about what's next", "Software and quotes looked over", "Help explaining it to partners or your board", "Honest answers about new tools"],
        image: "/home/harbor.webp",
      },
    ],
    note: "The plan is yours. You can build it with us, with someone else or on your own.",
  },
  demo: <StrategyMap />,
  layout: { included: "columns" },
  included: {
    title: "What you get",
    image: "/home/leverage.webp",
    items: [
      { title: "A review of how you work", desc: "Your tools, your daily tasks and the places where time or money leaks out." },
      { title: "A ranked list", desc: "What's worth doing, in order of how much it helps and how hard it is." },
      { title: "Build, buy or skip", desc: "Which tools suit you, what needs to be custom and what to leave alone." },
      { title: "A 90-day plan", desc: "The first steps, who does them and how you'll know they worked." },
    ],
  },
  faq: [
    { q: "Is my business too small for this?", a: "If it's just you, a full audit may be more than you need. Book a call and tell us what's taking your time. We'll say so if a simple fix would do." },
    { q: "Do we have to build with you afterward?", a: "No. The plan is written so anyone can use it, including your own team." },
    { q: "Will you tell us not to do something?", a: "Yes. If the process isn't clear, nobody owns it or a simpler change would work, waiting is the better advice." },
    { q: "How much of our time does it take?", a: "We need time with you and with the people who do the work each day. We agree how much before we start, so it fits around your business." },
    { q: "What does it cost?", a: "It depends on the size of the business and how much there is to look at. You get a written scope and price before any work begins." },
  ],
  related: ["crm", "automations", "agents"],
  cta: {
    title: "Not sure where to start? Start here.",
    sub: "Bring the idea you keep putting off, and we'll help you decide if it's worth doing.",
    image: "/home/vault.webp",
  },
}

export function ExecutiveAIStrategyPage() {
  return <ServicePage data={data} />
}
