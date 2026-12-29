export type PortfolioProject = {
	title: string;
	href: string;
	description: string;
	image: string;
	technologies: string[];
};

export const projectsData: PortfolioProject[] = [
	{
		title: 'UnduhAset',
		href: 'https://unduhaset.my.id/',
		description: 'Platform layanan aset digital dengan dompet kredit dan pembayaran QRIS dinamis. Aplikasi mencakup frontend web, API, dan panel admin.',
		image: '/images/unduhaset-logo.png',
		technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'Prisma', 'PostgreSQL'],
	},
	{
		title: 'Dgtechpremium',
		href: 'https://github.com/RhesaDav/dgtechpremium',
		description: 'Platform membership dan pengelolaan langganan layanan digital, dengan dashboard member dan admin serta companion Chrome extension.',
		image: '/images/dgtechpremium-logo.png',
		technologies: ['Next.js', 'React', 'TypeScript', 'Prisma', 'PostgreSQL', 'Chrome Extension'],
	},
	{
		title: 'OshiStream',
		href: 'https://oshistream.my.id/',
		description: 'Website OshiStream. Kunjungi situs proyek untuk melihat informasi terbaru.',
		image: '/images/oshistream-card.svg',
		technologies: [],
	},
];
