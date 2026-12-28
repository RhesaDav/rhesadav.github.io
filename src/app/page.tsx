import Image from 'next/image';
import Link from 'next/link';
import { FiArrowDown, FiArrowRight, FiArrowUpRight, FiGithub, FiLinkedin } from 'react-icons/fi';
import ProjectSingle from '@/components/projects/ProjectSingle';
import { projectsData } from '@/data/projectData';

const socialLinks = [
	{ label: 'GitHub', href: 'https://github.com/RhesaDav', icon: FiGithub },
	{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/rhesa-davinanto/', icon: FiLinkedin },
];

export default function Home() {
	const featuredProjects = projectsData.slice(-3);

	return (
		<main>
			<section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-14 sm:px-8 sm:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-10 lg:pb-28 lg:pt-24">
				<div className="max-w-2xl">
					<p className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-indigo-700 dark:border-indigo-400/20 dark:bg-indigo-400/10 dark:text-indigo-200">
						<span className="h-2 w-2 rounded-full bg-indigo-500" />
						Full-stack software engineer
					</p>
					<h1 className="mt-7 text-5xl font-semibold leading-[1.04] tracking-[-0.055em] text-slate-950 sm:text-6xl lg:text-7xl dark:text-white">
						Hi, I&apos;m Rhesa.
						<span className="mt-2 block text-indigo-600 dark:text-indigo-400">I build useful things for the web.</span>
					</h1>
					<p className="mt-7 max-w-xl text-base leading-8 text-slate-600 sm:text-lg dark:text-slate-300">
						I&apos;m a full-stack software engineer who enjoys turning real-world needs into thoughtful, reliable digital products.
					</p>

					<div className="mt-9 flex flex-col gap-3 sm:flex-row">
						<Link href="/projects" className="inline-flex items-center justify-center gap-3 rounded-full bg-slate-950 px-6 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-indigo-700 dark:bg-white dark:text-slate-950 dark:hover:bg-indigo-200">
							Explore projects <FiArrowRight aria-hidden="true" />
						</Link>
						<Link href="/about" className="inline-flex items-center justify-center gap-3 rounded-full border border-slate-300 px-6 py-3.5 text-sm font-semibold text-slate-800 transition hover:border-slate-500 hover:bg-white dark:border-white/20 dark:text-white dark:hover:bg-white/10">
							More about me <FiArrowUpRight aria-hidden="true" />
						</Link>
					</div>

					<div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3">
						<span className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">Find me on</span>
						{socialLinks.map(({ label, href, icon: Icon }) => (
							<a key={label} href={href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-300">
								<Icon aria-hidden="true" /> {label}
							</a>
						))}
					</div>
				</div>

				<div className="relative mx-auto w-full max-w-[460px] lg:mr-0">
					<div className="absolute -left-5 top-8 h-28 w-28 rounded-full bg-indigo-300/60 blur-3xl dark:bg-indigo-500/30" />
					<div className="absolute -right-5 bottom-12 h-36 w-36 rounded-full bg-rose-300/70 blur-3xl dark:bg-rose-500/20" />
					<div className="relative overflow-hidden rounded-[2rem] border border-white bg-white p-2 shadow-[0_32px_80px_-38px_rgba(30,41,59,0.48)] dark:border-white/10 dark:bg-white/5">
						<div className="relative aspect-[4/4.3] overflow-hidden rounded-[1.5rem] bg-slate-100 dark:bg-slate-800">
							<Image
								src="/images/profile.jpeg"
								alt="Rhesa Davinanto"
								fill
								priority
								sizes="(max-width: 1024px) 90vw, 440px"
								className="object-cover object-center"
							/>
						</div>
					</div>
					<a href="#selected-projects" className="absolute -bottom-5 left-4 right-4 flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white/95 px-5 py-4 shadow-xl backdrop-blur sm:left-auto sm:right-[-2rem] sm:w-[265px] dark:border-white/10 dark:bg-[#191a24]/95" aria-label="Scroll to selected projects">
						<div>
							<p className="text-xs font-medium uppercase tracking-[0.14em] text-slate-400">Currently focused on</p>
							<p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">Building better web products</p>
						</div>
						<span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-300">
							<FiArrowDown aria-hidden="true" />
						</span>
					</a>
				</div>
			</section>

			<section className="border-y border-slate-200/80 bg-white/60 py-5 dark:border-white/10 dark:bg-white/[0.025]">
				<div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-5 sm:px-8 lg:justify-between lg:px-10">
					<span className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">Tools I work with</span>
					{['TypeScript', 'React', 'Next.js', 'Node.js', 'PostgreSQL'].map((skill) => (
						<span key={skill} className="text-sm font-semibold tracking-tight text-slate-600 dark:text-slate-300">{skill}</span>
					))}
				</div>
			</section>

			<section id="selected-projects" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
				<div className="mb-10 flex flex-col justify-between gap-4 sm:mb-12 sm:flex-row sm:items-end">
					<div>
						<p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600 dark:text-indigo-300">A few things I&apos;ve built</p>
						<h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-slate-950 sm:text-4xl dark:text-white">Selected projects</h2>
					</div>
					<Link href="/projects" className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-300">
						View all projects <FiArrowUpRight aria-hidden="true" />
					</Link>
				</div>
				<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
					{featuredProjects.map((project) => <ProjectSingle key={project.id} {...project} />)}
				</div>
			</section>

			<section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8 lg:px-10 lg:pb-28">
				<div className="relative overflow-hidden rounded-[2rem] bg-slate-950 px-7 py-10 text-white sm:px-12 sm:py-14 dark:bg-indigo-950">
					<div className="absolute -right-20 -top-32 h-80 w-80 rounded-full bg-indigo-500/30 blur-3xl" />
					<div className="relative flex flex-col justify-between gap-7 sm:flex-row sm:items-center">
						<div>
							<p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-300">Have a project in mind?</p>
							<h2 className="mt-3 max-w-xl text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">Let&apos;s make something useful.</h2>
						</div>
						<Link href="/contact" className="inline-flex w-fit items-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-indigo-100">
							Get in touch <FiArrowUpRight aria-hidden="true" />
						</Link>
					</div>
				</div>
			</section>
		</main>
	);
}
