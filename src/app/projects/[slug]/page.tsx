import { notFound } from 'next/navigation';
import ProjectCaseStudy from '@/components/projects/ProjectCaseStudy';
import { projectsData } from '@/data/projectData';

export function generateStaticParams() {
	return projectsData.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
	return params.then(({ slug }) => {
		const project = projectsData.find((item) => item.slug === slug);
		return project ? { title: `${project.title} — Rhesa Davinanto`, description: project.description } : {};
	});
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
	const { slug } = await params;
	const project = projectsData.find((item) => item.slug === slug);
	if (!project) notFound();
	return <ProjectCaseStudy project={project} />;
}
