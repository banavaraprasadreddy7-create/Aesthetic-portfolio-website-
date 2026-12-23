import { Environment, Lightformer } from '@react-three/drei';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Bloom, EffectComposer, ToneMapping, Vignette } from '@react-three/postprocessing';
import { DepthOfFieldEffect, ToneMappingMode } from 'postprocessing';
import gsap from 'gsap';
import { Component, Suspense, useEffect, useMemo, useRef, type ReactNode } from 'react';
import * as THREE from 'three';
import { energyCloud, grainTexture, particleMaterial, ringGeometry } from './geometry';
import { introCues, ringAngle, ringArrivalAt, ringCount } from './introCues';
import { useNameGeometry } from './nameGeometry';
import { useVaraWord } from './varaWord';

const STREAK_SEGMENTS = 7;
const legacyTrack = new THREE.CatmullRomCurve3([
  new THREE.Vector3(-2.18, 0.43, 1.13),
  new THREE.Vector3(-1.99, 0.24, 1.49),
  new THREE.Vector3(-1.40, 0.06, 1.63),
  new THREE.Vector3(-0.53, 0.16, 1.77),
  new THREE.Vector3(0.52, 0.28, 1.94),
  new THREE.Vector3(1.28, 0.29, 2.55),
  new THREE.Vector3(2.23, 0.13, 3.18),
  new THREE.Vector3(1.76, 0.35, 5.45),
  new THREE.Vector3(0.06, 0.13, 10.85),
]);
const legacyCenter = new THREE.Vector3(0, 0.04, 0.26);
const ringSeeds = Array.from({ length: ringCount }, (_, index) => ({
  angle: index * ringAngle + Math.PI / 2,
  startAngle: index * ringAngle + Math.PI / 2 + Math.sin(index * 12.8) * 0.56,
  radius: 7.4 + (index % 3) * 0.65,
  depth: [-6.5, 2.5, -4, 3.6, -2.8, 1.5, -9, 4.4, -3.2, 1][index],
  arrival: ringArrivalAt(index),
}));

function ringApproach(time: number, seed: typeof ringSeeds[number]) {
  const settle = introCues.ringFormation + (seed.arrival - introCues.ringArrival) * 0.25;
  return THREE.MathUtils.smoothstep(time, seed.arrival, settle);
}

function ringPosition(target: THREE.Vector3, seed: typeof ringSeeds[number], index: number, progress: number, time: number, radius: number, portal: number) {
  const approach = 1 - (1 - progress) ** 2;
  const angle = THREE.MathUtils.lerp(seed.startAngle, seed.angle, approach);
  const distance = THREE.MathUtils.lerp(seed.radius, radius, approach) + portal * Math.sin(index * 4) * 0.55;
  const depth = seed.depth * (1 - approach) + Math.sin(time * (1.44 + index * 0.073) + seed.angle * 2) * 0.18;
  target.set(distance * Math.cos(angle), distance * Math.sin(angle), depth);
}

function approachStreaks() {
  const points = new THREE.BufferAttribute(new Float32Array(ringCount * STREAK_SEGMENTS * 6), 3);
  const colors = new Float32Array(points.array.length);
  const color = new THREE.Color();
  for (let ring = 0; ring < ringCount; ring++) {
    for (let point = 0; point < STREAK_SEGMENTS * 2; point++) {
      color.set(ring % 2 ? '#a45cff' : '#57baff');
      color.multiplyScalar(1.65 * (1 - point / (STREAK_SEGMENTS * 2)) ** 1.7);
      color.toArray(colors, ring * STREAK_SEGMENTS * 6 + point * 3);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', points.setUsage(THREE.DynamicDrawUsage));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const material = new THREE.LineBasicMaterial({
    vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.74,
  });
  const mesh = new THREE.LineSegments(geometry, material);
  mesh.frustumCulled = false;
  mesh.visible = false;
  const show = (visible: boolean, rotation: THREE.Euler) => {
    mesh.visible = visible;
    mesh.rotation.copy(rotation);
  };
  const upload = () => { points.needsUpdate = true; };
  return { mesh, material, geometry, points, sample: new THREE.Vector3(), show, upload };
}

