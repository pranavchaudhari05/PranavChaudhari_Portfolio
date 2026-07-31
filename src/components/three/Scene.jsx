import { Canvas } from '@react-three/fiber';
import { Stars, AdaptiveDpr } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { useFrame } from '@react-three/fiber';
import AIBrain from './AIBrain';
import NeuralNetwork from './NeuralNetwork';
import FloatingCubes from './FloatingCubes';
import Particles from './Particles';

function CameraRig({ mousePos }) {
  useFrame((state) => {
    if (mousePos?.current) {
      state.camera.position.x +=
        (mousePos.current.x * 0.8 - state.camera.position.x) * 0.02;
      state.camera.position.y +=
        (-mousePos.current.y * 0.4 - state.camera.position.y) * 0.02;
      state.camera.lookAt(0, 0, 0);
    }
  });
  return null;
}

function SceneContent({ mousePos }) {
  return (
    <>
      <fog attach="fog" args={['#050816', 15, 35]} />
      <ambientLight intensity={0.1} />
      <pointLight position={[5, 5, 5]} intensity={0.8} color="#8B5CF6" />
      <pointLight position={[-5, -5, -5]} intensity={0.5} color="#2563EB" />
      <pointLight position={[0, 3, 2]} intensity={0.6} color="#60A5FA" />
      <spotLight
        position={[0, 8, 0]}
        intensity={0.4}
        color="#A855F7"
        angle={0.6}
        penumbra={0.5}
      />

      <CameraRig mousePos={mousePos} />
      <Stars radius={60} depth={30} count={800} factor={2} saturation={0.3} fade speed={0.5} />
      <Particles count={1500} />
      <NeuralNetwork nodeCount={10} />
      <AIBrain mousePos={mousePos} />
      <FloatingCubes count={10} />

      <EffectComposer>
        <Bloom
          luminanceThreshold={0.3}
          luminanceSmoothing={0.9}
          intensity={0.8}
          radius={0.4}
        />
      </EffectComposer>
    </>
  );
}

export default function Scene({ mousePos }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 60 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      }}
      dpr={[1, 1.5]}
      style={{ width: '100%', height: '100%', background: 'transparent' }}
    >
      <AdaptiveDpr pixelated />
      <SceneContent mousePos={mousePos} />
    </Canvas>
  );
}
