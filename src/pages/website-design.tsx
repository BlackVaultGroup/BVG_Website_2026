import { WebsiteCompare } from "@/components/service/demos/website-compare"
import { ServicePage, type ServicePageData } from "@/components/service/service-page"

const data: ServicePageData = {
  service: "websites",
  seo: {
    title: "Website Design and Development for Small Business | BlackVault Group",
    description: "Custom websites that say plainly what you do, work well on phones and send every inquiry into your CRM, inbox or calendar.",
    serviceName: "Website Design and Development",
    serviceType: "Website Design and Development",
  },
  hero: {
    title: "A website that earns its keep.",
    sub: "We design and build sites that say plainly what you do, then pass every inquiry to the right person.",
    image: "/services/websites-hero.webp",
  },
  choices: {
    title: "New site, or fix the one you have",
    intro: "A full rebuild isn't always the answer. We look at what you have first and tell you what's holding it back.",
    items: [
      {
        title: "New website",
        desc: "For when you're starting out, or the old site no longer looks like your business.",
        points: ["Designed around your brand", "Words written with you, in plain language", "Built for phones first", "Forms and booking connected from day one"],
        image: "/home/strategy.webp",
      },
      {
        title: "Website rework",
        desc: "For when the site looks fine, but nobody gets in touch through it.",
        points: ["Clearer pages and headlines", "Faster loading", "Forms that go somewhere useful", "Existing links kept working"],
        image: "/home/reporting.webp",
      },
    ],
    note: "Need something bigger, like a client portal or an online tool? We build those too.",
  },
  demo: <WebsiteCompare />,
  layout: { demoFirst: true, included: "columns" },
  included: {
    title: "What you get",
    image: "/home/leverage.webp",
    items: [
      { title: "A plan for each page", desc: "What each page has to say and do, agreed before we design it." },
      { title: "Design in your brand", desc: "You see the look early and can change it before we build the rest." },
      { title: "A site that's connected", desc: "Forms, booking and tracking linked to the tools you already use." },
      { title: "The basics for search", desc: "Clear titles, quick pages and a structure search engines can read." },
      { title: "The keys", desc: "Your domain, accounts and content stay in your name." },
    ],
  },
  faq: [
    { q: "Can you work with our current website?", a: "Usually. It depends on how it was built and whether you have access to it. We look first, then tell you whether to fix it or start again." },
    { q: "Do you write the words?", a: "We draft them with you. You know your customers, so we start with how you explain the business to them and you approve everything before it goes live." },
    { q: "Can we update it ourselves?", a: "Yes, if you want to. Tell us what you expect to change often and we'll build it so you can, then show your team how." },
    { q: "Will it rank on Google?", a: "Nobody can promise a position. We build the site so search engines can read it and so each page answers a real question, which gives it a fair start." },
    { q: "What does it cost?", a: "It depends on the number of pages, how much is custom and what it connects to. You get a written scope and price before any work begins." },
  ],
  related: ["crm", "followUp", "automations"],
  cta: {
    title: "Send us the site you have now.",
    sub: "Or tell us you don't have one. We'll tell you what we'd do first.",
    image: "/home/harbor.webp",
  },
}

export function WebsiteDesignPage() {
  return <ServicePage data={data} />
}
