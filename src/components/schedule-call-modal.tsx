import { lazy, Suspense, useState } from "react"
import { ArrowRight, Check } from "lucide-react"
import { Link } from "react-router-dom"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import {
  COMPANY_SIZES,
  strategyCallRequestSchema,
} from "@/lib/intake"
import { isSupabaseConfigured, supabase } from "@/lib/supabase"
import { calEmbedEnabled } from "@/config/cal"
import "./schedule-call-modal.css"

const CalBookingEmbed = lazy(() =>
  import("@/components/cal-booking-embed").then((module) => ({ default: module.CalBookingEmbed })),
)

interface ScheduleCallModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

type Step = "form" | "booking" | "sent"

const INQUIRY_OPTIONS = [
  { value: "operational-ai-systems", label: "CRM Setup or Custom CRM" },
  { value: "lead-follow-up-automation", label: "Lead Follow-Up" },
  { value: "intelligent-workflows", label: "Automations" },
  { value: "voice-ai-systems", label: "AI Agents" },
  { value: "executive-ai-strategy", label: "Strategy" },
  { value: "general", label: "Website or something else" },
]

export function ScheduleCallModal({ open, onOpenChange }: ScheduleCallModalProps) {
  const [step, setStep] = useState<Step>("form")
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [website, setWebsite] = useState("")  // honeypot — humans never see or fill this
  const [bookingPrefill, setBookingPrefill] = useState<{ name: string; email: string } | null>(null)

  const [form, setForm] = useState({
    full_name: "",
    business_name: "",
    email: "",
    phone: "",
    company_size: "",
    inquiry_type: "",
    notes: "",
  })

  function handleChange(field: keyof typeof form, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
    setError(null)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (website) {
      // bot filled the hidden field — pretend success, store nothing
      setStep("sent")
      return
    }

    const result = strategyCallRequestSchema.safeParse(form)
    if (!result.success) {
      const invalidField = result.error.issues[0]?.path[0]
      setError(
        invalidField === "email"
          ? "Please enter a valid email address."
          : "Please check the required fields and try again.",
      )
      return
    }

    setSubmitting(true)
    setError(null)

    if (!isSupabaseConfigured) {
      setSubmitting(false)
      setError("Scheduling is unavailable in this local preview because the database connection is not configured.")
      return
    }

    const { error: dbError } = await supabase
      .from("discovery_call_requests")
      .insert(result.data)

    setSubmitting(false)

    if (dbError) {
      setError("Something went wrong. Please try again.")
      return
    }

    setBookingPrefill({ name: result.data.full_name, email: result.data.email })
    // Without a connected calendar there is no time to pick, so confirm and stop there.
    setStep(calEmbedEnabled ? "booking" : "sent")
  }

  function handleClose(open: boolean) {
    if (!open) {
      setTimeout(() => {
        setStep("form")
        setForm({
          full_name: "",
          business_name: "",
          email: "",
          phone: "",
          company_size: "",
          inquiry_type: "",
          notes: "",
        })
        setWebsite("")
        setBookingPrefill(null)
        setError(null)
      }, 300)
    }
    onOpenChange(open)
  }

  const heading = {
    form: {
      title: "Tell us about your business",
      text: calEmbedEnabled ? "A few quick questions, then you'll pick a time." : "A few quick questions, then we'll get back to you to set up a call.",
    },
    booking: { title: "Pick a time", text: "We have your details. Choose a time that works for you." },
    sent: { title: "Thanks, we got your request", text: "You'll hear from us within one business day to set up a time." },
  }[step]

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className={`bv-call ${step}`} onOpenAutoFocus={(e) => e.preventDefault()}>
        <DialogHeader className="top">
          {step === "sent" && <span className="tick"><Check size={24} aria-hidden="true" /></span>}
          <DialogTitle>{heading.title}</DialogTitle>
          <DialogDescription>{heading.text}</DialogDescription>
        </DialogHeader>

        <div className="body">
          {step === "sent" ? (
            <button type="button" className="send" onClick={() => handleClose(false)}>Done</button>
          ) : step === "booking" && bookingPrefill ? (
            <Suspense fallback={<p className="loading" role="status">Loading available times...</p>}>
              <CalBookingEmbed name={bookingPrefill.name} email={bookingPrefill.email} />
            </Suspense>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <input
                type="text"
                name="website"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                style={{ position: "absolute", left: "-9999px", height: 0, width: 0, opacity: 0, pointerEvents: "none" }}
              />
              <label>
                <span>Your name</span>
                <input type="text" autoComplete="name" value={form.full_name} onChange={(e) => handleChange("full_name", e.target.value)} required />
              </label>
              <label>
                <span>Business name</span>
                <input type="text" autoComplete="organization" value={form.business_name} onChange={(e) => handleChange("business_name", e.target.value)} required />
              </label>
              <label>
                <span>Email</span>
                <input type="email" autoComplete="email" value={form.email} onChange={(e) => handleChange("email", e.target.value)} required />
              </label>
              <label>
                <span>Phone <small>(optional)</small></span>
                <input type="tel" autoComplete="tel" value={form.phone} onChange={(e) => handleChange("phone", e.target.value)} />
              </label>
              <label>
                <span>Team size</span>
                <select value={form.company_size} onChange={(e) => handleChange("company_size", e.target.value)} required>
                  <option value="" disabled>Choose one</option>
                  {COMPANY_SIZES.map((size) => <option key={size} value={size}>{size === "solo" ? "Just me" : `${size} people`}</option>)}
                </select>
              </label>
              <label>
                <span>What do you need help with?</span>
                <select value={form.inquiry_type} onChange={(e) => handleChange("inquiry_type", e.target.value)} required>
                  <option value="" disabled>Choose one</option>
                  {INQUIRY_OPTIONS.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
                </select>
              </label>
              <label className="full">
                <span>Anything we should know? <small>(optional)</small></span>
                <textarea value={form.notes} onChange={(e) => handleChange("notes", e.target.value)} placeholder="What's taking too long, or slipping through the cracks?" rows={3} />
              </label>
              {error && <p className="problem full" role="alert">{error}</p>}
              <button type="submit" className="send full" disabled={submitting}>
                {submitting ? "Sending..." : calEmbedEnabled ? "Next, pick a time" : "Request a call"}
                {!submitting && <ArrowRight size={17} aria-hidden="true" />}
              </button>
              <p className="note full">
                We use your details to respond and prepare for your call. <Link to="/privacy-policy" onClick={() => handleClose(false)}>Privacy policy</Link>
              </p>
            </form>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
