import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { dissolve } from './geometry';
import { introCues } from './introCues';
import { legacyImagesForReplay, type LegacyImage } from './legacyMedia';

const FRONT_DEPTH = 0.28;
const LETTER_STEP = 1.78;
const CELL_LIMIT = 2048;
const memoryStarts = [0.12, 1.12, 2.16, 3.19];

const outlines = {
  V: [
    [-0.82, 0.91], [-0.4, 0.91], [0, -0.38], [0.4, 0.91], [0.82, 0.91],
    [0.25, -0.79], [0.13, -0.94], [-0.24, -0.94],
  ],
  A: [
    [-0.82, -0.94], [-0.31, 0.77], [-0.18, 0.94], [0.29, 0.94],
    [0.82, -0.94], [0.39, -0.94], [0.26, -0.53], [-0.28, -0.53], [-0.41, -0.94],
  ],
  R: [
    [-0.78, -0.94], [-0.78, 0.94], [0.44, 0.94], [0.73, 0.73],
    [0.73, 0.27], [0.56, 0.07], [0.26, 0.01], [0.84, -0.94],
    [0.37, -0.94], [-0.17, -0.08], [-0.37, -0.08], [-0.37, -0.94],
  ],
} as const;

const counters = {
  A: [[-0.17, -0.13], [0.012, 0.49], [0.17, -0.13]],
  R: [[-0.37, 0.25], [-0.37, 0.61], [0.24, 0.61], [0.34, 0.52], [0.34, 0.36], [0.24, 0.25]],
} as const;

function drawPath(path: THREE.Path, points: readonly (readonly [number, number])[]) {
  path.moveTo(...points[0]);
  for (const [x, y] of points.slice(1)) path.lineTo(x, y);
  path.closePath();
}

function extrude(letter: keyof typeof outlines) {
  const shape = new THREE.Shape();
  drawPath(shape, outlines[letter]);
  if (letter !== 'V') {
    const hole = new THREE.Path();
    drawPath(hole, counters[letter]);
    shape.holes.push(hole);
  }
  return new THREE.ExtrudeGeometry(shape, {
    depth: FRONT_DEPTH * 2,
    bevelEnabled: true,
    bevelThickness: 0.068,
    bevelSize: 0.055,
    bevelSegments: 3,
    steps: 1,
  }).translate(0, 0, -FRONT_DEPTH);
}

function createAtlas(compact: boolean, memories: readonly LegacyImage[]) {
  const count = memories.length;
  const columns = Math.ceil(Math.sqrt(Math.max(1, count)));
  const rows = Math.ceil(Math.max(1, count) / columns);
  const size = count ? Math.max(1, Math.min(compact ? 288 : 472, Math.floor(CELL_LIMIT / Math.max(columns, rows)))) : 1;
  const canvas = document.createElement('canvas');
  canvas.width = columns * size;
  canvas.height = rows * size;
  const context = canvas.getContext('2d');
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.flipY = false;
  texture.minFilter = THREE.LinearFilter;
  texture.generateMipmaps = false;
  const layout = new THREE.Vector2(columns, rows);
  const frames = new Set<number>();
  const settled = new Set<number>();
  const openingCount = Math.min(4, count);

  function load() {
    let cancelled = false;
    if (!context) return () => texture.dispose();
    const images = memories.map(({ file, focus = [0.5, 0.5], fit = 'cover' }, index) => {
      const image = new Image();
      image.decoding = 'async';
      image.onload = () => {
        if (cancelled || !image.naturalWidth || !image.naturalHeight) return;
        const left = index % columns * size;
        const top = Math.floor(index / columns) * size;
        if (fit === 'contain') {
          const scale = size / Math.max(image.naturalWidth, image.naturalHeight);
          const width = image.naturalWidth * scale;
          const height = image.naturalHeight * scale;
          context.fillStyle = '#140d23';
          context.fillRect(left, top, size, size);
          context.drawImage(image, left + (size - width) / 2, top + (size - height) / 2, width, height);
        } else {
          const side = Math.min(image.naturalWidth, image.naturalHeight);
          const x = (image.naturalWidth - side) * THREE.MathUtils.clamp(focus[0], 0, 1);
          const y = (image.naturalHeight - side) * THREE.MathUtils.clamp(focus[1], 0, 1);
          context.drawImage(image, x, y, side, side, left, top, size, size);
        }
        frames.add(index);
        settled.add(index);
        texture.needsUpdate = true;
      };
      image.onerror = () => { if (!cancelled) settled.add(index); };
      image.fetchPriority = index < openingCount ? 'high' : 'low';
      image.src = import.meta.env.BASE_URL + 'legacy/' + encodeURIComponent(file);
      return image;
    });
    return () => {
      cancelled = true;
      for (const image of images) {
        image.onload = null;
        image.onerror = null;
      }
      frames.clear();
      settled.clear();
      texture.dispose();
    };
  }
  function openingReady() {
    for (let index = 0; index < openingCount; index++) if (!settled.has(index)) return false;
    return true;
  }
  return { texture, layout, frames, load, openingReady };
}

