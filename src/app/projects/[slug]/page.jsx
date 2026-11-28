import { notFound } from "next/navigation";
import { projectsData } from "../../components/Data";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import dynamic from "next/dynamic";
import ProjectDetail from "../../components/ProjectDetail";

const Background3D = dynamic(() => import("../../components/Background3D"), { ssr: false });

// Only the slugs in Data.jsx exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return projectsData.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }) {
  const project = projectsData.find((p) => p.slug === params.slug);
  if (!project) return {};
  const title = `${project.title} | Muhammad Suhaib`;
  return {
    title,
    description: project.description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title,
      description: project.description,
      url: `/projects/${project.slug}`,
      type: "article",
      images: [{ url: project.image }],
    },
    twitter: { card: "summary_large_image", title, description: project.description, images: [project.image] },
  };
}

export default function ProjectPage({ params }) {
  const index = projectsData.findIndex((p) => p.slug === params.slug);
  if (index === -1) notFound();

  const project = projectsData[index];
  // Wraps around to the first project; no link if it is the only one.
  const next = projectsData.length > 1 ? projectsData[(index + 1) % projectsData.length] : null;

  return (
    <div className="min-h-screen text-theme-text transition-colors duration-500">
      <Background3D />
      <Navbar />
      <main>
        <ProjectDetail project={project} next={next} />
      </main>
      <Footer />
    </div>
  );
}
