import type { Metadata } from "next";
import { ContentCollection } from "@/components/admin/ContentCollection";

export const metadata: Metadata = { title: "Testimonials | Admin" };

export default function TestimonialsPage() {
  return <ContentCollection resource="testimonials" />;
}
