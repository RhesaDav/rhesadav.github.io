'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FiMenu, FiMoon, FiSun, FiX } from 'react-icons/fi';
import useThemeSwitcher from '../../hooks/useThemeSwitcher';

const links = [
	{ href: '/projects', label: 'MISSIONS', code: '01' },
	{ href: '/about', label: 'PLAYER', code: '02' },
	{ href: '/contact', label: 'COMMS', code: '03' },
];

function AppHeader() {
	const pathname = usePathname();
	const [showMenu, setShowMenu] = useState(false);
	const [themeToSet, setTheme] = useThemeSwitcher();

	return (
		<header className="sticky top-0 z-40 border-b border-cyan-300/15 bg-[#070a12]/90 text-slate-100 shadow-[0_10px_40px_-30px_rgba(34,211,238,0.55)] backdrop-blur-xl">
			<div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
				<Link href="/" className="group flex min-w-0 items-center gap-3" aria-label="Rhesa Davinanto home">
					<span className="relative flex h-10 w-10 shrink-0 items-center justify-center border border-cyan-300/60 bg-cyan-300/10 font-mono text-xs font-bold text-cyan-200 shadow-[0_0_24px_-8px_rgba(34,211,238,0.75)] before:absolute before:-left-px before:-top-px before:h-2 before:w-2 before:border-l before:border-t before:border-cyan-200">
						RD
					</span>
					<span className="min-w-0">
						<span className="block truncate text-sm font-bold tracking-[0.08em] text-white">RHESA DAVINANTO</span>
						<span className="mt-0.5 hidden font-mono text-[9px] uppercase tracking-[0.18em] text-cyan-300/65 sm:block">PLAYER PROFILE // ONLINE</span>
					</span>
				</Link>

				<nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
					{links.map((link) => {
						const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
						return (
							<Link key={link.href} href={link.href} aria-current={active ? 'page' : undefined} className={`group flex items-center gap-2 border px-3 py-2 font-mono text-[10px] tracking-[0.12em] transition ${active ? 'border-cyan-300/45 bg-cyan-300/10 text-cyan-100 shadow-[inset_0_-1px_0_rgba(103,232,249,0.6)]' : 'border-transparent text-slate-500 hover:border-white/10 hover:bg-white/[0.04] hover:text-slate-200'}`}>
								<span className={active ? 'text-cyan-400' : 'text-slate-700'}>{link.code}</span>
								{link.label}
							</Link>
						);
					})}
				</nav>

				<div className="flex items-center gap-2">
					<div className="hidden items-center gap-2 border border-emerald-300/20 bg-emerald-300/[0.06] px-3 py-2 font-mono text-[9px] uppercase tracking-[0.12em] text-emerald-200 sm:flex">
						<span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-300" /> SYS READY
					</div>
					<button type="button" onClick={() => setTheme(themeToSet)} aria-label={`Switch to ${themeToSet} theme`} className="flex h-9 w-9 items-center justify-center border border-white/10 bg-white/[0.03] text-slate-300 transition hover:border-cyan-300/40 hover:text-cyan-200">
						{themeToSet === 'dark' ? <FiMoon /> : <FiSun />}
					</button>
					<button type="button" onClick={() => setShowMenu((open) => !open)} aria-label={showMenu ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={showMenu} className="flex h-9 w-9 items-center justify-center border border-white/10 bg-white/[0.03] text-slate-200 lg:hidden">
						{showMenu ? <FiX /> : <FiMenu />}
					</button>
				</div>
			</div>

			{showMenu && (
				<nav aria-label="Mobile navigation" className="border-t border-cyan-300/15 bg-[#090d18] px-4 py-3 lg:hidden">
					{links.map((link) => {
						const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
						return <Link key={link.href} href={link.href} onClick={() => setShowMenu(false)} aria-current={active ? 'page' : undefined} className={`flex items-center gap-3 border-b border-white/[0.04] px-3 py-3 font-mono text-xs tracking-[0.13em] ${active ? 'text-cyan-200' : 'text-slate-400'}`}><span className="text-cyan-500/70">{link.code}</span>{link.label}</Link>;
					})}
				</nav>
			)}
		</header>
	);
}

export default AppHeader;
