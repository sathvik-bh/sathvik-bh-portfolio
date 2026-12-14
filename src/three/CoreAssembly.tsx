import { useEffect, useMemo, useRef, type MutableRefObject } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import type { NormalizedPointer } from '../hooks/useMousePosition';
import {
  createMechanicalMaterials,
  interpolateMaterialsTheme,
} from './Materials';
import type { QualityProfile } from './QualityManager';

export interface ProjectedAnchor {
  id: string;
  x: number;
  y: number;
  visible: boolean;
}

export interface CoreAssemblyProps {
  pointerRef: MutableRefObject<NormalizedPointer>;
  hoveredRef: MutableRefObject<boolean>;
  explosionProgressRef?: MutableRefObject<number>;
  scrollStageProgressRef?: MutableRefObject<number>;
  reducedMotion: boolean;
  isLightTheme: boolean;
  quality: QualityProfile;
  baseScale?: number;
  inspectionMode?: boolean;
  selectedSubsystem?: number | null;
  onSelectSubsystem?: (index: number) => void;
  anchorsOutRef?: MutableRefObject<ProjectedAnchor[]>;
  isMobile?: boolean;
}

function createBeveledRingGeometry(
  outerRadius: number,
  innerRadius: number,
  depth: number,
  segments: number,
  bevelSegments: number
): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  for (let i = 0; i <= segments; i++) {
    const angle = (i / segments) * Math.PI * 2;
    const x = Math.cos(angle) * outerRadius;
    const y = Math.sin(angle) * outerRadius;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }

  const hole = new THREE.Path();
  for (let i = 0; i <= segments; i++) {
    const angle = (i / segments) * Math.PI * 2;
    const x = Math.cos(angle) * innerRadius;
    const y = Math.sin(angle) * innerRadius;
    if (i === 0) hole.moveTo(x, y);
    else hole.lineTo(x, y);
  }
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.026,
    bevelSize: 0.022,
    bevelSegments,
    curveSegments: segments,
  });
  geo.center();
  return geo;
}

function createArcSegmentGeometry(
  outerRadius: number,
  innerRadius: number,
  startAngle: number,
  endAngle: number,
  depth: number,
  bevelSegments: number
): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  const steps = 28;
  for (let i = 0; i <= steps; i++) {
    const a = startAngle + ((endAngle - startAngle) * i) / steps;
    const x = Math.cos(a) * outerRadius;
    const y = Math.sin(a) * outerRadius;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  for (let i = steps; i >= 0; i--) {
    const a = startAngle + ((endAngle - startAngle) * i) / steps;
    const x = Math.cos(a) * innerRadius;
    const y = Math.sin(a) * innerRadius;
    shape.lineTo(x, y);
  }
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.016,
    bevelSegments,
  });
  geo.center();
  return geo;
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smoothstep = (t: number) => t * t * (3 - 2 * t);
const range01 = (v: number, a: number, b: number) => clamp01((v - a) / (b - a));

// Pre-allocated anchor offsets to avoid GC pressure inside useFrame
const ANCHOR_OFFSETS = {
  frame: new THREE.Vector3(-0.75, 1.15, 0),
  logic: new THREE.Vector3(1.05, 0.65, 0),
  matrix: new THREE.Vector3(-0.55, -0.78, 0),
  core: new THREE.Vector3(0.45, -0.42, 0.25),
} as const;

