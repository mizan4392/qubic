import { Metadata } from "next"
import { FaqForm } from "@/components/admin/FAQForm"
import { FormShell } from "@/components/admin/FormShell"

export const metadata: Metadata = {
  title: "New FAQ | Admin",
}

export default function NewFaqPage() {
  return (
    <FormShell
      title="New FAQ"
      description="Add a frequently asked question."
      backHref="/admin/faqs"
      saveStatus="idle"
    >
      <FaqForm mode="create" />
    </FormShell>
  )
}