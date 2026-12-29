import Image from 'next/image';
import Link from 'next/link';
import type { PortfolioProject } from '@/data/projectData';

export default function ProjectSingle({ project, compact = false }: { project: PortfolioProject; compact?: boolean }) {
	return (
		<article className={`flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface ${compact ? 'project-preview' : ''}`}>
			<div className="relative aspect-[16/7] overflow-hidden border-b border-border bg-background p-6">
				<Image src={project.image} alt={`${project.title} project`} fill sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 33vw" className={project.title === 'UnduhAset' ? 'bg-text object-contain p-8' : 'object-contain p-8'} />
			</div>
			<div className="flex flex-1 flex-col p-6">
				<p className="font-mono text-xs uppercase tracking-[0.12em] text-accent">{project.category}</p>
				<h3 className="mt-4 font-heading text-2xl font-semibold text-text">{project.title}</h3>
				<p className="mt-4 text-base leading-[1.65] text-muted">{project.description}</p>
				{!compact && <p className="mt-4 text-sm leading-[1.65] text-muted">{project.notes}</p>}
				{!compact && <details className="mt-6 border-y border-border py-4">
					<summary className="cursor-pointer font-semibold text-accent">Explore {project.title}</summary>
					<p className="mt-4 text-muted">{project.notes}</p>
					{project.repository && <a className="mt-4 inline-block text-accent underline" href={project.repository}>Project repository ↗</a>}
				{!compact && project.technologies.length > 0 && (
					<ul aria-label={`${project.title} technologies`} className="mt-6 flex flex-wrap gap-2">
						{project.technologies.map((technology) => (
							<li key={technology} className="rounded-xl border border-border px-4 py-2 font-mono text-[0.7rem] text-muted">{technology}</li>
						))}
					</ul>
				)}
				</details>}
				<Link href={`/projects/${project.slug}`} className="mt-6 inline-flex w-fit items-center gap-2 rounded-xl border border-accent px-4 py-4 text-sm font-semibold text-accent transition-colors hover:bg-accent hover:text-background">
					{compact ? 'Read case study' : 'Open case study'} <span aria-hidden="true">→</span>
				</Link>
				{!compact && <a href={project.href} target="_blank" rel="noreferrer" className="mt-6 inline-flex w-fit items-center gap-2 rounded-xl border border-accent px-4 py-4 text-sm font-semibold text-accent transition-colors hover:bg-accent hover:text-background">
					{project.href.includes('github.com') ? 'View repository' : 'Visit project'} <span aria-hidden="true">↗</span>
				</a>}
			</div>
		</article>
	);
}
