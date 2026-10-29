import { Metadata } from "next"
import { GuideForm } from "@/components/admin/GuideForm"
import { FormShell } from "@/components/admin/FormShell"

export const metadata: Metadata = {
  title: "New guide | Admin",
}

export default function NewGuidePage() {
  return (
    <FormShell
      title="New guide article"
      description="Add a new visa or travel guide."
      backHref="/admin/guides"
      saveStatus="idle"
    >
      <GuideForm mode="create" />
    </FormShell>
  )
}