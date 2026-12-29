'use client';

import { useRef, useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';

const links = [
	{ href: '#projects', label: 'Projects' },
	{ href: '#experience', label: 'Experience' },
	{ href: '#about', label: 'About' },
	{ href: '#contact', label: 'Contact' },
];

export default function AppHeader() {
	const [menuOpen, setMenuOpen] = useState(false);
	const menuButtonRef = useRef<HTMLButtonElement>(null);

	return (
		<header
			className="sticky top-0 z-50 border-b border-border bg-background/95"
			onKeyDown={(event) => {
				if (event.key === 'Escape' && menuOpen) {
					setMenuOpen(false);
					menuButtonRef.current?.focus();
				}
			}}
		>
			<div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
				<a href="#hero" className="font-heading text-base font-semibold tracking-tight text-text" onClick={() => setMenuOpen(false)}>
					Rhesa Davinanto
				</a>
				<nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
					{links.map((link) => (
						<a key={link.href} href={link.href} className="text-sm text-muted transition-colors hover:text-accent">
							{link.label}
						</a>
					))}
				</nav>
				<button
					ref={menuButtonRef}
					type="button"
					className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface text-text md:hidden"
					aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
					aria-expanded={menuOpen}
					aria-controls="mobile-navigation"
					onClick={() => setMenuOpen((open) => !open)}
				>
					{menuOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
				</button>
			</div>
			<nav id="mobile-navigation" aria-label="Mobile navigation" hidden={!menuOpen} className="border-t border-border bg-background px-4 py-4 md:hidden">
				{links.map((link) => (
					<a key={link.href} href={link.href} onClick={() => setMenuOpen(false)} className="block border-b border-border py-4 text-sm text-muted last:border-0 hover:text-accent">
						{link.label}
					</a>
				))}
			</nav>
		</header>
	);
}
