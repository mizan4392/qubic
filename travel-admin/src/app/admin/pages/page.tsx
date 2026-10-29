import type { Metadata } from "next";
import { ContentCollection } from "@/components/admin/ContentCollection";

export const metadata: Metadata = { title: "Content pages | Admin" };

export default function PagesPage() {
  return <ContentCollection resource="pages" />;
}
