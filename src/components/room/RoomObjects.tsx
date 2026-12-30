import type { Ref } from 'react';
import type { Group } from 'three';
import type { ThreeEvent } from '@react-three/fiber';

const color = {
	background: '#0B0E17',
	surface: '#151A28',
	border: '#262D40',
	text: '#E8EAF2',
	muted: '#9AA3B8',
	accent: '#FFB454',
	screen: '#5B8CFF',
};

export function Desk() {
	return (
		<group>
			<mesh position={[0, 0.8, -3.2]} castShadow>
				<boxGeometry args={[2.8, 0.1, 1.2]} />
				<meshStandardMaterial color={color.muted} roughness={1} metalness={0} flatShading />
			</mesh>
			{[-1.2, 1.2].flatMap((x) => [-3.68, -2.72].map((z) => (
				<mesh key={`${x}-${z}`} position={[x, 0.375, z]}>
					<boxGeometry args={[0.1, 0.75, 0.1]} />
					<meshStandardMaterial color={color.border} roughness={1} metalness={0} flatShading />
				</mesh>
			)))}
		</group>
	);
}

export function Monitor() {
	return (
		<group position={[0, 1.5, -3.5]}>
			<mesh position={[0, 0, 0]} castShadow>
				<boxGeometry args={[1.5, 0.9, 0.08]} />
				<meshStandardMaterial color={color.border} roughness={1} metalness={0} flatShading />
			</mesh>
			<mesh position={[0, 0, 0.046]}>
				<boxGeometry args={[1.34, 0.74, 0.012]} />
				<meshStandardMaterial color={color.background} emissive={color.screen} emissiveIntensity={0.08} roughness={1} metalness={0} flatShading />
			</mesh>
				{[.62,.4,.82,.36,.57,.7].map((w,i)=><mesh key={i} position={[-.52+w/2,.24-i*.093,.06]}>
				<boxGeometry args={[w,.034,.01]}/><meshBasicMaterial color={i%3===0?color.accent:color.screen}/>
			</mesh>)}
			<mesh position={[0, -0.54, -0.02]}>
				<boxGeometry args={[0.14, 0.18, 0.12]} />
				<meshStandardMaterial color={color.muted} roughness={1} metalness={0} flatShading />
			</mesh>
			<mesh position={[0, -0.64, -0.02]}>
				<boxGeometry args={[0.52, 0.04, 0.26]} />
				<meshStandardMaterial color={color.border} roughness={1} metalness={0} flatShading />
			</mesh>
		</group>
	);
}

export function Lamp() {
	return (
		<group position={[-1.1, 1.3, -3.3]}>
			<mesh position={[0, -0.39, 0]}>
				<cylinderGeometry args={[0.16, 0.2, 0.07, 6]} />
				<meshStandardMaterial color={color.border} roughness={1} metalness={0} flatShading />
			</mesh>
			<mesh position={[0, -0.12, 0]}>
				<cylinderGeometry args={[0.025, 0.025, 0.5, 5]} />
				<meshStandardMaterial color={color.muted} roughness={1} metalness={0} flatShading />
			</mesh>
			<mesh position={[0, 0.17, 0]} rotation={[0, 0, Math.PI]}>
				<coneGeometry args={[0.28, 0.34, 6, 1, true]} />
				<meshStandardMaterial color={color.accent} side={2} roughness={1} metalness={0} flatShading />
			</mesh>
		</group>
	);
}

export function Phone() {
	return (
		<group position={[1, 0.87, -2.9]} rotation={[-0.05, -0.18, 0]}>
			<mesh>
				<boxGeometry args={[0.18, 0.025, 0.32]} />
				<meshStandardMaterial color={color.border} roughness={1} metalness={0} flatShading />
			</mesh>
			<mesh position={[0, 0.014, 0]}>
				<boxGeometry args={[0.14, 0.005, 0.27]} />
				<meshStandardMaterial color={color.screen} emissive={color.screen} emissiveIntensity={0.12} roughness={1} metalness={0} flatShading />
			</mesh>
		</group>
	);
}

export function Chair() {
	return (
		<group position={[0, 0.6, -2.1]}>
			<mesh position={[0, 0, 0]}>
				<boxGeometry args={[0.68, 0.12, 0.65]} />
				<meshStandardMaterial color={color.border} roughness={1} metalness={0} flatShading />
			</mesh>
			<mesh position={[0, 0.5, 0.26]}>
				<boxGeometry args={[0.68, 0.9, 0.12]} />
				<meshStandardMaterial color={color.surface} roughness={1} metalness={0} flatShading />
			</mesh>
			<mesh position={[0, -0.34, 0]}>
				<cylinderGeometry args={[0.07, 0.07, 0.56, 6]} />
				<meshStandardMaterial color={color.muted} roughness={1} metalness={0} flatShading />
			</mesh>
			<mesh position={[0, -0.49, 0]}>
				<cylinderGeometry args={[0.3, 0.3, 0.06, 6]} />
				<meshStandardMaterial color={color.border} roughness={1} metalness={0} flatShading />
			</mesh>
		</group>
	);
}