function lightningBridge() {
  const points: number[] = [];
  for (const [start, height, slope] of [[-5.3, 1.82, -0.37], [5.0, 1.42, -0.31], [-4.8, -1.6, 0.31]]) {
    let previous = [start, height, 0.68];
    for (let step = 1; step <= 13; step++) {
      const x = start * (1 - step / 14);
      const y = height + slope * step * 0.40 + Math.sin(step * 8.8 + start) * 0.18;
      const point = [x, y, 0.68];
      points.push(...previous, ...point);
      if (step % 4 === 0) {
        const branch = [x + Math.sign(start) * 0.36, y + Math.sin(step + start) * 0.43, 0.68];
        points.push(...point, ...branch);
      }
      previous = point;
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
  const material = new THREE.LineBasicMaterial({
    color: new THREE.Color(0.21, 0.69, 1.48),
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0,
  });
  const mesh = new THREE.LineSegments(geometry, material);
  mesh.name = 'Electric-blue logo transition';
  mesh.visible = false;
  const play = (time: number) => {
    const elapsed = time - introCues.lettersDissolve;
    mesh.visible = elapsed > 0 && elapsed < 0.88;
    material.opacity = THREE.MathUtils.smoothstep(elapsed, 0, 0.24) *
      (1 - THREE.MathUtils.smoothstep(elapsed, 0.29, 0.88)) * 0.82;
  };
  return { mesh, geometry, material, play };
}

export type EntrancePhase = 'legacy' | 'storm' | 'rings' | 'name' | 'portal';

function updateLens(lens: THREE.PerspectiveCamera, fov: number) {
  if (Math.abs(lens.fov - fov) < 0.01) return;
  lens.fov = fov;
  lens.updateProjectionMatrix();
}

class PhotoFocus extends DepthOfFieldEffect {
  focus(point: THREE.Vector3, opacity: number) {
    this.target?.copy(point);
    this.blendMode.opacity.value = opacity;
  }

  override update(renderer: THREE.WebGLRenderer, inputBuffer: THREE.WebGLRenderTarget, deltaTime?: number) {
    if (this.blendMode.opacity.value > 0) super.update(renderer, inputBuffer, deltaTime);
  }
}

function lightVolume() {
  const material = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: { power: { value: 0 } },
    vertexShader: [
      'varying vec3 world;',
      'void main() {',
      '  vec4 point = modelMatrix * vec4(position, 1.); world = point.xyz;',
      '  gl_Position = projectionMatrix * viewMatrix * point;',
      '}',
    ].join('\n'),
    fragmentShader: [
      'varying vec3 world; uniform float power;',
      'float volume(vec3 origin, vec3 ray, vec3 center, vec3 extent) {',
      '  vec3 offset = (origin - center) / extent;',
      '  vec3 direction = ray / extent;',
      '  float d = max(0., -dot(offset, direction) / dot(direction, direction));',
      '  vec3 closest = offset + d * direction;',
      '  float chord = max(0., 1. - dot(closest, closest));',
      '  return chord * chord * sqrt(chord);',
      '}',
      'void main() {',
      '  vec3 ray = normalize(world - cameraPosition);',
      '  float violet = volume(cameraPosition, ray, vec3(.8, .55, -3.4), vec3(5.6, 3., 2.4));',
      '  float blue = volume(cameraPosition, ray, vec3(-2.3, -.8, -4.8), vec3(4.1, 2.5, 3.2));',
      '  gl_FragColor = vec4((vec3(.24, .052, .43) * violet + vec3(.028, .09, .29) * blue) * power, .57);',
      '}',
    ].join('\n'),
  });
  const setPower = (power: number) => { material.uniforms.power.value = power; };
  return { material, setPower };
}

interface SceneProps {
  replay: number;
  onPhase: (phase: EntrancePhase) => void;
  onFade: (opacity: number) => void;
  onTime: (time: number) => void;
  onFinish: () => void;
  onFailure: () => void;
  compact: boolean;
}

