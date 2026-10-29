import { Metadata } from "next"
import { PagesForm } from "@/components/admin/PagesForm"
import { FormShell } from "@/components/admin/FormShell"

export const metadata: Metadata = {
  title: "New page | Admin",
}

export default function NewPagePage() {
  return (
    <FormShell
      title="New page"
      description="Add a new content page."
      backHref="/admin/pages"
      saveStatus="idle"
    >
      <PagesForm mode="create" />
    </FormShell>
  )
}