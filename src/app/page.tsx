import Image from 'next/image';
import ContactDetails from '@/components/contact/ContactDetail';
import ContactForm from '@/components/contact/ContactForm';
import ProjectSingle from '@/components/projects/ProjectSingle';
import RoomExperience from '@/components/room/RoomExperience';
import AppFooter from '@/components/shared/AppFooter';
import { projectsData } from '@/data/projectData';

const sectionLabel = 'font-mono text-xs uppercase tracking-[0.12em] text-accent';

export default function Home() {
	return (
		<>
			<RoomExperience />
			<main id="portfolio-main" aria-label="Portfolio content" tabIndex={0} className="portfolio-scroll-panel">
			<section id="hero" aria-labelledby="hero-title" className="scroll-mt-16 border-b border-border">
				<div className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-7xl items-center px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
					<div className="relative z-10 rounded-t-xl border border-border bg-surface p-6 sm:rounded-xl sm:p-8">
						<p className={sectionLabel}>Full-stack software engineer · Indonesia</p>
						<h1 id="hero-title" className="mt-4 font-heading text-[clamp(2.5rem,6vw,4.5rem)] font-semibold leading-[1.05] tracking-[-0.045em] text-text">
							Rhesa Davinanto
						</h1>
						<p className="mt-6 text-base leading-[1.65] text-muted">
							I build practical digital products, from polished interfaces to the systems that power them.
						</p>
						<div className="mt-8 flex flex-wrap gap-4">
							<a href="#projects" className="inline-flex min-h-12 items-center justify-center rounded-xl bg-accent px-6 py-4 text-sm font-semibold text-background transition-opacity hover:opacity-85">
								View projects
							</a>
							<a href="#contact" className="inline-flex min-h-12 items-center justify-center rounded-xl border border-border px-6 py-4 text-sm font-semibold text-text transition-colors hover:border-accent hover:text-accent">
								Contact me
							</a>
						</div>
						<p className="mt-8 border-t border-border pt-6 font-mono text-xs leading-[1.65] text-muted">
							Building useful digital products with frontend and backend systems.
						</p>
					</div>
				</div>
			</section>

			<section id="projects" aria-labelledby="projects-title" className="scroll-mt-16 border-b border-border bg-background">
				<div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
					<div className="mb-8 max-w-2xl sm:mb-8">
						<p className={sectionLabel}>Selected work</p>
						<h2 id="projects-title" className="mt-4 font-heading text-3xl font-semibold tracking-tight text-text sm:text-4xl">Projects</h2>
					</div>
					<div className="grid gap-4">
						{projectsData.map((project, index) => <ProjectSingle key={project.title} project={project} index={index} />)}
					</div>
				</div>
			</section>

			<section id="experience" aria-labelledby="experience-title" className="scroll-mt-16 border-b border-border bg-background">
				<div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
					<div className="max-w-3xl rounded-xl border border-border bg-surface p-6 sm:p-8">
						<p className={sectionLabel}>Experience</p>
						<h2 id="experience-title" className="mt-4 font-heading text-3xl font-semibold tracking-tight text-text sm:text-4xl">Professional experience</h2>
						<p className="mt-6 text-base leading-[1.65] text-muted">TODO: Add verified roles, organizations, dates, and responsibilities.</p>
					</div>
				</div>
			</section>

			<section id="about" aria-labelledby="about-title" className="scroll-mt-16 border-b border-border bg-background">
				<div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
					<div className="relative mx-auto aspect-square w-40 overflow-hidden rounded-xl border border-border bg-surface lg:mx-0 lg:w-full">
						<Image src="/images/profile.jpeg" alt="Rhesa Davinanto" fill sizes="(max-width: 1023px) 160px, 240px" className="object-cover" />
					</div>
					<div className="rounded-xl border border-border bg-surface p-6 sm:p-8">
						<p className={sectionLabel}>About</p>
						<h2 id="about-title" className="mt-4 font-heading text-3xl font-semibold tracking-tight text-text sm:text-4xl">A little about me</h2>
						<p className="mt-6 text-base leading-[1.65] text-muted">
							As a full-stack software engineer, I enjoy building practical digital products that make a positive impact. I bring curiosity, care for details, and a collaborative approach to turning real-world needs into useful software.
						</p>
						<p className="mt-6 font-mono text-xs text-muted">Based in Indonesia</p>
					</div>
				</div>
			</section>

			<section id="contact" aria-labelledby="contact-title" className="scroll-mt-16 bg-background">
				<div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
					<div className="mb-8 max-w-2xl sm:mb-8">
						<p className={sectionLabel}>Get in touch</p>
						<h2 id="contact-title" className="mt-4 font-heading text-3xl font-semibold tracking-tight text-text sm:text-4xl">Contact</h2>
					</div>
					<div className="grid items-start gap-4">
						<ContactForm />
						<ContactDetails />
					</div>
				</div>
			</section>
			<AppFooter />
			</main>
		</>
	);
}
