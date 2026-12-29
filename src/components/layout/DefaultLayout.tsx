import AppHeader from '@/components/shared/AppHeader';

export default function DefaultLayout({ children }: { children: React.ReactNode }) {
	return (
		<div className="min-h-screen bg-background text-text">
			<a href="#portfolio-main" className="absolute left-4 top-4 z-[60] -translate-y-20 rounded-xl bg-accent px-4 py-3 font-semibold text-background focus:translate-y-0">
				Skip to content
			</a>
			<AppHeader />
			{children}
		</div>
	);
}
