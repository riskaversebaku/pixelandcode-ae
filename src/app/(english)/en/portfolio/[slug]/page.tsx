import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetailPage } from "@/components/project-detail-page";
import { cmsProjects as projects, getCmsProject } from "@/data/cms-projects";
import { buildProjectMetadata } from "@/lib/seo";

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
  const project = getCmsProject(slug);
  if (!project) return {};

  return buildProjectMetadata(project, "en");
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getCmsProject(slug);
  if (!project) notFound();
  return <ProjectDetailPage locale="en" project={project} />;
}
