/** @type {import('next').NextConfig} */
const nextConfig = {
	redirects() {
		return [
			{ source: '/projects/4', destination: '/projects/unduhaset', permanent: true },
			{ source: '/projects/5', destination: '/projects/dgtechpremium', permanent: true },
			{ source: '/projects/6', destination: '/projects/oshistream', permanent: true },
		];
	},
};

export default nextConfig;
