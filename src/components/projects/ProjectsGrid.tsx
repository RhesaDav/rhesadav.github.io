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
		<section className="mx-auto max-w-7xl px-5 pb-20 pt-12 sm:px-8 sm:pt-16 lg:px-10 lg:pb-28">
			<div className="max-w-2xl">
				<p className="font-mono text-[10px] uppercase tracking-[0.2em] text-violet-300">Mission board / project archive</p>
				<h1 className="mt-3 text-4xl font-black uppercase tracking-[-0.05em] text-white sm:text-5xl">Select a mission</h1>
				<p className="mt-4 text-base leading-7 text-slate-400">A field log of web products and systems built to solve practical problems.</p>
			</div>

			<div className="mt-9 flex flex-col gap-3 border border-cyan-200/10 bg-[#0b111d] p-3 sm:flex-row">
				<label className="relative flex-1">
					<FiSearch aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
					<input
						value={searchProject}
						onChange={(event) => setSearchProject(event.target.value)}
						className="h-12 w-full border border-white/5 bg-[#070a12] pl-11 pr-4 font-mono text-xs text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-300/40"
						placeholder="Search mission files..."
						aria-label="Search projects"
					/>
				</label>
				<label className="sr-only" htmlFor="project-category">Filter projects by category</label>
				<select
					id="project-category"
					value={selectedCategory}
					onChange={(event) => setSelectedCategory(event.target.value)}
					className="h-12 border border-white/10 bg-[#070a12] px-4 font-mono text-xs uppercase tracking-wide text-slate-300 outline-none transition focus:border-cyan-300/40"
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
