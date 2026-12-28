'use client';

import { useQuery } from '@tanstack/react-query';
import ProjectsGrid from '@/components/projects/ProjectsGrid';
import { ProjectTypes } from '@/helpers/types/project';

export default function ProjectsPage() {
	const { data, isLoading, isError } = useQuery<ProjectTypes[]>({
		queryKey: ['project list'],
		queryFn: async () => {
			const response = await fetch('/data/project.json');
			if (!response.ok) throw new Error('Could not load projects');
			return response.json();
		},
	});

	return (
		<main>
			<ProjectsGrid data={data} loading={isLoading} error={isError} />
		</main>
	);
}
