'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { FiArrowUpRight, FiBox } from 'react-icons/fi';

const links = ['Home', 'Projects', 'Experience', 'About', 'Contact'];
const destinations = ['/', '/projects', '/#experience', '/#about', '/#contact'];
const ids = ['hero', 'projects', 'experience', 'about', 'contact'];
const scenes = ['Dev room', 'Workstation', 'Project board', 'Bookshelf', 'Phone'];

export default function AppHeader() {
	const [active, setActive] = useState(0);
	const pathname = usePathname();
	useEffect(() => {
		if (pathname === '/projects' || pathname.startsWith('/projects/')) {
			return;
		}
		const sections = ids.map(id => document.getElementById(id)).filter(Boolean) as HTMLElement[];
		if (sections.length === 0) return;
		function update() {
			const top = window.innerWidth < 1024 ? document.querySelector('.room-stage')!.getBoundingClientRect().bottom : 80;
			const line = top + (window.innerHeight - top) * 0.32;
			let index = 0;
			sections.forEach((section, i) => {
				if (section.getBoundingClientRect().top <= line) index = i;
			});
			setActive(index);
		}
		update();
		window.addEventListener('scroll', update, true);
		window.addEventListener('resize', update);
		return () => {
			window.removeEventListener('scroll', update, true);
			window.removeEventListener('resize', update);
		};
	}, [pathname]);
	const effectiveActive = pathname === '/projects' || pathname.startsWith('/projects/') ? 1 : active;
	return (
		<header className="mast">
			<div className="bar">
				<Link href="/" className="brand"><FiBox aria-hidden />Rhesa Davinanto</Link>
				<nav aria-label="Main navigation">
					{links.map((label,i) => <a key={label} href={destinations[i]} aria-current={effectiveActive===i?'location':undefined}>{label}{i===4 && <FiArrowUpRight />}</a>)}
				</nav>
			</div>
			<nav className="scene-nav" aria-label="Room views">
				<span aria-hidden="true">{scenes[active]}</span>
				{ids.map((id,i) => <a key={id} href={'#'+id} aria-label={links[i]} aria-current={active===i?'location':undefined} />)}
			</nav>
		</header>
	);
}
