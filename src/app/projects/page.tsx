import Image from 'next/image';
import Link from 'next/link';
import { projectsData } from '@/data/projectData';

export const metadata = { title: 'Projects | Rhesa Davinanto' };

export default function ProjectsPage() {
	return (
		<>
			<h1 className="mb-8 font-heading text-4xl font-bold">Projects</h1>
			<div className="grid gap-8 sm:grid-cols-2">
				{projectsData.map((project) => {
					const screenshot = project.screenshots?.[0];
					return (
						<article key={project.slug} className="rounded-xl border border-border bg-surface p-4">
							<Image src={screenshot?.src ?? project.image} alt={screenshot?.alt ?? ''}
								width={560} height={320} className="aspect-video w-full rounded-xl bg-background object-contain" />
							{!screenshot && <p className="mt-2 text-sm text-muted">TODO: Add project screenshot.</p>}
							<h2 className="mt-4 font-heading text-2xl font-bold">{project.title}</h2>
							<p className="my-4 text-muted">{project.description}</p>
							<Link href={'/projects/' + project.slug} className="text-accent underline">
								Read {project.title} case study
							</Link>
						</article>
					);
				})}
			</div>
		</>
	);
}
