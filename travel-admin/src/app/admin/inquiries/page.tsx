import type { Metadata } from "next"
import { InquiryCollection } from "@/components/admin/InquiryCollection"

export const metadata: Metadata = { title: "Inquiries | Admin" }

export default function InquiriesPage() {
  return <InquiryCollection />
}
