import { Metadata } from "next"
import { PatientProfileContent } from "@/components/patients/patient-profile-content"

export const metadata: Metadata = {
  title: "Patient Profile | MedBrief",
  description: "View and manage patient information",
}

interface PatientProfilePageProps {
  params: Promise<{ id: string }>
}

export default async function PatientProfilePage({ params }: PatientProfilePageProps) {
  const { id } = await params
  return <PatientProfileContent patientId={id} />
}
