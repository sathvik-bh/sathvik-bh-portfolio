import { useRef } from 'react';
import { Environment, Lightformer, ContactShadows } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

interface StudioLightingProps {
  isLightTheme: boolean;
  envResolution?: number;
  shadowResolution?: number;
  shadowY?: number;
}

/**
 * Self-contained procedural product-photography lighting rig.
 * Smoothly interpolates light intensity & warmth when switching between dark and light themes.
 */
export function StudioLighting({
  isLightTheme,
  envResolution = 128,
  shadowResolution = 256,
  shadowY = -2.05,
}: StudioLightingProps) {
  const ambientRef = useRef<THREE.AmbientLight>(null);
  const keyRef = useRef<THREE.DirectionalLight>(null);
  const fillRef = useRef<THREE.DirectionalLight>(null);
  const rimRef = useRef<THREE.PointLight>(null);
  const { invalidate } = useThree();

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const alpha = Math.min(1, 1 - Math.exp(-7 * dt));

    const targetAmbient = isLightTheme ? 0.56 : 0.34;
    const targetKey = isLightTheme ? 2.25 : 2.5;
    const targetFill = isLightTheme ? 1.05 : 1.25;
    const targetRim = isLightTheme ? 0.85 : 1.1;

    let moving = false;

    if (ambientRef.current) {
      const diff = Math.abs(targetAmbient - ambientRef.current.intensity);
      if (diff > 0.01) moving = true;
      ambientRef.current.intensity +=
        (targetAmbient - ambientRef.current.intensity) * alpha;
    }
    if (keyRef.current) {
      keyRef.current.intensity += (targetKey - keyRef.current.intensity) * alpha;
    }
    if (fillRef.current) {
      fillRef.current.intensity += (targetFill - fillRef.current.intensity) * alpha;
    }
    if (rimRef.current) {
      rimRef.current.intensity += (targetRim - rimRef.current.intensity) * alpha;
    }

    if (moving) invalidate();
  });

  return (
    <>
      <ambientLight ref={ambientRef} intensity={isLightTheme ? 0.56 : 0.34} />

      {/* Main studio key light */}
      <directionalLight
        ref={keyRef}
        position={[4.6, 5.4, 4.4]}
        intensity={isLightTheme ? 2.25 : 2.5}
        color="#fff6ec"
      />

      {/* Cool fill / edge separation */}
      <directionalLight
        ref={fillRef}
        position={[-4.6, -2.2, -3.4]}
        intensity={isLightTheme ? 1.05 : 1.25}
        color="#dbe8f6"
      />

      {/* Subtle warm copper/ceramic under-rim */}
      <pointLight
        ref={rimRef}
        position={[0, -2.6, 2.3]}
        intensity={isLightTheme ? 0.85 : 1.1}
        distance={9}
        color={isLightTheme ? '#b9360d' : '#ff6f3c'}
      />

      <Environment resolution={envResolution} frames={1}>
        <group rotation={[-Math.PI / 4, 0, 0]}>
          {/* Large overhead rectangular studio softbox */}
          <Lightformer
            form="rect"
            intensity={2.6}
            color="#fff8f0"
            scale={[8, 3.6, 1]}
            position={[0, 4.6, 1.5]}
            target={[0, 0, 0]}
          />
          {/* Side rectangular metallic rim */}
          <Lightformer
            form="rect"
            intensity={1.9}
            color="#dfeaf7"
            scale={[5.5, 1.6, 1]}
            position={[-4.8, 1.4, -2.8]}
            target={[0, 0, 0]}
          />
          {/* Right warm titanium bounce */}
          <Lightformer
            form="rect"
            intensity={1.1}
            color="#f5e6d8"
            scale={[4.5, 2.2, 1]}
            position={[4.8, 0.4, 1.8]}
            target={[0, 0, 0]}
          />
          {/* Subtle warm copper floor bounce */}
          <Lightformer
            form="rect"
            intensity={1.0}
            color="#b87345"
            scale={[6.5, 2.5, 1]}
            position={[2.2, -4.2, 1]}
            target={[0, 0, 0]}
          />
        </group>
      </Environment>

      {shadowResolution > 0 && (
        <ContactShadows
          position={[0, shadowY, 0]}
          opacity={isLightTheme ? 0.28 : 0.48}
          scale={7.2}
          blur={2.5}
          far={4}
          resolution={shadowResolution}
          frames={1}
          color={isLightTheme ? '#2a2620' : '#000000'}
        />
      )}
    </>
  );
}
