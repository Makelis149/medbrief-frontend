import { Metadata } from "next"
import { ImportWizard } from "@/components/import/import-wizard"

export const metadata: Metadata = {
  title: "Import Patient Data | MedBrief",
  description: "Import existing patient records from PDF, Excel, or other sources",
}

export default function ImportPage() {
  return <ImportWizard />
}
