import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { projectsData } from '@/data/projectData';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
	return projectsData.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
	const { slug } = await params;
	const project = projectsData.find((entry) => entry.slug === slug);
	if (!project) notFound();
	return { title: project.title + ' | Rhesa Davinanto', description: project.description };
}

export default async function ProjectPage({ params }: Props) {
	const { slug } = await params;
	const project = projectsData.find((entry) => entry.slug === slug);
	if (!project) notFound();

	return (
		<article className="grid gap-8">
			<Link href="/projects" className="text-accent underline">All projects</Link>
			<header>
				<h1 className="font-heading text-4xl font-bold">{project.title}</h1>
				<p className="mt-4 text-muted">{project.description}</p>
			</header>
			<Section title="Problem"><p>TODO: Confirm the problem this project was built to solve.</p></Section>
			<Section title="My role"><p>TODO: Document my contribution.</p></Section>
			<Section title="Stack">
				{project.technologies.length ? <ul className="flex flex-wrap gap-2">
					{project.technologies.map((technology) => (
						<li key={technology} className="rounded-xl border border-border px-4 py-2">{technology}</li>
					))}
				</ul> : <p>TODO: Confirm the stack.</p>}
			</Section>
			<Section title="Screenshots">
				{project.screenshots?.length ? <div className="grid gap-4">
					{project.screenshots.map(({ src, alt }) => (
						<Image key={src} src={src} alt={alt} width={960} height={540} className="h-auto w-full rounded-xl" />
					))}
				</div> : <p>TODO: Add project screenshots.</p>}
			</Section>
			<Section title="Challenges">
				<p>{project.notes}</p>
				<p className="mt-2">TODO: Confirm the challenges and how they were addressed.</p>
			</Section>
			<Section title="Result"><p>TODO: Add a verified result.</p></Section>
			<Section title="Links">
				<ul className="flex flex-wrap gap-4">
					<li><a href={project.href} className="text-accent underline">{project.title}</a></li>
					{project.repository && <li><a href={project.repository} className="text-accent underline">Repository</a></li>}
				</ul>
			</Section>
		</article>
	);
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
	return (
		<section className="rounded-xl border border-border bg-surface p-4">
			<h2 className="mb-4 font-heading text-2xl font-bold">{title}</h2>
			<div className="text-muted">{children}</div>
		</section>
	);
}
