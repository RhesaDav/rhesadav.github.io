'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FiArrowUpRight, FiMenu, FiMoon, FiSun, FiX } from 'react-icons/fi';
import useThemeSwitcher from '../../hooks/useThemeSwitcher';

const links = [
	{ href: '/projects', label: 'Projects' },
	{ href: '/about', label: 'About' },
	{ href: '/contact', label: 'Contact' },
];

function AppHeader() {
	const pathname = usePathname();
	const [showMenu, setShowMenu] = useState(false);
	const [themeToSet, setTheme] = useThemeSwitcher();

	return (
		<>
			<header className="sticky top-0 z-40 border-b border-slate-200/70 bg-[#fbfaf8]/90 backdrop-blur-xl dark:border-white/10 dark:bg-[#11121a]/90">
				<div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8 lg:px-10">
					<Link href="/" className="group flex items-center gap-3" aria-label="Rhesa Davinanto home">
						<span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-950 text-sm font-bold tracking-tight text-white transition-transform group-hover:-rotate-6 dark:bg-white dark:text-slate-950">
							RD
						</span>
						<span className="text-sm font-semibold tracking-tight text-slate-900 dark:text-white sm:text-base">
							Rhesa Davinanto
						</span>
					</Link>

					<nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
						{links.map((link) => {
							const isActive = pathname === link.href || pathname.startsWith(`${link.href}/`);
							return (
								<Link
									key={link.href}
									href={link.href}
									aria-current={isActive ? 'page' : undefined}
									className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
										isActive
											? 'bg-white text-slate-950 shadow-sm dark:bg-white/10 dark:text-white'
											: 'text-slate-600 hover:bg-white/70 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white'
									}`}
								>
									{link.label}
								</Link>
							);
						})}
					</nav>

					<div className="flex items-center gap-2 sm:gap-3">
						<button
							type="button"
							onClick={() => setTheme(themeToSet)}
							aria-label={`Switch to ${themeToSet} theme`}
							className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:border-slate-300 hover:text-slate-950 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10"
						>
							{themeToSet === 'dark' ? <FiMoon /> : <FiSun />}
						</button>
						<Link
							href="/contact"
							className="hidden items-center gap-2 rounded-full bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 sm:inline-flex dark:bg-indigo-500 dark:hover:bg-indigo-400"
						>
							Let&apos;s talk <FiArrowUpRight aria-hidden="true" />
						</Link>
						<button
							type="button"
							onClick={() => setShowMenu((open) => !open)}
							aria-label={showMenu ? 'Close navigation menu' : 'Open navigation menu'}
							aria-expanded={showMenu}
							className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-800 md:hidden dark:border-white/10 dark:text-white"
						>
							{showMenu ? <FiX /> : <FiMenu />}
						</button>
					</div>
				</div>

				{showMenu && (
					<nav aria-label="Mobile navigation" className="border-t border-slate-200/70 px-5 py-3 md:hidden dark:border-white/10">
						{links.map((link) => {
							const isActive = pathname === link.href || pathname.startsWith(`${link.href}/`);
							return (
								<Link
									key={link.href}
									href={link.href}
									onClick={() => setShowMenu(false)}
									aria-current={isActive ? 'page' : undefined}
									className={`block rounded-xl px-4 py-3 text-sm font-medium ${isActive ? 'bg-white text-slate-950 dark:bg-white/10 dark:text-white' : 'text-slate-600 dark:text-slate-300'}`}
								>
									{link.label}
								</Link>
							);
						})}
						<Link
							href="/contact"
							onClick={() => setShowMenu(false)}
							className="mt-2 flex w-full items-center justify-between rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white"
						>
							Let&apos;s talk <FiArrowUpRight aria-hidden="true" />
						</Link>
					</nav>
				)}
			</header>
		</>
	);
}

export default AppHeader;
