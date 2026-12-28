'use client';

import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import { FiActivity, FiArrowRight, FiArrowUpRight, FiChevronDown, FiPlay, FiRadio, FiTarget } from 'react-icons/fi';
import ProjectSingle from '@/components/projects/ProjectSingle';
import { projectsData } from '@/data/projectData';

const GameScene = dynamic(() => import('@/components/game/GameScene'), { ssr: false });

export default function Home() {
	const featuredProjects = projectsData.slice(-3);

	return (
		<main className="game-shell">
			<section className="game-hero relative isolate overflow-hidden border-b border-cyan-200/10">
				<div className="game-grid absolute inset-0" aria-hidden="true" />
				<div className="pointer-events-none absolute inset-y-0 right-0 w-full opacity-70 sm:left-[25%] sm:w-[75%] lg:left-[37%] lg:w-[63%]">
					<GameScene />
				</div>
				<div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#070a12] via-[#070a12]/90 to-[#070a12]/20" aria-hidden="true" />

				<div className="relative mx-auto grid min-h-[650px] max-w-7xl items-center gap-12 px-5 py-14 sm:px-8 lg:min-h-[740px] lg:grid-cols-[1.1fr_0.9fr] lg:px-10 lg:py-20">
					<div className="relative z-10 max-w-2xl">
						<div className="mb-8 flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-cyan-200/75">
							<span className="inline-flex items-center gap-2 border border-cyan-300/20 bg-cyan-300/[0.06] px-3 py-2"><FiRadio className="text-cyan-300" /> Connection stable</span>
							<span className="text-slate-600">Build 2026.01</span>
						</div>
						<p className="font-mono text-xs tracking-[0.22em] text-violet-300">PLAYER 001 / FULL-STACK ENGINEER</p>
						<h1 className="mt-5 text-5xl font-black uppercase leading-[0.9] tracking-[-0.06em] text-white sm:text-7xl xl:text-[5.75rem]">
							Rhesa<br />
							<span className="game-title-glow text-cyan-200">Davinanto</span>
						</h1>
						<p className="mt-7 max-w-xl border-l-2 border-cyan-300/60 pl-4 text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
							I build useful digital products, from polished interfaces to the systems that power them.
						</p>

						<div className="mt-8 flex flex-col gap-3 sm:flex-row">
							<Link href="/projects" className="game-button-primary inline-flex items-center justify-center gap-3 px-5 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.12em]">
								<FiPlay aria-hidden="true" /> Start exploring <FiArrowRight aria-hidden="true" />
							</Link>
							<Link href="/about" className="game-button-secondary inline-flex items-center justify-center gap-3 px-5 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.12em]">
								<FiActivity aria-hidden="true" /> Player profile
							</Link>
						</div>

						<div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-white/10 pt-5 font-mono text-[10px] uppercase tracking-[0.13em] text-slate-500">
							<span className="inline-flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_12px_2px_rgba(103,232,249,0.5)]" /> Web systems</span>
							<span>Frontend / Backend</span>
							<span>Indonesia</span>
						</div>
					</div>

					<div className="relative z-10 mx-auto hidden w-full max-w-sm lg:block">
						<div className="absolute -inset-4 border border-cyan-200/10 bg-[#080e1a]/30" />
						<div className="relative border border-cyan-200/25 bg-[#090e19]/90 p-4 shadow-[0_0_70px_-35px_rgba(34,211,238,0.75)] backdrop-blur-md">
							<div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3 font-mono text-[9px] uppercase tracking-[0.16em]">
								<span className="text-cyan-200">Identity card</span>
								<span className="text-slate-600">ID: RD-001</span>
							</div>
							<div className="flex items-center gap-4">
								<div className="relative h-24 w-24 shrink-0 overflow-hidden border border-cyan-200/30 bg-slate-900">
									<Image src="/images/profile.jpeg" alt="Rhesa Davinanto" fill sizes="96px" className="object-cover" />
								</div>
								<div>
									<p className="font-mono text-[9px] uppercase tracking-[0.16em] text-violet-300">Class</p>
									<p className="mt-1 text-lg font-bold uppercase leading-tight text-white">Full-stack<br />engineer</p>
									<p className="mt-3 inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.13em] text-emerald-300"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-300" /> Profile loaded</p>
								</div>
							</div>
							<div className="mt-5 grid grid-cols-2 gap-2">
								<div className="border border-white/10 bg-white/[0.025] p-3">
									<p className="font-mono text-[9px] uppercase tracking-[0.15em] text-slate-500">Project files</p>
									<p className="mt-1 font-mono text-2xl font-bold text-cyan-200">{String(projectsData.length).padStart(2, '0')}</p>
								</div>
								<div className="border border-white/10 bg-white/[0.025] p-3">
									<p className="font-mono text-[9px] uppercase tracking-[0.15em] text-slate-500">Loadout</p>
									<p className="mt-2 text-xs font-semibold text-violet-200">React / Node.js</p>
								</div>
							</div>
							<div className="mt-3 flex items-center justify-between border border-cyan-300/15 bg-cyan-300/[0.045] px-3 py-2 font-mono text-[9px] uppercase tracking-[0.13em] text-slate-400">
								<span className="inline-flex items-center gap-2"><FiTarget className="text-cyan-300" /> Objective</span>
								<span className="text-cyan-100">Build something useful</span>
							</div>
						</div>
						<div className="absolute -bottom-5 -right-5 flex h-12 w-12 items-center justify-center border border-violet-300/30 bg-[#130d24] text-violet-200 shadow-lg"><FiChevronDown /></div>
					</div>
				</div>
			</section>

			<section className="border-b border-cyan-200/10 bg-[#090d17]">
				<div className="mx-auto grid max-w-7xl gap-0 px-5 sm:px-8 md:grid-cols-3 lg:px-10">
					{[
						{ label: 'CORE SKILLS', value: 'TypeScript · React · Next.js' },
						{ label: 'BACKEND KIT', value: 'Node.js · Express · PostgreSQL' },
						{ label: 'CURRENT MODE', value: 'Building digital products' },
					].map((item, index) => (
						<div key={item.label} className={`flex items-center gap-4 border-cyan-200/10 py-4 md:px-5 ${index < 2 ? 'md:border-r' : ''}`}>
							<span className="font-mono text-[10px] text-cyan-400/60">0{index + 1}</span>
							<div><p className="font-mono text-[9px] tracking-[0.16em] text-slate-600">{item.label}</p><p className="mt-1 text-xs font-semibold tracking-wide text-slate-300">{item.value}</p></div>
						</div>
					))}
				</div>
			</section>

			<section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
				<div className="mb-8 flex flex-col gap-5 border-b border-white/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
					<div>
						<p className="font-mono text-[10px] uppercase tracking-[0.2em] text-violet-300">Mission select / 01—03</p>
						<h2 className="mt-2 text-3xl font-black uppercase tracking-[-0.04em] text-white sm:text-4xl">Recent missions</h2>
					</div>
					<Link href="/projects" className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-cyan-200 transition hover:text-white">Open mission board <FiArrowUpRight aria-hidden="true" /></Link>
				</div>
				<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
					{featuredProjects.map((project) => <ProjectSingle key={project.id} {...project} />)}
				</div>
			</section>

			<section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 lg:px-10 lg:pb-24">
				<div className="game-panel relative overflow-hidden px-6 py-8 sm:px-10 sm:py-10">
					<div className="absolute -right-12 -top-20 h-64 w-64 rounded-full bg-violet-500/10 blur-3xl" aria-hidden="true" />
					<div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
						<div>
							<p className="font-mono text-[10px] uppercase tracking-[0.18em] text-cyan-300">Side quest / collaboration</p>
							<h2 className="mt-2 text-2xl font-black uppercase tracking-tight text-white sm:text-3xl">Have a project in mind?</h2>
							<p className="mt-2 text-sm text-slate-400">Send the mission brief and let&apos;s talk.</p>
						</div>
						<Link href="/contact" className="game-button-primary inline-flex w-fit items-center gap-3 px-5 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.14em]">Open comms <FiArrowRight aria-hidden="true" /></Link>
					</div>
				</div>
			</section>
		</main>
	);
}
