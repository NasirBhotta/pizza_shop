'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

function createBrandBadgeTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 192;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#F3E8D4';
    ctx.fillRect(0, 0, 256, 192);
    ctx.fillStyle = '#FF6A2B';
    ctx.fillRect(0, 0, 256, 34);
    ctx.beginPath();
    ctx.arc(128, 98, 40, 0, Math.PI * 2);
    ctx.fillStyle = '#FF6A2B';
    ctx.fill();
    ctx.fillStyle = '#14110F';
    ctx.font = '900 22px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('STONE', 128, 96);
    ctx.fillText('PIZZA', 128, 118);
    ctx.fillStyle = '#14110F';
    ctx.font = 'bold 16px monospace';
    ctx.fillText('HOT · PHALIA', 128, 168);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createBeamGradientTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, 'rgba(255, 232, 168, 0.0)');
    grad.addColorStop(0.25, 'rgba(255, 224, 148, 0.14)');
    grad.addColorStop(0.75, 'rgba(255, 234, 176, 0.42)');
    grad.addColorStop(1, 'rgba(255, 246, 214, 0.72)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildWheel(
  tireMat: THREE.Material,
  rimMat: THREE.Material,
  chromeMat: THREE.Material,
  caliperMat: THREE.Material,
): THREE.Group {
  const wheel = new THREE.Group();

  const tire = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.145, 18, 36), tireMat);
  wheel.add(tire);

  const outerRim = new THREE.Mesh(new THREE.TorusGeometry(0.29, 0.038, 14, 32), rimMat);
  wheel.add(outerRim);

  const hub = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.11, 0.16, 18).rotateX(Math.PI / 2),
    chromeMat,
  );
  wheel.add(hub);

  const brakeDisc = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.22, 0.025, 24).rotateX(Math.PI / 2),
    chromeMat,
  );
  brakeDisc.position.z = 0.06;
  wheel.add(brakeDisc);

  const caliper = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.11, 0.08), caliperMat);
  caliper.position.set(-0.16, 0.12, 0.06);
  wheel.add(caliper);

  // 8 sculpted radial alloy spokes
  for (let i = 0; i < 8; i++) {
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.54, 0.045), rimMat);
    spoke.rotation.z = (i * Math.PI) / 4;
    wheel.add(spoke);
  }

  return wheel;
}

const computeFraming = (w: number, h: number) => {
  const aspect = w / Math.max(1, h);
  const isPortrait = aspect < 0.95;
  const baseZ = isPortrait ? Math.min(16.2, 8.2 / Math.max(0.46, aspect * 1.08)) : 8.35;
  const scooterX = isPortrait ? -0.18 : -1.35;
  return { isPortrait, baseZ, scooterX };
};

/**
 * Real-time 60fps Three.js WebGL 3D Phalia Delivery World:
 * - Sculpted PBR Vespa-style Ember Delivery Scooter with clearcoat lacquer, chrome fork/handlebars/mirrors,
 *   volumetric 3D headlight cone + SpotLight, glowing LED taillight, 8-spoke spinning 3D alloy wheels,
 *   3D helmeted rider, insulated Stone Pizza thermal box + downloaded CC0 `/brands/stone-pizza/models/pizza-box.glb`
 * - Dynamic 3D Phalia boulevard with specular road reflections, glowing Yadgar Plaza & bazaar shopfronts,
 *   cast-iron streetlamps, swaying trees, far Punjab mosque domes & minarets, and glowing arrival veranda door!
 */
