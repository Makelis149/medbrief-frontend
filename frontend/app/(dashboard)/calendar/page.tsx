import { Metadata } from "next"
import { CalendarContent } from "@/components/calendar/calendar-content"

export const metadata: Metadata = {
  title: "Calendar | MedBrief",
  description: "View and manage appointments and schedules",
}

export default function CalendarPage() {
  return <CalendarContent />
}
