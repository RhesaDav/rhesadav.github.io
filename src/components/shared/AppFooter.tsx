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
		<footer className="border-t border-cyan-200/10 bg-[#070a12]">
			<div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-8 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
				<div>
					<Link href="/" className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-white">Rhesa Davinanto</Link>
					<p className="mt-1 font-mono text-[9px] uppercase tracking-[0.12em] text-slate-600">Full-stack engineer // End of transmission</p>
				</div>
				<div className="flex items-center gap-2">
					{socialLinks.map(({ name, link, icon: Icon }) => (
						<a
							key={name}
							href={link}
							target={name === 'Email' ? undefined : '_blank'}
							rel={name === 'Email' ? undefined : 'noreferrer'}
							aria-label={name}
							className="flex h-10 w-10 items-center justify-center border border-white/10 text-slate-400 transition hover:border-cyan-300/40 hover:bg-cyan-300/10 hover:text-cyan-200"
						>
							<Icon aria-hidden="true" />
						</a>
					))}
				</div>
				<p className="font-mono text-[9px] uppercase tracking-[0.12em] text-slate-600">© {new Date().getFullYear()} / Player 001</p>
			</div>
		</footer>
	);
}

export default AppFooter;
