import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProjectBySlug, getSortedProjects } from "@/data/projects";
import { Navbar } from "@/components/navigation/Navbar";
import { ProjectCaseStudy } from "@/components/projects/ProjectCaseStudy";
import { Footer } from "@/components/footer/Footer";

interface WorkDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getSortedProjects().map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: WorkDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found — Syed Samad",
    };
  }

  return {
    title: `${project.name} — Syed Samad`,
    description: project.description,
  };
}

export default async function WorkDetailPage({ params }: WorkDetailPageProps) {
  const { slug } = await params;
  const projects = getSortedProjects();
  const currentIndex = projects.findIndex((p) => p.slug === slug);

  if (currentIndex === -1) {
    notFound();
  }

  const project = projects[currentIndex];
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Navbar />
      <ProjectCaseStudy project={project} nextProject={nextProject} />
      <Footer />
    </div>
  );
}
