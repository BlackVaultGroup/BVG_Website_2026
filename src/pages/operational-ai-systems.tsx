import { StageWalkthrough, type StageWalkthroughData } from "@/components/service/demos/stage-walkthrough"
import { ServicePage, type ServicePageData } from "@/components/service/service-page"

const LEAD_STAGES: StageWalkthroughData = {
  title: "Follow one lead through it",
  intro: "Pick a stage to see what the CRM does, so your team doesn't have to remember.",
  recordTitle: "New customer",
  stages: [
    {
      name: "New",
      desc: "Someone fills in the form on your website. The CRM creates the record, notes where they came from and tells the right person.",
      record: [["Came from", "Website form"], ["Owner", "Assigned by your rules"], ["Next step", "Reply to the inquiry"]],
      activity: "Record created from the website form",
    },
    {
      name: "Talking",
      desc: "Emails, calls and notes are kept on the record. Anyone who picks it up can see what was already said.",
      record: [["Came from", "Website form"], ["Looking for", "Noted from the first call"], ["Next step", "Send a quote"]],
      activity: "First call logged with notes",
    },
    {
      name: "Quoted",
      desc: "The quote goes out and a follow-up is scheduled. If there's no answer, the CRM brings it back to someone's attention.",
      record: [["Quote", "Sent"], ["Follow-up", "Scheduled"], ["Next step", "Check in if there's no reply"]],
      activity: "Quote sent, follow-up scheduled",
    },
    {
      name: "Won",
      desc: "The job moves to whoever does the work, with everything they need. You can see which sources bring in real customers.",
      record: [["Status", "Customer"], ["Handed to", "The team doing the work"], ["Next step", "Book the first job"]],
      activity: "Marked as won and handed over",
    },
  ],
}

const data: ServicePageData = {
  service: "crm",
  seo: {
    title: "CRM Setup and Custom CRMs for Small Business | BlackVault Group",
    description: "We set up the CRM you have or build a custom one around how you sell, then connect it to your website, inbox, calendar and phone.",
    serviceName: "CRM Setup and Custom CRMs",
    serviceType: "CRM Implementation and Development",
  },
  hero: {
    title: "A CRM that fits the way you sell.",
    sub: "We set up the one you have, or build you a new one. Either way, every customer, conversation and next step ends up in one place.",
    image: "/services/crm-hero.webp",
  },
  choices: {
    title: "Set one up, or build your own",
    intro: "Most businesses should start with a CRM that already exists. Some have outgrown them. We'll tell you which one you are.",
    items: [
      {
        title: "CRM setup",
        desc: "For when the software is fine, but nobody set it up around your business.",
        points: ["Stages that match how you sell", "Contacts cleaned up and moved in", "Reminders and follow-up switched on", "Your team shown how to use it"],
        image: "/home/reporting.webp",
      },
      {
        title: "Custom CRM",
        desc: "For when you keep bending your process to fit someone else's software.",
        points: ["Screens built around your jobs and customers", "Only the fields your team needs", "Your rules for who sees and does what", "Room to add to it later"],
        image: "/home/automations.webp",
      },
    ],
    note: "Need something that isn't quite a CRM? We build other internal tools the same way.",
  },
  demo: <StageWalkthrough data={LEAD_STAGES} />,
  included: {
    title: "What you get",
    image: "/home/process.webp",
    items: [
      { title: "A look at how you sell now", desc: "We map where leads come from, who handles them and where they get lost." },
      { title: "A plan you approve first", desc: "The stages, fields and connections, written down before we build anything." },
      { title: "Your CRM, connected", desc: "Linked to the tools you use, such as your website, inbox, calendar and phone." },
      { title: "Training and notes", desc: "Your team learns it on your own data, with written notes to come back to." },
    ],
  },
  faq: [
    { q: "Do we need a custom CRM?", a: "Often not. If an existing CRM can handle your process without workarounds, setting it up well is usually the simpler choice. Custom makes sense when the workarounds have become the job." },
    { q: "Can you work with the CRM we already have?", a: "Usually, yes. We look at how it's set up and what your plan includes, then tell you whether it's worth fixing or time to move." },
    { q: "Can you move our contacts over?", a: "Yes. We agree what should come across, clean up duplicates and check the result with you before your team relies on it." },
    { q: "Will it connect to our other tools?", a: "It depends on whether each tool allows connections. We check that before we start, so you know what will and won't link up." },
    { q: "What does it cost?", a: "It depends on whether you need setup or a custom build, how much data is moving and how many tools connect to it. You get a written scope and price before any work begins." },
  ],
  related: ["automations", "followUp", "agents"],
  cta: {
    title: "Show us how you track customers today.",
    sub: "A spreadsheet, a notebook or a CRM nobody opens. We'll tell you what we'd do with it.",
    image: "/home/vault.webp",
  },
}

export function OperationalAISystemsPage() {
  return <ServicePage data={data} />
}