class SceneBoundary extends Component<{ children: ReactNode; onFailure: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFailure();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function useRingAssets(compact: boolean) {
  const assets = useMemo(() => {
    const grain = grainTexture();
    const body = new THREE.MeshStandardMaterial({
      color: '#abacc4', metalness: 0.96, roughness: 0.32, roughnessMap: grain, envMapIntensity: 1.4,
    });
    const lip = new THREE.MeshStandardMaterial({ color: '#424360', metalness: 0.97, roughness: 0.24 });
    const purple = new THREE.MeshStandardMaterial({ color: '#7653b4', metalness: 0.58, emissive: '#8833ff', emissiveIntensity: 1.7, roughness: 0.33 });
    const blue = new THREE.MeshStandardMaterial({ color: '#638ce0', metalness: 0.53, emissive: '#227aff', emissiveIntensity: 1.1, roughness: 0.3 });
    const inlay = blue.clone();
    inlay.onBeforeCompile = (shader) => {
      shader.vertexShader = 'varying vec3 vInlay;\n' + shader.vertexShader.replace(
        '#include <begin_vertex>', '#include <begin_vertex>\nvInlay = position;',
      );
      shader.fragmentShader = 'varying vec3 vInlay;\n' + shader.fragmentShader.replace(
        '#include <emissivemap_fragment>',
        '#include <emissivemap_fragment>\n' +
        'float segment = fract(atan(vInlay.y, vInlay.x) * 3.820 + abs(vInlay.z) * 10.);\n' +
        'if (segment > .39 && segment < .56) discard;\n' +
        'totalEmissiveRadiance = mix(vec3(.57, .07, 1.2), vec3(.055, .43, 1.3), step(.58, segment));',
      );
    };
    return { geometry: ringGeometry(compact ? 44 : 64), body, lip, purple, blue, inlay, grain };
  }, [compact]);
  useEffect(() => () => {
    Object.values(assets.geometry).forEach((geometry) => geometry.dispose());
    for (const material of [assets.body, assets.lip, assets.purple, assets.blue, assets.inlay]) material.dispose();
    assets.grain.dispose();
  }, [assets]);
  return assets;
}

function Shot({ compact, replay, onPhase, onFade, onTime, onFinish, onFailure }: SceneProps) {
  const word = useVaraWord(compact, replay);
  const name = useNameGeometry();
  const rings = useRingAssets(compact);
  const legacy = useRef<THREE.Group>(null);
  const nameGroup = useRef<THREE.Group>(null);
  const orbit = useRef<THREE.Group>(null);
  const ringObjects = useRef<(THREE.Group | null)[]>([]);
  const rim = useRef<THREE.DirectionalLight>(null);
  const kicker = useRef<THREE.DirectionalLight>(null);
  const fill = useRef<THREE.DirectionalLight>(null);
  const lookAt = useRef(new THREE.Vector3());
  const mist = useMemo(() => lightVolume(), []);
  const streaks = useMemo(() => approachStreaks(), []);
  const bridge = useMemo(() => lightningBridge(), []);
  const { gl, size, camera, setDpr } = useThree();
  const photoFocus = useMemo(() => {
    const effect = new PhotoFocus(camera, {
      worldFocusRange: 2.8,
      bokehScale: compact ? 0.75 : 1.25,
      resolutionScale: compact ? 0.25 : 0.40,
    });
    effect.target = new THREE.Vector3();
    return effect;
  }, [camera, compact]);
  const timeline = useRef<gsap.core.Timeline | null>(null);
  const frames = useRef({ warm: 0, started: 0, readinessDeadline: 0, slow: 0, reduced: false });
  const motion = useMemo(() => ({
    charge: 0, nameScatter: 0.9, nameDust: 0, cameraZ: 10.85,
    turn: -0.12, radius: 3.38, portal: 0, opacity: 0, ambience: 0.32,
    travel: 0, legacyLight: 1, legacyScatter: 0,
  }), []);
  const particles = useMemo(() => [
    { geometry: energyCloud(compact ? 480 : 950), material: particleMaterial(true) },
    { geometry: energyCloud(compact ? 700 : 1300, name.lines), material: particleMaterial(false) },
    { geometry: energyCloud(compact ? 750 : 1800, word.legacy), material: particleMaterial(false) },
  ], [compact, name, word]);

  useEffect(() => () => {
    particles.forEach(({ geometry, material }) => {
      geometry.dispose();
      material.dispose();
    });
    mist.material.dispose();
    streaks.geometry.dispose();
    streaks.material.dispose();
    bridge.geometry.dispose();
    bridge.material.dispose();
    photoFocus.dispose();
  }, [bridge, mist, particles, photoFocus, streaks]);

  useEffect(() => {
    const canvas = gl.domElement;
    const contextLost = (event: Event) => {
      event.preventDefault();
      onFailure();
    };
    canvas.addEventListener('webglcontextlost', contextLost);
    return () => canvas.removeEventListener('webglcontextlost', contextLost);
  }, [gl, onFailure]);

  useEffect(() => {
    const sequence = gsap.timeline({ paused: true, onComplete: onFinish });
    timeline.current = sequence;
    sequence.to(motion, { opacity: 1, duration: 0.68, ease: 'sine.inOut', onUpdate: () => onFade(motion.opacity) }, 0.06)
      .to(motion, { travel: 0.71, duration: introCues.pullback, ease: 'sine.in' }, 0)
      .to(motion, { travel: 1, duration: introCues.logo - introCues.pullback, ease: 'power2.out' }, introCues.pullback)
      .to(motion, { legacyLight: 0, legacyScatter: 1, ambience: 0, duration: 0.82, ease: 'sine.inOut' }, introCues.lettersDissolve)
      .to(word.legacyProgress, { value: 1.04, duration: 0.80, ease: 'power2.inOut' }, introCues.lettersDissolve)
      .call(onPhase, ['storm'], introCues.storm)
      .to(motion, { charge: 0.65, ambience: 0.46, duration: 0.75, ease: 'sine.inOut' }, introCues.storm + 0.55)
      .call(onPhase, ['rings'], introCues.ringArrival)
      .to(motion, { cameraZ: 11.5, charge: 1, ambience: 0.93, duration: 1.48, ease: 'sine.inOut' }, introCues.ringArrival)
      .to(motion, { turn: 0.82, duration: introCues.portal - introCues.ringArrival, ease: 'none' }, introCues.ringArrival)
      .call(onPhase, ['name'], introCues.name)
      .to(motion, { nameDust: 1, nameScatter: 0, duration: 0.69, ease: 'power2.out' }, introCues.name - 0.18)
      .to(name.progress, { value: -0.015, duration: 0.68, ease: 'power1.out' }, introCues.name)
      .to(motion, { nameDust: 0.13, duration: 0.57 }, introCues.nameImpact)
      .call(onPhase, ['portal'], introCues.portal)
      .to(motion, { turn: 1.92, radius: 7.1, portal: 1, duration: introCues.end - introCues.portal, ease: 'power2.in' }, introCues.portal)
      .to(motion, { cameraZ: -0.8, duration: introCues.end - introCues.portal, ease: 'power2.in' }, introCues.portal)
      .to(name.progress, { value: 1.04, duration: 0.56, ease: 'power1.in' }, introCues.portal + 0.31)
      .to(motion, { nameDust: 0.83, nameScatter: 1.6, duration: 1.1, ease: 'power1.in' }, introCues.portal + 0.41)
      .to(motion, { opacity: 0, duration: introCues.end - introCues.fade, ease: 'power2.in', onUpdate: () => onFade(motion.opacity) }, introCues.fade);
    frames.current = { warm: 0, started: 0, readinessDeadline: 0, slow: 0, reduced: false };
    onPhase('legacy');
    return () => { sequence.kill(); timeline.current = null; };
  }, [word, name, motion, onFade, onFinish, onPhase]);

  useFrame((_, delta) => {
    if (!timeline.current || !legacy.current || !nameGroup.current || !orbit.current) return;
    const sequence = timeline.current;
    const rendering = frames.current;
    // Draw the hidden scene first so shader compilation cannot consume the opening shot.
    if (rendering.warm < 2) {
      rendering.warm++;
      legacy.current.visible = true;
      nameGroup.current.visible = true;
      for (const object of ringObjects.current) if (object) object.visible = true;
      streaks.show(true, orbit.current.rotation);
      bridge.play(introCues.lettersDissolve + 0.24);
      return;
    }
    if (!rendering.started) {
      const now = performance.now();
      if (!rendering.readinessDeadline) rendering.readinessDeadline = now + 600;
      if (!word.atlas.openingReady() && now < rendering.readinessDeadline) return;
      rendering.started = now;
    }
    const elapsed = (performance.now() - rendering.started) / 1000;
    const time = Math.min(sequence.duration(), elapsed);
    onTime(time);
    sequence.totalTime(time, false);
    bridge.play(time);
    const aspect = size.width / size.height;
    const fullFraming = Math.max(1, 1.04 / aspect);
    const inLegacy = time < introCues.lettersDissolve + 0.84;
    const framing = inLegacy
      ? THREE.MathUtils.lerp(Math.min(fullFraming, 1.30), fullFraming, motion.travel)
      : fullFraming;
    const lens = camera as THREE.PerspectiveCamera;
    const fov = THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(41) / 2) * framing));
    updateLens(lens, fov);
    if (inLegacy) {
      legacyTrack.getPoint(motion.travel, lens.position);
      lookAt.current.set(lens.position.x + 0.16, lens.position.y - 0.16, 0.27);
      lookAt.current.lerp(legacyCenter, THREE.MathUtils.smoothstep(motion.travel, 0.72, 0.97));
      const hold = THREE.MathUtils.smoothstep(time, introCues.logo, introCues.logo + 0.7);
      lens.position.setX(lens.position.x + hold * Math.sin((time - introCues.logo) * 0.61) * 0.08);
      lens.lookAt(lookAt.current);
    } else {
      lens.position.set(0, 0, motion.cameraZ);
      lens.lookAt(0, 0, motion.cameraZ - 8);
    }
    photoFocus.focus(lookAt.current, 1 - THREE.MathUtils.smoothstep(time, introCues.pullback, introCues.logo));

