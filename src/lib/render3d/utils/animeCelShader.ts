import * as THREE from 'three';

export interface AnimeCelMaterialParams {
  color: string | number | THREE.Color;
  emissive?: string | number | THREE.Color;
  emissiveIntensity?: number;
  roughness?: number;
  metalness?: number;
  stepped?: boolean;
  map?: THREE.Texture | null;
  normalMap?: THREE.Texture | null;
  normalScale?: THREE.Vector2;
  roughnessMap?: THREE.Texture | null;
  rimColor?: string | number | THREE.Color;
  rimStrength?: number;
  rimPower?: number;
}

/**
 * Creates a Matte Anime Cel-Shaded Material with soft-gradient diffuse ramps,
 * cool-tinted anime shadows, procedural texture maps, and non-glossy satin finish.
 */
export function createAnimeCelMaterial(params: AnimeCelMaterialParams): THREE.MeshStandardMaterial {
  const material = new THREE.MeshStandardMaterial({
    color: new THREE.Color(params.color),
    emissive: new THREE.Color(params.emissive ?? 0x000000),
    emissiveIntensity: params.emissiveIntensity ?? 1.0,
    roughness: params.roughness ?? 0.65, // Matte non-glossy finish
    metalness: params.metalness ?? 0.05,
    map: params.map ?? null,
    normalMap: params.normalMap ?? null,
    normalScale: params.normalScale ?? new THREE.Vector2(0.5, 0.5),
    roughnessMap: params.roughnessMap ?? null,
  });

  if (params.stepped !== false) {
    const rimCol = new THREE.Color(params.rimColor ?? 0xdbeafe);
    const rimPwr = params.rimPower ?? 3.5;
    const rimStr = params.rimStrength ?? 0.45;

    material.onBeforeCompile = (shader) => {
      material.userData.shader = shader;

      shader.uniforms.uRimColor = { value: rimCol };
      shader.uniforms.uRimPower = { value: rimPwr };
      shader.uniforms.uRimStrength = { value: rimStr };

      shader.fragmentShader = `
        uniform vec3 uRimColor;
        uniform float uRimPower;
        uniform float uRimStrength;
      ` + shader.fragmentShader;

      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <dithering_fragment>',
        `
        // 1. Smooth 3-Band Matte Anime Color Quantizer with Cool Shadow Tint
        float lum = dot(gl_FragColor.rgb, vec3(0.299, 0.587, 0.114));
        float stepBand = smoothstep(0.16, 0.28, lum) * 0.35 + smoothstep(0.46, 0.58, lum) * 0.38 + 0.27;
        
        // Cool periwinkle tint in shadows for clean matte anime illustration look (no muddy black)
        vec3 coolShadowTint = vec3(0.85, 0.90, 1.02);
        gl_FragColor.rgb = gl_FragColor.rgb * mix(coolShadowTint, vec3(1.0), smoothstep(0.2, 0.6, lum)) * stepBand;

        // 2. Subtle Silhouette Rim Light (Soft outline separation)
        #ifdef USE_NORMAL
          float fresnel = pow(1.0 - clamp(dot(normalize(vNormal), normalize(vViewPosition)), 0.0, 1.0), uRimPower);
          gl_FragColor.rgb += uRimColor * (fresnel * uRimStrength * 0.3);
        #endif

        #include <dithering_fragment>
        `
      );
    };
    material.customProgramCacheKey = () => 'anime-cel-matte-v2';
  }

  return material;
}

/**
 * Creates an inverted-hull black outline mesh for crisp anime contour linework.
 */
export function createOutlineMesh(
  geometry: THREE.BufferGeometry,
  thickness = 0.025,
  color = 0x050811
): THREE.Mesh {
  const outlineMaterial = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    uniforms: {
      uThickness: { value: thickness },
      uColor: { value: new THREE.Color(color) },
    },
    vertexShader: `
      uniform float uThickness;
      void main() {
        vec3 normalWorld = normalize(mat3(modelMatrix) * normal);
        vec3 displaced = position + normal * uThickness;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(displaced, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      void main() {
        gl_FragColor = vec4(uColor, 1.0);
      }
    `,
    depthWrite: true,
  });

  return new THREE.Mesh(geometry, outlineMaterial);
}
