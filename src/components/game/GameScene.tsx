'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { FiBox, FiCamera, FiChevronDown, FiCircle, FiEye, FiGrid, FiLayers, FiPlay, FiSettings, FiSquare, FiSun, FiTriangle, FiZap } from 'react-icons/fi';

const sceneObjects = ['Scene Root', 'Main Camera', 'Player Ship', 'Energy Core', 'Key Light'];

export default function GameScene() {
	const canvasRef = useRef<HTMLCanvasElement>(null);
	const [selected, setSelected] = useState('Energy Core');
	const [wireframe, setWireframe] = useState(false);
	const [playing, setPlaying] = useState(false);
	const [rotation, setRotation] = useState('0.0°');
	const selectedRef = useRef('Energy Core');
	const wireframeRef = useRef(false);
	const playingRef = useRef(false);
	const dragRef = useRef<{ x: number; y: number } | null>(null);

	useEffect(() => { selectedRef.current = selected; }, [selected]);
	useEffect(() => { wireframeRef.current = wireframe; }, [wireframe]);
	useEffect(() => { playingRef.current = playing; }, [playing]);

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const scene = new THREE.Scene();
		const camera = new THREE.PerspectiveCamera(44, 1, 0.1, 100);
		camera.position.set(0, 1.5, 8.6);
		camera.lookAt(0, 0.1, 0);
		const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
		renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
		renderer.setClearColor(0x090f1b, 0);
		renderer.outputColorSpace = THREE.SRGBColorSpace;
		renderer.toneMapping = THREE.ACESFilmicToneMapping;
		renderer.toneMappingExposure = 1.12;

		scene.add(new THREE.AmbientLight(0xa9c7ff, 1.05));
		const keyLight = new THREE.PointLight(0x39e8ff, 35, 20);
		keyLight.position.set(-3, 3.5, 4);
		scene.add(keyLight);
		const rimLight = new THREE.PointLight(0x9146ff, 30, 18);
		rimLight.position.set(3, 0, -3);
		scene.add(rimLight);

		const grid = new THREE.GridHelper(15, 30, 0x1b9ab5, 0x19314a);
		grid.position.y = -1.7;
		const gridMats = Array.isArray(grid.material) ? grid.material : [grid.material];
		gridMats.forEach((material) => { material.transparent = true; material.opacity = 0.52; });
		scene.add(grid);

		const coreGroup = new THREE.Group();
		coreGroup.name = 'Energy Core';
		scene.add(coreGroup);
		const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.05, 1), new THREE.MeshStandardMaterial({ color: 0x36c3e3, emissive: 0x064d70, emissiveIntensity: 1.2, metalness: 0.7, roughness: 0.23, flatShading: true }));
		coreGroup.add(core);
		const coreWire = new THREE.Mesh(new THREE.IcosahedronGeometry(1.2, 1), new THREE.MeshBasicMaterial({ color: 0x9ff8ff, wireframe: true, transparent: true, opacity: 0.42 }));
		coreGroup.add(coreWire);
		const orbitA = new THREE.Mesh(new THREE.TorusGeometry(1.7, 0.012, 8, 90), new THREE.MeshBasicMaterial({ color: 0x55e9ff, transparent: true, opacity: 0.54 }));
		orbitA.rotation.x = Math.PI * 0.38;
		coreGroup.add(orbitA);
		const orbitB = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.009, 8, 90), new THREE.MeshBasicMaterial({ color: 0x9267ff, transparent: true, opacity: 0.5 }));
		orbitB.rotation.set(Math.PI * 0.68, 0.15, 0.45);
		coreGroup.add(orbitB);

		const ship = new THREE.Group();
		ship.name = 'Player Ship';
		const hull = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.58, 5), new THREE.MeshStandardMaterial({ color: 0xc7f8ff, emissive: 0x1488a8, emissiveIntensity: 1.0, metalness: 0.6, roughness: 0.22 }));
		hull.rotation.x = -Math.PI / 2;
		ship.add(hull);
		const wings = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.055, 0.14), new THREE.MeshStandardMaterial({ color: 0x8257e5, emissive: 0x391878, emissiveIntensity: 0.7, metalness: 0.5, roughness: 0.25 }));
		wings.position.z = 0.08;
		ship.add(wings);
		ship.position.set(2.45, -0.85, -0.1);
		scene.add(ship);

		const cameraMarker = new THREE.Mesh(new THREE.OctahedronGeometry(0.12, 0), new THREE.MeshBasicMaterial({ color: 0xff658d }));
		cameraMarker.name = 'Main Camera';
		cameraMarker.position.set(-2.6, 1.45, -0.9);
		scene.add(cameraMarker);
		const lightMarker = new THREE.Mesh(new THREE.SphereGeometry(0.095, 12, 8), new THREE.MeshBasicMaterial({ color: 0xffc568 }));
		lightMarker.name = 'Key Light';
		lightMarker.position.copy(keyLight.position);
		scene.add(lightMarker);

		const starsGeometry = new THREE.BufferGeometry();
		const starPositions = new Float32Array(150 * 3);
		for (let i = 0; i < 150; i += 1) {
			starPositions[i * 3] = (Math.random() - 0.5) * 17;
			starPositions[i * 3 + 1] = (Math.random() - 0.5) * 9;
			starPositions[i * 3 + 2] = -3 - Math.random() * 8;
		}
		starsGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
		const stars = new THREE.Points(starsGeometry, new THREE.PointsMaterial({ color: 0xc2e6ff, size: 0.022, transparent: true, opacity: 0.75 }));
		scene.add(stars);

		const selectable: THREE.Object3D[] = [coreGroup, ship, cameraMarker, lightMarker];
		const raycaster = new THREE.Raycaster();
		const pointer = new THREE.Vector2();
		const getHit = (event: PointerEvent) => {
			const bounds = canvas.getBoundingClientRect();
			pointer.x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
			pointer.y = -((event.clientY - bounds.top) / bounds.height) * 2 + 1;
			raycaster.setFromCamera(pointer, camera);
			return raycaster.intersectObjects(selectable, true)[0]?.object;
		};
		const onPointerDown = (event: PointerEvent) => {
			if ((event.target as HTMLElement).closest('[data-editor-ui]')) return;
			const hit = getHit(event);
			if (hit) {
				let node: THREE.Object3D | null = hit;
				while (node && !selectable.includes(node)) node = node.parent;
				if (node) setSelected(node.name);
				return;
			}
			dragRef.current = { x: event.clientX, y: event.clientY };
			canvas.setPointerCapture(event.pointerId);
		};
		const onPointerMove = (event: PointerEvent) => {
			if (dragRef.current) {
				const dx = event.clientX - dragRef.current.x;
				const dy = event.clientY - dragRef.current.y;
				coreGroup.rotation.y += dx * 0.007;
				coreGroup.rotation.x += dy * 0.005;
				dragRef.current = { x: event.clientX, y: event.clientY };
				setRotation(`${THREE.MathUtils.radToDeg(coreGroup.rotation.y).toFixed(1)}°`);
			} else {
				canvas.style.cursor = getHit(event) ? 'pointer' : 'grab';
			}
		};
		const onPointerUp = () => { dragRef.current = null; };
		canvas.addEventListener('pointerdown', onPointerDown);
		canvas.addEventListener('pointermove', onPointerMove);
		canvas.addEventListener('pointerup', onPointerUp);
		canvas.addEventListener('pointercancel', onPointerUp);

		let frame = 0;
		let animationFrame = 0;
		let appliedWireframe = false;
		const resizeObserver = new ResizeObserver(() => {
			const bounds = canvas.getBoundingClientRect();
			camera.aspect = Math.max(bounds.width, 1) / Math.max(bounds.height, 1);
			camera.updateProjectionMatrix();
			renderer.setSize(Math.max(bounds.width, 1), Math.max(bounds.height, 1), false);
			renderer.render(scene, camera);
		});
		resizeObserver.observe(canvas);
		const animate = () => {
			animationFrame = window.requestAnimationFrame(animate);
			if (appliedWireframe !== wireframeRef.current) {
				appliedWireframe = wireframeRef.current;
				scene.traverse((object) => {
					if (object instanceof THREE.Mesh && object !== coreWire) {
						const materials = Array.isArray(object.material) ? object.material : [object.material];
						materials.forEach((material) => {
							if ('wireframe' in material) (material as THREE.MeshStandardMaterial | THREE.MeshBasicMaterial).wireframe = appliedWireframe;
						});
					}
				});
			}
			if (playingRef.current) {
				frame += 0.01;
				coreGroup.rotation.y += 0.003;
				ship.position.y = -0.85 + Math.sin(frame * 1.5) * 0.12;
				stars.rotation.y = frame * 0.018;
			} else {
				const selectedObject = selectable.find((object) => object.name === selectedRef.current);
				if (selectedObject === coreGroup) coreGroup.scale.setScalar(1 + Math.sin(performance.now() * 0.0014) * 0.016);
			}
			coreWire.rotation.y = -coreGroup.rotation.y * 0.7;
			orbitA.rotation.z += playingRef.current ? 0.002 : 0;
			orbitB.rotation.y += playingRef.current ? 0.001 : 0;
			renderer.render(scene, camera);
		};
		animate();

		return () => {
			window.cancelAnimationFrame(animationFrame);
			resizeObserver.disconnect();
			canvas.removeEventListener('pointerdown', onPointerDown);
			canvas.removeEventListener('pointermove', onPointerMove);
			canvas.removeEventListener('pointerup', onPointerUp);
			canvas.removeEventListener('pointercancel', onPointerUp);
			scene.traverse((object) => {
				if (object instanceof THREE.Mesh || object instanceof THREE.Points) {
					object.geometry.dispose();
					const materials = Array.isArray(object.material) ? object.material : [object.material];
					materials.forEach((material) => material.dispose());
				}
			});
			renderer.dispose();
		};
	}, []);

	return (
		<div className="engine-editor absolute inset-0 select-none text-slate-300">
			<canvas ref={canvasRef} aria-label="Interactive Three.js editor viewport. Drag to orbit the scene and click objects to inspect them." className="engine-viewport absolute inset-0 h-full w-full touch-none" />
			<div className="engine-titlebar absolute inset-x-0 top-0 z-[3] flex h-9 items-center justify-between border-b border-white/10 bg-[#080d16]/90 px-3 font-mono text-[8px] uppercase tracking-[0.13em] backdrop-blur sm:h-10 sm:px-4 sm:text-[9px]" data-editor-ui>
				<span className="flex items-center gap-2 text-slate-300"><FiBox className="text-cyan-300" /><b>Rhesa Engine</b><span className="text-slate-600">/</span><span>Scene_01</span><FiChevronDown className="text-slate-600" /></span>
				<span className="hidden text-slate-600 sm:inline">Workspace: Development</span>
				<button type="button" onClick={() => setPlaying((value) => !value)} className={`engine-tool-button flex items-center gap-1.5 px-2.5 py-1 ${playing ? 'is-running' : ''}`} aria-label={playing ? 'Stop simulation' : 'Run simulation'}>{playing ? <FiSquare /> : <FiPlay />}{playing ? 'Stop' : 'Play'}</button>
			</div>
			<div className="engine-hierarchy absolute bottom-14 left-3 top-14 z-[3] hidden w-[112px] border border-white/10 bg-[#09101b]/90 backdrop-blur-md md:block lg:left-5 lg:w-[138px]" data-editor-ui>
				<div className="flex h-8 items-center gap-2 border-b border-white/10 px-2.5 font-mono text-[8px] uppercase tracking-[0.12em] text-slate-400"><FiLayers className="text-cyan-300" /> Hierarchy</div>
				<div className="p-1">
					{sceneObjects.map((item, index) => {
						const Icon = index === 0 ? FiChevronDown : index === 1 ? FiCamera : index === 2 ? FiTriangle : index === 3 ? FiCircle : FiSun;
						return <button key={item} type="button" onClick={() => setSelected(item)} className={`flex w-full items-center gap-1.5 truncate px-1.5 py-1.5 text-left font-mono text-[8px] transition ${selected === item ? 'bg-cyan-300/10 text-cyan-100' : 'text-slate-500 hover:bg-white/5 hover:text-slate-200'}`}><Icon className={selected === item ? 'shrink-0 text-cyan-300' : 'shrink-0'} />{item}</button>;
					})}
				</div>
				<div className="absolute bottom-2 left-2 right-2 border-t border-white/10 pt-2 font-mono text-[7px] leading-4 text-slate-600">5 objects<br />1 camera · 2 lights</div>
			</div>
			<div className="engine-inspector absolute bottom-14 right-3 top-14 z-[3] hidden w-[118px] border border-white/10 bg-[#09101b]/90 backdrop-blur-md lg:block xl:right-5 xl:w-[142px]" data-editor-ui>
				<div className="flex h-8 items-center gap-2 border-b border-white/10 px-2.5 font-mono text-[8px] uppercase tracking-[0.12em] text-slate-400"><FiSettings className="text-violet-300" /> Inspector</div>
				<div className="px-2.5 py-3">
					<p className="truncate font-mono text-[9px] text-white">{selected}</p>
					<p className="mt-1 font-mono text-[7px] uppercase tracking-wider text-slate-600">Transform</p>
					<div className="mt-2 space-y-1 font-mono text-[8px] text-slate-500"><div className="flex justify-between"><span>Position</span><span className="text-cyan-100">0.00</span></div><div className="flex justify-between"><span>Rotation</span><span className="text-cyan-100">{rotation}</span></div><div className="flex justify-between"><span>Scale</span><span className="text-cyan-100">1.00</span></div></div>
					<div className="mt-3 border-t border-white/10 pt-2"><p className="flex items-center gap-1 font-mono text-[7px] uppercase text-slate-500"><FiZap className="text-amber-300" /> Material</p><div className="mt-2 h-1 bg-slate-800"><div className="h-full w-2/3 bg-gradient-to-r from-cyan-400 to-violet-400" /></div></div>
				</div>
			</div>
			<div className="engine-toolbar absolute bottom-14 left-3 z-[3] flex items-center gap-1 border border-white/10 bg-[#09101b]/90 p-1 backdrop-blur sm:left-5" data-editor-ui>
				<button type="button" title="Toggle wireframe" aria-pressed={wireframe} onClick={() => setWireframe((value) => !value)} className={`engine-tool-button ${wireframe ? 'is-active' : ''}`}><FiGrid /> <span className="hidden sm:inline">Wireframe</span></button>
				<span className="mx-1 h-4 w-px bg-white/10" />
				<button type="button" title="Scene view" className="engine-tool-button is-active"><FiEye /> <span className="hidden sm:inline">Scene</span></button>
			</div>
			<div className="engine-statusbar absolute inset-x-0 bottom-0 z-[3] flex h-8 items-center justify-between border-t border-white/10 bg-[#080d16]/90 px-3 font-mono text-[7px] uppercase tracking-[0.09em] text-slate-600 backdrop-blur sm:px-4 sm:text-[8px]" data-editor-ui>
				<span className="flex items-center gap-1.5"><span className={`h-1.5 w-1.5 rounded-full ${playing ? 'animate-pulse bg-emerald-400' : 'bg-cyan-400'}`} />{playing ? 'Simulating' : 'Editor ready'}<span className="hidden sm:inline">· Perspective</span></span>
				<span className="flex items-center gap-2"><span className="text-cyan-300">X</span> <span className="text-rose-300">Y</span> <span className="text-violet-300">Z</span><span className="hidden sm:inline">· GPU viewport</span></span>
			</div>
			<div className="pointer-events-none absolute right-3 top-12 z-[2] border border-white/10 bg-[#080d16]/65 px-2 py-1.5 font-mono text-[7px] uppercase tracking-[0.1em] text-slate-500 backdrop-blur sm:right-5 sm:top-14">Drag to orbit <FiBox className="ml-1 inline text-cyan-400" /></div>
		</div>
	);
}
