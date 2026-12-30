import Link from 'next/link';
import ContactDetails from '@/components/contact/ContactDetail';
import { projectsData } from '@/data/projectData';
import PanelFocus from '@/components/room/PanelFocus';
import RoomExperience from '@/components/room/RoomExperience';
import { RoomGate, RoomProgress } from '@/components/room/RoomHud';
import { panels } from '@/components/room/panels';

export default async function Home({ searchParams }: {
	searchParams: Promise<{ panel?: string | string[]; project?: string | string[] }>;
}) {
	const { panel, project } = await searchParams;
	const active = panels.find(({ id }) => id === panel);
	const selected = projectsData.find(({ slug }) => slug === project);

	return (
		<main className="fixed inset-0 flex flex-col overflow-hidden bg-background text-text">
			<RoomGate active={active?.id}>
			<header inert={Boolean(active)} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-border px-4 pt-[max(8px,env(safe-area-inset-top))]">
				<span className="font-heading font-bold">Rhesa Davinanto</span>
				<nav aria-label="Room objects" className="order-last flex w-full flex-wrap gap-x-2 sm:order-none sm:w-auto">
					{panels.map(({ id, label, title }) => (
						<Link key={id} id={'object-' + id} href={'/?panel=' + id} aria-label={label + ': ' + title}
							aria-current={active?.id === id ? 'page' : undefined} className="inline-flex min-h-12 items-center rounded-xl px-2 hover:text-accent">
							{label}
						</Link>
					))}
				</nav>
				<RoomProgress active={active?.id} />
				<a href="/files/rhesa-davinanto.pdf" download className="inline-flex min-h-12 items-center text-accent">Download CV</a>
			</header>

			<div className="relative flex min-h-0 flex-1 flex-col">
				<div className="relative min-h-0 flex-1">
					<RoomExperience activePanel={active?.id} />
				</div>

				{panels.map(({ id, title }) => (
					<section key={id} id={'panel-' + id} hidden={active?.id !== id} tabIndex={-1}
						role="dialog" aria-modal="true" aria-labelledby={'title-' + id}
						className="absolute inset-x-0 bottom-0 z-10 max-h-[min(80dvh,100%)] overflow-auto overscroll-contain rounded-xl border border-border bg-surface px-4 pb-[max(16px,env(safe-area-inset-bottom))] sm:inset-x-auto sm:left-1/2 sm:w-[calc(100%-32px)] sm:max-w-[640px] sm:-translate-x-1/2 sm:px-8 sm:pb-8">
						<div className="sticky top-0 z-10 mb-4 flex items-center justify-between gap-4 border-b border-border bg-surface py-2">
							<h2 id={'title-' + id} className="font-heading text-2xl font-bold">{title}</h2>
							<Link href="/" className="inline-flex min-h-12 items-center rounded-xl border border-border px-4 hover:border-accent">Close</Link>
						</div>

						{id === 'projects' && (
							<>
								<ul className="grid gap-4 sm:grid-cols-3" aria-label="Project icons">
									{projectsData.map(({ slug, title: name }) => (
										<li key={slug}>
											<Link href={'/?panel=projects&project=' + slug} aria-current={selected?.slug === slug ? 'page' : undefined}
												className="block rounded-xl border border-border p-4 hover:border-accent">{name}</Link>
										</li>
									))}
								</ul>
								{projectsData.map((entry) => (
									<article key={entry.slug} hidden={selected?.slug !== entry.slug} className="mt-4 rounded-xl border border-border p-4">
										<h3 className="font-heading text-xl font-bold">{entry.title}</h3>
										<p className="my-4 text-muted">{entry.description}</p>
										<Link className="text-accent underline" href={'/projects/' + entry.slug}>Read case study</Link>
									</article>
								))}
								<Link href="/projects" className="mt-4 inline-block text-accent underline">All projects</Link>
							</>
						)}
						{id === 'experience' && (
							<ol className="grid gap-4" aria-label="Quest log">
								<li className="rounded-xl border border-border p-4">
									<h3 className="font-heading font-bold">Delivering static assets</h3>
									<p className="mt-2 text-muted">My frontend work includes caching and versioning static resources so browsers can reuse files between visits and pick up changes when a release ships.</p>
								</li>
								<li className="rounded-xl border border-border p-4">
									<h3 className="font-heading font-bold">Working through a release</h3>
									<p className="mt-2 text-muted">I have worked in Scrum teams using GitFlow, pull requests and code review to coordinate changes across frontend and backend development.</p>
								</li>
							</ol>
						)}
						{id === 'about' && (
							<>
								<p className="text-muted">I’m Rhesa Davinanto, a full-stack software engineer in Indonesia. I build checkout interfaces, APIs, and dashboards.</p>
								<ul className="mt-4 flex flex-wrap gap-2" aria-label="Skills inventory">
									{['TypeScript', 'React', 'Next.js', 'Node.js', 'Express', 'PostgreSQL'].map((skill) => (
										<li key={skill} className="rounded-xl border border-border px-4 py-2 font-mono text-sm">{skill}</li>
									))}
								</ul>
							</>
						)}
						{id === 'contact' && <ContactDetails />}
					</section>
				))}
			</div>
			<PanelFocus active={active?.id} />
			</RoomGate>
		</main>
	);
}
