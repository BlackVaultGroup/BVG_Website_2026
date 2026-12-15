import { FollowUpThread } from "@/components/service/demos/follow-up-thread"
import { ServicePage, type ServicePageData } from "@/components/service/service-page"

const data: ServicePageData = {
  service: "followUp",
  seo: {
    title: "Lead Follow-Up Automation for Small Business | BlackVault Group",
    description: "Reply to new leads, ask the right questions and keep following up by email, text or phone, with your team stepping in when it matters.",
    serviceName: "Lead Follow-Up Automation",
    serviceType: "Lead Management Automation",
  },
  hero: {
    title: "Follow up, even when you're busy.",
    sub: "New leads get a reply, the right questions and a reminder if they go quiet. Your team steps in when there's a real conversation to have.",
    image: "/services/follow-up-hero.webp",
  },
  choices: {
    title: "New leads, or the ones that went quiet",
    intro: "Most businesses have both problems. We usually start with new leads, because that stops the pile from growing.",
    items: [
      {
        title: "New leads",
        desc: "For inquiries that arrive while you're working, driving or asleep.",
        points: ["A first reply that fits what they asked", "A few questions to see if it's a fit", "A time to talk, offered from your calendar", "The right person told about it"],
        image: "/home/process.webp",
      },
      {
        title: "Quiet leads",
        desc: "For quotes and conversations nobody got back to.",
        points: ["A check-in after a quote goes out", "Messages spaced the way you would", "It stops when they reply or opt out", "Past contacts sorted by who to call"],
        image: "/home/reporting.webp",
      },
    ],
    note: "You approve the wording before anything is sent in your name.",
  },
  demo: <FollowUpThread />,
  layout: { demoFirst: true, included: "photo-right" },
  included: {
    title: "What you get",
    image: "/home/strategy.webp",
    items: [
      { title: "A review of your leads", desc: "Where they come from, how long they wait and where they stall." },
      { title: "Messages in your voice", desc: "Written with you, for each kind of lead you get." },
      { title: "Questions and routing", desc: "Simple rules for who is a fit and who should hear about it." },
      { title: "A link to your CRM", desc: "Every message and answer saved on the customer's record." },
      { title: "A way to step in", desc: "Your team can take over any conversation, and the system stays out of it." },
    ],
  },
  faq: [
    { q: "Will people know it's automated?", a: "We suggest being open about it, and always giving people an easy way to reach a person. The messages are written with you, so they still sound like your business." },
    { q: "How often will it message someone?", a: "As often as you decide. We set the spacing and a stopping point together, and it stops when someone replies or opts out." },
    { q: "Are there rules about texting and calling leads?", a: "Yes. People generally need to agree to automated texts and calls, and must be able to opt out. We build consent and opt-outs in, and suggest you check the rules for your industry with a lawyer." },
    { q: "Do we need a CRM first?", a: "It helps, because the conversation needs somewhere to live. If you don't have one, we can set up a simple one as part of the work." },
    { q: "What does it cost?", a: "It depends on how many lead sources and channels you use. You get a written scope and price before any work begins, including any messaging or software fees we know about." },
  ],
  related: ["crm", "agents", "websites"],
  cta: {
    title: "Tell us what happens to a lead today.",
    sub: "Walk us through the last one that came in. We'll show you where it could have stalled.",
    image: "/services/bridge-night.webp",
  },
}

export function ClientResponseInfrastructurePage() {
  return <ServicePage data={data} />
}
