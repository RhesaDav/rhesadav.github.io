import Link from 'next/link';
import { FiGithub, FiInstagram, FiLinkedin, FiMail } from 'react-icons/fi';

const socialLinks = [
	{ name: 'Email', link: 'mailto:rhesadav48@gmail.com', icon: FiMail },
	{ name: 'Instagram', link: 'https://www.instagram.com/rhesadavinanto/', icon: FiInstagram },
	{ name: 'LinkedIn', link: 'https://www.linkedin.com/in/rhesa-davinanto/', icon: FiLinkedin },
	{ name: 'GitHub', link: 'https://github.com/RhesaDav', icon: FiGithub },
];

function AppFooter() {
	return (
		<footer className="border-t border-slate-200/80 dark:border-white/10">
			<div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-8 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
				<div>
					<Link href="/" className="text-sm font-semibold tracking-tight text-slate-950 dark:text-white">Rhesa Davinanto</Link>
					<p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Full-stack software engineer</p>
				</div>
				<div className="flex items-center gap-2">
					{socialLinks.map(({ name, link, icon: Icon }) => (
						<a
							key={name}
							href={link}
							target={name === 'Email' ? undefined : '_blank'}
							rel={name === 'Email' ? undefined : 'noreferrer'}
							aria-label={name}
							className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition hover:border-indigo-300 hover:bg-white hover:text-indigo-600 dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-indigo-300"
						>
							<Icon aria-hidden="true" />
						</a>
					))}
				</div>
				<p className="text-xs text-slate-400">© {new Date().getFullYear()} Rhesa Davinanto</p>
			</div>
		</footer>
	);
}

export default AppFooter;
