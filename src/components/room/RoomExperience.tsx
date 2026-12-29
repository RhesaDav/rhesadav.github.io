'use client';

import { useSyncExternalStore } from 'react';
import dynamic from 'next/dynamic';
import RoomFallback from '@/components/room/RoomFallback';

const RoomCanvas = dynamic(() => import('@/components/room/RoomCanvas'), {
	ssr: false,
	loading: () => <RoomFallback />,
});

let supported: boolean | undefined;
function supportsWebGL() {
	if (supported === undefined) {
		const context = document.createElement('canvas').getContext('webgl2');
		supported = Boolean(context);
		context?.getExtension('WEBGL_lose_context')?.loseContext();
	}
	return supported;
}

const subscribe = () => () => {};

export default function RoomExperience() {
	const available = useSyncExternalStore(subscribe, supportsWebGL, () => false);
	return (
		<div aria-hidden="true" className="room-stage">
			{available ? <RoomCanvas /> : <RoomFallback />}
		</div>
	);
}
