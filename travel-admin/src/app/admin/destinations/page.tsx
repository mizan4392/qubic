import type { Metadata } from "next";
import { ContentCollection } from "@/components/admin/ContentCollection";

export const metadata: Metadata = {
  title: "Destinations | Admin",
};

export default function DestinationsPage() {
  return <ContentCollection resource="destinations" />;
}
