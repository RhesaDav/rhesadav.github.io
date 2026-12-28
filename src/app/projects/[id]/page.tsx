'use client';

import { useQuery } from '@tanstack/react-query';
import Image from 'next/image';
import Link from 'next/link';
import { FiArrowLeft, FiArrowUpRight } from 'react-icons/fi';
import { ProjectTypes } from '@/helpers/types/project';

export default function ProjectPage({ params }: { params: { id: string } }) {
	const { data: project, isLoading, isError } = useQuery<ProjectTypes | undefined>({
		queryKey: ['project', params.id],
		queryFn: async () => {
			const response = await fetch('/data/project.json');
			if (!response.ok) throw new Error('Could not load project');
			const projects: ProjectTypes[] = await response.json();
			return projects.find((item) => item.id === Number(params.id));
		},
	});

	if (isLoading) {
		return <main className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:px-10"><div className="h-72 animate-pulse rounded-[2rem] bg-slate-200 dark:bg-white/10" /></main>;
	}

	if (isError || !project) {
		return (
			<main className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:px-10">
				<p className="text-2xl font-semibold text-slate-950 dark:text-white">Project not found</p>
				<Link href="/projects" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 dark:text-indigo-300"><FiArrowLeft /> Back to projects</Link>
			</main>
		);
	}

	const technologies = project.info.technologies.flatMap((group) => group.techs);
	const features = project.info.features.flatMap((group) => group.feature);

	return (
		<main className="mx-auto max-w-6xl px-5 pb-20 pt-10 sm:px-8 sm:pt-14 lg:px-10 lg:pb-28">
			<Link href="/projects" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-300">
				<FiArrowLeft aria-hidden="true" /> All projects
			</Link>

			<div className="mt-9 flex flex-col gap-5 border-b border-slate-200/80 pb-8 sm:flex-row sm:items-end sm:justify-between dark:border-white/10">
				<div>
					<p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600 dark:text-indigo-300">{project.category.join(' · ')}</p>
					<h1 className="mt-3 text-4xl font-semibold tracking-[-0.05em] text-slate-950 sm:text-5xl dark:text-white">{project.title}</h1>
				</div>
				{project.publishDate && <p className="text-sm text-slate-500 dark:text-slate-400">{project.publishDate}</p>}
			</div>

			<div className="mt-8 grid items-start gap-10 lg:grid-cols-[1.5fr_0.7fr] lg:gap-14">
				<div>
					<div className="grid gap-4 sm:grid-cols-2">
						{project.images.map((image, index) => (
							<div key={`${image}-${index}`} className={`relative aspect-[1.55] overflow-hidden rounded-2xl border border-slate-200/70 bg-white dark:border-white/10 dark:bg-white/5 ${index === 0 && project.images.length > 1 ? 'sm:col-span-2' : ''}`}>
								<Image src={image} alt={`${project.title} preview ${index + 1}`} fill sizes="(max-width: 768px) 100vw, 800px" className="object-contain p-3" />
							</div>
						))}
					</div>

					<section className="mt-10">
						<p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600 dark:text-indigo-300">Overview</p>
						<p className="mt-3 text-lg leading-8 text-slate-600 dark:text-slate-300">{project.content}</p>
					</section>

					{features.length > 0 && (
						<section className="mt-9">
							<h2 className="text-xl font-semibold tracking-tight text-slate-950 dark:text-white">Highlights</h2>
							<ul className="mt-4 space-y-3">
								{features.map((feature, index) => (
									<li key={`${feature}-${index}`} className="flex gap-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
										<span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
										{feature}
									</li>
								))}
							</ul>
						</section>
					)}
				</div>

				<aside className="rounded-[1.5rem] border border-slate-200/80 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#191a24] sm:p-7">
					{technologies.length > 0 && (
						<div>
							<h2 className="text-sm font-semibold text-slate-950 dark:text-white">Tools & technologies</h2>
							<div className="mt-4 flex flex-wrap gap-2">
								{technologies.map((technology) => <span key={technology} className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600 dark:bg-white/10 dark:text-slate-300">{technology}</span>)}
							</div>
						</div>
					)}
					{project.url && project.url !== '-' && (
						<a href={project.url} target="_blank" rel="noreferrer" className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400">
							Visit project website <FiArrowUpRight aria-hidden="true" />
						</a>
					)}
				</aside>
			</div>
		</main>
	);
}
