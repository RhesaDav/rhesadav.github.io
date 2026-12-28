'use client';

import { useMemo, useState } from 'react';
import { FiSearch } from 'react-icons/fi';
import ProjectSingle from './ProjectSingle';
import { ProjectTypes } from '@/helpers/types/project';

type Props = {
	data?: ProjectTypes[];
	loading?: boolean;
	error?: boolean;
};

function ProjectsGrid({ data = [], loading = false, error = false }: Props) {
	const [searchProject, setSearchProject] = useState('');
	const [selectedCategory, setSelectedCategory] = useState('');
	const categories = useMemo(
		() => Array.from(new Set(data.flatMap((project) => project.category))),
		[data]
	);
	const filteredProjects = useMemo(() => {
		const query = searchProject.trim().toLowerCase();
		return data.filter((project) => {
			const matchesQuery = !query || project.title.toLowerCase().includes(query) || project.content.toLowerCase().includes(query);
			const matchesCategory = !selectedCategory || project.category.includes(selectedCategory as ProjectTypes['category'][number]);
			return matchesQuery && matchesCategory;
		});
	}, [data, searchProject, selectedCategory]);

	return (
		<section className="mx-auto max-w-6xl px-5 pb-20 pt-12 sm:px-8 sm:pt-16 lg:px-10 lg:pb-28">
			<div className="max-w-2xl">
				<p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600 dark:text-indigo-300">Things I&apos;ve worked on</p>
				<h1 className="mt-3 text-4xl font-semibold tracking-[-0.05em] text-slate-950 sm:text-5xl dark:text-white">Projects</h1>
				<p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">A selection of web and digital products, built to solve practical problems.</p>
			</div>

			<div className="mt-9 flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white/80 p-3 sm:flex-row dark:border-white/10 dark:bg-white/[0.035]">
				<label className="relative flex-1">
					<FiSearch aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
					<input
						value={searchProject}
						onChange={(event) => setSearchProject(event.target.value)}
						className="h-12 w-full rounded-xl border border-transparent bg-slate-50 pl-11 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-300 focus:bg-white dark:bg-white/5 dark:text-white dark:focus:border-indigo-400/50 dark:focus:bg-white/[0.07]"
						placeholder="Search projects"
						aria-label="Search projects"
					/>
				</label>
				<label className="sr-only" htmlFor="project-category">Filter projects by category</label>
				<select
					id="project-category"
					value={selectedCategory}
					onChange={(event) => setSelectedCategory(event.target.value)}
					className="h-12 rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 outline-none transition focus:border-indigo-300 dark:border-white/10 dark:bg-[#191a24] dark:text-slate-200 dark:focus:border-indigo-400/50"
				>
					<option value="">All categories</option>
					{categories.map((category) => <option key={category} value={category}>{category}</option>)}
				</select>
			</div>

			{loading ? (
				<div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3" aria-label="Loading projects">
					{[0, 1, 2].map((item) => <div key={item} className="aspect-[1.55] animate-pulse rounded-[1.5rem] bg-slate-200 dark:bg-white/10" />)}
				</div>
			) : error ? (
				<div className="mt-8 rounded-2xl border border-rose-200 bg-rose-50 px-6 py-10 text-center dark:border-rose-300/15 dark:bg-rose-400/5">
					<p className="font-semibold text-slate-900 dark:text-white">Projects could not load</p>
					<p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Please refresh the page and try again.</p>
				</div>
			) : filteredProjects.length ? (
				<div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
					{filteredProjects.map((project) => <ProjectSingle key={project.id} {...project} />)}
				</div>
			) : (
				<div className="mt-8 rounded-2xl border border-dashed border-slate-300 px-6 py-14 text-center dark:border-white/15">
					<p className="font-semibold text-slate-900 dark:text-white">No projects found</p>
					<p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Try another title or category.</p>
				</div>
			)}
		</section>
	);
}

export default ProjectsGrid;
