import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function Presence({ progressRef, reduced }) {
  const group = useRef();
  const dust = useRef();

  const positions = useMemo(() => {
    const count = 900;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2.4 + Math.random() * 3.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(arr, 3));
    return g;
  }, []);

  useFrame((state, delta) => {
    const p = progressRef.current || 0;
    const t = reduced ? 0 : state.clock.elapsedTime;
    if (group.current) {
      group.current.rotation.y = p * Math.PI * 2.2 + t * 0.08;
      group.current.rotation.z = p * 0.5 + Math.sin(t * 0.15) * 0.05;
      group.current.scale.setScalar(0.92 + p * 0.42);
    }
    if (dust.current) dust.current.rotation.y -= delta * 0.015;
  });

  return (
    <group ref={group}>
      <mesh>
        <torusKnotGeometry args={[1.15, 0.34, 200, 32]} />
        <meshBasicMaterial color="#a5844c" wireframe transparent opacity={0.92} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.44, 32, 32]} />
        <meshStandardMaterial
          color="#7e2e26"
          emissive="#7e2e26"
          emissiveIntensity={0.7}
          roughness={0.3}
          metalness={0.1}
        />
      </mesh>
      <points ref={dust} geometry={positions}>
        <pointsMaterial
          color="#c6ab72"
          size={0.032}
          sizeAttenuation
          transparent
          opacity={0.7}
          depthWrite={false}
        />
      </points>
    </group>
  );
}

export default function HomeScene({ progressRef, reduced }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 50 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      style={{ position: "absolute", inset: 0 }}
    >
      <ambientLight intensity={0.6} />
      <pointLight position={[4, 4, 4]} intensity={1.2} color="#c6ab72" />
      <pointLight position={[-4, -2, 2]} intensity={0.6} color="#7e2e26" />
      <Float speed={reduced ? 0 : 1} rotationIntensity={0.2} floatIntensity={0.4}>
        <Presence progressRef={progressRef} reduced={reduced} />
      </Float>
    </Canvas>
  );
}
