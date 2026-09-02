import * as THREE from 'three';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';

export function exportToGLTF(object: THREE.Object3D, fileName = 'model', binary = true): Promise<void> {
  return new Promise((resolve, reject) => {
    const exporter = new GLTFExporter();
    exporter.parse(
      object,
      (gltf) => {
        if (binary) {
          const blob = new Blob([gltf as ArrayBuffer], { type: 'application/octet-stream' });
          downloadBlob(blob, `${fileName}.glb`);
        } else {
          const output = JSON.stringify(gltf, null, 2);
          const blob = new Blob([output], { type: 'application/json' });
          downloadBlob(blob, `${fileName}.gltf`);
        }
        resolve();
      },
      (error) => {
        console.error('Error exporting GLTF:', error);
        reject(error);
      },
      { binary }
    );
  });
}

export function captureCanvasScreenshot(
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.Camera,
  fileName = 'screenshot.png'
): void {
  renderer.render(scene, camera);
  const dataURL = renderer.domElement.toDataURL('image/png');
  const link = document.createElement('a');
  link.download = fileName;
  link.href = dataURL;
  link.click();
}

function downloadBlob(blob: Blob, fileName: string) {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(link.href);
}