export function TimelineBoard() {
	return (
		<group position={[-3.88, 2.2, -1]} rotation={[0, Math.PI / 2, 0]}>
			<mesh>
				<boxGeometry args={[1.5, 1.2, 0.08]} />
				<meshStandardMaterial color={color.surface} roughness={1} metalness={0} flatShading />
			</mesh>
			{[-0.34, 0, 0.34].map((y, index) => (
				<group key={y} position={[0, y, 0.05]}>
					<mesh position={[-0.24, 0, 0]}>
						<boxGeometry args={[0.38, 0.035, 0.02]} />
						<meshStandardMaterial color={index === 0 ? color.accent : color.muted} roughness={1} metalness={0} flatShading />
					</mesh>
					<mesh position={[0.32, 0, 0]}>
						<boxGeometry args={[0.48, 0.035, 0.02]} />
						<meshStandardMaterial color={color.border} roughness={1} metalness={0} flatShading />
					</mesh>
				</group>
			))}
		</group>
	);
}

export function Bookshelf() {
	return (
		<group position={[-3.6, 1.2, 1.8]}>
			<mesh>
				<boxGeometry args={[0.18, 2.4, 1.1]} />
				<meshStandardMaterial color={color.surface} roughness={1} metalness={0} flatShading />
			</mesh>
			{[-0.75, -0.15, 0.45, 1.05].map((y) => (
				<mesh key={y} position={[0.22, y, 0]}>
					<boxGeometry args={[0.64, 0.07, 1.08]} />
					<meshStandardMaterial color={color.border} roughness={1} metalness={0} flatShading />
				</mesh>
			))}
			{[
				{ x: -0.08, y: -0.42, z: -0.3, h: 0.48, w: 0.19, c: color.muted },
				{ x: -0.08, y: -0.42, z: -0.06, h: 0.38, w: 0.2, c: color.accent },
				{ x: -0.08, y: -0.42, z: 0.19, h: 0.51, w: 0.2, c: color.text },
				{ x: -0.08, y: 0.18, z: -0.27, h: 0.43, w: 0.2, c: color.text },
				{ x: -0.08, y: 0.18, z: -0.02, h: 0.51, w: 0.2, c: color.muted },
				{ x: -0.08, y: 0.18, z: 0.23, h: 0.37, w: 0.2, c: color.accent },
				{ x: -0.08, y: 0.78, z: -0.18, h: 0.5, w: 0.22, c: color.accent },
				{ x: -0.08, y: 0.78, z: 0.11, h: 0.43, w: 0.22, c: color.text },
			].map((book, index) => (
				<mesh key={index} position={[book.x + .48, book.y - .29 + book.h / 2, book.z]}>
					<boxGeometry args={[0.25, book.h, book.w]} />
					<meshStandardMaterial color={book.c} roughness={1} metalness={0} flatShading />
				</mesh>
			))}
		</group>
	);
}

export function RoomLighting() {
	return (
		<>
			<ambientLight color={color.text} intensity={2.1} />
			<directionalLight castShadow shadow-mapSize={[1024,1024]} shadow-bias={-.0004} shadow-normalBias={.018} shadow-camera-left={-7} shadow-camera-right={7} shadow-camera-top={7} shadow-camera-bottom={-7} color={color.text} intensity={2.4} position={[4, 8, 5]} />
			<pointLight color={color.accent} intensity={13} distance={4.6} decay={2} position={[-1.1, 1.5, -3.3]} />
			<pointLight color={color.screen} intensity={2.4} distance={4} decay={2} position={[0, 1.5, -3.3]} />
		</>
	);
}

export function StudioShell({ onFloorClick }: { onFloorClick?: (event: ThreeEvent<MouseEvent>) => void }) {
	return (
		<group>
			<mesh position={[0, -0.08, 0]} receiveShadow onClick={onFloorClick}>
				<boxGeometry args={[8, 0.16, 8]} />
				<meshStandardMaterial color={color.border} roughness={1} flatShading />
			</mesh>
			<mesh position={[0, 2, -4]}>
				<boxGeometry args={[8, 4, 0.16]} />
				<meshStandardMaterial color={color.surface} roughness={1} flatShading />
			</mesh>
			<mesh position={[-4, 2, 0.04]}>
				<boxGeometry args={[0.16, 4, 8.08]} />
				<meshStandardMaterial color={color.border} roughness={1} flatShading />
			</mesh>
		</group>
	);
}

export function Character({ groupRef }: { groupRef?: Ref<Group> }) {
	return (
		<group ref={groupRef} position={[1, 0, 1]}>
			<mesh castShadow position={[0, 0.45, 0]}>
				<capsuleGeometry args={[0.23, 0.44, 4, 8]} />
				<meshStandardMaterial color={color.accent} roughness={1} flatShading />
			</mesh>
			<mesh castShadow position={[0, 1.08, 0]}>
				<sphereGeometry args={[0.2, 12, 8]} />
				<meshStandardMaterial color={color.text} roughness={1} flatShading />
			</mesh>
		</group>
	);
}
