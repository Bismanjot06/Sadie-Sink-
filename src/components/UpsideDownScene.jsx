import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Icosahedron } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function Gate({ progressRef, reduced }) {
  const group = useRef();
  const ring = useRef();
  const particles = useRef();

  const positions = useMemo(() => {
    const count = 700;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2.3 + Math.random() * 3.6;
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
      group.current.rotation.y = p * Math.PI * 2.2 + t * 0.05;
      group.current.rotation.x = p * 0.6 + Math.sin(t * 0.2) * 0.05;
      group.current.scale.setScalar(0.82 + p * 0.55);
    }
    if (ring.current) ring.current.rotation.z = p * Math.PI * 1.6;
    if (particles.current) particles.current.rotation.y -= delta * 0.02;
  });

  return (
    <group ref={group}>
      <Icosahedron args={[1.5, 1]}>
        <meshBasicMaterial color="#a5844c" wireframe transparent opacity={0.9} />
      </Icosahedron>
      <mesh>
        <sphereGeometry args={[0.92, 32, 32]} />
        <meshStandardMaterial
          color="#7e2e26"
          emissive="#7e2e26"
          emissiveIntensity={0.65}
          roughness={0.35}
          metalness={0.1}
        />
      </mesh>
      <mesh ref={ring} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.45, 0.028, 16, 140]} />
        <meshBasicMaterial color="#c6ab72" />
      </mesh>
      <points ref={particles} geometry={positions}>
        <pointsMaterial
          color="#a5844c"
          size={0.038}
          sizeAttenuation
          transparent
          opacity={0.85}
          depthWrite={false}
        />
      </points>
    </group>
  );
}

export default function UpsideDownScene({ progressRef, reduced }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 6.6], fov: 50 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      style={{ position: "absolute", inset: 0 }}
    >
      <ambientLight intensity={0.55} />
      <pointLight position={[4, 4, 4]} intensity={1.3} color="#c6ab72" />
      <pointLight position={[-4, -2, 2]} intensity={0.7} color="#7e2e26" />
      <Float speed={reduced ? 0 : 1.1} rotationIntensity={0.25} floatIntensity={0.5}>
        <Gate progressRef={progressRef} reduced={reduced} />
      </Float>
    </Canvas>
  );
}
