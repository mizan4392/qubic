import type { Metadata } from "next"
import { ContentEditor } from "@/components/admin/ContentEditor"

export const metadata: Metadata = { title: "Edit FAQ | Admin" }

export default async function EditFaqPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  return <ContentEditor resource="faqs" id={id} />
}
