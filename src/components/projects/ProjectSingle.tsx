'use client';

import { ProjectTypes } from '@/helpers/types/project';
import Image from 'next/image';
import Link from 'next/link';
import { FiArrowUpRight } from 'react-icons/fi';

const ProjectSingle = (project: ProjectTypes) => {
	const isBrandArtwork = ['UnduhAset', 'Dgtechpremium', 'OshiStream'].includes(project.title);

	return (
		<Link
			href={`/projects/${project.id}`}
			aria-label={`View ${project.title} project details`}
			className="group block overflow-hidden rounded-[1.5rem] border border-slate-200/80 bg-white shadow-[0_12px_36px_-26px_rgba(15,23,42,0.32)] transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-[0_24px_55px_-30px_rgba(79,70,229,0.32)] dark:border-white/10 dark:bg-[#191a24] dark:hover:border-indigo-400/30"
		>
			<div className={`relative aspect-[1.55] overflow-hidden ${isBrandArtwork ? 'bg-slate-100 dark:bg-white' : 'bg-slate-100 dark:bg-slate-800'}`}>
				<Image
					src={project.images[0]}
					alt={`${project.title} project preview`}
					fill
					loading="lazy"
					className={`transition duration-500 group-hover:scale-[1.035] ${isBrandArtwork ? 'object-contain p-7' : 'object-cover'}`}
					sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 360px"
				/>
				<div className="absolute left-4 top-4 rounded-full border border-white/70 bg-white/90 px-3 py-1.5 text-[11px] font-semibold text-slate-700 shadow-sm backdrop-blur dark:border-white/10 dark:bg-slate-950/75 dark:text-white">
					{project.category.join(' · ')}
				</div>
			</div>
			<div className="flex items-center justify-between gap-4 px-5 py-5 sm:px-6">
				<div>
					<h3 className="text-lg font-semibold tracking-tight text-slate-950 transition group-hover:text-indigo-700 dark:text-white dark:group-hover:text-indigo-300">
						{project.title}
					</h3>
					<p className="mt-1 text-sm text-slate-500 dark:text-slate-400">View project details</p>
				</div>
				<span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition group-hover:border-indigo-600 group-hover:bg-indigo-600 group-hover:text-white dark:border-white/10 dark:text-slate-200">
					<FiArrowUpRight aria-hidden="true" />
				</span>
			</div>
		</Link>
	);
};

export default ProjectSingle;
