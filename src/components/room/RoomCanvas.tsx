'use client';

import { useLayoutEffect, useRef, type RefObject } from 'react';
import { useRouter } from 'next/navigation';
import { Canvas, useFrame, useThree, type ThreeEvent } from '@react-three/fiber';
import { Group, OrthographicCamera, Vector3 } from 'three';
import RoomFallback from './RoomFallback';
import type { PanelId } from './panels';
import { routeAcrossRoom } from './roomPath';
import {
	Bookshelf, Chair, Desk, Lamp, Monitor, Phone, RoomLighting, StudioShell, TimelineBoard, Character,
} from './RoomObjects';

const target = new Vector3(0, 1, 0);
const position = new Vector3(10, 9, 10);
const destinations = {
	projects: { stand: new Vector3(0.9, 0, -2.27), focus: new Vector3(0, 1.5, -3.5), zoom: 2.5 },
	experience: { stand: new Vector3(-3, 0, -1), focus: new Vector3(-3.9, 2.2, -1), zoom: 2.2 },
	about: { stand: new Vector3(-2.6, 0, 1.8), focus: new Vector3(-3.6, 1.2, 1.8), zoom: 2.2 },
	contact: { stand: new Vector3(1.85, 0, -2.75), focus: new Vector3(1, 0.87, -2.9), zoom: 3 },
} satisfies Record<PanelId, { stand: Vector3; focus: Vector3; zoom: number }>;

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function OverviewCamera({ overviewZoom }: { overviewZoom: RefObject<number> }) {
	const camera = useThree((state) => state.camera);
	const size = useThree((state) => state.size);
	const invalidate = useThree((state) => state.invalidate);

	useLayoutEffect(() => {
		if (!(camera instanceof OrthographicCamera) || !size.width || !size.height) return;
		const overview = camera.clone();
		overview.position.copy(position);
		overview.lookAt(target);
		overview.updateMatrixWorld();
		camera.quaternion.copy(overview.quaternion);
		camera.updateMatrixWorld();

		const corner = new Vector3();
		let halfWidth = 0;
		let halfHeight = 0;
		for (const x of [-4.1, 4.1]) {
			for (const y of [-0.16, 4]) {
				for (const z of [-4.1, 4.1]) {
					corner.set(x, y, z).applyMatrix4(overview.matrixWorldInverse);
					halfWidth = Math.max(halfWidth, Math.abs(corner.x));
					halfHeight = Math.max(halfHeight, Math.abs(corner.y));
				}
			}
		}

		const aspect = size.width / size.height;
		camera.left = -aspect;
		camera.right = aspect;
		camera.top = 1;
		camera.bottom = -1;
		overviewZoom.current = 0.92 * Math.min(aspect / halfWidth, 1 / halfHeight);
		camera.updateProjectionMatrix();
		invalidate();
	}, [camera, size.width, size.height, invalidate, overviewZoom]);

	return null;
}

type RoomProps = { activePanel?: PanelId; onHover: (panel?: PanelId) => void };

function RoomScene({ activePanel, onHover }: RoomProps) {
	const router = useRouter();
	const invalidate = useThree((state) => state.invalidate);
	const character = useRef<Group>(null);
	const overviewZoom = useRef(1);
	const phase = useRef<'idle' | 'walking' | 'zooming' | 'opening' | 'focused'>('idle');
	const route = useRef<Vector3[]>([]);
	const visit = useRef<PanelId | undefined>(undefined);
	const zoomProgress = useRef(0);

	useLayoutEffect(() => {
		if (!activePanel || activePanel !== visit.current) {
			phase.current = 'idle';
			visit.current = undefined;
			zoomProgress.current = 0;
			invalidate();
		}
	}, [activePanel, invalidate]);

	const openPanel = (panel: PanelId) => router.push('/?panel=' + panel, { scroll: false });

	function startWalk(destination: Vector3, panel?: PanelId) {
		if (activePanel || (phase.current !== 'idle' && !(phase.current === 'walking' && !visit.current))) return;
		const actor = character.current;
		if (!actor) return;
		onHover(undefined);
		if (reducedMotion()) {
			route.current = [];
			phase.current = panel ? 'focused' : 'idle';
			visit.current = panel;
			if (panel) openPanel(panel);
			else {
				const next = routeAcrossRoom(actor.position, destination);
				if (next?.length) actor.position.copy(next[next.length - 1]);
				invalidate();
			}
			return;
		}
		const next = routeAcrossRoom(actor.position, destination);
		if (!next) return;
		route.current = next;
		visit.current = panel;
		phase.current = 'walking';
		invalidate();
	}

	useFrame(({ camera }, delta) => {
		if (!(camera instanceof OrthographicCamera)) return;
		const step = Math.min(delta, 0.05);
		const actor = character.current;
		if (phase.current === 'walking' && actor) {
			const destination = route.current[0];
			const distance = actor.position.distanceTo(destination);
			const travel = step * 2.8;
			if (distance <= travel) {
				actor.position.copy(destination);
				route.current.shift();
				if (!route.current.length) phase.current = visit.current ? 'zooming' : 'idle';
			} else {
				actor.position.lerp(destination, travel / distance);
			}
		}
		if (phase.current === 'zooming') {
			zoomProgress.current = Math.min(1, zoomProgress.current + step / 0.65);
		}

		const panel = visit.current;
		const destination = panel ? destinations[panel] : undefined;
		const progress = zoomProgress.current;
		const eased = progress * progress * (3 - 2 * progress);
		const focus = destination?.focus ?? target;
		camera.position.set(
			position.x + (focus.x - target.x) * eased,
			position.y + (focus.y - target.y) * eased,
			position.z + (focus.z - target.z) * eased,
		);
		camera.zoom = overviewZoom.current * (1 + ((destination?.zoom ?? 1) - 1) * eased);
		camera.updateProjectionMatrix();

		if (phase.current === 'opening' && panel) {
			phase.current = 'focused';
			openPanel(panel);
		} else if (phase.current === 'zooming' && progress === 1) {
			phase.current = 'opening';
		}
		if (phase.current === 'walking' || phase.current === 'zooming' || phase.current === 'opening') invalidate();
	});

	function objectEvents(panel: PanelId) {
		return {
			onPointerOver: (event: ThreeEvent<PointerEvent>) => {
				event.stopPropagation();
				if (phase.current === 'idle') onHover(panel);
			},
			onPointerOut: () => onHover(undefined),
			onClick: (event: ThreeEvent<MouseEvent>) => {
				event.stopPropagation();
				startWalk(destinations[panel].stand, panel);
			},
		};
	}

	return (
		<>
			<OverviewCamera overviewZoom={overviewZoom} />
			<RoomLighting />
			<StudioShell onFloorClick={(event) => {
				if (event.point.y >= -0.001 && event.delta < 5) startWalk(event.point);
			}} />
			<Desk />
			<group {...objectEvents('projects')}><Monitor /></group>
			<Lamp />
			<group {...objectEvents('contact')}><Phone /></group>
			<Chair />
			<group {...objectEvents('experience')}><TimelineBoard /></group>
			<group {...objectEvents('about')}><Bookshelf /></group>
			<Character groupRef={character} />
		</>
	);
}

export default function RoomCanvas(props: RoomProps) {
	return (
		<Canvas
			orthographic
			shadows
			camera={{ manual: true, position: [10, 9, 10], near: 0.1, far: 80 }}
			dpr={[1, 1.5]}
			frameloop="demand"
			fallback={<RoomFallback />}
		>
			<RoomScene {...props} />
		</Canvas>
	);
}
