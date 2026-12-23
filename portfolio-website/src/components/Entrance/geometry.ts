import * as THREE from 'three';
import { MeshSurfaceSampler } from 'three/addons/math/MeshSurfaceSampler.js';

export function ringGeometry(segments: number) {
  const lathe = (contour: number[][], count = segments) =>
    new THREE.LatheGeometry(contour.map(([radius, width]) => new THREE.Vector2(radius, width)), count)
      .rotateX(Math.PI / 2);
  return {
    body: lathe([
      [0.313, -0.112], [0.303, -0.087], [0.303, 0.087], [0.313, 0.112],
      [0.365, 0.112], [0.390, 0.092], [0.420, 0.078], [0.429, 0.051],
      [0.402, 0.033], [0.402, -0.033], [0.429, -0.051], [0.420, -0.078],
      [0.390, -0.092], [0.365, -0.112], [0.313, -0.112],
    ].reverse()),
    lip: lathe([[0.354, -0.113], [0.371, -0.113], [0.39, -0.094], [0.386, -0.086], [0.36, -0.104], [0.354, -0.113]]),
    wire: new THREE.TorusGeometry(0.333, 0.007, 5, segments),
    rim: new THREE.TorusGeometry(0.408, 0.008, 5, segments),
    inlay: lathe([[0.403, -0.024], [0.413, -0.012], [0.413, 0.013], [0.403, 0.024], [0.403, -0.024]], 44),
  };
}

export function grainTexture() {
  const size = 64;
  const pixels = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const index = (y * size + x) * 4;
      const weave = (Math.floor(x / 8) + Math.floor(y / 8)) % 2;
      const fiber = weave ? Math.cos(x * Math.PI / 2) : Math.sin(y * Math.PI / 2);
      const micro = Math.sin(x * 14.3 + y * 19.1) * 4;
      const value = 125 + fiber * 20 + micro;
      pixels.set([value, value, value, 255], index);
    }
  }
  const texture = new THREE.DataTexture(pixels, size, size);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(9, 9);
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = true;
  texture.needsUpdate = true;
  return texture;
}

function randomSequence(seed: number) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

export function energyCloud(count: number, surfaces: THREE.Mesh[] = []) {
  const random = randomSequence(count);
  const geometry = new THREE.BufferGeometry();
  const samplers = surfaces.map((mesh) => new MeshSurfaceSampler(mesh).build());
  const coords = new Float32Array(count * 3);
  const scatter = new Float32Array(count * 3);
  const seeds = new Float32Array(count);
  const point = new THREE.Vector3();
  for (let index = 0; index < count; index++) {
    if (samplers.length) {
      const source = Math.floor(random() * samplers.length);
      samplers[source].sample(point);
      point.applyMatrix4(surfaces[source].matrixWorld);
    } else {
      const angle = random() * Math.PI * 2;
      const radius = 2.3 + random() * 11.5;
      point.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 3 - random() * 19);
    }
    point.toArray(coords, index * 3);
    scatter.set([(random() - 0.5) * 7, (random() - 0.5) * 5, (random() - 0.5) * 5], index * 3);
    seeds[index] = random();
  }
  geometry.setAttribute('position', new THREE.BufferAttribute(coords, 3));
  geometry.setAttribute('aScatter', new THREE.BufferAttribute(scatter, 3));
  geometry.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));
  return geometry;
}

export function particleMaterial(ambient: boolean) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 }, uMotion: { value: 0 }, uOpacity: { value: 0 }, uPixelRatio: { value: 1 },
      uSize: { value: ambient ? 2.8 : 2.4 },
    },
    vertexShader: /* glsl */ 
      'attribute vec3 aScatter; attribute float aSeed; uniform float uTime, uMotion, uPixelRatio, uSize;' +
      'varying float vSeed; void main() { vSeed = aSeed;' +
      'vec3 p = position + uMotion * aScatter;' +
      'p += (0.045 + uMotion * 0.25) * vec3(sin(uTime * 1.4 + aSeed * 30.), cos(uTime + aSeed * 20.), sin(uTime * .6 + aSeed * 25.));' +
      'vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv;' +
      'gl_PointSize = clamp(uSize * uPixelRatio * (0.65 + aSeed) * 7. / max(1., -mv.z), .7, 7.); }',
    fragmentShader: /* glsl */ 
      'uniform float uOpacity; varying float vSeed; void main() {' +
      'float r = length(gl_PointCoord - vec2(.5)); float a = exp(-r * r * 15.) * (1. - smoothstep(.32, .5, r));' +
      'vec3 color = mix(vec3(.31,.05,1.1), vec3(.24,.48,1.45), vSeed * vSeed);' +
      'gl_FragColor = vec4(color, a * uOpacity * (.28 + .72 * vSeed)); }',
  });
}

export function dissolve(material: THREE.MeshStandardMaterial, progress: { value: number }) {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uDissolve = progress;
    shader.vertexShader = 'varying vec3 vSurface;\n' + shader.vertexShader.replace(
      '#include <begin_vertex>', '#include <begin_vertex>\nvSurface = position;',
    );
    shader.fragmentShader = 'varying vec3 vSurface; uniform float uDissolve;\n' + shader.fragmentShader;
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <alphatest_fragment>',
      '#include <alphatest_fragment>\n' +
      'float dust = fract(sin(dot(floor(vSurface * 94.), vec3(127.1, 311.7, 74.7))) * 43758.5453);\n' +
      'float breakup = dust * .52 + clamp(vSurface.y * .35 + .45, 0., 1.) * .48;\n' +
      'if (breakup < uDissolve) discard;\n',
    );
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <emissivemap_fragment>',
      '#include <emissivemap_fragment>\n' +
      'totalEmissiveRadiance += vec3(.55, .055, 1.45) * (1. - smoothstep(.0, .065, breakup - uDissolve)) * smoothstep(0., .06, uDissolve);',
    );
  };
  material.customProgramCacheKey = () => 'dissolve';
}
