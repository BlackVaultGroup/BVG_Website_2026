import { Bot, ChartColumn, Compass, Globe, Users, Zap, type LucideIcon } from "lucide-react"

export interface HomeService {
  name: string
  icon: LucideIcon
  image: string
  desc: string
  /** Service page. Services without one open the booking form instead. */
  path?: string
}

/** Order matters: it sets each service's position on the vault wheel, clockwise from the top. */
export const SERVICES: HomeService[] = [
  { name: "Websites", icon: Globe, image: "/home/websites.webp", desc: "Sites that say plainly what you do and send every inquiry to the right place.", path: "/website-design" },
  { name: "CRMs", icon: Users, image: "/home/crms.webp", desc: "We set up the CRM you have, or build one around how you sell.", path: "/operational-ai-systems" },
  { name: "Automations", icon: Zap, image: "/home/automations.webp", desc: "We connect your tools, so nobody types the same details twice.", path: "/intelligent-workflows" },
  { name: "AI agents", icon: Bot, image: "/home/ai-agents.webp", desc: "Agents that answer calls, reply to leads and look things up, with a person in reach.", path: "/voice-ai-systems" },
  { name: "Reporting", icon: ChartColumn, image: "/home/reporting.webp", desc: "One clear view of where things stand, pulled from the tools you use." },
  { name: "Strategy", icon: Compass, image: "/home/strategy.webp", desc: "We look at how you work and tell you what is worth building first.", path: "/executive-ai-strategy" },
]
