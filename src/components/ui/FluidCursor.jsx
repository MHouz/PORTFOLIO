import { useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { MeshTransmissionMaterial, Environment } from '@react-three/drei';
import { easing } from 'maath';
import * as THREE from 'three';

const Lens = ({ scale = 1, thickness = 2, ior = 1.2, chromaticAberration = 0.1, color = '#E31E24' }) => {
  const ref = useRef();
  const { viewport } = useThree();

  useFrame((state, delta) => {
    const { pointer } = state;
    // Map pointer to viewport coordinates
    const destX = (pointer.x * viewport.width) / 2;
    const destY = (pointer.y * viewport.height) / 2;
    
    easing.damp3(ref.current.position, [destX, destY, 2], 0.15, delta);
    
    // Slight rotation based on movement for dynamic feel
    easing.dampE(ref.current.rotation, [(pointer.y * Math.PI) / 4, (pointer.x * Math.PI) / 4, 0], 0.15, delta);
  });

  return (
    <mesh ref={ref} scale={scale}>
      {/* Flattened sphere creates a nice lens shape */}
      <sphereGeometry args={[1, 64, 64]} />
      <MeshTransmissionMaterial
        thickness={thickness}
        ior={ior}
        chromaticAberration={chromaticAberration}
        anisotropy={0.1}
        clearcoat={1}
        clearcoatRoughness={0.1}
        roughness={0}
        transmission={1}
        color={color}
        envMapIntensity={2}
      />
    </mesh>
  );
};

export default function FluidCursor() {
  return (
    <div className="absolute inset-0 z-50 pointer-events-none overflow-hidden">
      <Canvas 
        camera={{ position: [0, 0, 10], fov: 35 }} 
        gl={{ alpha: true }}
        eventSource={document.getElementById('root')} // Allow tracking mouse even if canvas is pointer-events-none
        eventPrefix="client"
      >
        <ambientLight intensity={1} />
        <directionalLight position={[10, 10, 10]} intensity={2} />
        
        {/* Environment map for glass reflections since there are no WebGL objects to refract */}
        <Environment preset="city" />
        
        <Lens scale={0.5} />
      </Canvas>
    </div>
  );
}
