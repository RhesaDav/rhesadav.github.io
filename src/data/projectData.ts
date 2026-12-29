export type PortfolioProject = {
	slug: string;
	title: string;
	category: string;
	notes: string;
	repository?: string;
	href: string;
	description: string;
	problem: string;
	role: string;
	challenges: string[];
	result: string;
	screenshots: { src: string; alt: string }[];
	image: string;
	technologies: string[];
};

export const projectsData: PortfolioProject[] = [
	{
		slug: 'unduhaset',
		title: 'UnduhAset',
		category: 'Digital asset storefront',
		notes: 'QRIS checkout and the credit wallet are two parts of the same purchase flow. The storefront is built with React and TypeScript. An Express API and PostgreSQL database support the web app and its admin panel.',
		repository: 'https://github.com/pickaset/fullstack',
		href: 'https://unduhaset.my.id/',
		description: 'A digital asset storefront with a prepaid credit wallet and QRIS checkout.',
		problem: 'Customers need a clear way to discover digital assets, add credit, and complete a QRIS payment without losing track of their balance.',
		role: 'TODO: Add the verified role and contribution scope for this project.',
		challenges: ['Keeping the storefront, credit wallet, QRIS payment flow, API, and admin panel consistent.', 'Designing a data model that supports products, credits, payments, and administration.'],
		result: 'The project brings the customer storefront, payment flow, and administration tools into one product.',
		screenshots: [{ src: '/images/unduhaset-logo.png', alt: 'UnduhAset project mark' }],
		image: '/images/unduhaset-logo.png',
		technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'Prisma', 'PostgreSQL'],
	},
	{
		slug: 'dgtechpremium',
		title: 'Dgtechpremium',
		category: 'Subscription management',
		notes: 'Members and administrators each have a dashboard. The service pairs a Next.js web app with a companion Chrome extension, and uses Prisma with PostgreSQL for its data.',
		href: 'https://github.com/RhesaDav/dgtechpremium',
		description: 'A membership platform for managing digital subscriptions across the web and Chrome.',
		problem: 'Digital subscriptions need separate experiences for members and administrators, with a companion browser tool for the day-to-day workflow.',
		role: 'TODO: Add the verified role and contribution scope for this project.',
		challenges: ['Keeping member and admin permissions clear across the web application.', 'Connecting the web platform with a companion Chrome extension and shared data model.'],
		result: 'The project provides separate member and admin dashboards with a Chrome extension as part of the workflow.',
		screenshots: [{ src: '/images/dgtechpremium-logo.png', alt: 'Dgtechpremium project mark' }],
		image: '/images/dgtechpremium-logo.png',
		technologies: ['Next.js', 'React', 'TypeScript', 'Prisma', 'PostgreSQL', 'Chrome Extension'],
	},
	{
		slug: 'oshistream',
		title: 'OshiStream',
		category: 'Web project',
		notes: 'Open the live site to explore OshiStream, or follow the project repository on GitHub.',
		repository: 'https://github.com/osu48/oshistream',
		href: 'https://oshistream.my.id/',
		description: 'OshiStream is available on the web at oshistream.my.id.',
		problem: 'TODO: Add the verified product problem this project was designed to solve.',
		role: 'TODO: Add the verified role and contribution scope for this project.',
		challenges: ['TODO: Add verified technical or product challenges.'],
		result: 'TODO: Add a verified result or outcome.',
		screenshots: [{ src: '/images/oshistream-card.svg', alt: 'OshiStream project preview' }],
		image: '/images/oshistream-card.svg',
		technologies: [],
	},
];
