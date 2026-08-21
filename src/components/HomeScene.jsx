import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

function Presence({ progressRef, reduced }) {
  const group = useRef();
  const dust = useRef();
  const { gl } = useThree();
  const drag = useRef({ active: false, x: 0, y: 0, rx: 0, ry: 0 });

  useEffect(() => {
    const el = gl.domElement;
    el.style.cursor = "grab";
    const down = (e) => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      drag.current.active = true;
      drag.current.x = e.clientX;
      drag.current.y = e.clientY;
      el.style.cursor = "grabbing";
    };
    const move = (e) => {
      if (!drag.current.active) return;
      drag.current.ry += (e.clientX - drag.current.x) * 0.01;
      drag.current.rx += (e.clientY - drag.current.y) * 0.01;
      drag.current.x = e.clientX;
      drag.current.y = e.clientY;
    };
    const up = () => {
      drag.current.active = false;
      el.style.cursor = "grab";
    };
    el.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    return () => {
      el.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
  }, [gl]);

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
    const px = state.pointer.x || 0;
    const py = state.pointer.y || 0;
    if (group.current) {
      const targetY =
        p * Math.PI * 2.2 + t * 0.15 + drag.current.ry + px * 0.4;
      const targetX = drag.current.rx + py * 0.2;
      group.current.rotation.y += (targetY - group.current.rotation.y) * 0.08;
      group.current.rotation.x += (targetX - group.current.rotation.x) * 0.08;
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
