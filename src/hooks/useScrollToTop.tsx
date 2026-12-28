'use client';

import { useEffect, useState } from 'react';
import { FiChevronUp } from 'react-icons/fi';

export default function UseScrollToTop() {
	const [visible, setVisible] = useState(false);

	useEffect(() => {
		const updateVisibility = () => setVisible(window.scrollY > 480);
		updateVisibility();
		window.addEventListener('scroll', updateVisibility, { passive: true });
		return () => window.removeEventListener('scroll', updateVisibility);
	}, []);

	if (!visible) return null;
	return (
		<button
			type="button"
			onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
			aria-label="Scroll back to top"
			className="fixed bottom-5 right-5 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-slate-950 text-white shadow-lg transition hover:-translate-y-1 hover:bg-indigo-600 dark:bg-indigo-500 dark:hover:bg-indigo-400"
		>
			<FiChevronUp aria-hidden="true" />
		</button>
	);
}
