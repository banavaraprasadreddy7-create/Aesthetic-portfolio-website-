import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { FontLoader } from 'three/addons/loaders/FontLoader.js';
import { TextGeometry } from 'three/addons/geometries/TextGeometry.js';
import { dissolve } from './geometry';
import fontSource from './name-font.json';

const font = new FontLoader().parse(fontSource);

export function useNameGeometry() {
  const name = useMemo(() => {
    const progress = { value: 1.04 };
    const silver = new THREE.MeshStandardMaterial({
      color: '#ece9ff', metalness: 0.64, roughness: 0.29, envMapIntensity: 1.2,
      emissive: '#a492d1', emissiveIntensity: 0.19,
    });
    const bevel = new THREE.MeshStandardMaterial({
      color: '#a097c4', metalness: 0.85, roughness: 0.25, envMapIntensity: 1.34,
      emissive: '#5f2aa0', emissiveIntensity: 0.24,
    });
    dissolve(silver, progress);
    dissolve(bevel, progress);
    const lines = [
      { text: 'BANA VARA', width: 3.26, height: 0.54, y: 0.39 },
      { text: 'PRASAD REDDY', width: 4.48, height: 0.65, y: -0.37 },
    ].map(({ text, width, height, y }) => {
      const geometry = new TextGeometry(text, {
        font, size: 1, depth: 0.23, curveSegments: 6, bevelEnabled: true,
        bevelSize: 0.025, bevelThickness: 0.036, bevelSegments: 3,
      });
      geometry.computeBoundingBox();
      const size = geometry.boundingBox!.getSize(new THREE.Vector3());
      geometry.center().scale(width / size.x, height / size.y, 0.92);
      const mesh = new THREE.Mesh(geometry, [silver, bevel]);
      mesh.name = text;
      mesh.position.y = y;
      mesh.updateMatrixWorld(true);
      return mesh;
    });
    function dispose() {
      lines.forEach(({ geometry }) => geometry.dispose());
      silver.dispose();
      bevel.dispose();
    }
    return { lines, progress, dispose };
  }, []);

  useEffect(() => name.dispose, [name]);
  return name;
}
