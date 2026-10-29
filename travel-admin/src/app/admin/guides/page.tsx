import type { Metadata } from "next";
import { ContentCollection } from "@/components/admin/ContentCollection";

export const metadata: Metadata = { title: "Guide articles | Admin" };

export default function GuidesPage() {
  return <ContentCollection resource="guides" />;
}
