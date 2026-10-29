import type { Metadata } from "next"
import { ContentEditor } from "@/components/admin/ContentEditor"

export const metadata: Metadata = { title: "Edit content page | Admin" }

export default async function EditPagePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  return <ContentEditor resource="pages" id={id} />
}
