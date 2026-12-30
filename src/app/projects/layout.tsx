import Link from 'next/link';

const navigation = [
	['Home', '/'],
	['Projects', '/projects'],
	['Experience', '/?panel=experience'],
	['About', '/?panel=about'],
	['Contact', '/?panel=contact'],
];

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
	return (
		<>
			<header className="border-b border-border bg-surface">
				<nav aria-label="Main navigation" className="mx-auto flex max-w-5xl flex-wrap gap-4 px-4 py-4">
					{navigation.map(([label, href]) => <Link key={href} href={href} className="hover:text-accent">{label}</Link>)}
				</nav>
			</header>
			<main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
		</>
	);
}
