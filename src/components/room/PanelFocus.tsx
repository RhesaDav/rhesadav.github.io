'use client';

import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';

export default function PanelFocus({ active }: { active?: string }) {
	const router = useRouter();
	const previous = useRef<string | undefined>(undefined);

	useEffect(() => {
		if (active) {
			document.getElementById('panel-' + active)?.focus();
		} else if (previous.current) {
			document.getElementById('object-' + previous.current)?.focus();
		}
		previous.current = active;
	}, [active]);

	useEffect(() => {
		if (!active) return;
		const handleKeys = (event: KeyboardEvent) => {
			if (event.defaultPrevented) return;
			if (event.key === 'Escape') {
				event.preventDefault();
				router.push('/', { scroll: false });
				return;
			}
			if (event.key !== 'Tab') return;
			const panel = document.getElementById('panel-' + active);
			const links = Array.from(panel?.querySelectorAll<HTMLAnchorElement>('a[href]') ?? [])
				.filter((link) => !link.closest('[hidden]'));
			const first = links[0];
			const last = links.at(-1);
			const focused = document.activeElement;
			if (!first || !last) return;
			if (event.shiftKey && (focused === first || focused === panel || !panel?.contains(focused))) {
				event.preventDefault();
				last.focus();
			} else if (!event.shiftKey && (focused === last || !panel?.contains(focused))) {
				event.preventDefault();
				first.focus();
			}
		};
		window.addEventListener('keydown', handleKeys);
		return () => window.removeEventListener('keydown', handleKeys);
	}, [active, router]);

	return null;
}
