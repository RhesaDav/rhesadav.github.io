'use client';

import { AboutMeTypes } from '@/helpers/types/aboutMe';
import Image from 'next/image';

type Props = { data?: AboutMeTypes };

function AboutMeBio({ data }: Props) {
	return (
		<section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16 lg:px-10 lg:py-20">
			<div className="relative mx-auto w-full max-w-sm">
				<div className="absolute -inset-4 border border-cyan-300/15 bg-cyan-400/[0.04]" />
				<div className="relative aspect-[4/4.5] overflow-hidden border border-cyan-200/20 bg-[#0b111d] shadow-[0_0_60px_-35px_rgba(34,211,238,0.7)]">
					<Image src="/images/profile.jpeg" width={800} height={800} className="h-full w-full object-cover" alt="Rhesa Davinanto" priority />
				</div>
			</div>

			<div>
				<p className="font-mono text-[10px] uppercase tracking-[0.2em] text-violet-300">Player profile / dossier 001</p>
				<h1 className="mt-3 text-4xl font-black uppercase tracking-[-0.05em] text-white sm:text-5xl">{data?.fullName || 'Rhesa Davinanto'}</h1>
				<p className="mt-3 font-mono text-xs uppercase tracking-[0.12em] text-cyan-200">{data?.title}</p>
				<p className="mt-6 text-base leading-8 text-slate-600 dark:text-slate-300">{data?.bio}</p>

				<div className="mt-8">
					<h2 className="font-mono text-[10px] uppercase tracking-[0.15em] text-slate-400">Languages / comms</h2>
					<div className="mt-3 flex flex-wrap gap-2">
						{data?.languages.map((language) => (
							<span key={language.name} className="border border-cyan-200/10 bg-[#0b111d] px-4 py-2 text-sm text-slate-300">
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
