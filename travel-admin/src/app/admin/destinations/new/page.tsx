import { Metadata } from "next"
import { DestinationForm } from "@/components/admin/DestinationForm"
import { FormShell } from "@/components/admin/FormShell"

export const metadata: Metadata = {
  title: "New destination | Admin",
}

export default function NewDestinationPage() {
  return (
    <FormShell
      title="New destination"
      description="Add a new destination to your website."
      backHref="/admin/destinations"
      saveStatus="idle"
    >
      <DestinationForm mode="create" />
    </FormShell>
  )
}