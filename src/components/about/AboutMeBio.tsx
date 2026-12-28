'use client';

import { AboutMeTypes } from '@/helpers/types/aboutMe';
import Image from 'next/image';

type Props = { data?: AboutMeTypes };

function AboutMeBio({ data }: Props) {
	return (
		<section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16 lg:px-10 lg:py-20">
			<div className="relative mx-auto w-full max-w-sm">
				<div className="absolute -inset-4 rounded-[2rem] bg-indigo-100 dark:bg-indigo-400/10" />
				<div className="relative aspect-[4/4.5] overflow-hidden rounded-[1.75rem] border-4 border-white shadow-xl dark:border-white/10">
					<Image src="/images/profile.jpeg" width={800} height={800} className="h-full w-full object-cover" alt="Rhesa Davinanto" priority />
				</div>
			</div>

			<div>
				<p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600 dark:text-indigo-300">A little about me</p>
				<h1 className="mt-3 text-4xl font-semibold tracking-[-0.05em] text-slate-950 sm:text-5xl dark:text-white">{data?.fullName || 'Rhesa Davinanto'}</h1>
				<p className="mt-3 text-lg font-medium text-indigo-700 dark:text-indigo-300">{data?.title}</p>
				<p className="mt-6 text-base leading-8 text-slate-600 dark:text-slate-300">{data?.bio}</p>

				<div className="mt-8">
					<h2 className="text-sm font-semibold text-slate-900 dark:text-white">Languages</h2>
					<div className="mt-3 flex flex-wrap gap-2">
						{data?.languages.map((language) => (
							<span key={language.name} className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
								{language.name} <span className="text-slate-400">· {language.level}</span>
							</span>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}

export default AboutMeBio;