function polygonTest(name: string, points: readonly (readonly [number, number])[]) {
  const edges = points.map(([x, y], index) => {
    const [nextX, nextY] = points[(index + 1) % points.length];
    return `inside = inside != crosses(p, vec2(${x.toFixed(3)}, ${y.toFixed(3)}), vec2(${nextX.toFixed(3)}, ${nextY.toFixed(3)}));`;
  });
  return `bool ${name}(vec2 p) { bool inside = false; ${edges.join(' ')} return inside; }`;
}

function filmPlane(letter: keyof typeof outlines, atlas: ReturnType<typeof createAtlas>, progress: { value: number }, frame: number) {
  const material = new THREE.MeshStandardMaterial({
    side: THREE.DoubleSide, metalness: 0.02, roughness: 0.8, transparent: true, depthWrite: false,
  });
  const plane = new THREE.Mesh(new THREE.PlaneGeometry(1.96, 1.96), material);
  const uniforms = {
    uLegacyAtlas: { value: atlas.texture },
    uLegacyGrid: { value: atlas.layout },
    uLetterMatrix: { value: plane.matrix },
    uFilmFrame: { value: frame },
  };
  dissolve(material, progress);
  const applyDissolve = material.onBeforeCompile;
  material.onBeforeCompile = (shader, renderer) => {
    applyDissolve(shader, renderer);
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = `uniform mat4 uLetterMatrix; varying vec3 vLetterPoint; varying vec2 vPhotoUV;\n` +
      shader.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
        vLetterPoint = (uLetterMatrix * vec4(position, 1.)).xyz;
        vPhotoUV = uv;`);
    shader.fragmentShader = `
      uniform sampler2D uLegacyAtlas;
      uniform vec2 uLegacyGrid;
      uniform float uFilmFrame;
      varying vec3 vLetterPoint;
      varying vec2 vPhotoUV;
      bool crosses(vec2 p, vec2 a, vec2 b) {
        if ((a.y > p.y) == (b.y > p.y)) return false;
        float dy = b.y - a.y;
        float slope = (b.x - a.x) * sign(dy) / max(.00001, abs(dy));
        return p.x < a.x + (p.y - a.y) * slope;
      }
      ${polygonTest('insideGlyph', outlines[letter])}
      ${letter === 'V' ? '' : polygonTest('insideCounter', counters[letter])}
    ` + shader.fragmentShader;
    shader.fragmentShader = shader.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
      if (!insideGlyph(vLetterPoint.xy) ${letter === 'V' ? '' : '|| insideCounter(vLetterPoint.xy)'}
        || abs(vLetterPoint.z) > .255) discard;
      vec2 cell = vec2(mod(uFilmFrame, uLegacyGrid.x), floor(uFilmFrame / uLegacyGrid.x));
      vec2 uv = vec2(vPhotoUV.x, 1. - vPhotoUV.y);
      vec3 photo = texture2D(uLegacyAtlas, (cell + .003 + uv * .994) / uLegacyGrid).rgb;
      diffuseColor.rgb *= photo;`);
    shader.fragmentShader = shader.fragmentShader.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      totalEmissiveRadiance += photo * .31;`);
  };
  material.customProgramCacheKey = () => `vara-photo-${letter}`;
  return plane;
}

function cavityMaterial(progress: { value: number }) {
  const material = new THREE.MeshStandardMaterial({
    color: '#30243e', metalness: 0.58, roughness: 0.39, emissive: '#5a357d', emissiveIntensity: 0.28,
  });
  dissolve(material, progress);
  const applyDissolve = material.onBeforeCompile;
  material.onBeforeCompile = (shader, renderer) => {
    applyDissolve(shader, renderer);
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <alphatest_fragment>',
      '#include <alphatest_fragment>\nif (vSurface.z > .26) discard;',
    );
  };
  material.customProgramCacheKey = () => 'vara-open-front';
  return material;
}

export function useVaraWord(compact: boolean, replay: number) {
  const words = useMemo(() => {
    const memories = legacyImagesForReplay(replay);
    const atlas = createAtlas(compact, memories);
    const legacyProgress = { value: 0 };
    const shell = new THREE.MeshStandardMaterial({
      color: '#9a8fc2', metalness: 0.91, roughness: 0.27, envMapIntensity: 1.24,
      emissive: '#542799', emissiveIntensity: 0.15,
    });
    dissolve(shell, legacyProgress);
    const cavity = cavityMaterial(legacyProgress);
    const surfaces = ['V', 'A', 'R', 'A'] as const;
    const geometries = { V: extrude('V'), A: extrude('A'), R: extrude('R') };
    const films = surfaces.map((letter, index) => {
      const opening = index % Math.max(1, Math.min(memories.length, surfaces.length));
      const extra = memories.length > 4 ? 4 + index % (memories.length - 4) : null;
      return (extra === null ? [opening] : [opening, extra]).map((frame, layer) => {
        const photo = filmPlane(letter, atlas, legacyProgress, frame);
        photo.name = `Legacy photograph ${frame + 1}`;
        photo.renderOrder = 1 + layer;
        return { photo, frame };
      });
    });
    const legacy = surfaces.map((letter, index) => {
      const mesh = new THREE.Mesh(geometries[letter], [cavity, shell]);
      mesh.name = letter + (index + 1);
      mesh.position.x = (index - 1.5) * LETTER_STEP;
      for (const { photo } of films[index]) mesh.add(photo);
      mesh.updateMatrixWorld(true);
      return mesh;
    });
    function play(time: number) {
      films.forEach((layers, index) => {
        const offset = time + 0.64 * index;
        layers.forEach(({ photo, frame }, layer) => {
          const image = memories[frame];
          const [x = 0, y = 0, z = 0] = image?.position ?? [];
          const start = layer === 0 ? memoryStarts[index] : introCues.pullback + index * 0.19;
          const arrive = THREE.MathUtils.smoothstep(time, start, start + 0.98);
          const leave = layer === 0 ? 0 : THREE.MathUtils.smoothstep(time, start + (image?.duration ?? 1.65), start + (image?.duration ?? 1.65) + 0.78);
          photo.material.opacity = arrive * (1 - leave);
          photo.visible = atlas.frames.has(frame) && photo.material.opacity > 0;
          photo.position.set(x * 1.72 + Math.sin(offset * 0.63 + layer) * 0.065,
            y * 1.99 + (1 - arrive) * 0.13 + Math.cos(offset * 0.53) * 0.04,
            z + (layer ? 0.164 : 0.035) + Math.sin(offset * 0.42) * 0.017);
          photo.rotation.set(0.045 * Math.cos(offset * 0.7), (1 - arrive) * (index % 2 ? 0.8 : -0.8)
            + 0.062 * Math.sin(offset * 0.74 + layer), 0.048 * Math.sin(offset * 0.47));
          photo.updateMatrix();
        });
        const letter = legacy[index];
        letter.rotation.set(Math.sin(offset * 0.52) * 0.022, Math.cos(offset * 0.59) * 0.033, Math.sin(offset * 0.44) * 0.008);
        letter.position.y = 0.024 * Math.sin(offset * 0.57);
        letter.position.z = 0.06 * Math.cos(offset * 0.48);
      });
    }
    function dispose() {
      Object.values(geometries).forEach((geometry) => geometry.dispose());
      films.flat().forEach(({ photo }) => {
        photo.geometry.dispose();
        photo.material.dispose();
      });
      cavity.dispose();
      shell.dispose();
    }
    return { atlas, legacy, legacyProgress, play, dispose };
  }, [compact, replay]);
  useEffect(() => words.atlas.load(), [words]);
  useEffect(() => words.dispose, [words]);
  return words;
}

