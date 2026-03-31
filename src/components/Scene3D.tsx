import { useRef, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Stars, Float, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { useLoading } from "../context/LoadingProvider";

/* ── Animated particle cloud ─────────────────── */
function Particles() {
  const ref = useRef<THREE.Points>(null);
  const count = 1400;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const palette = [[0.37,0.92,0.83],[0.51,0.55,0.97],[0.96,0.45,0.71]];
  for (let i = 0; i < count; i++) {
    positions[i*3]   = (Math.random()-0.5)*30;
    positions[i*3+1] = (Math.random()-0.5)*30;
    positions[i*3+2] = (Math.random()-0.5)*20;
    const c = palette[i % 3];
    colors[i*3] = c[0]; colors[i*3+1] = c[1]; colors[i*3+2] = c[2];
  }
  useFrame((s) => {
    if (ref.current) {
      ref.current.rotation.y = s.clock.elapsedTime * 0.03;
      ref.current.rotation.x = s.clock.elapsedTime * 0.015;
    }
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color"    args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.06} vertexColors transparent opacity={0.8} />
    </points>
  );
}

/* ── Wireframe floating shape ────────────────── */
function WireShape({ geo, color, position, speed }: any) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((s) => {
    if (ref.current) {
      ref.current.rotation.x = s.clock.elapsedTime * speed;
      ref.current.rotation.y = s.clock.elapsedTime * speed * 1.4;
    }
  });
  return (
    <Float speed={speed * 0.6} floatIntensity={0.8}>
      <mesh ref={ref} position={position} geometry={geo}>
        <meshBasicMaterial color={color} wireframe transparent opacity={0.18} />
      </mesh>
    </Float>
  );
}

/* ── Central glowing orb ─────────────────────── */
function CenterOrb() {
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const ring1 = useRef<THREE.Mesh>(null);
  const ring2 = useRef<THREE.Mesh>(null);

  useFrame((s) => {
    const t = s.clock.elapsedTime;
    if (outerRef.current) { outerRef.current.rotation.y = t*0.2; outerRef.current.rotation.x = t*0.12; }
    if (innerRef.current) { innerRef.current.rotation.x = -t*0.18; innerRef.current.rotation.z = t*0.14; }
    if (ring1.current)  ring1.current.rotation.z = t*0.4;
    if (ring2.current)  ring2.current.rotation.x = t*0.3;
  });

  const icoGeo = new THREE.IcosahedronGeometry(1.5, 1);
  const torusGeo = new THREE.TorusGeometry(2.4, 0.025, 8, 80);

  return (
    <Float speed={1} floatIntensity={0.4}>
      <group>
        {/* outer wireframe */}
        <mesh ref={outerRef} geometry={icoGeo}>
          <meshBasicMaterial color="#5eead4" wireframe transparent opacity={0.2} />
        </mesh>
        {/* inner solid */}
        <mesh ref={innerRef}>
          <icosahedronGeometry args={[0.9, 0]} />
          <meshStandardMaterial color="#818cf8" metalness={1} roughness={0} />
        </mesh>
        {/* orbit rings */}
        <mesh ref={ring1} geometry={torusGeo}>
          <meshBasicMaterial color="#5eead4" transparent opacity={0.35} />
        </mesh>
        <mesh ref={ring2} rotation={[Math.PI/2.5, 0, 0]} geometry={torusGeo}>
          <meshBasicMaterial color="#f472b6" transparent opacity={0.25} />
        </mesh>
      </group>
    </Float>
  );
}

/* ── Main exported Scene ─────────────────────── */
const Scene3D = () => {
  const { setIsLoading } = useLoading();

  useEffect(() => {
    const t = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(t);
  }, [setIsLoading]);

  const icoGeo   = new THREE.IcosahedronGeometry(1.3, 0);
  const octaGeo  = new THREE.OctahedronGeometry(1.1, 0);
  const tetraGeo = new THREE.TetrahedronGeometry(1.2, 0);

  return (
    <div style={{ position:"fixed", inset:0, zIndex:0, pointerEvents:"none" }}>
      <Canvas camera={{ position:[0,0,9], fov:55 }} gl={{ antialias:true, alpha:true }}>
        <ambientLight intensity={0.4} />
        <pointLight position={[6,6,6]}   intensity={2}   color="#5eead4" />
        <pointLight position={[-6,-4,3]} intensity={1.5} color="#818cf8" />
        <pointLight position={[0,-6,-4]} intensity={1}   color="#f472b6" />

        <Stars radius={60} depth={50} count={2000} factor={3} saturation={0.4} fade speed={0.4} />
        <Particles />
        <CenterOrb />

        <WireShape geo={icoGeo}   color="#5eead4" position={[-5, 2.5,-3]} speed={0.25} />
        <WireShape geo={octaGeo}  color="#818cf8" position={[ 5,-2,  -2]} speed={0.3}  />
        <WireShape geo={tetraGeo} color="#f472b6" position={[ 3, 3.5,-4]} speed={0.2}  />
        <WireShape geo={icoGeo}   color="#fbbf24" position={[-3,-3.5,-2]} speed={0.22} />

        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.35} />
      </Canvas>
    </div>
  );
};

export default Scene3D;
