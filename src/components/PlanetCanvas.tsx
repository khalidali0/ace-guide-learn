import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import { useRef, Suspense } from "react";
import * as THREE from "three";
import { TextureLoader } from "three";
import type { Planet } from "../data/planets";

const BASE = import.meta.env.BASE_URL;

const TEXTURE_PATHS: Record<string, string> = {
  earth:   `${BASE}textures/earth.jpg`,
  mars:    `${BASE}textures/mars.jpg`,
  moon:    `${BASE}textures/moon.jpg`,
  jupiter: `${BASE}textures/jupiter.jpg`,
};

const CLOUD_PATH = `${BASE}textures/earth_clouds.jpg`;

function PlanetMesh({ planet }: { planet: Planet }) {
  const meshRef  = useRef<THREE.Mesh>(null);
  const cloudRef = useRef<THREE.Mesh>(null);

  const texturePath = TEXTURE_PATHS[planet.id];
  const texture = useLoader(TextureLoader, texturePath);

  useFrame((_, delta) => {
    if (meshRef.current)  meshRef.current.rotation.y  += delta * 0.12;
    if (cloudRef.current) cloudRef.current.rotation.y += delta * 0.16;
  });

  return (
    <group>
      {/* planet sphere with real NASA texture */}
      <mesh ref={meshRef} castShadow>
        <sphereGeometry args={[1.4, 64, 64]} />
        <meshStandardMaterial
          map={texture}
          roughness={0.8}
          metalness={0.0}
        />
      </mesh>

      {/* cloud layer — Earth only */}
      {planet.id === "earth" && (
        <CloudLayer cloudRef={cloudRef} />
      )}

      {/* atmosphere glow */}
      <mesh>
        <sphereGeometry args={[1.52, 64, 64]} />
        <meshBasicMaterial
          color={planet.atmosphereColor ?? "#4fc3f7"}
          transparent
          opacity={0.07}
          side={THREE.BackSide}
        />
      </mesh>
    </group>
  );
}

function CloudLayer({ cloudRef }: { cloudRef: React.MutableRefObject<THREE.Mesh | null> }) {
  const cloudTex = useLoader(TextureLoader, CLOUD_PATH);
  return (
    <mesh ref={cloudRef}>
      <sphereGeometry args={[1.44, 64, 64]} />
      <meshStandardMaterial
        map={cloudTex}
        transparent
        opacity={0.35}
        depthWrite={false}
      />
    </mesh>
  );
}

function FallbackSphere({ planet }: { planet: Planet }) {
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame((_, d) => { if (meshRef.current) meshRef.current.rotation.y += d * 0.12; });
  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[1.4, 48, 48]} />
      <meshStandardMaterial color={planet.color} emissive={planet.emissive} emissiveIntensity={0.2} />
    </mesh>
  );
}

interface Props { planet: Planet; zoom: number; }

export default function PlanetCanvas({ planet, zoom }: Props) {
  return (
    <Canvas
      camera={{ position: [0, 0, zoom], fov: 42 }}
      style={{ background: "transparent" }}
      gl={{ alpha: true, antialias: true }}
    >
      {/* realistic three-point lighting */}
      <ambientLight intensity={0.08} />
      <directionalLight position={[5, 2, 4]}  intensity={2.2} color="#fff5e0" castShadow />
      <pointLight       position={[-6, -2, -4]} intensity={0.3} color="#3a4fff" />

      <Stars radius={100} depth={60} count={4000} factor={3.5} fade speed={0.4} />

      <Suspense fallback={<FallbackSphere planet={planet} />}>
        <PlanetMesh planet={planet} />
      </Suspense>

      <OrbitControls
        enablePan={false}
        enableZoom={false}
        minPolarAngle={Math.PI * 0.15}
        maxPolarAngle={Math.PI * 0.85}
        rotateSpeed={0.45}
      />
    </Canvas>
  );
}
