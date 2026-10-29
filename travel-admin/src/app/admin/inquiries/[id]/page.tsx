import type { Metadata } from "next"
import { InquiryDetail } from "@/components/admin/InquiryDetail"

export const metadata: Metadata = { title: "Inquiry details | Admin" }

export default async function InquiryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  return <InquiryDetail id={id} />
}
