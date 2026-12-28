import { FiArrowUpRight, FiGithub, FiInstagram, FiLinkedin, FiMail } from 'react-icons/fi';

const contacts = [
	{ name: 'Email', value: 'rhesadav48@gmail.com', href: 'mailto:rhesadav48@gmail.com', icon: FiMail },
	{ name: 'GitHub', value: 'github.com/RhesaDav', href: 'https://github.com/RhesaDav', icon: FiGithub },
	{ name: 'LinkedIn', value: 'Rhesa Davinanto', href: 'https://www.linkedin.com/in/rhesa-davinanto/', icon: FiLinkedin },
	{ name: 'Instagram', value: '@rhesadavinanto', href: 'https://www.instagram.com/rhesadavinanto/', icon: FiInstagram },
];

function ContactDetails() {
	return (
		<aside className="rounded-[1.5rem] border border-slate-200/80 bg-white p-6 sm:p-7 dark:border-white/10 dark:bg-[#191a24]">
			<p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600 dark:text-indigo-300">Elsewhere</p>
			<h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950 dark:text-white">Let&apos;s connect</h2>
			<p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-400">Prefer a direct message? You can reach me through these channels.</p>
			<div className="mt-6 space-y-2">
				{contacts.map(({ name, value, href, icon: Icon }) => (
					<a key={name} href={href} target={name === 'Email' ? undefined : '_blank'} rel={name === 'Email' ? undefined : 'noreferrer'} className="group flex items-center gap-3 rounded-xl p-3 transition hover:bg-slate-50 dark:hover:bg-white/5">
						<span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700 dark:bg-indigo-400/10 dark:text-indigo-300"><Icon aria-hidden="true" /></span>
						<span className="min-w-0 flex-1">
							<span className="block text-xs text-slate-400">{name}</span>
							<span className="mt-0.5 block truncate text-sm font-medium text-slate-700 group-hover:text-indigo-700 dark:text-slate-200 dark:group-hover:text-indigo-300">{value}</span>
						</span>
						<FiArrowUpRight className="shrink-0 text-slate-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-indigo-600" aria-hidden="true" />
					</a>
				))}
			</div>
		</aside>
	);
}

export default ContactDetails;
