'use client';

import { useQuery } from '@tanstack/react-query';
import AboutMeBio from '@/components/about/AboutMeBio';
import AboutSkill from '@/components/about/AboutSkill';
import { AboutMeTypes } from '@/helpers/types/aboutMe';

export default function AboutPage() {
	const { data } = useQuery<AboutMeTypes>({
		queryKey: ['about-me'],
		queryFn: async () => {
			const response = await fetch('/data/about-me.json');
			if (!response.ok) throw new Error('Could not load profile');
			return response.json();
		},
	});

	return (
		<main>
			<AboutMeBio data={data} />
			<AboutSkill />
		</main>
	);
}
