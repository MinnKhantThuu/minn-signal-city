import {
  AdaptiveDpr,
  Float,
  OrbitControls,
  PointerLockControls,
  Stars,
} from '@react-three/drei';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Group,
  MathUtils,
  Mesh,
  Vector3,
} from 'three';
import type { DistrictId } from '@/data/portfolio';

type SignalWorldProps = {
  activeId: DistrictId;
  exploreMode: boolean;
  reducedMotion: boolean;
  onSelect: (id: DistrictId) => void;
  onExitExplore: () => void;
};

const cameraStops: Record<DistrictId, { position: [number, number, number]; target: [number, number, number] }> = {
  identity: { position: [8.5, 6.4, 11], target: [0.6, 1.2, -1.2] },
  core: { position: [5.4, 4.2, 7.1], target: [0.2, 2, -1.6] },
  broadcast: { position: [8.7, 4.25, 7.2], target: [4.2, 1.8, 0.1] },
  laboratory: { position: [-8.1, 3.7, 6.3], target: [-4.25, 1.05, 0.2] },
  commerce: { position: [7.9, 4.8, -8.8], target: [2.9, 0.7, -4.2] },
  transit: { position: [9.6, 7.6, 4.8], target: [0.4, 0.15, -0.4] },
  observatory: { position: [-8.4, 4.8, -8.4], target: [-4.25, 1.1, -4.1] },
  launch: { position: [4.8, 3.2, 9.2], target: [0.1, 0.35, 4.2] },
};

const towers = [
  { position: [-2.75, 1.1, -3.3], scale: [1.1, 2.2, 1.1], color: '#1b3158' },
  { position: [-1.3, 0.55, -1.15], scale: [0.9, 1.1, 0.9], color: '#1b2c4a' },
  { position: [1.05, 0.7, -3.05], scale: [1.2, 1.4, 1.2], color: '#172d4e' },
  { position: [2.45, 0.5, -0.6], scale: [0.9, 1, 0.9], color: '#1d2949' },
  { position: [5.2, 0.82, -2.55], scale: [1.25, 1.65, 1.25], color: '#172a4f' },
] as const;

function CameraRig({ activeId, exploreMode, reducedMotion }: Pick<SignalWorldProps, 'activeId' | 'exploreMode' | 'reducedMotion'>) {
  const { camera } = useThree();
  const currentTarget = useRef(new Vector3(0.6, 1.2, -1.2));
  const desiredPosition = useMemo(() => new Vector3(), []);
  const desiredTarget = useMemo(() => new Vector3(), []);

  useFrame((_, delta) => {
    if (exploreMode) return;
    const stop = cameraStops[activeId];
    desiredPosition.set(...stop.position);
    desiredTarget.set(...stop.target);
    const rate = reducedMotion ? 1 : 1 - Math.exp(-delta * 2.8);
    camera.position.lerp(desiredPosition, rate);
    currentTarget.current.lerp(desiredTarget, rate);
    camera.lookAt(currentTarget.current);
  });

  return null;
}

