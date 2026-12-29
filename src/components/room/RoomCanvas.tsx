'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { OrthographicCamera } from '@react-three/drei';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';
import RoomFallback from '@/components/room/RoomFallback';
import {
	BackWall,
	Bookshelf,
	Chair,
	Desk,
	Floor,
	Lamp,
	LeftWall,
	Monitor,
	Phone,
	RoomLighting,
	TimelineBoard,
} from '@/components/room/RoomObjects';

gsap.registerPlugin(ScrollTrigger);

const heroTarget = new THREE.Vector3(0, 1, 0);
const cameraOffset = new THREE.Vector3(10, 8, 10);
const roomCorners = Array.from({ length: 8 }, (_, index) => new THREE.Vector3(
	index & 1 ? 4 : -4,
	index & 2 ? 4 : 0,
	index & 4 ? 4 : -4,
));

type CameraPose = { x: number; y: number; z: number; zoom: number };

function RoomCameraFit({ cameraRef }: { cameraRef: React.RefObject<THREE.OrthographicCamera | null> }) {
	const size = useThree((state) => state.size);
	const invalidate = useThree((state) => state.invalidate);

	useLayoutEffect(() => {
		const camera = cameraRef.current;
		if (!camera || size.width < 1 || size.height < 1) return;

		const aspect = size.width / size.height;
		camera.left = -aspect;
		camera.right = aspect;
		camera.top = 1;
		camera.bottom = -1;
		camera.position.copy(heroTarget).add(cameraOffset);
		camera.up.set(0, 1, 0);
		camera.lookAt(heroTarget);
		camera.updateMatrixWorld();
		camera.matrixWorldInverse.copy(camera.matrixWorld).invert();

		let halfWidth = 0;
		let halfHeight = 0;
		for (const corner of roomCorners) {
			const point = corner.clone().applyMatrix4(camera.matrixWorldInverse);
			halfWidth = Math.max(halfWidth, Math.abs(point.x));
			halfHeight = Math.max(halfHeight, Math.abs(point.y));
		}

		const padding = 1.12;
		const heroZoom = Math.min(aspect / (halfWidth * padding), 1 / (halfHeight * padding));
		camera.zoom = heroZoom;
		camera.updateProjectionMatrix();
		invalidate();

		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (reducedMotion) return;

		const sectionPoses = [
			{ id: 'projects', target: [0, 1.5, -3.5], factor: 2.5 },
			{ id: 'experience', target: [-3.9, 2.2, -1], factor: 2.2 },
			{ id: 'about', target: [-3.6, 1.2, 1.8], factor: 2.2 },
			{ id: 'contact', target: [1, 0.87, -2.9], factor: 3 },
		] as const;
		const pose: CameraPose = { x: 0, y: 1, z: 0, zoom: heroZoom };
		const main = document.getElementById('portfolio-main');
		if (!main) return;
		const mobileScroller = window.matchMedia('(max-width: 1023px)').matches;
		const applyPose = () => {
			const target = new THREE.Vector3(pose.x, pose.y, pose.z);
			camera.position.copy(target).add(cameraOffset);
			camera.lookAt(target);
			camera.zoom = pose.zoom;
			camera.updateProjectionMatrix();
			invalidate();
		};
		const timeline = gsap.timeline({
			scrollTrigger: {
				trigger: main,
				...(mobileScroller ? { scroller: main } : {}),
				start: 'top top',
				end: () => `+=${Math.max(1, main.scrollHeight - (mobileScroller ? main.clientHeight : window.innerHeight))}`,
				scrub: 0.8,
				invalidateOnRefresh: true,
			},
		});
		const mainTop = main.getBoundingClientRect().top + window.scrollY;
		const scrollRange = Math.max(1, main.scrollHeight - (mobileScroller ? main.clientHeight : window.innerHeight));
		let previousProgress = 0;
		for (const section of sectionPoses) {
			const element = document.getElementById(section.id);
			if (!element) continue;
			const sectionTop = mobileScroller
				? element.getBoundingClientRect().top - main.getBoundingClientRect().top + main.scrollTop
				: element.getBoundingClientRect().top + window.scrollY - mainTop;
			const progress = Math.max(previousProgress, gsap.utils.clamp(0.08, 0.98, sectionTop / scrollRange));
			const target = section.target;
			timeline.to(pose, {
				x: target[0], y: target[1], z: target[2], zoom: heroZoom * section.factor,
				duration: Math.max(0.001, progress - previousProgress), ease: 'power2.inOut', onUpdate: applyPose,
			}, previousProgress);
			previousProgress = progress;
		}
		timeline.to({}, { duration: Math.max(0.001, 1 - previousProgress) }, previousProgress);
		ScrollTrigger.refresh();
		return () => { timeline.scrollTrigger?.kill(); timeline.kill(); };
	}, [cameraRef, invalidate, size.width, size.height]);

	return null;
}

function InteractiveObject({
	center,
	section,
	children,
}: {
	center: [number, number, number];
	section: string;
	children: React.ReactNode;
}) {
	const [hovered, setHovered] = useState(false);
	return (
		<group
			position={center}
			scale={hovered ? 1.045 : 1}
			onPointerOver={(event) => { event.stopPropagation(); setHovered(true); }}
			onPointerOut={(event) => { event.stopPropagation(); setHovered(false); }}
			onClick={(event) => {
				event.stopPropagation();
				const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
				document.getElementById(section)?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
			}}
		>
			<group position={[-center[0], -center[1], -center[2]]}>{children}</group>
		</group>
	);
}

function DeveloperRoom() {
	return (
		<>
			<RoomLighting />
			<Floor />
			<BackWall />
			<LeftWall />
			<InteractiveObject center={[0, 0.8, -3.2]} section="projects"><Desk /></InteractiveObject>
			<InteractiveObject center={[0, 1.5, -3.5]} section="projects"><Monitor /></InteractiveObject>
			<InteractiveObject center={[-1.1, 1.3, -3.3]} section="hero"><Lamp /></InteractiveObject>
			<InteractiveObject center={[1, 0.87, -2.9]} section="contact"><Phone /></InteractiveObject>
			<InteractiveObject center={[0, 0.6, -2.1]} section="experience"><Chair /></InteractiveObject>
			<InteractiveObject center={[-3.88, 2.2, -1]} section="experience"><TimelineBoard /></InteractiveObject>
			<InteractiveObject center={[-3.6, 1.2, 1.8]} section="about"><Bookshelf /></InteractiveObject>
		</>
	);
}

export default function RoomCanvas() {
	const cameraRef = useRef<THREE.OrthographicCamera>(null);

	return (
		<Canvas
			orthographic
			frameloop="demand"
			dpr={[1, 1.5]}
			gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
			camera={{ position: [10, 9, 10], zoom: 1, near: 0.1, far: 80 }}
			fallback={<RoomFallback />}
		>
			<OrthographicCamera ref={cameraRef} makeDefault position={[10, 9, 10]} zoom={1} near={0.1} far={80} />
			<RoomCameraFit cameraRef={cameraRef} />
			<DeveloperRoom />
		</Canvas>
	);
}
