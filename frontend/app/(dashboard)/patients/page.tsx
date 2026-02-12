import { Metadata } from "next"
import { PatientsContent } from "@/components/patients/patients-content"

export const metadata: Metadata = {
  title: "Patients | MedBrief",
  description: "Manage your patient records and profiles",
}

export default function PatientsPage() {
  return <PatientsContent />
}
