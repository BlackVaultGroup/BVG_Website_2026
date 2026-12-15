import { AgentAsk } from "@/components/service/demos/agent-ask"
import { ServicePage, type ServicePageData } from "@/components/service/service-page"

const data: ServicePageData = {
  service: "agents",
  seo: {
    title: "AI Agents and Voice Agents for Business | BlackVault Group",
    description: "Custom AI agents that answer calls and messages, look things up and take the next step, with clear limits and a person to hand over to.",
    serviceName: "AI Agents and Voice Agents",
    serviceType: "AI Agent Development",
  },
  hero: {
    title: "AI agents with a job to do.",
    sub: "We build agents that answer calls, reply to messages or help your team find things. Each one has a clear job, clear limits and a person to hand over to.",
    image: "/services/agents-hero.webp",
  },
  choices: {
    title: "For your customers, or for your team",
    intro: "An agent works best with one well-defined job. These are the two places we usually start.",
    items: [
      {
        title: "Talks to customers",
        desc: "For calls and messages your team can't always get to.",
        points: ["Answers the phone or website chat", "Handles the questions you get every day", "Takes details and offers a time", "Passes the rest to a person"],
        image: "/home/ai-agents.webp",
      },
      {
        title: "Helps your team",
        desc: "For answers buried in documents, emails and systems.",
        points: ["Looks things up in your own files", "Prepares notes before a meeting", "Drafts replies and reports", "Shows where the answer came from"],
        image: "/home/crms.webp",
      },
    ],
    note: "An agent shouldn't guess, make promises for you or handle sensitive cases alone. We set those limits with you.",
  },
  demo: <AgentAsk />,
  layout: { demoFirst: true, choices: "rows" },
  included: {
    title: "What you get",
    image: "/home/demo-vault.webp",
    items: [
      { title: "A job description", desc: "What the agent does, what it never does and when it stops." },
      { title: "Approved answers", desc: "Built from your services, prices and policies, and checked by you." },
      { title: "A connected agent", desc: "Linked to the phone, calendar or CRM it needs, and nothing it doesn't." },
      { title: "Tests before launch", desc: "We try the easy calls and the awkward ones, and you try it too." },
      { title: "A record to review", desc: "See what it handled and what it passed on, so you can keep improving it." },
    ],
  },
  faq: [
    { q: "Will callers know they're talking to AI?", a: "We recommend saying so at the start of the call. People are more patient when they know, and some places require it." },
    { q: "What if it gets something wrong?", a: "It can happen, so we limit what it's allowed to do and keep important decisions with a person. You can review its conversations and we adjust it from there." },
    { q: "Can a caller reach a person?", a: "Yes. We set up how that works with you, whether it's a transfer, a message or a call back." },
    { q: "Is it only for phone calls?", a: "No. The same approach works for website chat, text, email and tools only your team sees." },
    { q: "What does it cost?", a: "There's the build, plus running costs that depend on how much it's used. You see both in writing before any work begins." },
  ],
  related: ["crm", "followUp", "automations"],
  cta: {
    title: "Which question does your team answer most?",
    sub: "That's often the best first job for an agent. Tell us and we'll tell you if it's a fit.",
    image: "/home/vault.webp",
  },
}

export function VoiceAISystemsPage() {
  return <ServicePage data={data} />
}
