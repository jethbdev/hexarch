<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import * as THREE from 'three';
	import { FBXLoader } from 'three/examples/jsm/loaders/FBXLoader.js';

	interface Props {
		modelUrl?: string;
		className?: string;
		pedestalGlowColor?: string;
		commanderId?: string;
		commanderCategory?: string;
		commanderName?: string;
	}

	let {
		modelUrl = '/models/commanders/vale/idle.fbx',
		className = '',
		pedestalGlowColor = '#38bdf8',
		commanderId = 'blitz',
		commanderCategory = 'mobility',
		commanderName = 'Vale'
	}: Props = $props();

	let containerEl: HTMLDivElement | null = $state(null);
	let canvasEl: HTMLCanvasElement | null = $state(null);
	let isLoading = $state(true);
	let loadProgress = $state(0);
	let loadError = $state<string | null>(null);

	let scene: THREE.Scene;
	let camera: THREE.PerspectiveCamera;
	let renderer: THREE.WebGLRenderer;
	let mixer: THREE.AnimationMixer | null = null;
	let clock: THREE.Clock;
	let animationFrameId: number;
	let modelGroup: THREE.Group | null = null;

	// Helper for drawing regular polygons in Canvas 2D
	function drawPolygon(ctx: CanvasRenderingContext2D, cx: number, cy: number, radius: number, sides: number, angleOffset = 0) {
		ctx.beginPath();
		for (let i = 0; i < sides; i++) {
			const a = (i * Math.PI * 2) / sides + angleOffset;
			const x = cx + Math.cos(a) * radius;
			const y = cy + Math.sin(a) * radius;
			if (i === 0) ctx.moveTo(x, y);
			else ctx.lineTo(x, y);
		}
		ctx.closePath();
	}

	function drawHex(ctx: CanvasRenderingContext2D, cx: number, cy: number, radius: number) {
		drawPolygon(ctx, cx, cy, radius, 6);
	}

	function drawCompassTicks(ctx: CanvasRenderingContext2D, cx: number, cy: number, count: number, r1: number, r2: number) {
		for (let i = 0; i < count; i++) {
			const a = (i * Math.PI * 2) / count;
			const startR = i % 2 === 0 ? r1 - 8 : r1;
			ctx.beginPath();
			ctx.moveTo(cx + Math.cos(a) * startR, cy + Math.sin(a) * startR);
			ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2);
			ctx.stroke();
		}
	}

	// Mouse interaction for subtle rotation / parallax
	let isDragging = false;
	let previousMouseX = 0;
	let targetRotationY = 0;
	let currentRotationY = 0;
	let targetRotationX = 0;
	let currentRotationX = 0;

	function handlePointerDown(e: PointerEvent) {
		isDragging = true;
		previousMouseX = e.clientX;
		if (containerEl) {
			containerEl.setPointerCapture(e.pointerId);
		}
	}

	function handlePointerMove(e: PointerEvent) {
		if (isDragging) {
			const deltaX = e.clientX - previousMouseX;
			previousMouseX = e.clientX;
			targetRotationY += deltaX * 0.008;
		} else if (containerEl) {
			const rect = containerEl.getBoundingClientRect();
			const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
			const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
			targetRotationX = -ny * 0.08;
		}
	}

	function handlePointerUp(e: PointerEvent) {
		isDragging = false;
		if (containerEl && containerEl.hasPointerCapture(e.pointerId)) {
			containerEl.releasePointerCapture(e.pointerId);
		}
	}

	function handlePointerLeave() {
		if (!isDragging) {
			targetRotationX = 0;
		}
	}

	onMount(() => {
		if (!containerEl || !canvasEl) return;

		// 1. Scene & Clock
		scene = new THREE.Scene();
		clock = new THREE.Clock();

		// 2. Camera Setup (Full character head-to-toe framing with generous headroom & pedestal)
		const width = containerEl.clientWidth || 600;
		const height = containerEl.clientHeight || 500;
		camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
		camera.position.set(0, 1.0, 3.25);
		camera.lookAt(0, 0.75, 0);

		// 3. WebGL Renderer
		renderer = new THREE.WebGLRenderer({
			canvas: canvasEl,
			alpha: true,
			antialias: true,
			powerPreference: 'high-performance'
		});
		renderer.setSize(width, height);
		renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
		renderer.outputColorSpace = THREE.SRGBColorSpace;
		renderer.toneMapping = THREE.ACESFilmicToneMapping;
		renderer.toneMappingExposure = 1.35;
		renderer.shadowMap.enabled = true;
		renderer.shadowMap.type = THREE.PCFSoftShadowMap;

		// 4. Studio Lighting Rig
		const glowColorObj = new THREE.Color(pedestalGlowColor);

		const ambientLight = new THREE.AmbientLight(0xdbeafe, 1.6);
		scene.add(ambientLight);

		const keyLight = new THREE.DirectionalLight(0xfff7ed, 3.2);
		keyLight.position.set(2, 3.5, 3);
		keyLight.castShadow = true;
		keyLight.shadow.mapSize.width = 1024;
		keyLight.shadow.mapSize.height = 1024;
		keyLight.shadow.bias = -0.001;
		scene.add(keyLight);

		// Symmetrical Commander Theme Rim Lights (Left & Right)
		const leftRim = new THREE.DirectionalLight(glowColorObj, 3.5);
		leftRim.position.set(-2.5, 2.5, -2);
		scene.add(leftRim);

		const rightRim = new THREE.DirectionalLight(glowColorObj, 3.5);
		rightRim.position.set(2.5, 2.5, -2);
		scene.add(rightRim);

		const floorSpot = new THREE.SpotLight(glowColorObj, 2.8, 5, Math.PI / 3, 0.5, 1);
		floorSpot.position.set(0, -0.1, 0);
		floorSpot.target.position.set(0, 0.8, 0);
		scene.add(floorSpot);
		scene.add(floorSpot.target);

		// 5. Commander-Specific 3D Platform Generation
		const pedestalGroup = new THREE.Group();

		// Segment count for base geometry (hex vs oct vs round)
		const isHeavy = ['rapid_response', 'fortress', 'siege'].includes(commanderId);
		const isScanner = ['recon'].includes(commanderId);
		const baseSegments = isScanner ? 32 : isHeavy ? 8 : 6;

		// Tier 1: Heavy Armor Outer Plinth
		const tier1Geo = new THREE.CylinderGeometry(1.08, 1.16, 0.04, baseSegments);
		const tier1Mat = new THREE.MeshStandardMaterial({
			color: 0x0a0f18,
			roughness: 0.45,
			metalness: 0.85
		});
		const tier1Mesh = new THREE.Mesh(tier1Geo, tier1Mat);
		tier1Mesh.position.y = 0.02;
		tier1Mesh.receiveShadow = true;
		pedestalGroup.add(tier1Mesh);

		const tier1EdgesGeo = new THREE.EdgesGeometry(tier1Geo);
		const tier1EdgesMat = new THREE.LineBasicMaterial({
			color: glowColorObj,
			transparent: true,
			opacity: 0.85
		});
		const tier1Edges = new THREE.LineSegments(tier1EdgesGeo, tier1EdgesMat);
		tier1Edges.position.y = 0.02;
		pedestalGroup.add(tier1Edges);

		// Tier 2: Raised Mid Deck Plinth
		const tier2Geo = new THREE.CylinderGeometry(0.96, 1.02, 0.035, baseSegments);
		const tier2Mat = new THREE.MeshStandardMaterial({
			color: 0x111927,
			roughness: 0.35,
			metalness: 0.75
		});
		const tier2Mesh = new THREE.Mesh(tier2Geo, tier2Mat);
		tier2Mesh.position.y = 0.055;
		tier2Mesh.receiveShadow = true;
		pedestalGroup.add(tier2Mesh);

		const tier2EdgesGeo = new THREE.EdgesGeometry(tier2Geo);
		const tier2EdgesMat = new THREE.LineBasicMaterial({
			color: new THREE.Color(0xfacc15),
			transparent: true,
			opacity: 0.9
		});
		const tier2Edges = new THREE.LineSegments(tier2EdgesGeo, tier2EdgesMat);
		tier2Edges.position.y = 0.055;
		pedestalGroup.add(tier2Edges);

		// Tier 3: Inner Standing Stage Deck
		const tier3Geo = new THREE.CylinderGeometry(0.86, 0.89, 0.02, baseSegments);
		const tier3Mat = new THREE.MeshStandardMaterial({
			color: 0x06090f,
			roughness: 0.2,
			metalness: 0.95
		});
		const tier3Mesh = new THREE.Mesh(tier3Geo, tier3Mat);
		tier3Mesh.position.y = 0.08;
		tier3Mesh.receiveShadow = true;
		pedestalGroup.add(tier3Mesh);

		// Corner Power Emitter Nodes
		const cornerPylons = new THREE.Group();
		const pylonCount = baseSegments === 32 ? 8 : baseSegments;
		for (let i = 0; i < pylonCount; i++) {
			const angle = (i * Math.PI * 2) / pylonCount;
			const radius = 1.04;
			const px = Math.cos(angle) * radius;
			const pz = Math.sin(angle) * radius;

			const pylonGeo = new THREE.BoxGeometry(0.09, 0.06, 0.07);
			const pylonMat = new THREE.MeshStandardMaterial({
				color: 0x1e293b,
				roughness: 0.3,
				metalness: 0.9
			});
			const pylonMesh = new THREE.Mesh(pylonGeo, pylonMat);
			pylonMesh.position.set(px, 0.045, pz);
			pylonMesh.rotation.y = -angle;
			cornerPylons.add(pylonMesh);

			const crystalGeo = new THREE.BoxGeometry(0.04, 0.075, 0.04);
			const crystalMat = new THREE.MeshBasicMaterial({
				color: glowColorObj
			});
			const crystalMesh = new THREE.Mesh(crystalGeo, crystalMat);
			crystalMesh.position.set(px, 0.05, pz);
			crystalMesh.rotation.y = -angle;
			cornerPylons.add(crystalMesh);
		}
		pedestalGroup.add(cornerPylons);

		// Commander-Specific Procedural Hologram Deck Canvas
		const deckCanvas = document.createElement('canvas');
		deckCanvas.width = 512;
		deckCanvas.height = 512;
		const dCtx = deckCanvas.getContext('2d');
		if (dCtx) {
			const cx = 256;
			const cy = 256;
			dCtx.clearRect(0, 0, 512, 512);

			// Radial ambient glow
			const radGlow = dCtx.createRadialGradient(cx, cy, 10, cx, cy, 240);
			radGlow.addColorStop(0, `${pedestalGlowColor}66`);
			radGlow.addColorStop(0.5, `${pedestalGlowColor}22`);
			radGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
			dCtx.fillStyle = radGlow;
			dCtx.beginPath();
			dCtx.arc(cx, cy, 240, 0, Math.PI * 2);
			dCtx.fill();

			// Commander-Specific Deck Hologram Graphics
			if (commanderId === 'blitz') {
				// Vale - Forward Speed Chevrons & Mach Arcs
				dCtx.strokeStyle = pedestalGlowColor;
				dCtx.lineWidth = 4;
				drawHex(dCtx, cx, cy, 230);
				dCtx.stroke();

				dCtx.strokeStyle = '#facc15';
				dCtx.lineWidth = 3.5;
				for (let k = -1; k <= 1; k++) {
					const offsetY = cy - k * 35;
					dCtx.beginPath();
					dCtx.moveTo(cx - 50, offsetY + 18);
					dCtx.lineTo(cx, offsetY - 18);
					dCtx.lineTo(cx + 50, offsetY + 18);
					dCtx.stroke();
				}

				dCtx.strokeStyle = 'rgba(56, 189, 248, 0.7)';
				dCtx.lineWidth = 2;
				dCtx.beginPath();
				dCtx.arc(cx, cy, 130, 0, Math.PI * 2);
				dCtx.stroke();
				drawCompassTicks(dCtx, cx, cy, 24, 215, 230);
			} else if (commanderId === 'rapid_response') {
				// Rurik - Ballistic Crosshair Reticle & Range Rings
				dCtx.strokeStyle = pedestalGlowColor;
				dCtx.lineWidth = 4;
				drawPolygon(dCtx, cx, cy, 230, 8);
				dCtx.stroke();

				dCtx.strokeStyle = '#facc15';
				dCtx.lineWidth = 2.5;
				dCtx.beginPath();
				dCtx.moveTo(cx - 210, cy);
				dCtx.lineTo(cx + 210, cy);
				dCtx.moveTo(cx, cy - 210);
				dCtx.lineTo(cx, cy + 210);
				dCtx.stroke();

				dCtx.strokeStyle = 'rgba(249, 115, 22, 0.75)';
				dCtx.lineWidth = 2;
				dCtx.beginPath();
				dCtx.arc(cx, cy, 75, 0, Math.PI * 2);
				dCtx.arc(cx, cy, 145, 0, Math.PI * 2);
				dCtx.stroke();

				dCtx.strokeStyle = '#facc15';
				dCtx.lineWidth = 3;
				[[-110, -110], [110, -110], [110, 110], [-110, 110]].forEach(([ox, oy]) => {
					dCtx.strokeRect(cx + ox - 10, cy + oy - 10, 20, 20);
				});
				drawCompassTicks(dCtx, cx, cy, 32, 215, 230);
			} else if (commanderId === 'fortress') {
				// Brann - Fortress Aegis Shield Crest
				dCtx.strokeStyle = pedestalGlowColor;
				dCtx.lineWidth = 4.5;
				drawPolygon(dCtx, cx, cy, 230, 8);
				dCtx.stroke();

				dCtx.strokeStyle = '#facc15';
				dCtx.lineWidth = 3;
				drawHex(dCtx, cx, cy, 120);
				dCtx.stroke();
				drawHex(dCtx, cx, cy, 60);
				dCtx.stroke();

				drawCompassTicks(dCtx, cx, cy, 16, 210, 230);
			} else if (commanderId === 'recon') {
				// Isolde - 360 Degree Scanner Radar Sweep
				dCtx.strokeStyle = pedestalGlowColor;
				dCtx.lineWidth = 3.5;
				dCtx.beginPath();
				dCtx.arc(cx, cy, 230, 0, Math.PI * 2);
				dCtx.stroke();

				dCtx.strokeStyle = 'rgba(6, 182, 212, 0.6)';
				dCtx.lineWidth = 1.5;
				dCtx.beginPath();
				dCtx.moveTo(cx - 220, cy);
				dCtx.lineTo(cx + 220, cy);
				dCtx.moveTo(cx, cy - 220);
				dCtx.lineTo(cx, cy + 220);
				dCtx.stroke();

				for (const r of [60, 110, 160, 200]) {
					dCtx.beginPath();
					dCtx.arc(cx, cy, r, 0, Math.PI * 2);
					dCtx.stroke();
				}
				drawCompassTicks(dCtx, cx, cy, 36, 215, 230);
			} else {
				// Standard Tactical Hexagon
				dCtx.strokeStyle = pedestalGlowColor;
				dCtx.lineWidth = 4;
				drawPolygon(dCtx, cx, cy, 230, baseSegments);
				dCtx.stroke();

				dCtx.strokeStyle = '#facc15';
				dCtx.lineWidth = 2.5;
				drawPolygon(dCtx, cx, cy, 150, baseSegments, Math.PI / baseSegments);
				dCtx.stroke();

				dCtx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
				dCtx.lineWidth = 2;
				dCtx.beginPath();
				dCtx.arc(cx, cy, 90, 0, Math.PI * 2);
				dCtx.stroke();
				drawCompassTicks(dCtx, cx, cy, 24, 215, 230);
			}
		}

		const deckTex = new THREE.CanvasTexture(deckCanvas);
		const deckOverlayGeo = new THREE.PlaneGeometry(1.72, 1.72);
		const deckOverlayMat = new THREE.MeshBasicMaterial({
			map: deckTex,
			transparent: true,
			opacity: 0.95,
			depthWrite: false
		});
		const deckOverlay = new THREE.Mesh(deckOverlayGeo, deckOverlayMat);
		deckOverlay.rotation.x = -Math.PI / 2;
		deckOverlay.position.y = 0.091;
		pedestalGroup.add(deckOverlay);

		// Floating Upward Cyber Particles
		const particleCount = 35;
		const particleGeo = new THREE.BufferGeometry();
		const particlePositions = new Float32Array(particleCount * 3);
		for (let i = 0; i < particleCount; i++) {
			const a = Math.random() * Math.PI * 2;
			const r = Math.sqrt(Math.random()) * 0.75;
			particlePositions[i * 3] = Math.cos(a) * r;
			particlePositions[i * 3 + 1] = 0.1 + Math.random() * 0.5;
			particlePositions[i * 3 + 2] = Math.sin(a) * r;
		}
		particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
		const particleMat = new THREE.PointsMaterial({
			color: glowColorObj,
			size: 0.02,
			transparent: true,
			opacity: 0.75,
			blending: THREE.AdditiveBlending
		});
		const particleSystem = new THREE.Points(particleGeo, particleMat);
		pedestalGroup.add(particleSystem);

		scene.add(pedestalGroup);

		// Shadow Catcher on top of the deck
		const shadowPlaneGeo = new THREE.PlaneGeometry(3, 3);
		const shadowPlaneMat = new THREE.ShadowMaterial({ opacity: 0.55 });
		const shadowPlane = new THREE.Mesh(shadowPlaneGeo, shadowPlaneMat);
		shadowPlane.rotation.x = -Math.PI / 2;
		shadowPlane.position.y = 0.092;
		shadowPlane.receiveShadow = true;
		scene.add(shadowPlane);

		// 6. Load FBX Model
		const loader = new FBXLoader();
		loader.load(
			modelUrl,
			(fbx) => {
				modelGroup = fbx;

				// Traverse and tune meshes/materials
				fbx.traverse((child) => {
					if ((child as THREE.Mesh).isMesh) {
						const mesh = child as THREE.Mesh;
						mesh.castShadow = true;
						mesh.receiveShadow = true;

						if (mesh.material) {
							const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
							mats.forEach((mat) => {
								if (mat instanceof THREE.MeshStandardMaterial || mat instanceof THREE.MeshPhongMaterial) {
									mat.side = THREE.DoubleSide;
									if ('roughness' in mat && mat.roughness !== undefined) {
										mat.roughness = Math.max(0.25, mat.roughness);
									}
								}
							});
						}
					}
				});

				// Target character height ~1.60 units (perfect hero proportions)
				const rawBox = new THREE.Box3().setFromObject(fbx);
				const rawSize = rawBox.getSize(new THREE.Vector3());
				const targetHeight = 1.60;
				const scaleFactor = rawSize.y > 0 ? targetHeight / rawSize.y : 0.01;
				fbx.scale.setScalar(scaleFactor);

				// Initialize Animation Mixer if animations exist
				if (fbx.animations && fbx.animations.length > 0) {
					mixer = new THREE.AnimationMixer(fbx);
					const idleAction = mixer.clipAction(fbx.animations[0]);
					idleAction.play();
					mixer.update(0.016);
				}

				// Position model directly standing on top of the deck at Y = 0.09
				fbx.position.set(0, 0.09, 0);

				scene.add(fbx);
				isLoading = false;
			},
			(xhr) => {
				if (xhr.total > 0) {
					loadProgress = Math.round((xhr.loaded / xhr.total) * 100);
				}
			},
			(err) => {
				console.error('Failed to load FBX model:', err);
				loadError = 'Failed to load holographic character asset.';
				isLoading = false;
			}
		);

		// 7. Resize Observer
		const resizeObserver = new ResizeObserver((entries) => {
			for (const entry of entries) {
				const { width: w, height: h } = entry.contentRect;
				if (w > 0 && h > 0 && renderer && camera) {
					camera.aspect = w / h;
					camera.updateProjectionMatrix();
					renderer.setSize(w, h);
				}
			}
		});
		resizeObserver.observe(containerEl);

		// 8. Render Loop
		function animate() {
			animationFrameId = requestAnimationFrame(animate);

			const delta = clock.getDelta();
			if (mixer) {
				mixer.update(delta);
			}

			// Floating upward cyber particles
			const pos = particleGeo.attributes.position.array as Float32Array;
			for (let i = 0; i < particleCount; i++) {
				pos[i * 3 + 1] += delta * 0.12;
				if (pos[i * 3 + 1] > 0.7) {
					pos[i * 3 + 1] = 0.1;
				}
			}
			particleGeo.attributes.position.needsUpdate = true;

			// Smooth damping for rotation
			currentRotationY += (targetRotationY - currentRotationY) * 0.08;
			currentRotationX += (targetRotationX - currentRotationX) * 0.08;

			if (modelGroup) {
				modelGroup.rotation.y = currentRotationY;
				modelGroup.rotation.x = currentRotationX;
			}

			renderer.render(scene, camera);
		}
		animate();

		return () => {
			resizeObserver.disconnect();
			cancelAnimationFrame(animationFrameId);
			if (renderer) {
				renderer.dispose();
			}
			if (scene) {
				scene.traverse((obj) => {
					if ((obj as THREE.Mesh).isMesh) {
						const mesh = obj as THREE.Mesh;
						mesh.geometry?.dispose();
						if (mesh.material) {
							if (Array.isArray(mesh.material)) {
								mesh.material.forEach((m) => m.dispose());
							} else {
								mesh.material.dispose();
							}
						}
					}
				});
			}
		};
	});
