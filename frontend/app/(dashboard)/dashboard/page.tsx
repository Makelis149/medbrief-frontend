import { Metadata } from "next"
import { DashboardContent } from "@/components/dashboard/dashboard-content"

export const metadata: Metadata = {
  title: "Dashboard | MedBrief",
  description: "Overview of your practice - today's schedule, alerts, and quick actions",
}

export default function DashboardPage() {
  return <DashboardContent />
}
