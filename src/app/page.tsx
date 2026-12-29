import Image from 'next/image';
import { FiArrowDown, FiArrowRight, FiGithub, FiLinkedin, FiMail, FiMapPin } from 'react-icons/fi';
import ContactDetails from '@/components/contact/ContactDetail';
import ContactForm from '@/components/contact/ContactForm';
import ProjectSingle from '@/components/projects/ProjectSingle';
import RoomExperience from '@/components/room/RoomExperience';
import AppFooter from '@/components/shared/AppFooter';
import { projectsData } from '@/data/projectData';
import Link from 'next/link';

export default function Home() {
	return (
		<>
			<RoomExperience />
			<main id="portfolio-main" aria-label="Portfolio content" tabIndex={0} className="portfolio-scroll-panel">
				<section id="hero" aria-labelledby="hero-title">
					<div>
						<p className="eyebrow">Full-stack software engineer</p>
						<h1 id="hero-title">Rhesa <br />Davinanto<span className="text-accent">.</span></h1>
						<p className="intro">I build the software on both sides of a transaction. My projects connect the checkout a customer uses to pay with the APIs and dashboards that help a team run its service.</p>
						<p className="mt-4 flex items-center gap-2 text-sm text-muted"><FiMapPin className="text-accent" /> Indonesia</p>
						<div className="mt-8 flex flex-wrap gap-4">
							<a href="#projects" className="action primary">View projects <FiArrowRight /></a>
							<a href="#contact" className="action"><FiMail /> Contact me</a>
						</div>
						<div className="socials">
							<a href="https://github.com/RhesaDav" aria-label="GitHub"><FiGithub /></a>
							<a href="https://www.linkedin.com/in/rhesa-davinanto/" aria-label="LinkedIn"><FiLinkedin /></a>
							<a href="mailto:rhesadav48@gmail.com" aria-label="Email"><FiMail /></a>
						</div>
					</div>
					<a href="#projects" className="scroll-note"><FiArrowDown /> Scroll to explore</a>
				</section>
				<section id="projects" aria-labelledby="projects-title">
					<p className="eyebrow">Projects</p>
					<h2 id="projects-title">Selected work</h2>
					<div className="grid gap-8">
						{projectsData.map((project) => <ProjectSingle key={project.title} project={project} compact />)}
					</div>
					<Link href="/projects" className="mt-8 inline-flex w-fit items-center gap-2 text-accent underline underline-offset-4">View all projects →</Link>
				</section>
				<section id="experience" aria-labelledby="experience-title">
					<p className="eyebrow">Experience</p>
					<h2 id="experience-title">Engineering experience</h2>
					{[
						['Web performance', 'Delivering static assets', 'My frontend work includes caching and versioning static resources so browsers can reuse files between visits and pick up changes when a release ships.'],
						['Collaboration', 'Working through a release', 'I have worked in Scrum teams using GitFlow, pull requests and code review to coordinate changes across frontend and backend development.'],
					].map(([area, name, detail]) => (
						<article key={name} className="border-l border-border pb-8 pl-6">
							<p className="font-mono text-xs text-accent">{area}</p>
							<h3 className="my-2 font-heading text-2xl">{name}</h3>
							<p className="text-muted">{detail}</p>
						</article>
					))}
				</section>
				<section id="about" aria-labelledby="about-title">
					<p className="eyebrow">About</p>
					<h2 id="about-title">Behind the desk</h2>
					<Image src="/images/profile.jpeg" alt="Rhesa Davinanto" width={144} height={144} className="mb-6 aspect-square rounded-xl object-cover grayscale"/>
					<p className="intro">I work in JavaScript and TypeScript across the browser and Node.js. On a team, I use pull requests and code reviews to discuss changes before they ship. Away from the keyboard, I enjoy reading, writing and public speaking.</p>
					<ul className="mt-6 flex flex-wrap gap-2">
						{Array.from(new Set(projectsData.flatMap(p => p.technologies))).map(tech => <li key={tech} className="rounded-xl border border-border px-4 py-2 font-mono text-xs">{tech}</li>)}
					</ul>
				</section>
				<section id="contact" aria-labelledby="contact-title">
					<p className="eyebrow">Contact</p>
					<h2 id="contact-title">Get in touch</h2>
					<div className="grid gap-4"><ContactDetails /><ContactForm /></div>
				</section>
				<AppFooter />
			</main>
		</>
	);
}
