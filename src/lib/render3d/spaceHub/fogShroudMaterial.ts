import * as THREE from "three";

export interface FogShroudUniforms {
	uVisibilityMap: { value: THREE.Texture | null };
	uTime: { value: number };
	uFogColor: { value: THREE.Color };
	uExploredColor: { value: THREE.Color };
	uGridBounds: { value: THREE.Vector4 }; // [minX, minZ, width, depth]
	uEnabled: { value: boolean };
}

const vertexShader = `
varying vec2 vUv;
varying vec3 vWorldPosition;

void main() {
	vUv = uv;
	vec4 worldPosition = modelMatrix * vec4(position, 1.0);
	vWorldPosition = worldPosition.xyz;
	gl_Position = projectionMatrix * viewMatrix * worldPosition;
}
`;

const fragmentShader = `
uniform sampler2D uVisibilityMap;
uniform float uTime;
uniform vec3 uFogColor;
uniform vec3 uExploredColor;
uniform vec4 uGridBounds; // [minX, minZ, width, depth]
uniform bool uEnabled;

varying vec2 vUv;
varying vec3 vWorldPosition;

// 2D Simplex / Perlin Noise helpers
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec3 permute(vec3 x) { return mod289(((x*34.0)+1.0)*x); }

float snoise(vec2 v) {
	const vec4 C = vec4(0.211324865405187,
	                    0.366025403784439,
	                   -0.577350269189626,
	                    0.024390243902439);
	vec2 i  = floor(v + dot(v, C.yy) );
	vec2 x0 = v -   i + dot(i, C.xx);
	vec2 i1;
	i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
	vec4 x12 = x0.xyxy + C.xxzz;
	x12.xy -= i1;
	i = mod289(i);
	vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 ))
		+ i.x + vec3(0.0, i1.x, 1.0 ));
	vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
	m = m*m ;
	m = m*m ;
	vec3 x = 2.0 * fract(p * C.www) - 1.0;
	vec3 h = abs(x) - 0.5;
	vec3 ox = floor(x + 0.5);
	vec3 a0 = x - ox;
	m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
	vec3 g;
	g.x  = a0.x  * x0.x  + h.x  * x0.y;
	g.yz = a0.yz * x12.xz + h.yz * x12.yw;
	return 130.0 * dot(m, g);
}

// Fractal Brownian Motion (2 octaves for fast GPU evaluation)
float fbm(vec2 p) {
	float total = 0.0;
	total += 0.65 * snoise(p);
	total += 0.35 * snoise(p * 2.1 + vec2(1.7, 3.2));
	return total * 0.5 + 0.5;
}

void main() {
	if (!uEnabled) {
		discard;
	}

	// Map world position to grid normalized UV [0.0, 1.0]
	vec2 gridUv = (vWorldPosition.xz - uGridBounds.xy) / uGridBounds.zw;
	
	// Clamp boundary
	if (gridUv.x < 0.0 || gridUv.x > 1.0 || gridUv.y < 0.0 || gridUv.y > 1.0) {
		discard;
	}

	// Invert Y coordinate to match WebGL canvas texture coordinate space
	vec2 sampleUv = vec2(gridUv.x, 1.0 - gridUv.y);

	// Multi-tap smooth sampling for organic edge dissolution
	float visCenter = texture2D(uVisibilityMap, sampleUv).r;
	
	// If hex is fully visible in active vision (vis >= 0.95), fog is completely clear
	if (visCenter >= 0.96) {
		discard;
	}

	// Drifting cosmic nebula noise coordinates
	vec2 noiseCoord1 = vWorldPosition.xz * 0.18 + vec2(uTime * 0.015, uTime * 0.008);
	vec2 noiseCoord2 = vWorldPosition.xz * 0.32 - vec2(uTime * 0.012, uTime * 0.018);
	
	float n1 = fbm(noiseCoord1);
	float n2 = fbm(noiseCoord2);
	float cosmicNoise = mix(n1, n2, 0.5);

	// Distort UV by noise for organic smoke boundary
	vec2 distortedUv = sampleUv + (vec2(n1, n2) - 0.5) * 0.035;
	float vis = texture2D(uVisibilityMap, clamp(distortedUv, 0.0, 1.0)).r;

	// Visibility tiers:
	// vis ~ 1.0 => Active Vision (Clear)
	// vis ~ 0.5 => Explored / Gray Fog (Light desaturation veil)
	// vis ~ 0.0 => Unexplored / Black Fog (Dense void shroud)

	// Calculate fog opacity
	float unexploredFactor = 1.0 - smoothstep(0.0, 0.48, vis);
	float exploredFactor = smoothstep(0.08, 0.50, vis) * (1.0 - smoothstep(0.50, 0.92, vis));

	float opacity = 0.0;
	vec3 finalColor = uFogColor;

	if (unexploredFactor > 0.01) {
		// Dense cosmic black fog over unexplored hexes
		float cloudDensity = smoothstep(0.2, 0.8, cosmicNoise);
		opacity += unexploredFactor * mix(0.92, 0.98, cloudDensity);
		
		// Subtle cosmic purple/cyan rim on clouds
		vec3 rimGlow = vec3(0.08, 0.14, 0.22) * pow(cosmicNoise, 2.0);
		finalColor = mix(uFogColor, uFogColor + rimGlow, 0.4);
	}
	
	if (exploredFactor > 0.01) {
		// Light holographic veil over explored gray hexes
		float scanline = sin(vWorldPosition.z * 18.0 + uTime * 2.0) * 0.06;
		opacity += exploredFactor * (0.24 + scanline);
		finalColor = mix(finalColor, uExploredColor, 0.7);
	}

	if (opacity <= 0.01) {
		discard;
	}

	gl_FragColor = vec4(finalColor, clamp(opacity, 0.0, 0.98));
}
`;

export function createFogShroudMaterial(gridBounds: {
	minX: number;
	minZ: number;
	width: number;
	depth: number;
}): THREE.ShaderMaterial {
	const uniforms: FogShroudUniforms = {
		uVisibilityMap: { value: null },
		uTime: { value: 0 },
		uFogColor: { value: new THREE.Color("#050811") },
		uExploredColor: { value: new THREE.Color("#0e1726") },
		uGridBounds: {
			value: new THREE.Vector4(
				gridBounds.minX,
				gridBounds.minZ,
				gridBounds.width,
				gridBounds.depth
			)
		},
		uEnabled: { value: true }
	};

	return new THREE.ShaderMaterial({
		uniforms,
		vertexShader,
		fragmentShader,
		transparent: true,
		depthWrite: false,
		depthTest: true,
		side: THREE.DoubleSide
	});
}
