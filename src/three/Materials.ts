import * as THREE from 'three';

export interface MechanicalMaterialSet {
  brushedTitanium: THREE.MeshStandardMaterial;
  anodizedAluminium: THREE.MeshStandardMaterial;
  matteGraphite: THREE.MeshStandardMaterial;
  burntOrangeCeramic: THREE.MeshPhysicalMaterial;
  machinedCopper: THREE.MeshStandardMaterial;
  engravedMark: THREE.MeshStandardMaterial;
  opticalGlass: THREE.MeshPhysicalMaterial;
  coreEmitter: THREE.MeshStandardMaterial;
  dispose: () => void;
}

/**
 * Generates a lightweight 256x256 directional brushed-metal roughness & micro-bump map.
 */
function createBrushedTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, size, size);
    for (let y = 0; y < size; y++) {
      const wave = Math.sin(y * 1.45) * 18 + Math.cos(y * 3.7) * 9;
      const micro = ((y * 73) % 19) - 9;
      const shade = Math.max(84, Math.min(182, Math.round(132 + wave + micro)));
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
      ctx.fillRect(0, y, size, 1);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(3, 3);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates a subtle 128x128 micro-grain roughness map for matte anodized graphite.
 */
function createGraphiteGrainTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const img = ctx.createImageData(size, size);
    const data = img.data;
    for (let i = 0; i < data.length; i += 4) {
      const idx = i / 4;
      const hash = ((idx * 1664525 + 1013904223) >>> 0) % 40;
      const v = 136 + hash;
      data[i] = v;
      data[i + 1] = v;
      data[i + 2] = v;
      data[i + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(4, 4);
  texture.needsUpdate = true;
  return texture;
}

const DARK_PALETTE = {
  titanium: new THREE.Color('#c0bdb4'),
  aluminium: new THREE.Color('#3b3a36'),
  graphite: new THREE.Color('#1c1c1a'),
  ceramic: new THREE.Color('#ff5a24'),
  ceramicEmissive: new THREE.Color('#6b1f05'),
  copper: new THREE.Color('#c27b4b'),
  engraved: new THREE.Color('#dcd7cc'),
  glass: new THREE.Color('#e8e4da'),
  emitter: new THREE.Color('#ff6a33'),
};

const LIGHT_PALETTE = {
  titanium: new THREE.Color('#97948c'),
  aluminium: new THREE.Color('#474641'),
  graphite: new THREE.Color('#272724'),
  ceramic: new THREE.Color('#b9360d'),
  ceramicEmissive: new THREE.Color('#471303'),
  copper: new THREE.Color('#9b5c33'),
  engraved: new THREE.Color('#292926'),
  glass: new THREE.Color('#d2cdc2'),
  emitter: new THREE.Color('#c94317'),
};

export function createMechanicalMaterials(isLightTheme: boolean): MechanicalMaterialSet {
  const brushedMap = createBrushedTexture();
  const grainMap = createGraphiteGrainTexture();
  const initial = isLightTheme ? LIGHT_PALETTE : DARK_PALETTE;

  const brushedTitanium = new THREE.MeshStandardMaterial({
    color: initial.titanium.clone(),
    metalness: 0.92,
    roughness: 0.25,
    roughnessMap: brushedMap,
    bumpMap: brushedMap,
    bumpScale: 0.006,
    envMapIntensity: 1.15,
  });

  const anodizedAluminium = new THREE.MeshStandardMaterial({
    color: initial.aluminium.clone(),
    metalness: 0.84,
    roughness: 0.35,
    roughnessMap: brushedMap,
    envMapIntensity: 1.0,
  });

  const matteGraphite = new THREE.MeshStandardMaterial({
    color: initial.graphite.clone(),
    metalness: 0.45,
    roughness: 0.62,
    roughnessMap: grainMap,
    bumpMap: grainMap,
    bumpScale: 0.004,
  });

  const burntOrangeCeramic = new THREE.MeshPhysicalMaterial({
    color: initial.ceramic.clone(),
    emissive: initial.ceramicEmissive.clone(),
    emissiveIntensity: 0.22,
    metalness: 0.06,
    roughness: 0.24,
    clearcoat: 0.72,
    clearcoatRoughness: 0.2,
  });

  const machinedCopper = new THREE.MeshStandardMaterial({
    color: initial.copper.clone(),
    metalness: 0.94,
    roughness: 0.22,
    roughnessMap: brushedMap,
    envMapIntensity: 1.15,
  });

  const engravedMark = new THREE.MeshStandardMaterial({
    color: initial.engraved.clone(),
    metalness: 0.72,
    roughness: 0.38,
  });

  const opticalGlass = new THREE.MeshPhysicalMaterial({
    color: initial.glass.clone(),
    metalness: 0.08,
    roughness: 0.1,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
    transparent: true,
    opacity: 0.38,
    depthWrite: false,
    envMapIntensity: 1.35,
  });

  const coreEmitter = new THREE.MeshStandardMaterial({
    color: initial.emitter.clone(),
    emissive: initial.ceramic.clone(),
    emissiveIntensity: 0.45,
    metalness: 0.15,
    roughness: 0.3,
  });

  return {
    brushedTitanium,
    anodizedAluminium,
    matteGraphite,
    burntOrangeCeramic,
    machinedCopper,
    engravedMark,
    opticalGlass,
    coreEmitter,
    dispose: () => {
      brushedMap.dispose();
      grainMap.dispose();
      brushedTitanium.dispose();
      anodizedAluminium.dispose();
      matteGraphite.dispose();
      burntOrangeCeramic.dispose();
      machinedCopper.dispose();
      engravedMark.dispose();
      opticalGlass.dispose();
      coreEmitter.dispose();
    },
  };
}

/**
 * Smoothly interpolates material tones & studio warmth when switching between dark and light themes.
 * Returns true while still converging so demand-rendered canvases know to keep invalidating.
 */
export function interpolateMaterialsTheme(
  materials: MechanicalMaterialSet,
  isLightTheme: boolean,
  dt: number,
  intelligenceBoost = 0,
  highlightedPart: number | null = null
): boolean {
  const target = isLightTheme ? LIGHT_PALETTE : DARK_PALETTE;
  const alpha = Math.min(1, 1 - Math.exp(-7 * dt));

  const pairs: Array<[THREE.Color, THREE.Color]> = [
    [materials.brushedTitanium.color, target.titanium],
    [materials.anodizedAluminium.color, target.aluminium],
    [materials.matteGraphite.color, target.graphite],
    [materials.burntOrangeCeramic.color, target.ceramic],
    [materials.burntOrangeCeramic.emissive, target.ceramicEmissive],
    [materials.machinedCopper.color, target.copper],
    [materials.engravedMark.color, target.engraved],
    [materials.opticalGlass.color, target.glass],
    [materials.coreEmitter.color, target.emitter],
    [materials.coreEmitter.emissive, target.ceramic],
  ];

  let maxDelta = 0;
  for (const [cur, dst] of pairs) {
    const diff =
      Math.abs(cur.r - dst.r) + Math.abs(cur.g - dst.g) + Math.abs(cur.b - dst.b);
    if (diff > maxDelta) maxDelta = diff;
    cur.lerp(dst, alpha);
  }

  const targetCeramicEmissive =
    0.2 + intelligenceBoost * 0.38 + (highlightedPart === 1 || highlightedPart === 3 ? 0.25 : 0);
  const targetEmitterIntensity =
    0.42 + intelligenceBoost * 0.65 + (highlightedPart === 3 ? 0.45 : 0);

  materials.burntOrangeCeramic.emissiveIntensity +=
    (targetCeramicEmissive - materials.burntOrangeCeramic.emissiveIntensity) * alpha;
  materials.coreEmitter.emissiveIntensity +=
    (targetEmitterIntensity - materials.coreEmitter.emissiveIntensity) * alpha;

  return maxDelta > 0.004;
}