export function CoreAssembly({
  pointerRef,
  hoveredRef,
  explosionProgressRef,
  scrollStageProgressRef,
  reducedMotion,
  isLightTheme,
  quality,
  baseScale = 0.88,
  inspectionMode = false,
  selectedSubsystem = null,
  onSelectSubsystem,
  anchorsOutRef,
  isMobile = false,
}: CoreAssemblyProps) {
  const assemblyRef = useRef<THREE.Group>(null);
  const frameRef = useRef<THREE.Group>(null);
  const logicRef = useRef<THREE.Group>(null);
  const matrixRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Group>(null);

  const ticksMeshRef = useRef<THREE.InstancedMesh>(null);
  const fastenersMeshRef = useRef<THREE.InstancedMesh>(null);
  const ceramicMeshRef = useRef<THREE.InstancedMesh>(null);

  const { camera, size, invalidate } = useThree();

  // Reusable projection vector (zero per-frame allocations)
  const projVec = useMemo(() => new THREE.Vector3(), []);

  // Frame-rate-independent pointer spring (±12° horizontal, ±8° vertical, ~0.4s response)
  const pointerRot = useRef({ x: 0.14, y: -0.26 });

  const materials = useMemo(
    () => createMechanicalMaterials(isLightTheme),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const geometries = useMemo(() => {
    const seg = quality.ringSegments;
    const bSeg = quality.bevelSegments;

    const outerChassis = createBeveledRingGeometry(1.76, 1.46, 0.22, seg, bSeg);
    const outerGroove = createBeveledRingGeometry(1.63, 1.56, 0.26, seg, bSeg);
    const midRotor = createBeveledRingGeometry(1.33, 1.07, 0.19, seg, bSeg);
    const logicCollar = createBeveledRingGeometry(1.16, 1.09, 0.24, seg, bSeg);
    const arcUpper = createArcSegmentGeometry(1.43, 1.24, -0.56, 0.56, 0.12, bSeg);
    const innerRing = createBeveledRingGeometry(0.96, 0.78, 0.16, Math.max(32, seg - 16), bSeg);

    const coreShell = new THREE.OctahedronGeometry(0.58, 1);
    const coreLattice = new THREE.IcosahedronGeometry(0.41, 0);
    const coreEmitterSphere = new THREE.OctahedronGeometry(0.22, 1);
    const coreBand = createBeveledRingGeometry(0.66, 0.56, 0.075, 40, bSeg);

    const copperPin = new THREE.CylinderGeometry(0.036, 0.036, 0.34, 14);
    const copperBus = new THREE.BoxGeometry(0.24, 0.055, 0.09);
    const tickBox = new THREE.BoxGeometry(0.022, 0.082, 0.028);
    const hexFastener = new THREE.CylinderGeometry(0.032, 0.032, 0.28, 6);
    const ceramicInsert = new THREE.BoxGeometry(0.19, 0.046, 0.095);

    return {
      outerChassis,
      outerGroove,
      midRotor,
      logicCollar,
      arcUpper,
      innerRing,
      coreShell,
      coreLattice,
      coreEmitterSphere,
      coreBand,
      copperPin,
      copperBus,
      tickBox,
      hexFastener,
      ceramicInsert,
      dispose: () => {
        outerChassis.dispose();
        outerGroove.dispose();
        midRotor.dispose();
        logicCollar.dispose();
        arcUpper.dispose();
        innerRing.dispose();
        coreShell.dispose();
        coreLattice.dispose();
        coreEmitterSphere.dispose();
        coreBand.dispose();
        copperPin.dispose();
        copperBus.dispose();
        tickBox.dispose();
        hexFastener.dispose();
        ceramicInsert.dispose();
      },
    };
  }, [quality.ringSegments, quality.bevelSegments]);

  useEffect(() => {
    return () => {
      geometries.dispose();
    };
  }, [geometries]);

  useEffect(() => {
    return () => {
      materials.dispose();
    };
  }, [materials]);

  // Populate instanced engraved ticks, hex fasteners, and ceramic inserts
  useEffect(() => {
    const dummy = new THREE.Object3D();

    if (ticksMeshRef.current) {
      const count = quality.tickCount;
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2;
        const r = 1.61;
        dummy.position.set(Math.cos(angle) * r, Math.sin(angle) * r, 0.13);
        dummy.rotation.set(0, 0, angle + Math.PI / 2);
        const isMajor = i % 4 === 0;
        dummy.scale.set(isMajor ? 1.45 : 1, isMajor ? 1.35 : 0.85, 1);
        dummy.updateMatrix();
        ticksMeshRef.current.setMatrixAt(i, dummy.matrix);
      }
      ticksMeshRef.current.instanceMatrix.needsUpdate = true;
    }

    if (fastenersMeshRef.current) {
      const count = quality.fastenerCount;
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + Math.PI / count;
        const r = 1.54;
        dummy.position.set(Math.cos(angle) * r, Math.sin(angle) * r, 0);
        dummy.rotation.set(Math.PI / 2, 0, angle);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        fastenersMeshRef.current.setMatrixAt(i, dummy.matrix);
      }
      fastenersMeshRef.current.instanceMatrix.needsUpdate = true;
    }

    if (ceramicMeshRef.current) {
      const count = 4;
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + Math.PI / 4;
        const r = 1.21;
        dummy.position.set(Math.cos(angle) * r, Math.sin(angle) * r, 0.095);
        dummy.rotation.set(0, 0, angle + Math.PI / 2);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        ceramicMeshRef.current.setMatrixAt(i, dummy.matrix);
      }
      ceramicMeshRef.current.instanceMatrix.needsUpdate = true;
    }
  }, [quality.tickCount, quality.fastenerCount]);

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const t = state.clock.getElapsedTime();

    // Normalized scroll progress across Stage 1-6 (0 when used in Hero)
    const p = scrollStageProgressRef?.current ?? 0;

    // Piecewise exploded curve matching Stages 1-6:
    // 0.00-0.15 Assembled -> 0.15-0.90 Progressive Disassembly -> 0.90-1.00 Reassembly
    let explode = explosionProgressRef?.current ?? 0;
    if (scrollStageProgressRef) {
      const dis = smoothstep(range01(p, 0.15, 0.78));
      const reassemble = smoothstep(range01(p, 0.89, 1.0));
      explode = dis * (1 - reassemble);
      if (explosionProgressRef) {
        explosionProgressRef.current = explode;
      }
    }

    // Stage 4 Intelligence highlight boost (0.55-0.75)
    const intelWindow =
      smoothstep(range01(p, 0.52, 0.62)) * (1 - smoothstep(range01(p, 0.74, 0.88)));

    const themeMoving = interpolateMaterialsTheme(
      materials,
      isLightTheme,
      dt,
      intelWindow,
      selectedSubsystem
    );
    if (themeMoving) invalidate();

    // Pointer physics (±12 deg horizontal, ±8 deg vertical, ~0.4s exponential damping)
    const maxYaw = THREE.MathUtils.degToRad(12);
    const maxPitch = THREE.MathUtils.degToRad(8);

    const pointerEnabled = !isMobile && !inspectionMode && !reducedMotion;
    const baseTiltX = 0.14;
    const baseTiltY = -0.26;

    const targetX =
      pointerEnabled && pointerRef.current.active
        ? baseTiltX - pointerRef.current.y * maxPitch
        : baseTiltX;
    const targetY =
      pointerEnabled && pointerRef.current.active
        ? baseTiltY + pointerRef.current.x * maxYaw
        : baseTiltY;

    // 1 - exp(-10 * dt) settles 98% within ~0.39s
    const dampAlpha = Math.min(1, 1 - Math.exp(-10.5 * dt));
    const dx = targetX - pointerRot.current.x;
    const dy = targetY - pointerRot.current.y;
    pointerRot.current.x += dx * dampAlpha;
    pointerRot.current.y += dy * dampAlpha;

    if (Math.abs(dx) > 0.001 || Math.abs(dy) > 0.001) {
      invalidate();
    }

    if (assemblyRef.current) {
      if (inspectionMode) {
        assemblyRef.current.rotation.set(0.12, -0.2, 0);
        assemblyRef.current.position.set(0, 0, 0);
      } else {
        // Stage 1: glides smoothly from subtle right composition (x: 0.75) to center (x: 0)
        // Stages 2-5: centered or subtly balanced opposite text side on desktop
        const stageCenterX = scrollStageProgressRef
          ? isMobile
            ? 0
            : (1 - smoothstep(range01(p, 0.0, 0.16))) * 0.65 +
              smoothstep(range01(p, 0.18, 0.35)) * 0.48 * (1 - smoothstep(range01(p, 0.86, 0.98)))
          : 0;

        // Scroll-driven macro camera-like orbit rotation on the assembly
        const scrollOrbitY = scrollStageProgressRef
          ? smoothstep(range01(p, 0.3, 0.6)) * 0.52 -
            smoothstep(range01(p, 0.72, 0.96)) * 0.32
          : 0;
        const scrollPitchX = scrollStageProgressRef
          ? smoothstep(range01(p, 0.15, 0.55)) * 0.22 -
            smoothstep(range01(p, 0.85, 1.0)) * 0.22
          : 0;

        assemblyRef.current.rotation.x = pointerRot.current.x + scrollPitchX;
        assemblyRef.current.rotation.y = pointerRot.current.y + scrollOrbitY;
        assemblyRef.current.position.x = stageCenterX;
        assemblyRef.current.position.y = reducedMotion
          ? 0
          : Math.sin(t * 0.75) * 0.04;
      }
    }

    // Mechanical axis separation across the 4 subsystems
    const sFrame = smoothstep(range01(explode, 0.0, 0.55));
    const sLogic = smoothstep(range01(explode, 0.18, 0.75));
    const sMatrix = smoothstep(range01(explode, 0.35, 0.92));
    const sCore = smoothstep(range01(explode, 0.45, 1.0));

    const speedBoost = hoveredRef.current ? 1.25 : 1;
    const idleZ = reducedMotion ? 0 : t * 0.08 * speedBoost;

    if (frameRef.current) {
      frameRef.current.position.z = -sFrame * 1.15;
      frameRef.current.position.x = -sFrame * 0.12;
      frameRef.current.rotation.z = idleZ + sFrame * 0.35;
      const scaleHighlight = selectedSubsystem === 0 ? 1.04 : 1;
      frameRef.current.scale.setScalar(scaleHighlight);
    }

    if (logicRef.current) {
      logicRef.current.position.z = -sLogic * 0.28;
      logicRef.current.position.y = sLogic * 0.1;
      logicRef.current.rotation.z = -idleZ * 1.65 - sLogic * 0.42;
      logicRef.current.rotation.x = reducedMotion ? 0 : Math.sin(t * 0.42) * 0.12;
      const scaleHighlight = selectedSubsystem === 1 ? 1.06 : 1;
      logicRef.current.scale.setScalar(scaleHighlight);
    }

    if (matrixRef.current) {
      matrixRef.current.position.z = sMatrix * 0.52;
      matrixRef.current.position.y = -sMatrix * 0.08;
      matrixRef.current.rotation.y = (reducedMotion ? 0 : t * 0.22 * speedBoost) + sMatrix * 0.38;
      matrixRef.current.rotation.x = 0.48 + (reducedMotion ? 0 : Math.cos(t * 0.48) * 0.14);
      const scaleHighlight = selectedSubsystem === 2 ? 1.08 : 1;
      matrixRef.current.scale.setScalar(scaleHighlight);
    }

    if (coreRef.current) {
      coreRef.current.position.z = sCore * 1.22;
      coreRef.current.rotation.y = (reducedMotion ? 0 : -t * 0.3 * speedBoost) - sCore * 0.45;
      coreRef.current.rotation.z = reducedMotion ? 0 : t * 0.16;
      const scaleHighlight = selectedSubsystem === 3 ? 1.12 : 1;
      coreRef.current.scale.setScalar(scaleHighlight);
    }

    // Project 3D component anchor coordinates using world center + pre-allocated perimeter offset
    // so SVG blueprint lines track Z/X separation cleanly with zero per-frame allocation.
    if (anchorsOutRef && !isMobile) {
      const groupRefs = [
        { id: 'frame', ref: frameRef, offset: ANCHOR_OFFSETS.frame },
        { id: 'logic', ref: logicRef, offset: ANCHOR_OFFSETS.logic },
        { id: 'matrix', ref: matrixRef, offset: ANCHOR_OFFSETS.matrix },
        { id: 'core', ref: coreRef, offset: ANCHOR_OFFSETS.core },
      ];

      anchorsOutRef.current = groupRefs.map(({ id, ref, offset }) => {
        if (!ref.current) return { id, x: 0, y: 0, visible: false };
        ref.current.getWorldPosition(projVec);
        projVec.add(offset);
        projVec.project(camera);
        return {
          id,
          x: (projVec.x * 0.5 + 0.5) * size.width,
          y: (-projVec.y * 0.5 + 0.5) * size.height,
          visible: projVec.z < 1 && projVec.z > -1,
        };
      });
    }
  });

  const pinAngles = [0, Math.PI / 2, Math.PI, (Math.PI * 3) / 2];

  const handlePartClick = (index: number) => (e: { stopPropagation: () => void }) => {
    if (!onSelectSubsystem) return;
    e.stopPropagation();
    onSelectSubsystem(index);
  };

  return (
    <group ref={assemblyRef} scale={baseScale}>
      {/* 01 — STRUCTURAL FRAME (Outer Titanium Chassis & Fasteners) */}
      <group ref={frameRef} onClick={handlePartClick(0)}>
        <mesh geometry={geometries.outerChassis} material={materials.brushedTitanium} />
        <mesh geometry={geometries.outerGroove} material={materials.matteGraphite} />

        <instancedMesh
          ref={ticksMeshRef}
          args={[geometries.tickBox, materials.engravedMark, quality.tickCount]}
        />

        <instancedMesh
          ref={fastenersMeshRef}
          args={[geometries.hexFastener, materials.anodizedAluminium, quality.fastenerCount]}
        />

        {pinAngles.map((angle, idx) => (
          <mesh
            key={idx}
            geometry={geometries.copperPin}
            material={materials.machinedCopper}
            position={[Math.cos(angle) * 1.61, Math.sin(angle) * 1.61, 0]}
            rotation={[0, 0, angle]}
          />
        ))}
      </group>

      {/* 02 — LOGIC ASSEMBLY (Graphite Rotor, Clamping Arcs & Orange Ceramic Inserts) */}
      <group ref={logicRef} onClick={handlePartClick(1)}>
        <mesh geometry={geometries.midRotor} material={materials.matteGraphite} />
        <mesh geometry={geometries.logicCollar} material={materials.anodizedAluminium} />

        <mesh
          geometry={geometries.arcUpper}
          material={materials.brushedTitanium}
          position={[0.74, 0, 0.13]}
        />
        <mesh
          geometry={geometries.arcUpper}
          material={materials.brushedTitanium}
          position={[-0.74, 0, -0.13]}
          rotation={[0, 0, Math.PI]}
        />

        <instancedMesh
          ref={ceramicMeshRef}
          args={[geometries.ceramicInsert, materials.burntOrangeCeramic, 4]}
        />
      </group>

      {/* 03 — CONNECTION MATRIX (Copper Bus Bridges & Inner Gimbal) */}
      <group ref={matrixRef} rotation={[0.48, 0.25, 0]} onClick={handlePartClick(2)}>
        <mesh geometry={geometries.innerRing} material={materials.anodizedAluminium} />

        {pinAngles.map((angle, idx) => (
          <mesh
            key={idx}
            geometry={geometries.copperBus}
            material={materials.machinedCopper}
            position={[Math.cos(angle) * 0.88, Math.sin(angle) * 0.88, 0]}
            rotation={[0, 0, angle]}
          />
        ))}

        <mesh
          geometry={geometries.copperPin}
          material={materials.machinedCopper}
          position={[0, 0.87, 0]}
        />
        <mesh
          geometry={geometries.copperPin}
          material={materials.machinedCopper}
          position={[0, -0.87, 0]}
        />
      </group>

      {/* 04 — COMPUTATIONAL CORE (Layered Optical Glass, Internal Lattice & Warm Ceramic Core) */}
      <group ref={coreRef} onClick={handlePartClick(3)}>
        <mesh geometry={geometries.coreEmitterSphere} material={materials.coreEmitter} />
        <mesh geometry={geometries.coreLattice} material={materials.matteGraphite} />
        <mesh geometry={geometries.coreShell} material={materials.opticalGlass} />
        <mesh
          geometry={geometries.coreBand}
          material={materials.burntOrangeCeramic}
          rotation={[Math.PI / 2, 0, 0]}
        />
        <mesh
          geometry={geometries.coreBand}
          material={materials.machinedCopper}
          rotation={[0, Math.PI / 4, 0]}
          scale={0.96}
        />
      </group>
    </group>
  );
}
