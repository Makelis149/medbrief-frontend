import type { Metadata } from "next"
import { SettingsContent } from "@/components/settings/settings-content"

export const metadata: Metadata = {
  title: "Settings | MedBrief",
  description: "Manage your practice settings and preferences",
}

export default function SettingsPage() {
  return <SettingsContent />
}
