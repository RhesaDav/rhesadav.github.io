import { Vector3 } from 'three';

type Point = readonly [number, number];
type Footprint = readonly [number, number, number, number];

// Include clearance for the character around the desk, chair, and bookshelf.
const furniture: Footprint[] = [
	[-1.65, 1.65, -4, -2.35],
	[-0.59, 0.59, -2.68, -1.5],
	[-4, -2.85, 0.96, 2.64],
];

const waypoints: Point[] = [
	[-1.75, -2.24], [1.75, -2.24],
	[-0.69, -1.4], [0.69, -1.4],
	[-2.75, 0.86], [-2.75, 2.74],
];

function segmentHitsFurniture(from: Point, to: Point, box: Footprint) {
	let enter = 0;
	let exit = 1;
	for (const axis of [0, 1] as const) {
		const min = box[axis * 2];
		const max = box[axis * 2 + 1];
		const movement = to[axis] - from[axis];
		if (movement === 0) {
			if (from[axis] < min || from[axis] > max) return false;
			continue;
		}
		const first = (min - from[axis]) / movement;
		const last = (max - from[axis]) / movement;
		enter = Math.max(enter, Math.min(first, last));
		exit = Math.min(exit, Math.max(first, last));
		if (enter > exit) return false;
	}
	return true;
}

export function routeAcrossRoom(start: Vector3, destination: Vector3): Vector3[] | undefined {
	const nodes: Point[] = [
		[start.x, start.z],
		[Math.max(-3.7, Math.min(3.7, destination.x)), Math.max(-3.7, Math.min(3.7, destination.z))],
		...waypoints,
	];
	const distance = nodes.map(() => Infinity);
	const previous = nodes.map(() => -1);
	const remaining = new Set(nodes.keys());
	distance[0] = 0;

	while (remaining.size) {
		const current = [...remaining].reduce((best, index) => distance[index] < distance[best] ? index : best);
		if (!Number.isFinite(distance[current])) return;
		if (current === 1) {
			const route: Vector3[] = [];
			for (let index = current; index !== 0; index = previous[index]) {
				const [x, z] = nodes[index];
				route.unshift(new Vector3(x, 0, z));
			}
			return route;
		}
		remaining.delete(current);
		for (const next of remaining) {
			const from = nodes[current];
			const to = nodes[next];
			if (furniture.some((box) => segmentHitsFurniture(from, to, box))) continue;
			const candidate = distance[current] + Math.hypot(to[0] - from[0], to[1] - from[1]);
			if (candidate < distance[next]) {
				distance[next] = candidate;
				previous[next] = current;
			}
		}
	}
}
