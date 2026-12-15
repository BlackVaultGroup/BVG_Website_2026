import { AutomationFlow } from "@/components/service/demos/automation-flow"
import { ServicePage, type ServicePageData } from "@/components/service/service-page"

const data: ServicePageData = {
  service: "automations",
  seo: {
    title: "Business Automation for Small Business | BlackVault Group",
    description: "We connect the tools you use and automate repeated work, handoffs and updates, with a person in charge of the decisions that matter.",
    serviceName: "Business Process Automation",
    serviceType: "Workflow Automation",
  },
  hero: {
    title: "Stop typing the same thing twice.",
    sub: "We connect the tools you use, so information moves by itself and your team handles the parts that need a person.",
    image: "/home/process.webp",
  },
  choices: {
    title: "Simple rules, or AI where it helps",
    intro: "Plenty of work only needs a clear rule. We use AI when the job involves reading, sorting or writing something.",
    items: [
      {
        title: "Connected tools",
        desc: "For work that follows the same steps every time.",
        points: ["Copying details from one tool to another", "Sending reminders and confirmations", "Creating invoices, tasks or folders", "Telling the right person when something changes"],
        image: "/home/automations.webp",
      },
      {
        title: "AI-assisted work",
        desc: "For work where someone has to read it first.",
        points: ["Sorting emails and requests", "Pulling details out of documents", "Drafting replies for someone to approve", "Summing up long notes or calls"],
        image: "/home/ai-agents.webp",
      },
    ],
    note: "If a better process would fix it without any software, we'll say so.",
  },
  demo: <AutomationFlow />,
  layout: { choices: "rows" },
  included: {
    title: "What you get",
    image: "/home/leverage.webp",
    items: [
      { title: "A map of the work", desc: "Every step, handoff and delay in the process, drawn out so you can see it." },
      { title: "Clear rules", desc: "What happens on its own, what waits for a person and who that person is." },
      { title: "A working automation", desc: "Built on the tools you have and tested with real cases before you rely on it." },
      { title: "A way to see it working", desc: "A record of what ran, and an alert when something doesn't." },
      { title: "An owner on your team", desc: "Someone who knows how it works, with notes on what to do when it stops." },
    ],
  },
  faq: [
    { q: "Where should we start?", a: "With something your team does often, the same way each time, and would be glad to stop doing. One working automation teaches you more than a big plan." },
    { q: "Do we need to change the tools we use?", a: "Usually not. Most business tools can be connected. If one can't, we'll tell you before you pay for anything built on it." },
    { q: "What happens when something breaks?", a: "Tools change and steps fail, so we plan for it. The automation tells someone, keeps the details and can be picked up by hand." },
    { q: "Does it replace people?", a: "It replaces copying, chasing and reminding. The decisions, the exceptions and the customer relationships stay with your team." },
    { q: "What does it cost?", a: "It depends on how many tools and steps are involved. You get a written scope and price before any work begins, including any software fees we know about." },
  ],
  related: ["crm", "followUp", "agents"],
  cta: {
    title: "Tell us the task your team dreads.",
    sub: "Start with the one that takes the most time or causes the most delay.",
    image: "/home/demo-vault.webp",
  },
}

export function IntelligentWorkflowsPage() {
  return <ServicePage data={data} />
}
