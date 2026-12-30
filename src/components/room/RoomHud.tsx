'use client';

import Link from 'next/link';
import { createContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { panels, type PanelId } from './panels';

export const RoomStarted = createContext(false);

export function RoomGate({ active, children }: { active?: PanelId; children: ReactNode }) {
	const [started, setStarted] = useState(Boolean(active));
	const room = useRef<HTMLDivElement>(null);
	const focusAfterStart = useRef(false);
	const showStart = !started && !active;

	useEffect(() => {
		if (active) setStarted(true);
	}, [active]);

	useEffect(() => {
		if (!showStart && focusAfterStart.current) {
			focusAfterStart.current = false;
			room.current?.querySelector<HTMLAnchorElement>('nav a')?.focus();
		}
	}, [showStart]);

	return (
		<>
			<RoomStarted.Provider value={!showStart}>
				<div ref={room} inert={showStart} className="flex min-h-0 flex-1 flex-col">
					{children}
				</div>
			</RoomStarted.Provider>
			{showStart && (
				<section aria-labelledby="start-title" className="absolute inset-0 z-20 grid place-items-center-safe overflow-auto bg-background p-4">
					<div className="w-full max-w-[640px] rounded-xl border border-border bg-surface p-8">
						<h1 id="start-title" className="font-heading text-4xl font-bold">Rhesa Davinanto</h1>
						<p className="mt-4 text-muted">Full-stack software engineer in Indonesia</p>
						<div className="mt-8 flex flex-wrap items-center gap-4">
							<button type="button" onClick={() => { focusAfterStart.current = true; setStarted(true); }}
								className="min-h-12 rounded-xl bg-accent px-4 font-bold text-background">Start</button>
							<Link href="/projects" className="inline-flex min-h-12 items-center rounded-xl border border-border px-4 hover:border-accent">Skip to projects</Link>
							<a href="/files/rhesa-davinanto.pdf" download className="inline-flex min-h-12 items-center text-accent underline">Download CV</a>
						</div>
					</div>
				</section>
			)}
		</>
	);
}

export function RoomProgress({ active }: { active?: PanelId }) {
	const [discovered, setDiscovered] = useState<PanelId[]>(active ? [active] : []);

	useEffect(() => {
		if (active) setDiscovered((previous) => previous.includes(active) ? previous : [...previous, active]);
	}, [active]);

	return <span role="status" className="font-mono text-sm text-muted">{discovered.length}/{panels.length} discovered</span>;
}
