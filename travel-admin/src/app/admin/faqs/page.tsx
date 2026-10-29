import type { Metadata } from "next";
import { ContentCollection } from "@/components/admin/ContentCollection";

export const metadata: Metadata = { title: "FAQs | Admin" };

export default function FaqsPage() {
  return <ContentCollection resource="faqs" />;
}
