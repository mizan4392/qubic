import { Metadata } from "next"
import { TestimonialForm } from "@/components/admin/TestimonialForm"
import { FormShell } from "@/components/admin/FormShell"

export const metadata: Metadata = {
  title: "New testimonial | Admin",
}

export default function NewTestimonialPage() {
  return (
    <FormShell
      title="New testimonial"
      description="Add a new customer testimonial."
      backHref="/admin/testimonials"
      saveStatus="idle"
    >
      <TestimonialForm mode="create" />
    </FormShell>
  )
}