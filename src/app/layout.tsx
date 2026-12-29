import type { Metadata } from 'next';
import { Inter, JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import DefaultLayout from '@/components/layout/DefaultLayout';
import './globals.css';

const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-space-grotesk' });
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const jetBrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains-mono' });

export const metadata: Metadata = {
	title: 'Rhesa Davinanto — Full-stack Software Engineer',
	description: 'Portfolio of Rhesa Davinanto, a full-stack software engineer in Indonesia.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
	return (
		<html lang="en">
			<body className={`${spaceGrotesk.variable} ${inter.variable} ${jetBrainsMono.variable} antialiased`}>
				<DefaultLayout>{children}</DefaultLayout>
			</body>
		</html>
	);
}
