"use client";

import { Canvas } from "@react-three/fiber";
import { Float, OrbitControls, Sphere } from "@react-three/drei";

export default function ThreeBackground() {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas>
        <ambientLight intensity={0.5} />
        <directionalLight position={[2, 2, 2]} />

        <Float speed={2} rotationIntensity={2}>
          <Sphere args={[1.5, 64, 64]}>
            <meshStandardMaterial color="#7c3aed" wireframe />
          </Sphere>
        </Float>

        <OrbitControls enableZoom={false} autoRotate />
      </Canvas>
    </div>
  );
}