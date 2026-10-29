"use client";

import { useCallback, useEffect, useState } from "react";
import { ADMIN_API } from "@/lib/api/admin";
import type {
  ContentPageAdminDto,
  DestinationAdminDto,
  FaqAdminDto,
  GuideArticleAdminDto,
  ServiceAdminDto,
  TestimonialAdminDto,
} from "@/lib/types/api";
import { ErrorState, LoadingState } from "@/components/states/EmptyState";
import { FormShell } from "./FormShell";
import { ServiceForm } from "./ServiceForm";
import { DestinationForm } from "./DestinationForm";
import { GuideForm } from "./GuideForm";
import { PagesForm } from "./PagesForm";
import { FaqForm } from "./FAQForm";
import { TestimonialForm } from "./TestimonialForm";
import type { Resource } from "./ContentCollection";

type ContentRecord =
  | ServiceAdminDto
  | DestinationAdminDto
  | GuideArticleAdminDto
  | ContentPageAdminDto
  | FaqAdminDto
  | TestimonialAdminDto;

const loaders: Record<Resource, (id: string) => Promise<ContentRecord>> = {
  services: async (id) => ADMIN_API.getService(id),
  destinations: async (id) => ADMIN_API.getDestination(id),
  guides: async (id) => ADMIN_API.getGuide(id),
  pages: async (id) => ADMIN_API.getPage(id),
  faqs: async (id) => ADMIN_API.getFaq(id),
  testimonials: async (id) => ADMIN_API.getTestimonial(id),
};

const labels: Record<Resource, { singular: string; description: string }> = {
  services: { singular: "service", description: "Update the service details." },
  destinations: {
    singular: "destination",
    description: "Update the destination details.",
  },
  guides: {
    singular: "guide article",
    description: "Update the guide and review its travel guidance.",
  },
  pages: {
    singular: "content page",
    description: "Update the editable page content.",
  },
  faqs: { singular: "FAQ", description: "Update the question and answer." },
  testimonials: {
    singular: "testimonial",
    description: "Update the testimonial details.",
  },
};

export function ContentEditor({
  resource,
  id,
}: {
  resource: Resource;
  id: string;
}) {
  const [record, setRecord] = useState<ContentRecord | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setRecord(await loaders[resource](id));
    } catch (reason) {
      setError(
        reason instanceof Error
          ? reason.message
          : `Unable to load ${labels[resource].singular}.`,
      );
    } finally {
      setLoading(false);
    }
  }, [id, resource]);

  useEffect(() => {
    void load();
  }, [load]);

  if (loading)
    return <LoadingState message={`Loading ${labels[resource].singular}...`} />;
  if (error || !record) {
    return (
      <ErrorState
        title={error ? "Unable to load content" : "Content not found"}
        description={
          error ?? `The ${labels[resource].singular} could not be found.`
        }
        onRetry={error ? () => void load() : undefined}
      />
    );
  }

  const form =
    resource === "services" ? (
      <ServiceForm mode="edit" initial={record as ServiceAdminDto} />
    ) : resource === "destinations" ? (
      <DestinationForm mode="edit" initial={record as DestinationAdminDto} />
    ) : resource === "guides" ? (
      <GuideForm mode="edit" initial={record as GuideArticleAdminDto} />
    ) : resource === "pages" ? (
      <PagesForm mode="edit" initial={record as ContentPageAdminDto} />
    ) : resource === "faqs" ? (
      <FaqForm mode="edit" initial={record as FaqAdminDto} />
    ) : (
      <TestimonialForm mode="edit" initial={record as TestimonialAdminDto} />
    );

  return (
    <FormShell
      title={`Edit ${labels[resource].singular}`}
      description={labels[resource].description}
      backHref={`/admin/${resource}`}
      saveStatus="idle"
    >
      {form}
    </FormShell>
  );
}
