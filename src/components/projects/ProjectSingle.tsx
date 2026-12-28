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
			className="group block overflow-hidden border border-cyan-200/10 bg-[#0b111d] transition duration-300 hover:-translate-y-1 hover:border-cyan-200/40 hover:shadow-[0_16px_50px_-28px_rgba(34,211,238,0.55)]"
		>
			<div className={`relative aspect-[1.55] overflow-hidden ${isBrandArtwork ? 'bg-slate-100' : 'bg-[#111b2a]'}`}>
				<Image
					src={project.images[0]}
					alt={`${project.title} project preview`}
					fill
					loading="lazy"
					className={`transition duration-500 group-hover:scale-[1.035] ${isBrandArtwork ? 'object-contain p-7' : 'object-cover opacity-85 group-hover:opacity-100'}`}
					sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 360px"
				/>
				<div className="absolute left-4 top-4 border border-cyan-200/25 bg-[#070a12]/85 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-cyan-100 shadow-sm backdrop-blur">
					{project.category.join(' · ')}
				</div>
			</div>
			<div className="flex items-center justify-between gap-4 px-5 py-5 sm:px-6">
				<div>
					<h3 className="text-lg font-bold uppercase tracking-tight text-white transition group-hover:text-cyan-200">
						{project.title}
					</h3>
					<p className="mt-1 font-mono text-[9px] uppercase tracking-[0.12em] text-slate-500">Open mission file</p>
				</div>
				<span className="flex h-10 w-10 shrink-0 items-center justify-center border border-cyan-200/20 text-cyan-200 transition group-hover:border-cyan-300 group-hover:bg-cyan-300 group-hover:text-slate-950">
					<FiArrowUpRight aria-hidden="true" />
				</span>
			</div>
		</Link>
	);
};

export default ProjectSingle;
