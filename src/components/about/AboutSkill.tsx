import Image from 'next/image';
import { skillList } from '@/data/skillList';

export default function AboutSkill() {
	return (
		<section className="border-y border-slate-200/80 bg-white/60 py-14 dark:border-white/10 dark:bg-white/[0.025] sm:py-18">
			<div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
				<div className="max-w-xl">
					<p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600 dark:text-indigo-300">My toolkit</p>
					<h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-slate-950 dark:text-white">Technologies I work with</h2>
				</div>
				<div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
					{skillList.map((item) => (
						<div key={item.name} className="flex min-h-24 items-center gap-3 rounded-2xl border border-slate-200/80 bg-white px-4 py-4 transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-sm dark:border-white/10 dark:bg-[#191a24] dark:hover:border-indigo-400/30">
							<Image src={item.icon} alt="" width={36} height={36} className="h-9 w-9 object-contain" />
							<span className="text-sm font-semibold text-slate-700 dark:text-slate-200">{item.name}</span>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