    if (rim.current) rim.current.intensity = motion.charge * 0.95;
    if (kicker.current) kicker.current.intensity = motion.charge * 0.83;
    if (fill.current) fill.current.intensity = inLegacy ? motion.legacyLight * 2.08 : motion.charge * 1.49;
    mist.setPower(motion.ambience * (0.18 + 0.56 * motion.portal));

    legacy.current.visible = word.legacyProgress.value < 1;
    if (legacy.current.visible) word.play(time);
    nameGroup.current.visible = name.progress.value < 1;
    nameGroup.current.position.z = motion.portal * -1.4;
    orbit.current.rotation.set(-0.11, 0.15, motion.turn);
    const showStreaks = time > introCues.ringArrival && time < introCues.ringFormation + 0.45;
    streaks.show(showStreaks, orbit.current.rotation);
    for (let index = 0; index < ringCount; index++) {
      const object = ringObjects.current[index];
      if (!object) continue;
      const seed = ringSeeds[index];
      const progress = ringApproach(time, seed);
      object.visible = progress > 0;
      ringPosition(object.position, seed, index, progress, time, motion.radius, motion.portal);
      if (showStreaks) {
        for (let vertex = 0; vertex < STREAK_SEGMENTS * 2; vertex++) {
          const offset = Math.ceil(vertex / 2) * 0.048;
          const sampleTime = time - offset;
          ringPosition(streaks.sample, seed, index, ringApproach(sampleTime, seed), sampleTime, motion.radius, 0);
          const point = progress > 0 ? streaks.sample : object.position;
          const surge = progress > 0 ? (1 - progress * 0.78) * Math.min(0.30, offset) : 0;
          const step = Math.ceil(vertex / 2);
          const x = point.x + Math.sin(step * 8.1 + index * 3.7 + time * 20) * surge;
          const y = point.y + Math.sin(step * 6.8 + index * 4.9 - time * 16) * surge;
          streaks.points.setXYZ(index * STREAK_SEGMENTS * 2 + vertex, x, y, point.z);
        }
      }
      object.rotation.set(
        0.47 * Math.sin(time * (1.6 + index * 0.085) + index) + (1 - progress) * 1.5,
        0.52 * Math.cos(time * (1.38 + index * 0.09) + index * 1.7) + (1 - progress) * 0.8,
        time * (0.31 + index * 0.11) + seed.angle,
      );
      object.scale.setScalar(THREE.MathUtils.lerp(0.64, 1, progress));
    }
    if (showStreaks) streaks.upload();

