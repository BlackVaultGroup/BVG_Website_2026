import { useState } from "react"
import { FilePlus2, FileSignature, ListChecks, Send, UserCheck } from "lucide-react"
import { DemoSection } from "./demo-section"

export function AutomationFlow() {
  const [unusual, setUnusual] = useState(false)
  const steps = [
    { icon: FileSignature, name: "Quote signed", desc: "That one event starts everything else." },
    { icon: FilePlus2, name: "Job set up", desc: "Job, folder and draft invoice, made from details you already have." },
    { icon: ListChecks, name: "Details checked", desc: unusual ? "The total doesn't match the quote, so it stops here." : "The invoice matches the quote, so it carries on." },
    { icon: UserCheck, name: "Person decides", desc: unusual ? "The right person is told what's wrong, and fixes or approves it." : "Not needed this time.", skipped: !unusual },
    { icon: Send, name: "Customer told", desc: unusual ? "The confirmation goes out once someone has approved it." : "The confirmation goes out and the job is on the schedule." },
  ]

  return (
    <DemoSection title="It knows when to stop and ask" intro="Here's what could happen after a customer signs a quote. Switch between a normal day and an odd one.">
      <div className="switch" role="group" aria-label="Choose a situation">
        <button type="button" aria-pressed={!unusual} onClick={() => setUnusual(false)}>Everything matches</button>
        <button type="button" aria-pressed={unusual} onClick={() => setUnusual(true)}>Something looks off</button>
      </div>
      <ol className="flow" aria-live="polite">
        {steps.map((step, i) => (
          <li key={step.name} className={step.skipped ? "skipped" : unusual && i === 3 ? "person" : undefined}>
            <i><step.icon size={24} aria-hidden="true" /></i>
            <div><h3>{step.name}</h3><p>{step.desc}</p></div>
          </li>
        ))}
      </ol>
    </DemoSection>
  )
}