</script>

<!-- 3D Hero Viewer Container -->
<div
	bind:this={containerEl}
	class="hero-viewer-root {className}"
	onpointerdown={handlePointerDown}
	onpointermove={handlePointerMove}
	onpointerup={handlePointerUp}
	onpointerleave={handlePointerLeave}
	role="region"
	aria-label="3D Hero Holographic Preview"
>
	<!-- Three.js Canvas -->
	<canvas bind:this={canvasEl} class="hero-canvas"></canvas>

	<!-- Hologram Grid & Scanline FX -->
	<div class="hologram-scanlines" style="--glow: {pedestalGlowColor}"></div>

	<!-- Loading State Overlay -->
	{#if isLoading}
		<div class="hologram-loader-overlay">
			<div class="loader-spinner"></div>
			<div class="loader-telemetry">
				<span class="loader-tag">// HOLOGRAPHIC PROJECTION</span>
				<span class="loader-status">INITIALIZING SYNAPSE RIG • {loadProgress}%</span>
			</div>
			<div class="loader-track">
				<div class="loader-fill" style="width: {loadProgress}%;"></div>
			</div>
		</div>
	{:else if loadError}
		<div class="hologram-error-overlay">
			<span class="error-tag">// TELEMETRY ERROR</span>
			<span class="error-msg">{loadError}</span>
		</div>
	{/if}

	<!-- Interactive Hint Decal -->
	{#if !isLoading && !loadError}
		<div class="interaction-hint">
			<span class="hint-glyph">⟲</span>
			<span class="hint-text">DRAG TO ROTATE COMMANDER</span>
		</div>
	{/if}
</div>

<style>
	.hero-viewer-root {
		position: relative;
		width: 100%;
		height: 100%;
		min-height: 480px;
		display: flex;
		align-items: center;
		justify-content: center;
		cursor: grab;
		touch-action: none;
		user-select: none;
		overflow: visible;
	}

	.hero-viewer-root:active {
		cursor: grabbing;
	}

	.hero-canvas {
		position: absolute;
		inset: 0;
		width: 100% !important;
		height: 100% !important;
		display: block;
		z-index: 10;
		pointer-events: none;
	}

	/* Holographic Scanlines & Subtle Ambience */
	.hologram-scanlines {
		position: absolute;
		inset: 0;
		pointer-events: none;
		z-index: 12;
		background: linear-gradient(
			to bottom,
			rgba(255, 255, 255, 0) 50%,
			rgba(0, 0, 0, 0.08) 51%
		);
		background-size: 100% 4px;
		opacity: 0.4;
	}

	/* Loader Overlay */
	.hologram-loader-overlay {
		position: absolute;
		z-index: 20;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 12px;
		background: rgba(12, 16, 23, 0.85);
		backdrop-filter: blur(8px);
		padding: 20px 28px;
		border: 1px solid #1e293b;
		box-shadow: 0 8px 32px rgba(0, 0, 0, 0.6);
	}

	.loader-spinner {
		width: 36px;
		height: 36px;
		border: 2.5px solid #1e293b;
		border-top-color: #38bdf8;
		border-right-color: #38bdf8;
		border-radius: 50%;
		animation: spin 0.8s linear infinite;
	}

	@keyframes spin {
		to {
			transform: rotate(360deg);
		}
	}

	.loader-telemetry {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 2px;
	}

	.loader-tag {
		font-family: var(--f-mono);
		font-size: 9px;
		font-weight: 700;
		color: #38bdf8;
		letter-spacing: 1.5px;
	}

	.loader-status {
		font-family: var(--f-hud);
		font-weight: 800;
		font-size: 12px;
		color: #ffffff;
		letter-spacing: 0.05em;
	}

	.loader-track {
		width: 180px;
		height: 4px;
		background: #0f172a;
		border: 1px solid #334155;
		overflow: hidden;
	}

	.loader-fill {
		height: 100%;
		background: linear-gradient(90deg, #38bdf8, #3b82f6);
		transition: width 0.2s ease;
	}

	.hologram-error-overlay {
		position: absolute;
		z-index: 20;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 4px;
		background: rgba(69, 10, 10, 0.8);
		border: 1px solid #dc2626;
		padding: 14px 20px;
	}

	.error-tag {
		font-family: var(--f-mono);
		font-size: 9px;
		font-weight: 700;
		color: #fca5a5;
		letter-spacing: 1px;
	}

	.error-msg {
		font-family: var(--f-hud);
		font-weight: 700;
		font-size: 12px;
		color: #ffffff;
	}

	/* Interactive Hint */
	.interaction-hint {
		position: absolute;
		bottom: 12px;
		z-index: 15;
		display: flex;
		align-items: center;
		gap: 6px;
		padding: 4px 12px;
		background: rgba(15, 23, 42, 0.6);
		border: 1px solid rgba(56, 189, 248, 0.2);
		backdrop-filter: blur(4px);
		pointer-events: none;
		opacity: 0.7;
		transition: opacity 0.2s ease;
	}

	.hint-glyph {
		font-size: 12px;
		color: #38bdf8;
	}

	.hint-text {
		font-family: var(--f-mono);
		font-size: 9px;
		font-weight: 700;
		letter-spacing: 1px;
		color: #94a3b8;
	}
</style>
