import { FiGithub, FiInstagram, FiLinkedin, FiMail } from 'react-icons/fi';

const socialLinks = [
	{ name: 'Email', link: 'mailto:rhesadav48@gmail.com', icon: FiMail },
	{ name: 'Instagram', link: 'https://www.instagram.com/rhesadavinanto/', icon: FiInstagram },
	{ name: 'LinkedIn', link: 'https://www.linkedin.com/in/rhesa-davinanto/', icon: FiLinkedin },
	{ name: 'GitHub', link: 'https://github.com/RhesaDav', icon: FiGithub },
];

export default function AppFooter() {
	return (
		<footer className="border-t border-border bg-background">
			<div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
				<p className="font-mono text-xs text-muted">© {new Date().getFullYear()} Rhesa Davinanto</p>
				<nav aria-label="Social links" className="flex items-center gap-4">
					{socialLinks.map(({ name, link, icon: Icon }) => (
						<a key={name} href={link} target={name === 'Email' ? undefined : '_blank'} rel={name === 'Email' ? undefined : 'noreferrer'} aria-label={name} className="flex h-11 w-11 items-center justify-center rounded-xl border border-border text-muted transition-colors hover:border-accent hover:text-accent">
							<Icon aria-hidden="true" />
						</a>
					))}
				</nav>
			</div>
		</footer>
	);
}
