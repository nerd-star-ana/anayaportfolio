import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DOORS, PROJECTS } from "@/data/portfolio";
import CategoryView from "@/components/category-view";

export function generateStaticParams() {
  return DOORS.map((door) => ({ slug: door.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const door = DOORS.find((d) => d.slug === params.slug);
  if (!door) return {};
  return {
    title: `${door.name} — Anaya Awais`,
    description: door.intro,
    openGraph: {
      title: `${door.name} — Anaya Awais`,
      description: door.intro,
    },
  };
}

export default function DoorPage({ params }: { params: { slug: string } }) {
  const door = DOORS.find((d) => d.slug === params.slug);
  if (!door) notFound();

  const projects = PROJECTS[door.slug] ?? [];

  return <CategoryView door={door} projects={projects} />;
}
