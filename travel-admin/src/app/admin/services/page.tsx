import type { Metadata } from "next";
import { ContentCollection } from "@/components/admin/ContentCollection";

export const metadata: Metadata = { title: "Services | Admin" };

export default function ServicesPage() {
  return <ContentCollection resource="services" />;
}
