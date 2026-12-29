import Link from 'next/link';
import ProjectSingle from '@/components/projects/ProjectSingle';
import { projectsData } from '@/data/projectData';

export const metadata = {
	title: 'Projects — Rhesa Davinanto',
	description: 'Selected projects by Rhesa Davinanto, full-stack software engineer.',
};

export default function ProjectsPage() {
	return (
		<main className="projects-page">
			<div className="projects-shell">
				<Link href="/" className="case-study-back">← Back to Dev Room</Link>
				<p className="eyebrow">Selected work</p>
				<h1>Projects built from the interface to the API.</h1>
				<p className="projects-lede">A closer look at products, systems, and workflows I have worked on. Each case study explains the problem, the implementation, and the details that still need verification.</p>
				<div className="projects-grid">
					{projectsData.map((project) => <ProjectSingle key={project.slug} project={project} />)}
				</div>
			</div>
		</main>
	);
}
