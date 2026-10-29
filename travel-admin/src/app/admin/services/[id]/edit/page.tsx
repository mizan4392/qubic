import type { Metadata } from "next"
import { ContentEditor } from "@/components/admin/ContentEditor"

export const metadata: Metadata = { title: "Edit service | Admin" }

export default async function EditServicePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  return <ContentEditor resource="services" id={id} />
}
