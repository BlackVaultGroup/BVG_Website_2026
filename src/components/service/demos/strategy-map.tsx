import { useState } from "react"
import { DemoSection } from "./demo-section"

/** x: how hard it is, y: how much it helps, both 0 to 100. */
const IDEAS = [
  { name: "Put prices and hours on the website", x: 14, y: 70, verdict: "Do it first", why: "It's quick, and it answers the questions that keep the phone busy." },
  { name: "Connect online booking to the calendar", x: 36, y: 84, verdict: "Do it next", why: "A bit more work, but it saves the team from entering every booking twice." },
  { name: "Build a custom CRM", x: 84, y: 78, verdict: "Plan for it", why: "It would help a lot, but it's a big job. Get the small wins first and learn what it needs to do." },
  { name: "Automate the monthly report", x: 26, y: 26, verdict: "When there's time", why: "It's easy enough, but it only saves a little work each month." },
  { name: "Add an AI chatbot", x: 70, y: 32, verdict: "Wait", why: "Once prices and hours are on the website, there may not be much left for it to answer." },
]

export function StrategyMap() {
  const [active, setActive] = useState(0)

  return (
    <DemoSection title="Not every good idea comes first" intro="We place each idea by how much it would help and how hard it is. This is an example for a small service business. Pick one to see our advice.">
      <div className="map">
        <div className="plot">
          <span className="y">Helps more</span>
          <span className="x">Harder to do</span>
          {IDEAS.map((idea, i) => (
            <button key={idea.name} type="button" aria-label={idea.name} aria-pressed={i === active} style={{ left: `${idea.x}%`, bottom: `${idea.y}%` }} onClick={() => setActive(i)}>{i + 1}</button>
          ))}
        </div>
        <ol>
          {IDEAS.map((idea, i) => (
            <li key={idea.name}>
              <button type="button" aria-expanded={i === active} onClick={() => setActive(i)}><b aria-hidden="true">{i + 1}</b>{idea.name}</button>
              {i === active && <p><strong>{idea.verdict}.</strong> {idea.why}</p>}
            </li>
          ))}
        </ol>
      </div>
    </DemoSection>
  )
}
