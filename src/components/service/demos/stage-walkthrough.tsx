import { useState } from "react"
import { Check } from "lucide-react"
import { DemoSection } from "./demo-section"

interface ServiceStage {
  name: string
  /** What happens at this stage, in one or two sentences. */
  desc: string
  /** Rows shown on the example record. */
  record: [label: string, value: string][]
  /** Newest activity line added at this stage. */
  activity: string
}

export interface StageWalkthroughData {
  title: string
  intro: string
  recordTitle: string
  stages: ServiceStage[]
}

export function StageWalkthrough({ data }: { data: StageWalkthroughData }) {
  const [active, setActive] = useState(0)
  const stage = data.stages[active]

  return (
    <DemoSection title={data.title} intro={data.intro}>
        <div className="stages">
          {data.stages.map((item, i) => (
            <button key={item.name} type="button" aria-pressed={i === active} className={i < active ? "past" : undefined} onClick={() => setActive(i)}>
              {item.name}
            </button>
          ))}
        </div>
        <div className="panel">
          <div className="say" aria-live="polite">
            <h3>{stage.name}</h3>
            <p>{stage.desc}</p>
            {active < data.stages.length - 1 && (
              <button type="button" className="btn ghost" onClick={() => setActive(active + 1)}>Next stage</button>
            )}
          </div>
          <div className="record">
            <header><b>{data.recordTitle}</b><span>Example</span></header>
            <dl>
              {stage.record.map(([label, value]) => (
                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
              ))}
            </dl>
            <ul>
              {data.stages.slice(0, active + 1).reverse().map((item) => (
                <li key={item.name}><Check size={16} aria-hidden="true" />{item.activity}</li>
              ))}
            </ul>
          </div>
        </div>
    </DemoSection>
  )
}
