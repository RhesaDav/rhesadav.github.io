'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function GameScene() {
	const canvasRef = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;

		const scene = new THREE.Scene();
		const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 80);
		camera.position.set(0, 1.25, 9.5);
		camera.lookAt(0, 0, 0);

		const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
		renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7));
		renderer.setClearColor(0x080d1b, 0);
		renderer.outputColorSpace = THREE.SRGBColorSpace;
		renderer.toneMapping = THREE.ACESFilmicToneMapping;
		renderer.toneMappingExposure = 1.15;

		scene.add(new THREE.AmbientLight(0x9abaff, 1.15));
		const keyLight = new THREE.PointLight(0x39e8ff, 32, 18);
		keyLight.position.set(-3, 3, 4);
		scene.add(keyLight);
		const rimLight = new THREE.PointLight(0x9146ff, 24, 16);
		rimLight.position.set(3, -1, -3);
		scene.add(rimLight);

		const coreGroup = new THREE.Group();
		scene.add(coreGroup);
		const coreGeometry = new THREE.IcosahedronGeometry(1.28, 1);
		const coreMaterial = new THREE.MeshStandardMaterial({
			color: 0x5cecff,
			emissive: 0x087a9d,
			emissiveIntensity: 1.15,
			metalness: 0.72,
			roughness: 0.22,
			flatShading: true,
		});
		const core = new THREE.Mesh(coreGeometry, coreMaterial);
		coreGroup.add(core);

		const shellGeometry = new THREE.IcosahedronGeometry(1.43, 1);
		const shellMaterial = new THREE.MeshBasicMaterial({ color: 0x9ff8ff, wireframe: true, transparent: true, opacity: 0.34 });
		const shell = new THREE.Mesh(shellGeometry, shellMaterial);
		coreGroup.add(shell);

		const orbitGroup = new THREE.Group();
		scene.add(orbitGroup);
		const orbitMaterial = new THREE.MeshBasicMaterial({ color: 0x55e9ff, transparent: true, opacity: 0.38 });
		const orbit = new THREE.Mesh(new THREE.TorusGeometry(2.12, 0.014, 8, 96), orbitMaterial);
		orbit.rotation.x = Math.PI * 0.36;
		orbitGroup.add(orbit);
		const orbitTwo = new THREE.Mesh(
			new THREE.TorusGeometry(2.65, 0.009, 8, 96),
			new THREE.MeshBasicMaterial({ color: 0x9267ff, transparent: true, opacity: 0.38 })
		);
		orbitTwo.rotation.set(Math.PI * 0.68, 0.2, 0.35);
		orbitGroup.add(orbitTwo);

		const satelliteMaterial = new THREE.MeshStandardMaterial({ color: 0xc5a7ff, emissive: 0x5822d2, emissiveIntensity: 1.4, metalness: 0.5, roughness: 0.25 });
		const satellite = new THREE.Mesh(new THREE.OctahedronGeometry(0.18, 0), satelliteMaterial);
		satellite.position.set(2.12, 0, 0);
		orbitGroup.add(satellite);

		const grid = new THREE.GridHelper(18, 34, 0x29657e, 0x1b2b46);
		grid.position.y = -2.1;
		const gridMaterial = grid.material as THREE.Material;
		gridMaterial.transparent = true;
		gridMaterial.opacity = 0.5;
		scene.add(grid);

		const starCount = 160;
		const starPositions = new Float32Array(starCount * 3);
		for (let i = 0; i < starCount; i += 1) {
			starPositions[i * 3] = (Math.random() - 0.5) * 15;
			starPositions[i * 3 + 1] = (Math.random() - 0.5) * 9;
			starPositions[i * 3 + 2] = -2 - Math.random() * 9;
		}
		const starGeometry = new THREE.BufferGeometry();
		starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
		const stars = new THREE.Points(starGeometry, new THREE.PointsMaterial({ color: 0xb5dfff, size: 0.025, transparent: true, opacity: 0.72 }));
		scene.add(stars);

		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const pointer = { x: 0, y: 0 };
		const target = { x: 0, y: 0 };
		let frame = 0;
		let animationFrame = 0;
		let width = 0;
		let height = 0;

		const resize = () => {
			const bounds = canvas.getBoundingClientRect();
			width = Math.max(bounds.width, 1);
			height = Math.max(bounds.height, 1);
			camera.aspect = width / height;
			camera.position.z = width < 600 ? 11.5 : 9.5;
			camera.updateProjectionMatrix();
			renderer.setSize(width, height, false);
			renderer.render(scene, camera);
		};

		const onPointerMove = (event: PointerEvent) => {
			const bounds = canvas.getBoundingClientRect();
			target.x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
			target.y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
		};

		const animate = () => {
			animationFrame = window.requestAnimationFrame(animate);
			if (!reducedMotion) {
				frame += 0.008;
				coreGroup.rotation.y = frame * 0.48;
				coreGroup.rotation.x = Math.sin(frame * 0.7) * 0.12;
				orbitGroup.rotation.y = frame * 0.34;
				stars.rotation.y = frame * 0.025;
				core.scale.setScalar(1 + Math.sin(frame * 1.8) * 0.025);
				pointer.x += (target.x - pointer.x) * 0.035;
				pointer.y += (target.y - pointer.y) * 0.035;
				camera.position.x = pointer.x * 0.34;
				camera.position.y = 1.25 - pointer.y * 0.2;
				camera.lookAt(0, 0, 0);
			}
			renderer.render(scene, camera);
		};

		const resizeObserver = new ResizeObserver(resize);
		resizeObserver.observe(canvas);
		window.addEventListener('pointermove', onPointerMove, { passive: true });
		resize();
		animate();

		return () => {
			window.cancelAnimationFrame(animationFrame);
			resizeObserver.disconnect();
			window.removeEventListener('pointermove', onPointerMove);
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

	return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />;
}
