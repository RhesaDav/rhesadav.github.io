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
		description: 'A digital asset storefront with a prepaid credit wallet and QRIS checkout.',
		image: '/images/unduhaset-logo.png',
		technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'Prisma', 'PostgreSQL'],
	},
	{
		title: 'Dgtechpremium',
		href: 'https://github.com/RhesaDav/dgtechpremium',
		description: 'A membership platform for managing digital subscriptions across the web and Chrome.',
		image: '/images/dgtechpremium-logo.png',
		technologies: ['Next.js', 'React', 'TypeScript', 'Prisma', 'PostgreSQL', 'Chrome Extension'],
	},
	{
		title: 'OshiStream',
		href: 'https://oshistream.my.id/',
		description: 'Explore OshiStream at oshistream.my.id.',
		image: '/images/oshistream-card.svg',
		technologies: [],
	},
];
