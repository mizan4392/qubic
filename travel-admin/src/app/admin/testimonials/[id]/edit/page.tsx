import type { Metadata } from "next"
import { ContentEditor } from "@/components/admin/ContentEditor"

export const metadata: Metadata = { title: "Edit testimonial | Admin" }

export default async function EditTestimonialPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  return <ContentEditor resource="testimonials" id={id} />
}
