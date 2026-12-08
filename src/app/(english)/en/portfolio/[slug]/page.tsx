import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetailPage } from "@/components/project-detail-page";
import { getProject, getLocalized, projects } from "@/data/site-content";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return {
    title: getLocalized("en", project.title),
    description: getLocalized("en", project.summary),
    alternates: {
      canonical: `/en/portfolio/${slug}`,
      languages: {
        ar: `/portfolio/${slug}`,
        en: `/en/portfolio/${slug}`,
      },
    },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  return <ProjectDetailPage locale="en" project={project} />;
}
