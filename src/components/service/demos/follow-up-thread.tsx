import { useState } from "react"
import { DemoSection } from "./demo-section"

type Message = { from: "you" | "lead"; text: string } | { when: string }

const OPENING: Message[] = [
  { when: "Tuesday, 9:40 pm" },
  { from: "lead", text: "Hi, do you do patios? Looking for a quote." },
  { from: "you", text: "Hi, this is the automated assistant. Yes, we do. Roughly how big is the space, and when would you like it done?" },
]

const PATHS: { name: string; result: string; messages: Message[] }[] = [
  {
    name: "They reply",
    result: "Your team gets the whole conversation, with the time already on the calendar.",
    messages: [
      { from: "lead", text: "About 20 by 15 feet. Sometime this spring." },
      { from: "you", text: "Thanks. Someone will need to see it to price it. Would Thursday or Friday afternoon work for a visit?" },
      { from: "lead", text: "Thursday is good" },
    ],
  },
  {
    name: "They go quiet",
    result: "It checks in as often as you decide, then stops. Nobody on your team has to remember.",
    messages: [
      { when: "Friday, 10:00 am" },
      { from: "you", text: "Hi again. Still thinking about the patio? A rough size is enough for us to get started." },
      { when: "The next Friday, 10:00 am" },
      { from: "you", text: "We'll leave it here for now. If you'd like to pick it up again, just reply to this message." },
    ],
  },
  {
    name: "They opt out",
    result: "The messages stop, and the record is marked so nobody contacts them by mistake.",
    messages: [
      { when: "Friday, 10:00 am" },
      { from: "you", text: "Hi again. Still thinking about the patio? Reply STOP and we won't message you again." },
      { from: "lead", text: "STOP" },
      { from: "you", text: "Understood. You won't get any more messages from us." },
    ],
  },
]

export function FollowUpThread() {
  const [active, setActive] = useState(0)
  const path = PATHS[active]

  return (
    <DemoSection title="What happens after they text you" intro="Someone asks about a patio late in the evening. Choose what they do next.">
      <div className="thread">
        <div className="paths">
          {PATHS.map((item, i) => (
            <button key={item.name} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>
              <b>{item.name}</b>
              {i === active && <span>{item.result}</span>}
            </button>
          ))}
        </div>
        <div className="chat" aria-live="polite">
          <header>Example conversation</header>
          {[...OPENING, ...path.messages].map((item, i) =>
            "when" in item
              ? <time key={i}>{item.when}</time>
              : <p key={i} className={item.from}><span className="sr-only">{item.from === "you" ? "Your business: " : "Lead: "}</span>{item.text}</p>,
          )}
        </div>
      </div>
    </DemoSection>
  )
}
