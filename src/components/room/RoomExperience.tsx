'use client';

import dynamic from 'next/dynamic';
import RoomFallback from '@/components/room/RoomFallback';

const RoomCanvas = dynamic(() => import('@/components/room/RoomCanvas'), {
	ssr: false,
	loading: () => <RoomFallback />,
});

export default function RoomExperience() {
	return (
		<div aria-hidden="true" className="room-stage">
			<RoomCanvas />
		</div>
	);
}
