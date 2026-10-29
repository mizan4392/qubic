import type { Metadata } from "next"
import { ContentEditor } from "@/components/admin/ContentEditor"

export const metadata: Metadata = { title: "Edit guide | Admin" }

export default async function EditGuidePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  return <ContentEditor resource="guides" id={id} />
}
