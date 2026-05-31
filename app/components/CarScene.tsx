'use client';
import { useRef, useEffect, Suspense } from 'react';
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber';
import { useGLTF, Environment, ContactShadows, MeshReflectorMaterial, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

function HeroCameraLookAt({ target }: { target: [number, number, number] }) {
  const { camera } = useThree();
  useEffect(() => {
    camera.lookAt(new THREE.Vector3(...target));
    camera.updateProjectionMatrix();
  }, [camera, target]);
  return null;
}

function FerrariModel({
  bodyColor = '#c0392b',
  offsetX = 0,
  interactive = false,
}: {
  bodyColor?: string;
  offsetX?: number;
  interactive?: boolean;
}) {
  const group = useRef<THREE.Group>(null);
  const { scene } = useGLTF('/models/ferrari.glb');
  const aoTexture = useLoader(THREE.TextureLoader, '/models/ferrari_ao.png');

  useEffect(() => {
    aoTexture.colorSpace = THREE.SRGBColorSpace;
    scene.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.castShadow = true;
        child.receiveShadow = true;
        // Apply AO map to all meshes
        if (child.material) {
          const mat = child.material as THREE.MeshStandardMaterial;
          mat.aoMap = aoTexture;
          mat.aoMapIntensity = 1.5;
          mat.needsUpdate = true;
        }
      }
    });
    // Set body color dynamically
    const bodyMesh = scene.getObjectByName('body') as THREE.Mesh;
    if (bodyMesh && bodyMesh.material) {
      const mat = bodyMesh.material as THREE.MeshStandardMaterial;
      mat.color.set(bodyColor);
      mat.metalness = 0.9;
      mat.roughness = 0.15;
      mat.needsUpdate = true;
    }
    // Enhance chrome material
    scene.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        const mat = child.material as THREE.MeshStandardMaterial;
        if (mat.name === 'metal_chrome') {
          mat.metalness = 1.0;
          mat.roughness = 0.05;
          mat.envMapIntensity = 2;
          mat.needsUpdate = true;
        }
        if (mat.name === 'Glass_Gray' || mat.name === 'Taillight_Glass' || mat.name === 'Projector_Glass') {
          mat.transparent = true;
          mat.opacity = mat.name === 'Glass_Gray' ? 0.15 : 0.8;
          mat.metalness = 0.1;
          mat.roughness = 0;
          mat.needsUpdate = true;
        }
      }
    });
  }, [scene, aoTexture, bodyColor]);

  useFrame((state) => {
    if (group.current && !interactive) {
      group.current.rotation.y += 0.0025;
      group.current.position.y = -0.18 + Math.sin(state.clock.elapsedTime * 0.4) * 0.02;
    }
  });

  return (
    <group ref={group} scale={[1, 1, 1]} position={[offsetX, -0.18, 0]}>
      <primitive object={scene} />
    </group>
  );
}

function Ground() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.2, 0]} receiveShadow>
      <planeGeometry args={[40, 40]} />
      <MeshReflectorMaterial
        blur={[400, 100]}
        resolution={1024}
        mixBlur={1}
        mixStrength={60}
        roughness={1}
        depthScale={1.2}
        minDepthThreshold={0.4}
        maxDepthThreshold={1.4}
        color="#080808"
        metalness={0.9}
        mirror={0}
      />
    </mesh>
  );
}

function GridLines() {
  // Subtle grid on the floor for a showroom feel
  const gridRef = useRef<THREE.GridHelper>(null);
  return (
    <gridHelper
      ref={gridRef}
      args={[30, 30, '#1a1a1a', '#111111']}
      position={[0, -0.19, 0]}
    />
  );
}

function SceneLights() {
  const light1 = useRef<THREE.SpotLight>(null);
  const light2 = useRef<THREE.SpotLight>(null);

  useFrame((state) => {
    // Slowly pulse accent light
    if (light1.current) {
      light1.current.intensity = 2 + Math.sin(state.clock.elapsedTime * 0.7) * 0.3;
    }
  });

  return (
    <>
      <ambientLight intensity={0.15} color="#ffffff" />
      {/* Key light - warm orange */}
      <spotLight
        ref={light1}
        position={[6, 10, 4]}
        angle={0.25}
        penumbra={0.8}
        intensity={2.5}
        color="#ff7733"
        castShadow
        shadow-mapSize={[2048, 2048]}
      />
      {/* Fill light - cool blue */}
      <spotLight
        ref={light2}
        position={[-8, 8, -6]}
        angle={0.3}
        penumbra={1}
        intensity={1.2}
        color="#3366ff"
        castShadow
      />
      {/* Top rim light - white */}
      <spotLight
        position={[0, 12, 0]}
        angle={0.4}
        penumbra={1}
        intensity={0.8}
        color="#ffffff"
      />
      {/* Low front accent */}
      <pointLight position={[4, 0.5, 5]} intensity={0.4} color="#ff6600" />
      {/* Under glow */}
      <pointLight position={[0, -0.1, 0]} intensity={0.2} color="#ff4400" />
    </>
  );
}

function LoadingFallback() {
  return (
    <mesh>
      <boxGeometry args={[0.1, 0.1, 0.1]} />
      <meshBasicMaterial color="#e8621a" />
    </mesh>
  );
}

export default function CarScene({
  bodyColor = '#c0392b',
  variant = 'default',
}: {
  bodyColor?: string;
  variant?: 'default' | 'hero' | 'interactive';
}) {
  const isHero = variant === 'hero';
  const isInteractive = variant === 'interactive';
  const carOffsetX = isHero ? 1.6 : 0;
  const lookTarget: [number, number, number] = [carOffsetX, -0.08, 0];

  const cameraConfig = isHero
    ? { position: [5.2, 1.25, 5.2] as [number, number, number], fov: 36 }
    : isInteractive
      ? { position: [4.8, 1.4, 5.5] as [number, number, number], fov: 38 }
      : { position: [3.5, 1.8, 6] as [number, number, number], fov: 40 };

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        touchAction: isInteractive ? 'none' : undefined,
      }}
    >
      <Canvas
        shadows
        dpr={[1, 2]}
        style={{ width: '100%', height: '100%', display: 'block' }}
        camera={cameraConfig}
        gl={{
          antialias: true,
          alpha: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 0.85,
        }}
      >
        {isHero && <HeroCameraLookAt target={lookTarget} />}
        {isInteractive && <HeroCameraLookAt target={[0, -0.08, 0]} />}
        <SceneLights />
        <Suspense fallback={<LoadingFallback />}>
          <FerrariModel bodyColor={bodyColor} offsetX={carOffsetX} interactive={isInteractive} />
          <Ground />
          <GridLines />
          <ContactShadows
            position={[carOffsetX, -0.19, 0]}
            opacity={0.9}
            scale={16}
            blur={2.5}
            far={4}
            color="#000000"
          />
          <Environment preset="night" />
        </Suspense>
        {isInteractive && (
          <OrbitControls
            enablePan={false}
            enableDamping
            dampingFactor={0.06}
            minDistance={3.5}
            maxDistance={10}
            minPolarAngle={Math.PI / 5}
            maxPolarAngle={Math.PI / 2.1}
            target={[0, -0.08, 0]}
            rotateSpeed={0.6}
            zoomSpeed={0.8}
          />
        )}
        <fog attach="fog" args={['#050505', 12, 40]} />
      </Canvas>
    </div>
  );
}

useGLTF.preload('/models/ferrari.glb');
