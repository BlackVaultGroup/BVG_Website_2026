import { ArrowRight } from "lucide-react"
import { useScheduleCall } from "@/components/schedule-call-provider"

export function BookButton() {
  const { openModal } = useScheduleCall()
  return (
    <button type="button" className="btn" onClick={openModal}>
      Book a call <ArrowRight size={18} aria-hidden="true" />
    </button>
  )
}
