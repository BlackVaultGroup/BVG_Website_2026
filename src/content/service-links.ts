import { Bot, Compass, Globe, Repeat, Users, Zap, type LucideIcon } from "lucide-react"

export interface ServiceLink {
  label: string
  path: string
  desc: string
  image: string
  icon: LucideIcon
}

/** Every service page. Drives the menu, the footer and the links between pages. The older URLs are kept so existing links still work. */
export const SERVICE_LINKS = {
  crm: { label: "CRMs", path: "/operational-ai-systems", desc: "One place for every customer, conversation and next step.", image: "/home/crms.webp", icon: Users },
  websites: { label: "Websites", path: "/website-design", desc: "Say plainly what you do and make it easy to get in touch.", image: "/home/websites.webp", icon: Globe },
  automations: { label: "Automations", path: "/intelligent-workflows", desc: "Move work between your tools without retyping it.", image: "/home/automations.webp", icon: Zap },
  followUp: { label: "Lead Follow-Up", path: "/lead-follow-up-automation", desc: "Reply to new leads and keep in touch until they answer.", image: "/services/bridge-night.webp", icon: Repeat },
  agents: { label: "AI Agents", path: "/voice-ai-systems", desc: "Answer calls and messages, with a person in reach.", image: "/home/ai-agents.webp", icon: Bot },
  strategy: { label: "Strategy", path: "/executive-ai-strategy", desc: "Find out what is worth building first, and what isn't.", image: "/home/strategy.webp", icon: Compass },
} satisfies Record<string, ServiceLink>

export type ServiceKey = keyof typeof SERVICE_LINKS
