"use client";

import { useCallback, useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { ADMIN_API } from "@/lib/api/admin";
import type {
  AdminPaginationQuery,
  ContentPageAdminDto,
  DestinationAdminDto,
  FaqAdminDto,
  GuideArticleAdminDto,
  ServiceAdminDto,
  TestimonialAdminDto,
} from "@/lib/types/api";
import { ContentList, type ContentItem } from "./ContentList";
import { Button } from "../ui/Button";
import { ErrorState, LoadingState } from "../states/EmptyState";

export type Resource =
  "services" | "destinations" | "guides" | "pages" | "faqs" | "testimonials";

const config: Record<
  Resource,
  { label: string; heading: string; noun: string; description: string }
> = {
  services: {
    label: "Services",
    heading: "Manage services",
    noun: "Service",
    description:
      "Create, edit, and publish the services featured on your website.",
  },
  destinations: {
    label: "Destinations",
    heading: "Manage destinations",
    noun: "Destination",
    description:
      "Create, edit, and publish the destinations featured on your website.",
  },
  guides: {
    label: "Guides",
    heading: "Manage guide articles",
    noun: "Guide",
    description: "Create, edit, and publish visa and travel guidance.",
  },
  pages: {
    label: "Content pages",
    heading: "Manage content pages",
    noun: "Page",
    description:
      "Create editable pages like About, Contact, Terms, and Privacy.",
  },
  faqs: {
    label: "FAQs",
    heading: "Manage FAQs",
    noun: "FAQ",
    description: "Create, edit, and publish frequently asked questions.",
  },
  testimonials: {
    label: "Testimonials",
    heading: "Manage testimonials",
    noun: "Testimonial",
    description: "Create, edit, and publish customer testimonials.",
  },
};

const query: AdminPaginationQuery = {
  page: 1,
  limit: 100,
  sortBy: "order",
  sortOrder: "ASC",
};

function mapStandardItem(
  record:
    | ServiceAdminDto
    | DestinationAdminDto
    | GuideArticleAdminDto
    | ContentPageAdminDto,
): ContentItem {
  return {
    id: record.id,
    title: record.title,
    subtitle: record.slug,
    published: record.published,
    order: record.order,
    updatedAt: record.updatedAt,
  };
}

async function loadRecords(resource: Resource): Promise<ContentItem[]> {
  switch (resource) {
    case "services":
      return (await ADMIN_API.services(query)).items.map(mapStandardItem);
    case "destinations":
      return (await ADMIN_API.destinations(query)).items.map(mapStandardItem);
    case "guides":
      return (await ADMIN_API.guides(query)).items.map(mapStandardItem);
    case "pages":
      return (await ADMIN_API.pages(query)).items.map(mapStandardItem);
    case "faqs":
      return (await ADMIN_API.faqs(query)).items.map((record: FaqAdminDto) => ({
        id: record.id,
        title: record.question,
        subtitle: record.answer.slice(0, 100),
        published: record.published,
        order: record.order,
        updatedAt: record.updatedAt,
      }));
    case "testimonials":
      return (await ADMIN_API.testimonials(query)).items.map(
        (record: TestimonialAdminDto) => ({
          id: record.id,
          title: record.name,
          subtitle: record.role,
          published: record.published,
          order: record.order,
          updatedAt: record.updatedAt,
        }),
      );
  }
}

function archiveRecord(resource: Resource, id: string): Promise<void> {
  switch (resource) {
    case "services":
      return ADMIN_API.deleteService(id);
    case "destinations":
      return ADMIN_API.deleteDestination(id);
    case "guides":
      return ADMIN_API.deleteGuide(id);
    case "pages":
      return ADMIN_API.deletePage(id);
    case "faqs":
      return ADMIN_API.deleteFaq(id);
    case "testimonials":
      return ADMIN_API.deleteTestimonial(id);
  }
}

export function ContentCollection({ resource }: { resource: Resource }) {
  const [records, setRecords] = useState<ContentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { label, heading, noun, description } = config[resource];

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setRecords(await loadRecords(resource));
    } catch (reason) {
      setError(
        reason instanceof Error
          ? reason.message
          : `Unable to load ${label.toLowerCase()}.`,
      );
    } finally {
      setLoading(false);
    }
  }, [label, resource]);

  useEffect(() => {
    void load();
  }, [load]);

  const handleArchive = useCallback(
    async (id: string) => {
      await archiveRecord(resource, id);
      setRecords((current) => current.filter((item) => item.id !== id));
    },
    [resource],
  );

  if (loading)
    return <LoadingState message={`Loading ${label.toLowerCase()}...`} />;
  if (error)
    return <ErrorState description={error} onRetry={() => void load()} />;

  return (
    <section className="space-y-6">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-semibold text-brand-700">{label}</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-surface-950">
            {heading}
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-surface-600">
            {description}
          </p>
          {resource === "testimonials" && (
            <p className="mt-2 max-w-3xl text-sm text-surface-600">
              Keep testimonials as drafts until you have verified they are
              genuine and have approval to publish. Publishing alone is not
              proof of customer approval.
            </p>
          )}
        </div>
        <Button
          as="a"
          href={`/admin/${resource}/new`}
          leftIcon={<Plus className="h-4 w-4" />}
        >
          Add {noun.toLowerCase()}
        </Button>
      </header>
      <ContentList
        noun={noun}
        editBase={`/admin/${resource}`}
        items={records}
        onArchive={handleArchive}
      />
    </section>
  );
}
