export type PortfolioProject = {
	title: string;
	slug: string;
	screenshots?: { src: string; alt: string }[];
	category: string;
	notes: string;
	repository?: string;
	href: string;
	description: string;
	image: string;
	technologies: string[];
};

export const projectsData: PortfolioProject[] = [
	{
		title: 'UnduhAset',
		slug: 'unduhaset',
		category: 'Digital asset storefront',
		notes: 'QRIS checkout and the credit wallet are two parts of the same purchase flow. The storefront is built with React and TypeScript. An Express API and PostgreSQL database support the web app and its admin panel.',
		repository: 'https://github.com/pickaset/fullstack',
		href: 'https://unduhaset.my.id/',
		description: 'A digital asset storefront with a prepaid credit wallet and QRIS checkout.',
		image: '/images/unduhaset-logo.png',
		technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'Prisma', 'PostgreSQL'],
	},
	{
		title: 'Dgtechpremium',
		slug: 'dgtechpremium',
		category: 'Subscription management',
		notes: 'Members and administrators each have a dashboard. The service pairs a Next.js web app with a companion Chrome extension, and uses Prisma with PostgreSQL for its data.',
		href: 'https://github.com/RhesaDav/dgtechpremium',
		description: 'A membership platform for managing digital subscriptions across the web and Chrome.',
		image: '/images/dgtechpremium-logo.png',
		technologies: ['Next.js', 'React', 'TypeScript', 'Prisma', 'PostgreSQL', 'Chrome Extension'],
	},
	{
		title: 'OshiStream',
		slug: 'oshistream',
		category: 'Web project',
		notes: 'Open the live site to explore OshiStream, or follow the project repository on GitHub.',
		repository: 'https://github.com/osu48/oshistream',
		href: 'https://oshistream.my.id/',
		description: 'OshiStream is available on the web at oshistream.my.id.',
		image: '/images/oshistream-card.svg',
		technologies: [],
	},
];
