import Image from 'next/image';
import { skillList } from '@/data/skillList';

export default function AboutSkill() {
	return (
		<section className="border-y border-cyan-200/10 bg-[#090d17] py-14 sm:py-18">
			<div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
				<div className="max-w-xl">
					<p className="font-mono text-[10px] uppercase tracking-[0.2em] text-violet-300">Loadout / skills</p>
					<h2 className="mt-3 text-3xl font-black uppercase tracking-[-0.04em] text-white">Technologies I work with</h2>
				</div>
				<div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
					{skillList.map((item) => (
						<div key={item.name} className="flex min-h-24 items-center gap-3 border border-cyan-200/10 bg-[#0b111d] px-4 py-4 transition hover:-translate-y-0.5 hover:border-cyan-200/35">
							<Image src={item.icon} alt="" width={36} height={36} className="h-9 w-9 object-contain" />
							<span className="text-sm font-semibold text-slate-700 dark:text-slate-200">{item.name}</span>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