export function PhaliaDelivery3DCanvas({
  progress,
}: {
  readonly progress: number;
}) {
  const mountRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(progress);
  progressRef.current = progress;
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.22;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const fog = new THREE.FogExp2('#271828', 0.022);
    scene.fog = fog;

    let framing = computeFraming(width, height);
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 120);
    camera.position.set(-0.6, 2.05, framing.baseZ);

    // --- LIGHTING ---
    const hemiLight = new THREE.HemisphereLight('#FFB06B', '#281814', 1.35);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#FFA458', 2.2);
    keyLight.position.set(8, 12, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#FF7A2F', 1.45);
    rimLight.position.set(-7, 5, -6);
    scene.add(rimLight);

    const wheelFill = new THREE.DirectionalLight('#FFD8A8', 1.05);
    wheelFill.position.set(2.5, 1.0, 7.5);
    scene.add(wheelFill);

    // --- SHARED PBR MATERIALS ---
    const emberBodyMat = new THREE.MeshPhysicalMaterial({
      color: '#FF6A2B',
      roughness: 0.22,
      metalness: 0.12,
      clearcoat: 0.92,
      clearcoatRoughness: 0.12,
    });
    const creamTrimMat = new THREE.MeshPhysicalMaterial({
      color: '#F3E8D4',
      roughness: 0.28,
      metalness: 0.08,
      clearcoat: 0.65,
    });
    const chromeMat = new THREE.MeshStandardMaterial({
      color: '#EAECEF',
      roughness: 0.16,
      metalness: 0.92,
    });
    const leatherMat = new THREE.MeshStandardMaterial({
      color: '#1C1613',
      roughness: 0.62,
      metalness: 0.06,
    });
    const jacketMat = new THREE.MeshStandardMaterial({
      color: '#231C18',
      roughness: 0.54,
      metalness: 0.08,
    });
    const visorMat = new THREE.MeshPhysicalMaterial({
      color: '#0D1017',
      roughness: 0.08,
      metalness: 0.45,
      clearcoat: 1.0,
    });
    const tireMat = new THREE.MeshStandardMaterial({
      color: '#141210',
      roughness: 0.78,
      metalness: 0.05,
    });
    const headlightLensMat = new THREE.MeshStandardMaterial({
      color: '#FFF6D6',
      emissive: '#FFD982',
      emissiveIntensity: 2.8,
      roughness: 0.1,
    });
    const taillightMat = new THREE.MeshStandardMaterial({
      color: '#FF3B24',
      emissive: '#FF2210',
      emissiveIntensity: 2.6,
      roughness: 0.2,
    });

    const badgeTex = createBrandBadgeTexture();
    const boxSideMat = new THREE.MeshStandardMaterial({
      map: badgeTex,
      roughness: 0.36,
      metalness: 0.05,
    });

    // =========================================================================
    // 1. SCULPTED 3D VESPA-STYLE EMBER DELIVERY SCOOTER + RIDER + GLB PIZZA BOX
    // =========================================================================
    const scooterRoot = new THREE.Group();
    scooterRoot.position.set(framing.scooterX, -1.18, 0.4);
    scene.add(scooterRoot);

    const chassis = new THREE.Group();
    scooterRoot.add(chassis);

    // Classic Wasp-Tail Rear Engine Cowls (left + right sculpted bulbous side pods)
    const cowlGeo = new THREE.SphereGeometry(0.56, 28, 22);
    cowlGeo.scale(1.38, 0.76, 0.68);
    const leftCowl = new THREE.Mesh(cowlGeo, emberBodyMat);
    leftCowl.position.set(-0.88, 0.82, 0.18);
    const rightCowl = new THREE.Mesh(cowlGeo, emberBodyMat);
    rightCowl.position.set(-0.88, 0.82, -0.18);
    chassis.add(leftCowl, rightCowl);

    // Chrome Side Spears on Rear Cowls
    const spearGeo = new THREE.CapsuleGeometry(0.026, 0.62, 8, 12);
    spearGeo.rotateZ(Math.PI / 2.15);
    const spearR = new THREE.Mesh(spearGeo, chromeMat);
    spearR.position.set(-0.86, 0.83, 0.56);
    const spearL = spearR.clone();
    spearL.position.z = -0.56;
    chassis.add(spearR, spearL);

    // Step-through Floorboard Deck & Underbody Pan
    const floorboard = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.13, 0.76), leatherMat);
    floorboard.position.set(0.06, 0.44, 0);
    chassis.add(floorboard);

    const underSkirt = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.14, 0.70), emberBodyMat);
    underSkirt.position.set(0.06, 0.35, 0);
    chassis.add(underSkirt);

    // Floorboard rubber grip strips
    for (const zOff of [-0.24, -0.10, 0.10, 0.24]) {
      const strip = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.02, 0.035), chromeMat);
      strip.position.set(0.05, 0.51, zOff);
      chassis.add(strip);
    }

    // Sculpted Curved Front Leg-Shield Apron (iconic Vespa front curve)
    const shieldCurve = new THREE.Mesh(
      new THREE.CylinderGeometry(0.42, 0.48, 1.18, 24, 1, false, -Math.PI * 0.48, Math.PI * 0.96),
      emberBodyMat,
    );
    shieldCurve.scale.set(0.52, 1, 0.95);
    shieldCurve.position.set(0.76, 1.02, 0);
    shieldCurve.rotation.z = 0.24;
    chassis.add(shieldCurve);

    // Front Nose Horn Cascade Tie (cream racing accent down the front apron)
    const hornTie = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.72, 10, 16), creamTrimMat);
    hornTie.position.set(0.97, 1.04, 0);
    hornTie.rotation.z = 0.24;
    chassis.add(hornTie);

    // Sculpted Front Wheel Mudguard Fender
    const frontFender = new THREE.Mesh(
      new THREE.SphereGeometry(0.46, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.52),
      emberBodyMat,
    );
    frontFender.scale.set(1.22, 0.82, 0.68);
    frontFender.position.set(1.14, 0.56, 0);
    frontFender.rotation.z = -0.15;
    chassis.add(frontFender);

    // Fender Chrome Crest
    const fenderCrest = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.05, 0.04), chromeMat);
    fenderCrest.position.set(1.16, 0.94, 0);
    fenderCrest.rotation.z = -0.14;
    chassis.add(fenderCrest);

    // Chrome Front Fork & Shock Spring
    const forkTube = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 1.12, 14), chromeMat);
    forkTube.position.set(0.98, 0.98, 0.14);
    forkTube.rotation.z = 0.25;
    chassis.add(forkTube);

    // Quilted Dual Leather Saddle Seat
    const seatGeo = new THREE.CapsuleGeometry(0.24, 0.72, 12, 18);
    seatGeo.rotateZ(Math.PI / 2);
    seatGeo.scale(1, 0.72, 1.18);
    const saddle = new THREE.Mesh(seatGeo, leatherMat);
    saddle.position.set(-0.56, 1.21, 0);
    chassis.add(saddle);

    // Seat Cream Piping Trim
    const seatTrim = new THREE.Mesh(
      new THREE.TorusGeometry(0.44, 0.022, 10, 28).rotateX(Math.PI / 2),
      creamTrimMat,
    );
    seatTrim.scale.set(1.32, 0.66, 1);
    seatTrim.position.set(-0.56, 1.14, 0);
    chassis.add(seatTrim);

    // Handlebar Headset Cowl & Round Vintage Chrome Headlight
    const headset = new THREE.Mesh(new THREE.SphereGeometry(0.22, 20, 18), emberBodyMat);
    headset.scale.set(1.15, 0.82, 1.35);
    headset.position.set(0.68, 1.66, 0);
    chassis.add(headset);

    const headlightBezel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.17, 0.14, 24).rotateZ(Math.PI / 2),
      chromeMat,
    );
    headlightBezel.position.set(0.84, 1.67, 0);
    chassis.add(headlightBezel);

    const headlightLens = new THREE.Mesh(
      new THREE.SphereGeometry(0.145, 20, 16),
      headlightLensMat,
    );
    headlightLens.scale.set(0.45, 1, 1);
    headlightLens.position.set(0.90, 1.67, 0);
    chassis.add(headlightLens);

    // Chrome Handlebars, Grips & Round Chrome Mirrors
    const barGeo = new THREE.CylinderGeometry(0.032, 0.032, 0.92, 12).rotateX(Math.PI / 2);
    const handlebar = new THREE.Mesh(barGeo, chromeMat);
    handlebar.position.set(0.64, 1.66, 0);
    chassis.add(handlebar);

    for (const side of [-1, 1]) {
      const grip = new THREE.Mesh(
        new THREE.CylinderGeometry(0.044, 0.044, 0.18, 12).rotateX(Math.PI / 2),
        leatherMat,
      );
      grip.position.set(0.62, 1.66, side * 0.44);
      chassis.add(grip);

      const mirrorStem = new THREE.Mesh(
        new THREE.CylinderGeometry(0.014, 0.014, 0.30, 8),
        chromeMat,
      );
      mirrorStem.position.set(0.65, 1.82, side * 0.34);
      mirrorStem.rotation.x = side * 0.24;
      chassis.add(mirrorStem);

      const mirrorHead = new THREE.Mesh(
        new THREE.CylinderGeometry(0.075, 0.075, 0.025, 16).rotateZ(Math.PI / 2),
        chromeMat,
      );
      mirrorHead.position.set(0.65, 1.97, side * 0.40);
      chassis.add(mirrorHead);
    }

    // Glowing Ruby Taillight & Rear Chrome Muffler
    const tailHousing = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.14, 0.24), chromeMat);
    tailHousing.position.set(-1.58, 0.84, 0);
    const tailLens = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.10, 0.20), taillightMat);
    tailLens.position.set(-1.62, 0.84, 0);
    chassis.add(tailHousing, tailLens);

    const tailPointLight = new THREE.PointLight('#FF2A14', 1.8, 3.6);
    tailPointLight.position.set(-1.75, 0.82, 0);
    chassis.add(tailPointLight);

    const muffler = new THREE.Mesh(
      new THREE.CylinderGeometry(0.075, 0.065, 0.68, 14).rotateZ(Math.PI / 2.1),
      chromeMat,
    );
    muffler.position.set(-1.05, 0.38, 0.42);
    chassis.add(muffler);

    // Chrome Rear Delivery Rack + Branded Insulated Thermal Stone Pizza Carrier
    const rackPlate = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.045, 0.78), chromeMat);
    rackPlate.position.set(-1.42, 1.18, 0);
    chassis.add(rackPlate);

    const rackStrutR = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.46, 8), chromeMat);
    rackStrutR.position.set(-1.32, 0.98, 0.30);
    rackStrutR.rotation.z = -0.35;
    const rackStrutL = rackStrutR.clone();
    rackStrutL.position.z = -0.30;
    chassis.add(rackStrutR, rackStrutL);

    // Multi-material Insulated Hot Stone Pizza Box (with custom branded CanvasTexture side panels!)
    const thermalBoxMats = [
      creamTrimMat,
      creamTrimMat,
      emberBodyMat,
      leatherMat,
      boxSideMat,
      boxSideMat,
    ];
    const thermalBox = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.62, 0.76), thermalBoxMats);
    thermalBox.position.set(-1.44, 1.52, 0);
    chassis.add(thermalBox);

    // Glowing hot thermal lid seam
    const hotSeam = new THREE.Mesh(
      new THREE.BoxGeometry(0.78, 0.035, 0.78),
      new THREE.MeshStandardMaterial({
        color: '#FFB347',
        emissive: '#FF6A2B',
        emissiveIntensity: 1.8,
      }),
    );
    hotSeam.position.set(-1.44, 1.72, 0);
    chassis.add(hotSeam);

    // Load downloaded CC0 3D Pizza Box GLB (`/brands/stone-pizza/models/pizza-box.glb`) strapped on top!
    const gltfLoader = new GLTFLoader();
    gltfLoader.load(
      '/brands/stone-pizza/models/pizza-box.glb',
      (gltf) => {
        const glbBox = gltf.scene;
        const boxBounds = new THREE.Box3().setFromObject(glbBox);
        const sz = new THREE.Vector3();
        boxBounds.getSize(sz);
        const normScale = 0.64 / Math.max(sz.x || 1, sz.z || 1);
        glbBox.scale.setScalar(normScale);
        glbBox.position.set(-1.44, 1.84, 0);
        glbBox.rotation.y = 0.06;
        chassis.add(glbBox);
      },
      undefined,
      () => {
        // Fallback is clean — thermalBox is already mounted
      },
    );

    // --- 3D HELMETED DELIVERY RIDER ---
    const rider = new THREE.Group();
    chassis.add(rider);

    // Rider Torso leaning slightly forward
    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.24, 0.48, 12, 18), jacketMat);
    torso.position.set(-0.34, 1.62, 0);
    torso.rotation.z = -0.26;
    rider.add(torso);

    // Reflective Ember Stone Pizza Jacket Stripe across chest & back
    const jacketStripe = new THREE.Mesh(new THREE.CylinderGeometry(0.248, 0.248, 0.09, 20), emberBodyMat);
    jacketStripe.position.set(-0.33, 1.66, 0);
    jacketStripe.rotation.z = -0.26;
    rider.add(jacketStripe);

    // Rider Glossy Ember Full-Face Helmet + Tinted Visor
    const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.235, 24, 20), emberBodyMat);
    helmet.scale.set(1.08, 1.02, 0.96);
    helmet.position.set(-0.18, 2.16, 0);
    rider.add(helmet);

    const visor = new THREE.Mesh(
      new THREE.SphereGeometry(0.242, 20, 16, -Math.PI * 0.34, Math.PI * 0.68, Math.PI * 0.28, Math.PI * 0.34),
      visorMat,
    );
    visor.rotation.y = Math.PI / 2;
    visor.position.set(-0.16, 2.16, 0);
    rider.add(visor);

    // Rider Arms & Gloves reaching to Chrome Handlebars
    for (const side of [-1, 1]) {
      const upperArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.082, 0.38, 8, 12), jacketMat);
      upperArm.position.set(-0.04, 1.78, side * 0.28);
      upperArm.rotation.z = -1.12;
      upperArm.rotation.y = side * -0.18;
      rider.add(upperArm);

      const forearm = new THREE.Mesh(new THREE.CapsuleGeometry(0.072, 0.36, 8, 12), jacketMat);
      forearm.position.set(0.36, 1.70, side * 0.38);
      forearm.rotation.z = -1.42;
      rider.add(forearm);

      const glove = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 12), leatherMat);
      glove.position.set(0.58, 1.67, side * 0.42);
      rider.add(glove);

      // Rider Thigh + Shin + Boot resting on floorboard
      const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.105, 0.42, 8, 12), leatherMat);
      thigh.position.set(-0.16, 1.18, side * 0.20);
      thigh.rotation.z = -1.16;
      rider.add(thigh);

      const shin = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.44, 8, 12), leatherMat);
      shin.position.set(0.12, 0.84, side * 0.22);
      shin.rotation.z = 0.16;
      rider.add(shin);

      const boot = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.12, 0.14), leatherMat);
      boot.position.set(0.22, 0.57, side * 0.22);
      rider.add(boot);
    }

    // --- VOLUMETRIC 3D HEADLIGHT CONE + REAL SPOTLIGHT ---
    const beamTex = createBeamGradientTexture();
    const beamConeGeo = new THREE.ConeGeometry(0.68, 4.5, 28, 1, true);
    beamConeGeo.translate(0, -2.25, 0);
    beamConeGeo.rotateZ(Math.PI / 2);
    const beamMat = new THREE.MeshBasicMaterial({
      map: beamTex,
      transparent: true,
      opacity: 0.36,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    });
    const headlightCone = new THREE.Mesh(beamConeGeo, beamMat);
    headlightCone.position.set(0.94, 1.66, 0);
    headlightCone.rotation.z = -0.21;
    chassis.add(headlightCone);

    const headSpot = new THREE.SpotLight('#FFE39E', 8.5, 18, Math.PI / 5.5, 0.65, 1.2);
    headSpot.position.set(0.95, 1.66, 0);
    const spotTarget = new THREE.Object3D();
    spotTarget.position.set(7.5, -0.2, 0);
    chassis.add(headSpot, spotTarget);
    headSpot.target = spotTarget;

    // --- SPINNING 3D ALLOY WHEELS ---
    const rearWheel = buildWheel(tireMat, creamTrimMat, chromeMat, emberBodyMat);
    rearWheel.position.set(-0.98, 0.56, 0);
    const frontWheel = buildWheel(tireMat, creamTrimMat, chromeMat, emberBodyMat);
    frontWheel.position.set(1.14, 0.56, 0);
    scooterRoot.add(rearWheel, frontWheel);

    // --- 3D HOT PIZZA EMBER & STEAM PARTICLE TRAIL ---
    const PARTICLE_COUNT = 26;
    const pPositions = new Float32Array(PARTICLE_COUNT * 3);
    const pSeeds = Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
      phase: (i / PARTICLE_COUNT) * Math.PI * 2,
      speed: 0.6 + (i % 5) * 0.18,
      ySpread: (i % 7) * 0.06,
      zSpread: ((i % 5) - 2) * 0.11,
    }));
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const pMat = new THREE.PointsMaterial({
      color: '#FFB347',
      size: 0.09,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const emberTrail = new THREE.Points(pGeo, pMat);
    scooterRoot.add(emberTrail);

    // =========================================================================
    // 2. 3D PHALIA BOULEVARD, REFLECTIVE ASPHALT, YADGAR PLAZA & MOSQUE SKYLINE
    // =========================================================================
    const roadMat = new THREE.MeshStandardMaterial({
      color: '#191412',
      roughness: 0.24,
      metalness: 0.28,
    });
    const road = new THREE.Mesh(new THREE.PlaneGeometry(180, 14), roadMat);
    road.rotation.x = -Math.PI / 2;
    road.position.set(10, -1.19, 1.2);
    scene.add(road);

    const sidewalkMat = new THREE.MeshStandardMaterial({ color: '#2B211C', roughness: 0.75 });
    const sidewalk = new THREE.Mesh(new THREE.BoxGeometry(180, 0.22, 6), sidewalkMat);
    sidewalk.position.set(10, -1.09, -4.6);
    scene.add(sidewalk);

    // Scrolling World Group (lane dashes, streetlamps, Yadgar Plaza shops, trees)
    const boulevard = new THREE.Group();
    scene.add(boulevard);

    const dashMat = new THREE.MeshStandardMaterial({
      color: '#F3E8D4',
      emissive: '#F3E8D4',
      emissiveIntensity: 0.22,
      roughness: 0.5,
    });
    for (let i = -8; i < 48; i++) {
      const dash = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.018, 0.13), dashMat);
      dash.position.set(i * 2.4, -1.18, 1.15);
      boulevard.add(dash);
    }

    // 3D Phalia Buildings, Glowing Shop Windows, Ember Awnings, Trees & Cast-Iron Streetlamps
    const bldgDarkA = new THREE.MeshStandardMaterial({ color: '#231A16', roughness: 0.82 });
    const bldgDarkB = new THREE.MeshStandardMaterial({ color: '#2D211B', roughness: 0.78 });
    const litWindowMat = new THREE.MeshStandardMaterial({
      color: '#FFD47E',
      emissive: '#FFB347',
      emissiveIntensity: 1.45,
      roughness: 0.2,
    });
    const foliageMat = new THREE.MeshStandardMaterial({ color: '#1E2A22', roughness: 0.85 });
    const lampBulbMat = new THREE.MeshStandardMaterial({
      color: '#FFF0C2',
      emissive: '#FFC566',
      emissiveIntensity: 2.8,
    });

    const streetLights: THREE.PointLight[] = [];

    for (let idx = -1; idx < 11; idx++) {
      const bx = idx * 8.6;

      // Building A (lower bazaar shop leaving upper 55% sky clear for sunset, moon & headline)
      const h1 = 1.65 + (idx % 3) * 0.36;
      const b1 = new THREE.Mesh(new THREE.BoxGeometry(3.5, h1, 2.8), idx % 2 === 0 ? bldgDarkA : bldgDarkB);
      b1.position.set(bx, -1.1 + h1 / 2, -7.4);
      boulevard.add(b1);

      // Parapet trim
      const p1 = new THREE.Mesh(new THREE.BoxGeometry(3.66, 0.14, 2.94), creamTrimMat);
      p1.position.set(bx, -1.1 + h1 + 0.05, -7.4);
      boulevard.add(p1);

      // Cantilevered Ember Awning
      const awning = new THREE.Mesh(new THREE.BoxGeometry(3.1, 0.13, 0.8), emberBodyMat);
      awning.position.set(bx, -0.05, -5.85);
      awning.rotation.x = 0.24;
      boulevard.add(awning);

      // Glowing Ground Shop Window + Upper Arched Windows (only on taller bays)
      const shopWin = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 0.78), litWindowMat);
      shopWin.position.set(bx, -0.55, -5.98);
      boulevard.add(shopWin);

      if (h1 > 1.9) {
        for (const wx of [-0.82, 0.82]) {
          const upWin = new THREE.Mesh(new THREE.PlaneGeometry(0.50, 0.56), litWindowMat);
          upWin.position.set(bx + wx, 0.42, -5.98);
          boulevard.add(upWin);
        }
      }

      // Building B (Slightly taller Plaza block beside it)
      const h2 = 2.15 + ((idx + 1) % 2) * 0.45;
      const b2 = new THREE.Mesh(new THREE.BoxGeometry(3.2, h2, 3.0), bldgDarkB);
      b2.position.set(bx + 4.1, -1.1 + h2 / 2, -7.7);
      boulevard.add(b2);

      for (const wy of [-0.35, 0.55]) {
        if (wy < h2 - 1.15) {
          const wA = new THREE.Mesh(new THREE.PlaneGeometry(0.52, 0.64), litWindowMat);
          wA.position.set(bx + 3.45, wy, -6.18);
          const wB = wA.clone();
          wB.position.x = bx + 4.75;
          boulevard.add(wA, wB);
        }
      }

      // 3D Roadside Tree
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.11, 1.15, 8), bldgDarkA);
      trunk.position.set(bx + 2.15, -0.52, -4.2);
      const canopy = new THREE.Mesh(new THREE.SphereGeometry(0.54, 14, 12), foliageMat);
      canopy.scale.set(1, 1.24, 1);
      canopy.position.set(bx + 2.15, 0.45, -4.2);
      boulevard.add(trunk, canopy);

      // Ornate Cast-Iron 3D Streetlamp
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.06, 2.65, 10), leatherMat);
      pole.position.set(bx + 6.2, 0.25, -3.4);
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.055, 0.72), leatherMat);
      arm.position.set(bx + 6.2, 1.55, -3.05);
      const globe = new THREE.Mesh(new THREE.SphereGeometry(0.13, 14, 12), lampBulbMat);
      globe.position.set(bx + 6.2, 1.44, -2.72);
      boulevard.add(pole, arm, globe);

      // Selective real PointLights on nearby lamps for road reflections without GPU overload
      if (idx >= 0 && idx <= 5) {
        const lampLight = new THREE.PointLight('#FFB958', 2.4, 9.5, 1.6);
        lampLight.position.set(bx + 6.2, 1.35, -2.7);
        boulevard.add(lampLight);
        streetLights.push(lampLight);
      }
    }

    // --- FAR HORIZON 3D PUNJAB MOSQUE DOME & TWIN MINARETS (Parallax Group) ---
    const horizonGroup = new THREE.Group();
    horizonGroup.position.set(12, -1.15, -19.5);
    horizonGroup.scale.setScalar(0.78);
    scene.add(horizonGroup);

    const mosqueMat = new THREE.MeshStandardMaterial({ color: '#1E1728', roughness: 0.9 });
    for (const mx of [-14, 6, 26]) {
      const baseHall = new THREE.Mesh(new THREE.BoxGeometry(6.4, 2.6, 3.0), mosqueMat);
      baseHall.position.set(mx, 1.3, 0);
      const mainDome = new THREE.Mesh(
        new THREE.SphereGeometry(1.55, 22, 16, 0, Math.PI * 2, 0, Math.PI * 0.55),
        mosqueMat,
      );
      mainDome.position.set(mx, 2.55, 0);
      const sideDomeL = new THREE.Mesh(
        new THREE.SphereGeometry(0.92, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.55),
        mosqueMat,
      );
      sideDomeL.position.set(mx - 2.0, 2.55, 0);
      const sideDomeR = sideDomeL.clone();
      sideDomeR.position.x = mx + 2.0;

      const minL = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 5.4, 12), mosqueMat);
      minL.position.set(mx - 3.6, 2.7, 0);
      const minCapL = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.85, 12), mosqueMat);
      minCapL.position.set(mx - 3.6, 5.8, 0);
      const minR = minL.clone();
      minR.position.x = mx + 3.6;
      const minCapR = minCapL.clone();
      minCapR.position.x = mx + 3.6;

      horizonGroup.add(baseHall, mainDome, sideDomeL, sideDomeR, minL, minCapL, minR, minCapR);
    }

    // --- ARRIVAL FINALE: WARMLY LIT 3D PAKISTANI COURTYARD BRICK HOME VERANDA ---
    const arrivalHome = new THREE.Group();
    arrivalHome.position.set(43.6, -1.1, -5.4);
    boulevard.add(arrivalHome);

    const homeWall = new THREE.Mesh(new THREE.BoxGeometry(4.4, 2.35, 2.0), bldgDarkB);
    homeWall.position.set(0, 1.175, -0.4);
    arrivalHome.add(homeWall);

    const homeRoof = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.18, 2.3), emberBodyMat);
    homeRoof.position.set(0, 2.42, -0.4);
    arrivalHome.add(homeRoof);

    // Glowing Golden Arched Veranda Doorway
    const doorGlowMat = new THREE.MeshStandardMaterial({
      color: '#FFE39C',
      emissive: '#FFB340',
      emissiveIntensity: 2.0,
      roughness: 0.2,
    });
    const doorRect = new THREE.Mesh(new THREE.BoxGeometry(1.12, 1.32, 0.14), doorGlowMat);
    doorRect.position.set(0, 0.66, 0.62);
    const doorArch = new THREE.Mesh(
      new THREE.CylinderGeometry(0.56, 0.56, 0.14, 24).rotateX(Math.PI / 2),
      doorGlowMat,
    );
    doorArch.position.set(0, 1.32, 0.62);
    arrivalHome.add(doorRect, doorArch);

    // Twin Warm Porch Lanterns + Gentle Golden Doorstep PointLight
    for (const lx of [-0.95, 0.95]) {
      const lantern = new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 12), lampBulbMat);
      lantern.position.set(lx, 1.45, 0.72);
      arrivalHome.add(lantern);
    }
    const porchLight = new THREE.PointLight('#FFC358', 2.6, 8.0, 1.4);
    porchLight.position.set(0, 1.5, 1.3);
    arrivalHome.add(porchLight);

    // --- SMOOTH 60FPS ANIMATION LOOP ---
    const sunsetSky = new THREE.Color('#FFB06B');
    const nightSky = new THREE.Color('#536DC8');
    const sunsetKey = new THREE.Color('#FFA052');
    const nightKey = new THREE.Color('#CBD8FF');
    const sunsetFog = new THREE.Color('#341E2B');
    const nightFog = new THREE.Color('#090C1E');

    let smoothP = progressRef.current;
    let prevP = smoothP;
    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      const targetP = progressRef.current;
      smoothP += (targetP - smoothP) * 0.14;
      const velocity = clamp01(Math.abs(targetP - prevP) * 24);
      const dir = targetP >= prevP ? 1 : -1;
      prevP = smoothP;

      const rideT = clamp01(smoothP / 0.92);
      const nightT = clamp01((smoothP - 0.08) / 0.78);

      // 1. Dynamic Sunset -> Starry Night Lighting & Fog Morph
      hemiLight.color.lerpColors(sunsetSky, nightSky, nightT);
      hemiLight.intensity = 1.38 - nightT * 0.52;
      keyLight.color.lerpColors(sunsetKey, nightKey, nightT);
      keyLight.intensity = 2.25 - nightT * 1.15;
      fog.color.lerpColors(sunsetFog, nightFog, nightT);

      // Headlight & Streetlamps brighten dramatically as night falls
      headSpot.intensity = 3.0 + nightT * 8.5;
      beamMat.opacity = 0.10 + nightT * 0.26;
      litWindowMat.emissiveIntensity = 0.55 + nightT * 1.35;
      for (const sl of streetLights) {
        sl.intensity = 0.4 + nightT * 2.8;
      }

      // 2. Parallax Boulevard & Horizon Motion (`x = 0 -> -42.5` brings `arrivalHome` right beside the scooter!)
      boulevard.position.x = -rideT * 42.6;
      horizonGroup.position.x = 12 - rideT * 14.5;

      // 3. Scooter Wheel Spin (3240 deg) + Suspension Bob + Acceleration Pitch
      const wheelAngle = -rideT * Math.PI * 20;
      rearWheel.rotation.z = wheelAngle;
      frontWheel.rotation.z = wheelAngle;

      const idleBob = Math.sin(elapsed * 7.5) * 0.018;
      chassis.position.y = idleBob;
      chassis.rotation.z = -dir * velocity * 0.045 + Math.sin(elapsed * 3.8) * 0.008;

      // 4. Live 3D Golden Pizza-Heat Ember Trail Streaming Behind Thermal Box
      const posAttr = pGeo.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const seed = pSeeds[i]!;
        const life = ((elapsed * seed.speed + seed.phase) % 1.0);
        const px = -1.78 - life * (1.5 + velocity * 1.8);
        const py = 1.62 + life * 0.48 + Math.sin(elapsed * 4 + seed.phase) * seed.ySpread;
        const pz = seed.zSpread * (0.4 + life);
        posAttr.setXYZ(i, px, py, pz);
      }
      posAttr.needsUpdate = true;

      // 5. Cinematic Responsive 3D Camera Orbit on Arrival (frames both scooter & glowing doorway!)
      const arrivalCamT = clamp01((smoothP - 0.66) / 0.30);
      camera.position.x =
        (framing.isPortrait ? -0.1 : -0.55) +
        arrivalCamT * (framing.isPortrait ? 0.55 : 1.15);
      camera.position.y = 1.95 - arrivalCamT * 0.12;
      camera.position.z = framing.baseZ + arrivalCamT * 0.65;
      camera.lookAt(
        (framing.isPortrait ? 0.05 : -0.35) +
          arrivalCamT * (framing.isPortrait ? 0.45 : 0.85),
        0.92,
        -0.6,
      );

      renderer.render(scene, camera);
    };

    animate();

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      framing = computeFraming(w, h);
      scooterRoot.position.x = framing.scooterX;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      badgeTex.dispose();
      beamTex.dispose();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry?.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material?.dispose();
          }
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglFailed) return null;

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[4]"
    />
  );
}