    const dpr = gl.getPixelRatio();
    particles.forEach(({ material }, index) => {
      const uniforms = material.uniforms;
      uniforms.uTime.value = time;
      uniforms.uPixelRatio.value = dpr;
      uniforms.uMotion.value = [motion.portal * 0.55, motion.nameScatter, motion.legacyScatter][index];
      uniforms.uOpacity.value = [
        motion.ambience * 0.71,
        motion.nameDust,
        Math.sin(motion.legacyScatter * Math.PI) * 0.91,
      ][index];
    });
    if (!rendering.reduced && time > 0.18 && time < introCues.portal) {
      rendering.slow = delta > 0.042 ? rendering.slow + 1 : Math.max(0, rendering.slow - 1);
      if (rendering.slow >= 8) {
        rendering.reduced = true;
        setDpr(compact ? Math.min(dpr, 1.25) : 1);
      }
    }
  });

  return (
    <>
      <color attach="background" args={['#000000']} />
      <fogExp2 attach="fog" args={['#10081c', 0.038]} />
      <Environment resolution={compact ? 64 : 128} frames={1} environmentIntensity={0.72}>
        <Lightformer form="rect" intensity={3} color="#e0dcff" scale={[5, 2, 1]} position={[-3, 4, 5]} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={2.5} color="#a466ff" scale={[1.9, 7, 1]} position={[4, 0, -1]} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={2} color="#3b76ff" scale={[2, 5, 1]} position={[-4, -1, 1]} target={[0, 0, 0]} />
        <Lightformer form="ring" intensity={1.1} scale={3} color="#f2e9ff" position={[1, 2, -5]} target={[0, 0, 0]} />
      </Environment>
      <directionalLight ref={rim} position={[3.8, 1.2, -2.5]} color="#bba9ff" intensity={0} />
      <directionalLight ref={kicker} position={[-4, 1.9, -3]} color="#9ec9ff" intensity={0} />
      <directionalLight ref={fill} position={[0.6, 1.6, 6]} color="#e5dcff" intensity={0} />
      <mesh position-z={-13} material={mist.material} renderOrder={-1}>
        <planeGeometry args={[45, 45]} />
      </mesh>
      <group ref={orbit} name="Ten-ring orbital formation">
        {ringSeeds.map((seed, index) => (
          <group key={seed.angle} ref={(object) => { ringObjects.current[index] = object; }} visible={false} name={`Hollow energy ring ${index + 1}`}>
            <mesh geometry={rings.geometry.body} material={rings.body} />
            <mesh geometry={rings.geometry.lip} material={rings.lip} />
            <mesh geometry={rings.geometry.lip} material={rings.lip} rotation={[Math.PI, 0, 0]} />
            <mesh geometry={rings.geometry.wire} material={rings.purple} position-z={0.114} />
            <mesh geometry={rings.geometry.wire} material={rings.blue} position-z={-0.114} />
            <mesh geometry={rings.geometry.rim} material={rings.blue} position-z={0.06} />
            <mesh geometry={rings.geometry.inlay} material={rings.inlay} />
          </group>
        ))}
      </group>
      <primitive object={streaks.mesh} />
      <primitive object={bridge.mesh} />
      <group ref={legacy} visible={false} name="VARA legacy typography">
        {word.legacy.map((mesh) => <primitive key={mesh.name} object={mesh} />)}
      </group>
      <group ref={nameGroup} visible={false} name="Full-name portal typography">
        {name.lines.map((mesh) => <primitive key={mesh.name} object={mesh} />)}
      </group>
      <points geometry={particles[1].geometry} material={particles[1].material} frustumCulled={false} />
      <points geometry={particles[2].geometry} material={particles[2].material} frustumCulled={false} />
      <points geometry={particles[0].geometry} material={particles[0].material} frustumCulled={false} />
      <EffectComposer multisampling={compact ? 2 : 4} depthBuffer>
        <primitive object={photoFocus} />
        <Bloom mipmapBlur luminanceThreshold={0.98} luminanceSmoothing={0.18} intensity={0.42} levels={compact ? 4 : 5} />
        <Vignette offset={0.14} darkness={0.42} />
        <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
      </EffectComposer>
    </>
  );
}

export default function CinematicScene(props: Omit<SceneProps, 'compact'>) {
  const compact = matchMedia('(max-width: 700px), (pointer: coarse)').matches;
  return (
    <SceneBoundary onFailure={props.onFailure}>
      <Canvas
        aria-hidden="true"
        flat
        dpr={compact ? [1, 1.5] : [1, 1.5]}
        camera={{ fov: 41, near: 0.06, far: 46, position: [0, 0, 7.5] }}
        gl={{ alpha: false, antialias: false, powerPreference: compact ? 'default' : 'high-performance' }}
      >
        <Suspense fallback={null}>
          <Shot {...props} compact={compact} />
        </Suspense>
      </Canvas>
    </SceneBoundary>
  );
}
