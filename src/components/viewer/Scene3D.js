'use client';
import { Suspense, useMemo, useRef, useEffect } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { OrbitControls, Environment, Grid } from '@react-three/drei';
import useViewerStore from '@/store/useViewerStore';
import Room from './Room';

function SceneLighting() {
  const ambientIntensity = useViewerStore((s) => s.ambientIntensity);
  const directionalIntensity = useViewerStore((s) => s.directionalIntensity);

  return (
    <>
      <ambientLight intensity={ambientIntensity} color="#fff5ee" />
      <directionalLight
        position={[15, 20, 10]}
        intensity={directionalIntensity}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-far={50}
        shadow-camera-left={-15}
        shadow-camera-right={15}
        shadow-camera-top={15}
        shadow-camera-bottom={-15}
      />
      <directionalLight position={[-10, 15, -10]} intensity={directionalIntensity * 0.3} color="#e0e8ff" />
      <pointLight position={[0, 4, 0]} intensity={0.3} color="#fff0e0" />
    </>
  );
}

function SceneGrid() {
  const showGrid = useViewerStore((s) => s.showGrid);
  if (!showGrid) return null;
  return (
    <Grid
      position={[0, -0.01, 0]}
      args={[30, 30]}
      cellSize={0.5}
      cellThickness={0.4}
      cellColor="#1a1a25"
      sectionSize={2}
      sectionThickness={0.8}
      sectionColor="#2a2a35"
      fadeDistance={30}
      fadeStrength={1}
      infiniteGrid
    />
  );
}

/** Auto-adjusts the camera and controls to frame the model */
function CameraController({ center, modelSize }) {
  const { camera } = useThree();
  const controlsRef = useRef();
  const cameraPreset = useViewerStore((s) => s.cameraPreset);

  useEffect(() => {
    const dist = Math.max(modelSize * 1.2, 6);
    const positions = {
      perspective: [dist * 0.8, dist * 0.6, dist * 0.8],
      topDown: [0, dist * 1.5, 0.01],
      eyeLevel: [dist * 0.9, 1.7, 0],
      corner: [dist * 0.6, dist * 0.4, dist * 0.6],
    };

    const pos = positions[cameraPreset] || positions.perspective;
    camera.position.set(pos[0], pos[1], pos[2]);
    camera.lookAt(0, 1, 0);
    camera.updateProjectionMatrix();

    if (controlsRef.current) {
      controlsRef.current.target.set(0, 1, 0);
      controlsRef.current.update();
    }
  }, [cameraPreset, modelSize, camera]);

  return (
    <OrbitControls
      ref={controlsRef}
      target={[0, 1, 0]}
      enablePan
      enableZoom
      enableRotate
      maxPolarAngle={Math.PI * 0.85}
      minDistance={1}
      maxDistance={modelSize * 3}
      enableDamping
      dampingFactor={0.08}
    />
  );
}

export default function Scene3D({ rooms = [] }) {
  const center = useMemo(() => Room.calculateCenter(rooms), [rooms]);
  const modelSize = center.size || 8;

  return (
    <Canvas
      shadows
      camera={{ position: [modelSize, modelSize * 0.7, modelSize], fov: 55, near: 0.1, far: 100 }}
      gl={{ antialias: true, preserveDrawingBuffer: true }}
      style={{ width: '100%', height: '100%', background: '#0d0d12' }}
    >
      <Suspense fallback={null}>
        <SceneLighting />
        <SceneGrid />
        <Environment preset="apartment" background={false} />

        <group>
          {/* Ground plane */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
            <planeGeometry args={[50, 50]} />
            <meshStandardMaterial color="#1a1a20" roughness={1} />
          </mesh>

          {rooms.length > 0 ? (
            rooms.map((room, i) => (
              <Room key={room.id || i} room={room} centerX={center.x} centerZ={center.z} />
            ))
          ) : (
            <Room
              room={{ id: 'demo', type: 'living-room', label: 'Sample Room', x: 0, y: 0, width: 250, height: 200 }}
              centerX={2.5}
              centerZ={2}
            />
          )}
        </group>

        <CameraController center={center} modelSize={modelSize} />
      </Suspense>
    </Canvas>
  );
}
