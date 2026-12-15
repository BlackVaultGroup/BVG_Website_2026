import { useEffect, useRef, useState } from "react"
import { SERVICES } from "@/content/home-services"

const BOLT_ANGLES = [0, 60, 120, 180, 240, 300]
const DEFAULT_SERVICE = 1

function boltPosition(index: number): React.CSSProperties {
  const angle = ((index * 60 - 90) * Math.PI) / 180
  return {
    left: `${(50 + 41 * Math.cos(angle)).toFixed(2)}%`,
    top: `${(50 + 43 * Math.sin(angle)).toFixed(2)}%`,
  }
}

/** The vault wheel: choosing a service turns the wheel and opens the door onto its image. */
export function VaultExplorer() {
  const [active, setActive] = useState<number | null>(null)
  const [shown, setShown] = useState(DEFAULT_SERVICE)
  const [open, setOpen] = useState(false)
  const [turning, setTurning] = useState(false)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  function select(index: number) {
    if (index === active) return
    timers.current.forEach(clearTimeout)
    if (active === null) {
      SERVICES.forEach((service) => { new Image().src = service.image })
    }

    const closeDelay = open ? 650 : 0
    setActive(index)
    setOpen(false)
    timers.current = [
      setTimeout(() => { setShown(index); setTurning(true) }, closeDelay),
      setTimeout(() => setOpen(true), closeDelay + 450),
      setTimeout(() => setTurning(false), closeDelay + 1400),
    ]
  }

  return (
    <div>
      <div className={`mech${open ? " open" : ""}${turning ? " turn" : ""}`}>
        <svg
          viewBox="0 0 540 540"
          fill="none"
          stroke="#C19A6B"
          aria-hidden="true"
          style={{ transform: `rotate(${(active ?? 0) * 60}deg)` }}
        >
          <circle cx="270" cy="270" r="216" strokeOpacity=".45" />
          <circle cx="270" cy="270" r="190" strokeWidth="16" strokeDasharray="3 12.92" />
          <circle cx="270" cy="270" r="164" strokeWidth="3" />
          {BOLT_ANGLES.map((angle) => (
            <path key={angle} d="M270 52v54" strokeWidth="8" transform={`rotate(${angle} 270 270)`} />
          ))}
        </svg>
        <div className="port">
          <div className="room">
            <img src={SERVICES[shown].image} alt="" />
          </div>
          <button
            type="button"
            className="door"
            onClick={() => select(DEFAULT_SERVICE)}
            tabIndex={active === null ? 0 : -1}
            aria-hidden={active !== null}
          >
            <img src="/home/vault-door.webp" alt="" />
            {active === null && <span>Open the vault</span>}
          </button>
        </div>
        {SERVICES.map((service, i) => (
          <button
            key={service.name}
            type="button"
            className="t"
            aria-pressed={active === i}
            style={boltPosition(i)}
            onClick={() => select(i)}
          >
            <service.icon size={19} aria-hidden="true" />
            {service.name}
          </button>
        ))}
      </div>
      <p className="cap" aria-live="polite">
        {active === null ? "Pick a part to see what we build." : SERVICES[active].desc}
      </p>
    </div>
  )
}
