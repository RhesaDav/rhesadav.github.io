'use client';

import { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import AppHeader from '../shared/AppHeader';
import AppFooter from '../shared/AppFooter';
import UseScrollToTop from '@/hooks/useScrollToTop';

const DefaultLayout = ({ children }: { children: React.ReactNode }) => {
	const [queryClient] = useState(() => new QueryClient());

	return (
		<QueryClientProvider client={queryClient}>
			<div className="flex min-h-screen flex-col bg-[#070a12] text-slate-100 transition-colors dark:bg-[#070a12] dark:text-white">
				<AppHeader />
				<div className="flex-1">{children}</div>
				<UseScrollToTop />
				<AppFooter />
			</div>
		</QueryClientProvider>
	);
};

export default DefaultLayout;
