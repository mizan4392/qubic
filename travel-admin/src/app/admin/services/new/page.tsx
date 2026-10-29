import { Metadata } from "next"
import { ServiceForm } from "@/components/admin/ServiceForm"
import { FormShell } from "@/components/admin/FormShell"

export const metadata: Metadata = {
  title: "New service | Admin",
}

export default function NewServicePage() {
  return (
    <FormShell
      title="New service"
      description="Add a new travel service to your website."
      backHref="/admin/services"
      saveStatus="idle"
    >
      <ServiceForm mode="create" />
    </FormShell>
  )
}