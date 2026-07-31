import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function NeuralEdge({ start, end, color }) {
  const ref = useRef();
  const points = useMemo(
    () => [new THREE.Vector3(...start), new THREE.Vector3(...end)],
    [start, end]
  );
  const geometry = useMemo(() => new THREE.BufferGeometry().setFromPoints(points), [points]);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.material.opacity =
      0.15 + Math.abs(Math.sin(state.clock.elapsedTime * 0.8 + start[0])) * 0.4;
  });

  return (
    <line ref={ref} geometry={geometry}>
      <lineBasicMaterial color={color} transparent opacity={0.3} linewidth={1} />
    </line>
  );
}

export default function NeuralNetwork({ nodeCount = 12 }) {
  const groupRef = useRef();

  const nodes = useMemo(() => {
    const arr = [];
    for (let i = 0; i < nodeCount; i++) {
      const theta = (i / nodeCount) * Math.PI * 2;
      const radius = 2.5 + Math.random() * 0.8;
      const height = (Math.random() - 0.5) * 3;
      arr.push([
        radius * Math.cos(theta),
        height,
        radius * Math.sin(theta),
      ]);
    }
    return arr;
  }, [nodeCount]);

  const edges = useMemo(() => {
    const e = [];
    const colors = ['#8B5CF6', '#60A5FA', '#A855F7', '#3B82F6'];
    nodes.forEach((node, i) => {
      const j1 = (i + 1) % nodes.length;
      const j2 = (i + 3) % nodes.length;
      e.push({ start: node, end: nodes[j1], color: colors[i % colors.length] });
      e.push({ start: node, end: nodes[j2], color: colors[(i + 2) % colors.length] });
    });
    return e;
  }, [nodes]);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.15;
    groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.08;
  });

  return (
    <group ref={groupRef}>
      {/* Edges */}
      {edges.map((edge, i) => (
        <NeuralEdge key={i} {...edge} />
      ))}

      {/* Nodes */}
      {nodes.map((pos, i) => (
        <mesh key={i} position={pos}>
          <sphereGeometry args={[0.08 + Math.random() * 0.06, 12, 12]} />
          <meshStandardMaterial
            color={i % 2 === 0 ? '#8B5CF6' : '#60A5FA'}
            emissive={i % 2 === 0 ? '#8B5CF6' : '#3B82F6'}
            emissiveIntensity={0.6}
          />
        </mesh>
      ))}
    </group>
  );
}
