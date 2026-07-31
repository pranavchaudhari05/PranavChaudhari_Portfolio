import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Icosahedron, Sphere, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

export default function AIBrain({ mousePos }) {
  const brainRef = useRef();
  const innerRef = useRef();
  const ringRef1 = useRef();
  const ringRef2 = useRef();
  const glowRef = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;

    if (brainRef.current) {
      // Mouse parallax
      if (mousePos?.current) {
        brainRef.current.rotation.y += (mousePos.current.x * 0.5 - brainRef.current.rotation.y) * 0.05;
        brainRef.current.rotation.x += (-mousePos.current.y * 0.3 - brainRef.current.rotation.x) * 0.05;
      } else {
        brainRef.current.rotation.y = t * 0.2;
        brainRef.current.rotation.x = Math.sin(t * 0.15) * 0.1;
      }
      brainRef.current.position.y = Math.sin(t * 0.4) * 0.15;
    }

    if (innerRef.current) {
      innerRef.current.rotation.y = -t * 0.4;
      innerRef.current.rotation.z = t * 0.2;
    }

    if (ringRef1.current) {
      ringRef1.current.rotation.z = t * 0.4;
      ringRef1.current.rotation.x = Math.PI / 2 + Math.sin(t * 0.3) * 0.1;
    }

    if (ringRef2.current) {
      ringRef2.current.rotation.z = -t * 0.3;
      ringRef2.current.rotation.y = Math.PI / 3 + Math.sin(t * 0.2) * 0.15;
    }

    if (glowRef.current) {
      glowRef.current.material.opacity = 0.05 + Math.sin(t * 0.8) * 0.03;
    }
  });

  return (
    <group ref={brainRef} position={[0, 0, 0]}>
      {/* Outer glow sphere */}
      <Sphere ref={glowRef} args={[2.2, 32, 32]}>
        <meshStandardMaterial
          color="#8B5CF6"
          transparent
          opacity={0.06}
          side={THREE.BackSide}
        />
      </Sphere>

      {/* Main icosahedron brain */}
      <Icosahedron args={[1.2, 1]}>
        <MeshDistortMaterial
          color="#8B5CF6"
          emissive="#5B21B6"
          emissiveIntensity={0.4}
          metalness={0.8}
          roughness={0.1}
          distort={0.25}
          speed={2}
          wireframe={false}
          transparent
          opacity={0.85}
        />
      </Icosahedron>

      {/* Wireframe overlay */}
      <Icosahedron args={[1.22, 1]}>
        <meshStandardMaterial
          color="#60A5FA"
          emissive="#60A5FA"
          emissiveIntensity={0.3}
          wireframe
          transparent
          opacity={0.5}
        />
      </Icosahedron>

      {/* Inner core */}
      <group ref={innerRef}>
        <Icosahedron args={[0.55, 0]}>
          <meshStandardMaterial
            color="#A855F7"
            emissive="#A855F7"
            emissiveIntensity={0.8}
            metalness={0.9}
            roughness={0.05}
          />
        </Icosahedron>
      </group>

      {/* Orbital ring 1 */}
      <mesh ref={ringRef1} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.7, 0.012, 8, 100]} />
        <meshStandardMaterial
          color="#60A5FA"
          emissive="#60A5FA"
          emissiveIntensity={0.8}
          transparent
          opacity={0.7}
        />
      </mesh>

      {/* Orbital ring 2 */}
      <mesh ref={ringRef2} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[1.9, 0.008, 8, 100]} />
        <meshStandardMaterial
          color="#A855F7"
          emissive="#A855F7"
          emissiveIntensity={0.8}
          transparent
          opacity={0.5}
        />
      </mesh>

      {/* Energy nodes around brain */}
      {[0, 1, 2, 3, 4].map((i) => {
        const angle = (i / 5) * Math.PI * 2;
        return (
          <mesh
            key={i}
            position={[
              Math.cos(angle) * 1.6,
              Math.sin(angle * 0.5) * 0.3,
              Math.sin(angle) * 1.6,
            ]}
          >
            <sphereGeometry args={[0.06, 8, 8]} />
            <meshStandardMaterial
              color={i % 2 === 0 ? '#60A5FA' : '#A855F7'}
              emissive={i % 2 === 0 ? '#60A5FA' : '#A855F7'}
              emissiveIntensity={1.0}
            />
          </mesh>
        );
      })}
    </group>
  );
}
