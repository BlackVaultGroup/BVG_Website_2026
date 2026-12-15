import { useEffect, useId, useRef, useState } from "react"

import {
  CAL_NAMESPACE,
  calEmbedEnabled,
  calExternalUrl,
  calLink,
} from "@/config/cal"
import { getNamespacedCalApi, loadCalEmbed } from "@/lib/cal-embed"

interface CalBookingEmbedProps {
  name: string
  email: string
}

type EmbedState = "loading" | "ready" | "error" | "unconfigured" | "booked"

const LOAD_TIMEOUT_MS = 12_000

export function CalBookingEmbed({ name, email }: CalBookingEmbedProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const reactId = useId().replace(/[^a-z0-9]/gi, "")
  const [attempt, setAttempt] = useState(0)
  const [state, setState] = useState<EmbedState>(calEmbedEnabled ? "loading" : "unconfigured")

  useEffect(() => {
    if (!calEmbedEnabled || !calLink || !containerRef.current) {
      setState("unconfigured")
      return
    }

    let active = true
    const namespace = `${CAL_NAMESPACE}-${reactId}-${attempt}`
    const container = containerRef.current
    container.replaceChildren()
    setState("loading")

    const timeout = window.setTimeout(() => {
      if (active) setState("error")
    }, LOAD_TIMEOUT_MS)

    void loadCalEmbed()
      .then((cal) => {
        if (!active) return
        const api = getNamespacedCalApi(cal, namespace)
        const listen = (action: string, callback: () => void) => {
          api("on", {
            action,
            callback: () => {
              if (active) callback()
            },
          })
        }

        const markReady = () => {
          window.clearTimeout(timeout)
          setState("ready")
        }
        listen("linkReady", markReady)
        listen("bookerReady", markReady)
        listen("linkFailed", () => {
          window.clearTimeout(timeout)
          setState("error")
        })
        listen("bookingSuccessfulV2", () => {
          window.clearTimeout(timeout)
          setState("booked")
        })

        api("ui", {
          cssVarsPerTheme: {
            light: {
              "cal-brand": "#C19A6B",
              "cal-bg": "#0A0A0B",
              "cal-bg-emphasis": "#1A1A1D",
              "cal-border": "rgba(193,154,107,0.22)",
              "cal-text": "#FFFFFF",
              "cal-text-emphasis": "#FFFFFF",
              "cal-text-subtle": "#A1A1AA",
            },
            dark: {
              "cal-brand": "#C19A6B",
              "cal-bg": "#0A0A0B",
              "cal-bg-emphasis": "#1A1A1D",
              "cal-border": "rgba(193,154,107,0.22)",
              "cal-text": "#FFFFFF",
              "cal-text-emphasis": "#FFFFFF",
              "cal-text-subtle": "#A1A1AA",
            },
          },
          hideEventTypeDetails: false,
          layout: "month_view",
        })
        api("inline", {
          elementOrSelector: container,
          calLink,
          config: {
            name,
            email,
            layout: "month_view",
            theme: "dark",
          },
        })
      })
      .catch(() => {
        if (active) {
          window.clearTimeout(timeout)
          setState("error")
        }
      })

    return () => {
      active = false
      window.clearTimeout(timeout)
      container.replaceChildren()
    }
  }, [attempt, email, name, reactId])

  const showOverlay = state === "loading" || state === "error" || state === "unconfigured"

  return (
    <div className="cal">
      {state === "booked" && <p className="booked" role="status">You're booked. Keep the confirmation from Cal.com for your records.</p>}
      <div className="frame">
        <div ref={containerRef} className="embed" />
        {showOverlay && (
          <div className="cover" role={state === "loading" ? "status" : "alert"} aria-live="polite">
            <p>
              {state === "loading"
                ? "Loading available times..."
                : state === "unconfigured"
                  ? "Thanks, we got your request. You'll hear from us within one business day to set up a time."
                  : "We got your request, but the calendar didn't load. Try again, or open it in a new tab."}
            </p>
            {state === "error" && (
              <div className="acts">
                <button type="button" className="send" onClick={() => setAttempt((value) => value + 1)}>Try again</button>
                {calExternalUrl && <a href={calExternalUrl} target="_blank" rel="noreferrer">Open the calendar</a>}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