function useCoarsePointer() {
  const [coarse, setCoarse] = useState(false);
  useEffect(() => {
    const media = window.matchMedia('(pointer: coarse)');
    const update = () => setCoarse(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  return coarse;
}

function WalkController({ enabled }: { enabled: boolean }) {
  const { camera } = useThree();
  const keys = useRef(new Set<string>());
  const forward = useMemo(() => new Vector3(), []);
  const right = useMemo(() => new Vector3(), []);
  const up = useMemo(() => new Vector3(0, 1, 0), []);

  useEffect(() => {
    if (!enabled) return;
    const onKeyDown = (event: KeyboardEvent) => keys.current.add(event.code);
    const onKeyUp = (event: KeyboardEvent) => keys.current.delete(event.code);
    const clearKeys = () => keys.current.clear();
    const onVisibilityChange = () => {
      if (document.hidden) clearKeys();
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', clearKeys);
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      clearKeys();
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', clearKeys);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [enabled]);

  useFrame((_, delta) => {
    if (!enabled) return;
    camera.getWorldDirection(forward);
    forward.y = 0;
    forward.normalize();
    right.crossVectors(forward, up).normalize();
    const speed = delta * 4.1;
    if (keys.current.has('KeyW')) camera.position.addScaledVector(forward, speed);
    if (keys.current.has('KeyS')) camera.position.addScaledVector(forward, -speed);
    if (keys.current.has('KeyA')) camera.position.addScaledVector(right, -speed);
    if (keys.current.has('KeyD')) camera.position.addScaledVector(right, speed);
    camera.position.x = MathUtils.clamp(camera.position.x, -12, 12);
    camera.position.y = 1.75;
    camera.position.z = MathUtils.clamp(camera.position.z, -12, 12);
  });

  return null;
}

function ExplorationControls({ enabled, onExit }: { enabled: boolean; onExit: () => void }) {
  const coarse = useCoarsePointer();
  const { camera } = useThree();
  const [locked, setLocked] = useState(false);

  useEffect(() => {
    if (!enabled || coarse) return;
    camera.position.set(0, 1.75, 8.4);
    camera.lookAt(0, 1, 0);
  }, [camera, coarse, enabled]);

  useEffect(() => {
    if (!enabled) setLocked(false);
  }, [enabled]);

  if (!enabled) return null;
  if (coarse) {
    return (
      <OrbitControls
        makeDefault
        enableDamping
        enablePan
        minDistance={4}
        maxDistance={18}
        maxPolarAngle={Math.PI / 2.08}
        target={[0, 1, -0.8]}
      />
    );
  }
  return (
    <>
      <PointerLockControls
        selector="#world-stage canvas"
        onLock={() => setLocked(true)}
        onUnlock={() => {
          setLocked(false);
          onExit();
        }}
      />
      <WalkController enabled={locked} />
    </>
  );
}

function SignalCore({ active, reducedMotion, onSelect }: { active: boolean; reducedMotion: boolean; onSelect: () => void }) {
  const core = useRef<Mesh>(null);
  useFrame(({ clock }) => {
    if (!core.current || reducedMotion) return;
    core.current.rotation.y = clock.elapsedTime * 0.24;
    core.current.rotation.x = Math.sin(clock.elapsedTime * 0.35) * 0.18;
  });

  return (
    <Float speed={reducedMotion ? 0 : 1.4} rotationIntensity={reducedMotion ? 0 : 0.32} floatIntensity={reducedMotion ? 0 : 0.45}>
      <group position={[0.2, 2.3, -1.6]} onClick={(event) => { event.stopPropagation(); onSelect(); }}>
        <mesh ref={core}>
          <icosahedronGeometry args={[1.05, 1]} />
          <meshStandardMaterial
            color="#1d4ed8"
            emissive="#22d3ee"
            emissiveIntensity={active ? 2.8 : 1.55}
            metalness={0.72}
            roughness={0.18}
            wireframe
          />
        </mesh>
        <mesh rotation={[Math.PI / 2.4, 0, 0]}>
          <torusGeometry args={[1.55, 0.025, 12, 120]} />
          <meshBasicMaterial color={active ? '#ffffff' : '#a78bfa'} transparent opacity={0.78} />
        </mesh>
        <pointLight color="#38bdf8" intensity={active ? 32 : 20} distance={9} />
      </group>
    </Float>
  );
}

function BroadcastTower({ active, reducedMotion, onSelect }: { active: boolean; reducedMotion: boolean; onSelect: () => void }) {
  const beacon = useRef<Mesh>(null);
  useFrame(({ clock }) => {
    if (!beacon.current || reducedMotion) return;
    beacon.current.scale.y = 0.9 + Math.sin(clock.elapsedTime * 2.4) * 0.12;
  });

  return (
    <group position={[4.25, 0, 0.25]} onClick={(event) => { event.stopPropagation(); onSelect(); }}>
      <mesh position={[0, 1.6, 0]}>
        <boxGeometry args={[1.35, 3.2, 1.35]} />
        <meshStandardMaterial color="#211d45" emissive="#7c3aed" emissiveIntensity={active ? 1.35 : 0.42} metalness={0.82} roughness={0.22} />
      </mesh>
      {[0.62, 1.35, 2.08, 2.75].map((height) => (
        <mesh key={height} position={[0, height, 0.69]}>
          <boxGeometry args={[0.95, 0.13, 0.035]} />
          <meshBasicMaterial color={active ? '#ffffff' : '#22d3ee'} />
        </mesh>
      ))}
      <mesh ref={beacon} position={[0, 4.2, 0]}>
        <cylinderGeometry args={[0.055, 0.15, 2.3, 12]} />
        <meshBasicMaterial color="#c4b5fd" transparent opacity={active ? 0.95 : 0.7} />
      </mesh>
      <pointLight position={[0, 3, 0]} color="#8b5cf6" intensity={active ? 28 : 16} distance={8} />
    </group>
  );
}

function SignalLaboratory({ active, onSelect }: { active: boolean; onSelect: () => void }) {
  return (
    <group position={[-4.25, 0, 0.2]} onClick={(event) => { event.stopPropagation(); onSelect(); }}>
      <mesh position={[0, 0.55, 0]}>
        <cylinderGeometry args={[1.35, 1.65, 1.1, 8]} />
        <meshStandardMaterial color="#0e3140" emissive="#14b8a6" emissiveIntensity={active ? 1.4 : 0.28} metalness={0.7} roughness={0.28} />
      </mesh>
      {[1.35, 1.9, 2.45].map((height, index) => (
        <mesh key={height} position={[0, height, 0]} rotation={[Math.PI / 2, 0, index * 0.5]}>
          <torusGeometry args={[0.62 + index * 0.28, 0.025, 8, 60]} />
          <meshBasicMaterial color={index === 1 ? '#5ee7f0' : '#34d399'} transparent opacity={active ? 0.95 : 0.5} />
        </mesh>
      ))}
      <mesh position={[0, 1.95, 0]}>
        <octahedronGeometry args={[0.32]} />
        <meshBasicMaterial color="#5ee7f0" wireframe />
      </mesh>
      <pointLight position={[0, 1.5, 0]} color="#2dd4bf" intensity={active ? 24 : 10} distance={7} />
    </group>
  );
}

function CommerceDistrict({ active, onSelect }: { active: boolean; onSelect: () => void }) {
  const shops = [
    [-0.9, 0.45, 0], [0.2, 0.7, -0.35], [1.15, 0.4, 0.2], [-0.25, 0.3, 0.95],
  ] as const;
  return (
    <group position={[2.9, 0, -4.2]} onClick={(event) => { event.stopPropagation(); onSelect(); }}>
      {shops.map((position, index) => (
        <mesh key={index} position={position}>
          <boxGeometry args={[0.85, index === 1 ? 1.4 : 0.8, 0.85]} />
          <meshStandardMaterial color="#24243f" emissive={index % 2 ? '#f59e0b' : '#8b5cf6'} emissiveIntensity={active ? 0.9 : 0.16} metalness={0.55} roughness={0.48} />
        </mesh>
      ))}
      <mesh position={[0.15, 0.05, 0.2]} rotation={[-Math.PI / 2, 0, 0.4]}>
        <torusGeometry args={[2.1, 0.045, 8, 80, Math.PI * 1.6]} />
        <meshBasicMaterial color="#fbbf24" transparent opacity={active ? 0.9 : 0.38} />
      </mesh>
    </group>
  );
}

function Observatory({ active, onSelect }: { active: boolean; onSelect: () => void }) {
  return (
    <group position={[-4.25, 0, -4.15]} onClick={(event) => { event.stopPropagation(); onSelect(); }}>
      <mesh position={[0, 0.45, 0]}>
        <cylinderGeometry args={[1.55, 1.8, 0.9, 20]} />
        <meshStandardMaterial color="#191d3d" emissive="#6366f1" emissiveIntensity={active ? 0.92 : 0.18} metalness={0.6} roughness={0.3} />
      </mesh>
      <mesh position={[0, 1.25, 0]} scale={[1, 0.68, 1]}>
        <sphereGeometry args={[1.25, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#1e1b4b" emissive="#a78bfa" emissiveIntensity={active ? 1.4 : 0.4} transparent opacity={0.72} wireframe />
      </mesh>
      <pointLight position={[0, 1.1, 0]} color="#a78bfa" intensity={active ? 22 : 8} distance={6} />
    </group>
  );
}

function LaunchPlatform({ active, onSelect }: { active: boolean; onSelect: () => void }) {
  return (
    <group position={[0.1, 0, 4.2]} onClick={(event) => { event.stopPropagation(); onSelect(); }}>
      <mesh position={[0, 0.18, 0]}>
        <cylinderGeometry args={[2.3, 2.55, 0.36, 32]} />
        <meshStandardMaterial color="#11233c" emissive="#0ea5e9" emissiveIntensity={active ? 0.85 : 0.2} metalness={0.75} roughness={0.28} />
      </mesh>
      {[1, 1.55, 2.1].map((radius, index) => (
        <mesh key={radius} position={[0, 0.39 + index * 0.015, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <torusGeometry args={[radius, 0.026, 8, 80]} />
          <meshBasicMaterial color={index === 1 ? '#a78bfa' : '#38bdf8'} transparent opacity={active ? 0.95 : 0.46} />
        </mesh>
      ))}
      <pointLight position={[0, 1, 0]} color="#38bdf8" intensity={active ? 24 : 9} distance={7} />
    </group>
  );
}

function TransitLine({ active, onSelect }: { active: boolean; onSelect: () => void }) {
  return (
    <group onClick={(event) => { event.stopPropagation(); onSelect(); }}>
      <mesh position={[0.3, 0.13, -0.55]} rotation={[-Math.PI / 2, 0, 0.42]}>
        <torusGeometry args={[5.05, 0.065, 10, 180, Math.PI * 1.5]} />
        <meshBasicMaterial color={active ? '#ffffff' : '#22d3ee'} transparent opacity={active ? 0.95 : 0.54} />
      </mesh>
      {[-2.2, 0.35, 2.85].map((x) => (
        <mesh key={x} position={[x, 0.5, 2.3 - Math.abs(x) * 0.4]}>
          <boxGeometry args={[0.75, 0.42, 0.38]} />
          <meshStandardMaterial color="#13283f" emissive="#5ee7f0" emissiveIntensity={active ? 0.9 : 0.2} />
        </mesh>
      ))}
    </group>
  );
}

function City({ activeId, reducedMotion, onSelect }: Pick<SignalWorldProps, 'activeId' | 'reducedMotion' | 'onSelect'>) {
  const city = useRef<Group>(null);
  useFrame(({ pointer }) => {
    if (!city.current || reducedMotion) return;
    city.current.rotation.y += (pointer.x * 0.032 - city.current.rotation.y) * 0.018;
    city.current.rotation.x += (-pointer.y * 0.012 - city.current.rotation.x) * 0.018;
  });

  return (
    <group ref={city} rotation={[-0.035, -0.05, 0]}>
      <gridHelper args={[30, 30, '#334a78', '#172036']} position={[0, 0, 0]} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]}>
        <planeGeometry args={[34, 34]} />
        <meshStandardMaterial color="#070b16" metalness={0.5} roughness={0.8} />
      </mesh>
      {towers.map((tower, index) => (
        <mesh key={index} position={tower.position} scale={tower.scale}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color={tower.color} emissive={index % 2 === 0 ? '#0891b2' : '#4c1d95'} emissiveIntensity={0.18} metalness={0.62} roughness={0.42} />
        </mesh>
      ))}
      <SignalCore active={activeId === 'core' || activeId === 'identity'} reducedMotion={reducedMotion} onSelect={() => onSelect('core')} />
      <BroadcastTower active={activeId === 'broadcast'} reducedMotion={reducedMotion} onSelect={() => onSelect('broadcast')} />
      <SignalLaboratory active={activeId === 'laboratory'} onSelect={() => onSelect('laboratory')} />
      <CommerceDistrict active={activeId === 'commerce'} onSelect={() => onSelect('commerce')} />
      <TransitLine active={activeId === 'transit'} onSelect={() => onSelect('transit')} />
      <Observatory active={activeId === 'observatory'} onSelect={() => onSelect('observatory')} />
      <LaunchPlatform active={activeId === 'launch'} onSelect={() => onSelect('launch')} />
    </group>
  );
}

export default function SignalWorld({
  activeId,
  exploreMode,
  reducedMotion,
  onSelect,
  onExitExplore,
}: SignalWorldProps) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={reducedMotion && !exploreMode ? 'demand' : 'always'}
      camera={{ position: cameraStops.identity.position, fov: 44 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      <fog attach="fog" args={['#060913', 13, 31]} />
      <ambientLight intensity={0.72} color="#93c5fd" />
      <directionalLight position={[4, 8, 6]} intensity={1.15} color="#e0f2fe" />
      <Stars radius={42} depth={24} count={reducedMotion ? 220 : 640} factor={2.1} saturation={0.15} fade speed={reducedMotion ? 0 : 0.2} />
      <City activeId={activeId} reducedMotion={reducedMotion} onSelect={onSelect} />
      <CameraRig activeId={activeId} exploreMode={exploreMode} reducedMotion={reducedMotion} />
      <ExplorationControls enabled={exploreMode} onExit={onExitExplore} />
      <AdaptiveDpr pixelated />
    </Canvas>
  );
}
