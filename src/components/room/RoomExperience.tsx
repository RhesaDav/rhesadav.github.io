'use client';

import { Component, useContext, useState, useSyncExternalStore, type ReactNode } from 'react';
import dynamic from 'next/dynamic';
import RoomFallback from '@/components/room/RoomFallback';
import { panels, type PanelId } from './panels';
import { RoomStarted } from './RoomHud';

const RoomCanvas = dynamic(() => import('@/components/room/RoomCanvas'), {
	ssr: false,
	loading: () => <RoomFallback />,
});

let supported: boolean | undefined;
function supportsWebGL() {
	if (supported === undefined) {
		try {
			const context = document.createElement('canvas').getContext('webgl2');
			supported = Boolean(context);
			context?.getExtension('WEBGL_lose_context')?.loseContext();
		} catch {
			supported = false;
		}
	}
	return supported;
}

const subscribe = () => () => {};

class RoomBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
	state = { failed: false };

	static getDerivedStateFromError() {
		return { failed: true };
	}

	render() {
		return this.state.failed ? <RoomFallback /> : this.props.children;
	}
}


export default function RoomExperience({ activePanel }: { activePanel?: PanelId }) {
	const started = useContext(RoomStarted);
	const available = useSyncExternalStore(subscribe, started ? supportsWebGL : () => false, () => false);
	const [hovered, setHovered] = useState<PanelId>();
	if (!started) return null;
	return (
		<div aria-hidden="true" className={`absolute inset-0 ${activePanel ? 'pointer-events-none' : ''}`}>
			{available ? (
				<RoomBoundary>
					<RoomCanvas activePanel={activePanel} onHover={setHovered} />
				</RoomBoundary>
			) : <RoomFallback />}
			{available && !activePanel && hovered && (
				<span className="pointer-events-none absolute left-4 top-4 rounded-xl border border-border bg-surface px-4 py-2 font-mono text-sm pointer-coarse:hidden">
					{panels.find(({ id }) => id === hovered)?.label}
				</span>
			)}
		</div>
	);
}
