import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function FloatingCubes({ count = 8 }) {
  const meshRefs = useRef([]);

  const cubeData = useMemo(() => {
    const data = [];
    const colors = ['#8B5CF6', '#2563EB', '#A855F7', '#60A5FA', '#3B82F6'];
    for (let i = 0; i < count; i++) {
      data.push({
        position: [
          (Math.random() - 0.5) * 12,
          (Math.random() - 0.5) * 8,
          (Math.random() - 0.5) * 6 - 4,
        ],
        size: 0.15 + Math.random() * 0.25,
        color: colors[i % colors.length],
        speed: 0.3 + Math.random() * 0.5,
        offset: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.02,
      });
    }
    return data;
  }, [count]);

  useFrame((state) => {
    meshRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const { speed, offset, rotSpeed } = cubeData[i];
      mesh.position.y =
        cubeData[i].position[1] +
        Math.sin(state.clock.elapsedTime * speed + offset) * 0.4;
      mesh.rotation.x += rotSpeed;
      mesh.rotation.y += rotSpeed * 0.7;
    });
  });

  return (
    <group>
      {cubeData.map((cube, i) => (
        <mesh
          key={i}
          ref={(el) => (meshRefs.current[i] = el)}
          position={cube.position}
        >
          <boxGeometry args={[cube.size, cube.size, cube.size]} />
          <meshStandardMaterial
            color={cube.color}
            emissive={cube.color}
            emissiveIntensity={0.3}
            transparent
            opacity={0.6}
            wireframe={i % 3 === 0}
          />
        </mesh>
      ))}
    </group>
  );
}
