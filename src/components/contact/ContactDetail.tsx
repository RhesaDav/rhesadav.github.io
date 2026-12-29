import { FiArrowUpRight, FiGithub, FiInstagram, FiLinkedin, FiMail } from 'react-icons/fi';

const contacts = [
	{ name: 'Email', value: 'rhesadav48@gmail.com', href: 'mailto:rhesadav48@gmail.com', icon: FiMail },
	{ name: 'GitHub', value: 'github.com/RhesaDav', href: 'https://github.com/RhesaDav', icon: FiGithub },
	{ name: 'LinkedIn', value: 'Rhesa Davinanto', href: 'https://www.linkedin.com/in/rhesa-davinanto/', icon: FiLinkedin },
	{ name: 'Instagram', value: '@rhesadavinanto', href: 'https://www.instagram.com/rhesadavinanto/', icon: FiInstagram },
];

export default function ContactDetails() {
	return (
		<aside className="rounded-xl border border-border bg-surface p-6">
			<h3 className="font-heading text-xl font-semibold text-text">Direct links</h3>
			<ul className="mt-4 space-y-2">
				{contacts.map(({ name, value, href, icon: Icon }) => (
					<li key={name}>
						<a href={href} target={name === 'Email' ? undefined : '_blank'} rel={name === 'Email' ? undefined : 'noreferrer'} className="group flex items-center gap-4 rounded-xl border border-border px-4 py-4 transition-colors hover:border-accent">
							<Icon aria-hidden="true" className="shrink-0 text-accent" />
							<span className="min-w-0 flex-1">
								<span className="block font-mono text-xs text-muted">{name}</span>
								<span className="mt-2 block wrap-anywhere text-sm text-text">{value}</span>
							</span>
							<FiArrowUpRight aria-hidden="true" className="shrink-0 text-muted transition-colors group-hover:text-accent" />
						</a>
					</li>
				))}
			</ul>
		</aside>
	);
}
