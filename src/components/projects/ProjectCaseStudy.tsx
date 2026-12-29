import Image from 'next/image';
import Link from 'next/link';
import type { PortfolioProject } from '@/data/projectData';

export default function ProjectCaseStudy({ project }: { project: PortfolioProject }) {
	return (
		<main className="case-study-page">
			<div className="case-study-shell">
				<Link href="/projects" className="case-study-back">← All projects</Link>
				<p className="eyebrow">{project.category}</p>
				<h1>{project.title}</h1>
				<p className="case-study-lede">{project.description}</p>
				<div className="case-study-links">
					<a href={project.href} target="_blank" rel="noreferrer" className="action primary">Visit project ↗</a>
					{project.repository && <a href={project.repository} target="_blank" rel="noreferrer" className="action">View repository ↗</a>}
				</div>

				<div className="case-study-hero">
					<Image src={project.screenshots[0].src} alt={project.screenshots[0].alt} fill sizes="(max-width: 900px) 100vw, 1100px" className="object-contain p-12" />
				</div>

				<div className="case-study-grid">
					<CaseStudySection title="The problem" content={project.problem} />
					<CaseStudySection title="My role" content={project.role} />
					<CaseStudySection title="Challenges" content={project.challenges.join(' ')} />
					<CaseStudySection title="Result" content={project.result} />
				</div>

				<section className="case-study-section">
					<p className="eyebrow">Stack</p>
					<h2>Tools used on {project.title}</h2>
					<ul className="case-study-stack">
						{project.technologies.length > 0 ? project.technologies.map((technology) => <li key={technology}>{technology}</li>) : <li>TODO: Add verified technologies.</li>}
					</ul>
				</section>

				<section className="case-study-section">
					<p className="eyebrow">Screenshots</p>
					<h2>Product view</h2>
					<div className="case-study-screenshots">
						{project.screenshots.map((screenshot) => <Image key={screenshot.src} src={screenshot.src} alt={screenshot.alt} width={1200} height={600} className="rounded-xl border border-border bg-background object-contain p-8" />)}
					</div>
				</section>
			</div>
		</main>
	);
}

function CaseStudySection({ title, content }: { title: string; content: string }) {
	return <section className="case-study-section"><p className="eyebrow">{title}</p><p className="case-study-copy">{content}</p></section>;
}
