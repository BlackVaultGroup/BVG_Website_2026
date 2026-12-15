import { useState } from "react"
import { Bot, UserRound } from "lucide-react"
import { DemoSection } from "./demo-section"

const QUESTIONS = [
  { ask: "Do you have anything on Friday?", reply: "Let me check Friday for you. There are a few openings. I can text you a link so you can pick the time that suits you.", handled: true, why: "It can see the calendar and send the booking link. The caller chooses the time." },
  { ask: "Do you take walk-ins?", reply: "Sometimes, if a chair is free. Would you like me to look at today for you?", handled: true, why: "The salon has approved this answer, so it can give it every time." },
  { ask: "Can you fix a color I did at home?", reply: "That's one for a stylist, so I don't want to guess. Can I take your name and number and have someone call you back?", handled: false, why: "It needs a trained eye. The agent takes a message instead of making something up." },
  { ask: "I'd like my money back.", reply: "I'm sorry it didn't go the way you hoped. I'll pass this to the manager now, with the details you give me.", handled: false, why: "Refunds and complaints go to a person. The agent doesn't make promises for the business." },
]

export function AgentAsk() {
  const [active, setActive] = useState(0)
  const item = QUESTIONS[active]

  return (
    <DemoSection title="What would it say?" intro="A receptionist for a salon is one kind of agent we build. Pick something a caller might ask. These are written examples, not a live agent.">
      <div className="ask">
        <div className="chips">
          {QUESTIONS.map((question, i) => (
            <button key={question.ask} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>{question.ask}</button>
          ))}
        </div>
        <div className="answer" aria-live="polite">
          <blockquote>{item.reply}</blockquote>
          <div className={item.handled ? "verdict" : "verdict pass"}>
            {item.handled ? <Bot size={26} aria-hidden="true" /> : <UserRound size={26} aria-hidden="true" />}
            <div><b>{item.handled ? "The agent handles it" : "The agent passes it on"}</b><p>{item.why}</p></div>
          </div>
        </div>
      </div>
    </DemoSection>
  )
}
