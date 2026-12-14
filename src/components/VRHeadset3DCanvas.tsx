import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

interface VRHeadset3DCanvasProps {
  /** Shared smoothed progress (0..1) driven by unified rAF loop */
  smoothProgressRef: React.MutableRefObject<number>;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
  isActiveRef: React.MutableRefObject<boolean>;
  onWebGLUnsupported: () => void;
  reducedMotion: boolean;
  isCompactViewport: boolean;
}

function clamp(v: number, min = 0, max = 1) {
  return Math.max(min, Math.min(max, v));
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = clamp((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

/** Creates a smooth pill/stadium 2D Shape centered at (0,0) */
function createRoundedVisorShape(w: number, h: number, r: number) {
  const shape = new THREE.Shape();
  const hw = w / 2;
  const hh = h / 2;
  const rad = Math.min(r, hw, hh);

  shape.moveTo(-hw + rad, -hh);
  shape.lineTo(hw - rad, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + rad);
  shape.lineTo(hw, hh - rad);
  shape.quadraticCurveTo(hw, hh, hw - rad, hh);
  shape.lineTo(-hw + rad, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - rad);
  shape.lineTo(-hw, -hh + rad);
  shape.quadraticCurveTo(-hw, -hh, -hw + rad, -hh);
  return shape;
}

/** Gently wraps an extruded geometry horizontally so the visor has natural curvature */
function applyHorizontalCurvature(geo: THREE.BufferGeometry, curveRadius = 4.6) {
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const bend = (x * x) / (2 * curveRadius);
    pos.setZ(i, z - bend);
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
}

export function VRHeadset3DCanvas({
  smoothProgressRef,
  mouseRef,
  isActiveRef,
  onWebGLUnsupported,
  reducedMotion,
  isCompactViewport,
}: VRHeadset3DCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const lowPowerDevice =
      isCompactViewport || (typeof navigator !== 'undefined' && (navigator.hardwareConcurrency || 8) <= 4);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !lowPowerDevice,
        alpha: false,
        powerPreference: 'high-performance',
        stencil: false,
      });
    } catch {
      onWebGLUnsupported();
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, lowPowerDevice ? 1.25 : 1.75);
    renderer.setPixelRatio(dpr);
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setClearColor(0x080a0e, 1);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x080a0e, 0.042);

    const camera = new THREE.PerspectiveCamera(
      46,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.05,
      120
    );
    camera.position.set(0, 0.15, 6.4);

    // Lightweight Studio Environment reflections
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmrem.fromScene(roomEnv, 0.06);
    scene.environment = envRT.texture;
    roomEnv.dispose();

    // =====================================================
    // STUDIO LIGHTING
    // =====================================================
    const ambientLight = new THREE.AmbientLight(0xf0f6ff, 0.58);
    scene.add(ambientLight);

    const keyWhiteLight = new THREE.DirectionalLight(0xffffff, 1.5);
    keyWhiteLight.position.set(2.5, 4.4, 5.2);
    scene.add(keyWhiteLight);

    const blueRimLight = new THREE.DirectionalLight(0x52b8ff, 2.3);
    blueRimLight.position.set(-4.8, 2.8, 3.2);
    scene.add(blueRimLight);

    const violetRimLight = new THREE.DirectionalLight(0x9c7bff, 2.1);
    violetRimLight.position.set(4.5, 2.0, -3.5);
    scene.add(violetRimLight);

    const orangeAccentLight = new THREE.PointLight(0xff782e, 2.8, 13);
    orangeAccentLight.position.set(2.6, -1.6, 2.5);
    scene.add(orangeAccentLight);

    const lensGlowLight = new THREE.PointLight(0x52b8ff, 0, 8);
    lensGlowLight.position.set(0, 0, 0.5);
    scene.add(lensGlowLight);

    // Track geometries & materials for clean disposal on unmount
    const disposables: Array<{ dispose: () => void }> = [];
    const track = <T extends { dispose: () => void }>(item: T): T => {
      disposables.push(item);
      return item;
    };

    // =====================================================
    // OUTSIDE WORLD: META QUEST 3S + TOUCH PLUS CONTROLLERS
    // =====================================================
    const outsideGroup = new THREE.Group();
    scene.add(outsideGroup);

    const headsetGroup = new THREE.Group();
    outsideGroup.add(headsetGroup);

    const questWhiteShellMat = track(
      new THREE.MeshStandardMaterial({
        color: 0xf2f4f8,
        metalness: 0.06,
        roughness: 0.3,
        envMapIntensity: 0.95,
      })
    );

    const darkCharcoalInterfaceMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x1c1e23,
        metalness: 0.08,
        roughness: 0.85,
      })
    );

    const seamLineMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x101216,
        roughness: 0.7,
      })
    );

    const cameraBezelMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x0b0d12,
        metalness: 0.55,
        roughness: 0.24,
      })
    );

    const cameraGlassMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0x04070d,
        metalness: 0.15,
        roughness: 0.04,
        clearcoat: 1.0,
        clearcoatRoughness: 0.03,
        envMapIntensity: 2.2,
      })
    );

    const sensorBlueCollarMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x2a3954,
        metalness: 0.75,
        roughness: 0.22,
      })
    );

    const whiteFabricStrapMat = track(
      new THREE.MeshStandardMaterial({
        color: 0xe6eaf0,
        metalness: 0.02,
        roughness: 0.86,
      })
    );

    // 1. Curved Rounded-Pill Front Visor Shell (optimized segment counts)
    const visorGeo = track(
      new THREE.ExtrudeGeometry(createRoundedVisorShape(2.94, 1.48, 0.68), {
        depth: 0.64,
        bevelEnabled: true,
        bevelThickness: 0.18,
        bevelSize: 0.12,
        bevelSegments: lowPowerDevice ? 4 : 6,
        curveSegments: lowPowerDevice ? 16 : 24,
      })
    );
    visorGeo.center();
    applyHorizontalCurvature(visorGeo, 4.4);
    const mainVisor = new THREE.Mesh(visorGeo, questWhiteShellMat);
    mainVisor.position.z = 0.22;
    headsetGroup.add(mainVisor);

    // 2. Dark Charcoal Lower Facial Housing & Parting Seam
    const lowerHousingGeo = track(
      new THREE.ExtrudeGeometry(createRoundedVisorShape(2.88, 1.38, 0.64), {
        depth: 0.58,
        bevelEnabled: true,
        bevelThickness: 0.1,
        bevelSize: 0.08,
        bevelSegments: 4,
        curveSegments: lowPowerDevice ? 14 : 20,
      })
    );
    lowerHousingGeo.center();
    applyHorizontalCurvature(lowerHousingGeo, 4.4);
    const darkLowerHousing = new THREE.Mesh(lowerHousingGeo, darkCharcoalInterfaceMat);
    darkLowerHousing.position.set(0, -0.06, -0.36);
    headsetGroup.add(darkLowerHousing);

    const seamGeo = track(
      new THREE.ExtrudeGeometry(createRoundedVisorShape(2.96, 1.5, 0.69), {
        depth: 0.03,
        bevelEnabled: false,
        curveSegments: lowPowerDevice ? 14 : 20,
      })
    );
    seamGeo.center();
    applyHorizontalCurvature(seamGeo, 4.4);
    const partingSeam = new THREE.Mesh(seamGeo, seamLineMat);
    partingSeam.position.set(0, -0.01, -0.08);
    headsetGroup.add(partingSeam);

    const noseArch = new THREE.Mesh(
      track(new THREE.TorusGeometry(0.28, 0.11, 10, 20, Math.PI)),
      darkCharcoalInterfaceMat
    );
    noseArch.position.set(0, -0.68, -0.34);
    headsetGroup.add(noseArch);

    // 3. Twin Outward-Pointing 3-Sensor Clusters (shared reusable geometries)
    const sharedCollarGeo = track(new THREE.TorusGeometry(0.115 * 0.68, 0.012, 8, 22));
    const sharedGlassGeo = track(
      new THREE.SphereGeometry(0.115 * 0.72, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.34)
    );

    const buildSensorUnit = (x: number, y: number, radius: number, hasBlueCollar: boolean) => {
      const unit = new THREE.Group();
      const curveOffset = (x * x) / (2 * 4.4);
      unit.position.set(x, y, 0.72 - curveOffset);
      unit.rotation.y = x / 4.4;

      const bezel = new THREE.Mesh(
        track(new THREE.CylinderGeometry(radius, radius * 1.06, 0.035, 24)),
        cameraBezelMat
      );
      bezel.rotation.x = Math.PI / 2;
      unit.add(bezel);

      if (hasBlueCollar) {
        const collar = new THREE.Mesh(sharedCollarGeo, sensorBlueCollarMat);
        collar.position.z = 0.018;
        unit.add(collar);
      }

      const glass = new THREE.Mesh(sharedGlassGeo, cameraGlassMat);
      glass.rotation.x = Math.PI / 2;
      glass.position.z = -0.012;
      unit.add(glass);

      headsetGroup.add(unit);
    };

    buildSensorUnit(-0.4, -0.04, 0.115, true);
    buildSensorUnit(-0.4, -0.32, 0.115, true);
    buildSensorUnit(-0.63, -0.18, 0.112, false);

    buildSensorUnit(0.4, -0.04, 0.115, true);
    buildSensorUnit(0.4, -0.32, 0.115, true);
    buildSensorUnit(0.63, -0.18, 0.112, false);

    const statusLed = new THREE.Mesh(
      track(new THREE.CircleGeometry(0.018, 12)),
      track(new THREE.MeshBasicMaterial({ color: 0x52b8ff }))
    );
    statusLed.position.set(0, 0.48, 0.73);
    headsetGroup.add(statusLed);

    const sideJack = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.032, 0.032, 0.04, 12)),
      cameraBezelMat
    );
    sideJack.rotation.z = Math.PI / 2;
    sideJack.position.set(1.48, -0.22, -0.06);
    headsetGroup.add(sideJack);

    const sideBtn = new THREE.Mesh(
      track(new RoundedBoxGeometry(0.04, 0.09, 0.06, 2, 0.015)),
      questWhiteShellMat
    );
    sideBtn.position.set(1.53, 0.16, -0.18);
    headsetGroup.add(sideBtn);

    // 4. Rounded Capsule Pivot Temple Arms
    const armGeo = track(
      new THREE.ExtrudeGeometry(createRoundedVisorShape(0.86, 0.34, 0.16), {
        depth: 0.08,
        bevelEnabled: true,
        bevelThickness: 0.03,
        bevelSize: 0.025,
        bevelSegments: 3,
        curveSegments: 12,
      })
    );
    armGeo.center();
    const speakerSlotGeo = track(new RoundedBoxGeometry(0.03, 0.03, 0.11, 2, 0.01));

    [-1, 1].forEach((dir) => {
      const arm = new THREE.Mesh(armGeo, questWhiteShellMat);
      arm.rotation.y = Math.PI / 2;
      arm.rotation.x = 0.08;
      arm.position.set(dir * 1.53, 0.06, -0.58);
      headsetGroup.add(arm);

      const speakerSlot = new THREE.Mesh(speakerSlotGeo, cameraBezelMat);
      speakerSlot.position.set(dir * 1.58, 0.09, -0.34);
      headsetGroup.add(speakerSlot);
    });

    // 5. Rear Optical Chamber & Dual Illuminated Fresnel Lenses
    const chamberBacking = new THREE.Mesh(
      track(new THREE.PlaneGeometry(2.45, 1.1)),
      track(new THREE.MeshBasicMaterial({ color: 0x05070b, side: THREE.DoubleSide }))
    );
    chamberBacking.position.z = -0.68;
    chamberBacking.rotation.y = Math.PI;
    headsetGroup.add(chamberBacking);

    const portalUniforms = {
      uTime: { value: 0 },
      uIntensity: { value: 0.45 },
    };

    const lensPortalMat = track(
      new THREE.ShaderMaterial({
        uniforms: portalUniforms,
        side: THREE.DoubleSide,
        vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform float uTime;
          uniform float uIntensity;
          varying vec2 vUv;

          void main() {
            vec2 p = (vUv - 0.5) * 2.0;
            float r = length(p);
            float angle = atan(p.y, p.x);

            float rings = sin(r * 32.0 - uTime * 2.5) * 0.5 + 0.5;
            float swirl = sin(angle * 4.0 + r * 8.0 - uTime * 1.8) * 0.5 + 0.5;

            vec3 deepVoid = vec3(0.03, 0.05, 0.11);
            vec3 electricBlue = vec3(0.32, 0.72, 1.0);
            vec3 violetGlow = vec3(0.61, 0.48, 1.0);
            vec3 warmSpark = vec3(1.0, 0.47, 0.18);

            vec3 col = mix(deepVoid, electricBlue, smoothstep(0.92, 0.1, r) * 0.75);
            col = mix(col, violetGlow, swirl * 0.45 * (1.0 - r * 0.5));
            col += electricBlue * rings * 0.2 * smoothstep(1.0, 0.2, r);
            col += warmSpark * exp(-r * 5.2) * (0.32 + uIntensity * 0.88);
            col += vec3(0.88, 0.96, 1.0) * exp(-r * 3.8) * uIntensity * 1.1;

            float vignette = smoothstep(1.02, 0.65, r);
            gl_FragColor = vec4(col * vignette * (0.85 + uIntensity * 1.3), 1.0);
          }
        `,
      })
    );

    const lensOuterRimMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x222836,
        metalness: 0.6,
        roughness: 0.28,
      })
    );

    const lensGlassOverlayMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x7dd3fc,
        transparent: true,
        opacity: 0.2,
        roughness: 0.08,
        metalness: 0.25,
        side: THREE.DoubleSide,
      })
    );

    const lensRingGlowMat = track(
      new THREE.MeshBasicMaterial({
        color: 0x52b8ff,
        transparent: true,
        opacity: 0.75,
      })
    );

    const barrelGeo = track(new THREE.CylinderGeometry(0.45, 0.48, 0.22, 32, 1, true));
    const portalDiscGeo = track(new THREE.CircleGeometry(0.43, 36));
    const glassDomeGeo = track(
      new THREE.SphereGeometry(0.43, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.28)
    );
    const haloRingGeo = track(new THREE.TorusGeometry(0.44, 0.016, 12, 36));

    const LENS_X_OFFSET = 0.58;
    [-LENS_X_OFFSET, LENS_X_OFFSET].forEach((lx) => {
      const lensUnit = new THREE.Group();
      lensUnit.position.set(lx, 0.0, -0.74);

      const barrel = new THREE.Mesh(barrelGeo, lensOuterRimMat);
      barrel.rotation.x = Math.PI / 2;
      lensUnit.add(barrel);

      const portalDisc = new THREE.Mesh(portalDiscGeo, lensPortalMat);
      portalDisc.rotation.y = Math.PI;
      portalDisc.position.z = -0.02;
      lensUnit.add(portalDisc);

      const glassDome = new THREE.Mesh(glassDomeGeo, lensGlassOverlayMat);
      glassDome.rotation.x = -Math.PI / 2;
      glassDome.position.z = 0.24;
      lensUnit.add(glassDome);

      const haloRing = new THREE.Mesh(haloRingGeo, lensRingGlowMat);
      haloRing.position.z = -0.09;
      lensUnit.add(haloRing);

      headsetGroup.add(lensUnit);
    });

    // 6. Signature White Soft Fabric Y-Strap
    const sideStrapCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(1.52, 0.02, -0.88),
      new THREE.Vector3(1.58, 0.06, -1.45),
      new THREE.Vector3(1.24, 0.12, -2.2),
      new THREE.Vector3(0.0, 0.14, -2.52),
      new THREE.Vector3(-1.24, 0.12, -2.2),
      new THREE.Vector3(-1.58, 0.06, -1.45),
      new THREE.Vector3(-1.52, 0.02, -0.88),
    ]);
    const sideStrapMesh = new THREE.Mesh(
      track(new THREE.TubeGeometry(sideStrapCurve, 44, 0.085, 8, false)),
      whiteFabricStrapMat
    );
    sideStrapMesh.scale.set(1, 1.9, 1);
    headsetGroup.add(sideStrapMesh);

    const topStrapCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.72, -0.08),
      new THREE.Vector3(0, 1.08, -0.82),
      new THREE.Vector3(0, 1.0, -1.52),
    ]);
    const topStrapMesh = new THREE.Mesh(
      track(new THREE.TubeGeometry(topStrapCurve, 20, 0.068, 6, false)),
      whiteFabricStrapMat
    );
    topStrapMesh.scale.set(1.75, 0.42, 1);
    headsetGroup.add(topStrapMesh);

    [-1, 1].forEach((dir) => {
      const yBranch = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 1.0, -1.52),
        new THREE.Vector3(dir * 0.45, 0.74, -2.02),
        new THREE.Vector3(dir * 0.68, 0.2, -2.4),
      ]);
      const branchMesh = new THREE.Mesh(
        track(new THREE.TubeGeometry(yBranch, 16, 0.058, 6, false)),
        whiteFabricStrapMat
      );
      branchMesh.scale.set(1.3, 0.65, 1);
      headsetGroup.add(branchMesh);
    });

    // 7. Twin Meta Quest Touch Plus Controllers (shared geometries)
    const controllersGroup = new THREE.Group();
    outsideGroup.add(controllersGroup);

    const gripGeo = track(new THREE.CylinderGeometry(0.155, 0.105, 0.66, 18));
    const topPlateGeo = track(new THREE.CylinderGeometry(0.24, 0.22, 0.07, 20));
    const topRimGeo = track(new THREE.CylinderGeometry(0.245, 0.18, 0.11, 20));
    const stickStemGeo = track(new THREE.CylinderGeometry(0.032, 0.032, 0.08, 12));
    const stickCapGeo = track(new THREE.CylinderGeometry(0.065, 0.06, 0.025, 16));
    const btnGeo = track(new THREE.CylinderGeometry(0.032, 0.032, 0.02, 12));
    const triggerGeo = track(new RoundedBoxGeometry(0.11, 0.14, 0.12, 2, 0.04));

    const createTouchPlusController = (side: -1 | 1) => {
      const ctrl = new THREE.Group();

      const grip = new THREE.Mesh(gripGeo, questWhiteShellMat);
      grip.rotation.z = side * 0.18;
      grip.rotation.x = 0.28;
      ctrl.add(grip);

      const topPlate = new THREE.Mesh(topPlateGeo, darkCharcoalInterfaceMat);
      topPlate.scale.set(1.0, 1.0, 1.25);
      topPlate.position.set(side * -0.06, 0.34, 0.08);
      topPlate.rotation.x = 0.15;
      ctrl.add(topPlate);

      const topRim = new THREE.Mesh(topRimGeo, questWhiteShellMat);
      topRim.scale.set(1.0, 1.0, 1.25);
      topRim.position.set(side * -0.06, 0.27, 0.07);
      topRim.rotation.x = 0.15;
      ctrl.add(topRim);

      const stickStem = new THREE.Mesh(stickStemGeo, cameraBezelMat);
      stickStem.position.set(side * -0.08, 0.4, 0.12);
      ctrl.add(stickStem);

      const stickCap = new THREE.Mesh(stickCapGeo, cameraBezelMat);
      stickCap.position.set(side * -0.08, 0.44, 0.12);
      ctrl.add(stickCap);

      [0.05, -0.04].forEach((bx, idx) => {
        const btn = new THREE.Mesh(btnGeo, cameraBezelMat);
        btn.position.set(side * 0.04 + bx * 0.5, 0.385, 0.04 + idx * 0.09);
        ctrl.add(btn);
      });

      const trigger = new THREE.Mesh(triggerGeo, questWhiteShellMat);
      trigger.position.set(side * -0.05, 0.16, 0.22);
      trigger.rotation.x = -0.35;
      ctrl.add(trigger);

      return ctrl;
    };

    const leftController = createTouchPlusController(-1);
    const rightController = createTouchPlusController(1);
    controllersGroup.add(leftController);
    controllersGroup.add(rightController);

    // Studio floor ring & grid
    const studioFloorRing = new THREE.Mesh(
      track(new THREE.RingGeometry(2.6, 5.8, 48)),
      track(
        new THREE.MeshBasicMaterial({
          color: 0x52b8ff,
          transparent: true,
          opacity: 0.07,
          side: THREE.DoubleSide,
        })
      )
    );
    studioFloorRing.rotation.x = -Math.PI / 2;
    studioFloorRing.position.set(0, -1.95, 0);
    outsideGroup.add(studioFloorRing);

    const studioGrid = new THREE.GridHelper(28, 32, 0x26344a, 0x121824);
    studioGrid.position.y = -1.96;
    const gridMat = studioGrid.material as THREE.Material;
    gridMat.transparent = true;
    gridMat.opacity = 0.28;
    outsideGroup.add(studioGrid);

    // Outside floating particles
    const outsideParticleCount = lowPowerDevice ? 180 : 380;
    const outPositions = new Float32Array(outsideParticleCount * 3);
    const outColors = new Float32Array(outsideParticleCount * 3);
    const cBlue = new THREE.Color(0x52b8ff);
    const cViolet = new THREE.Color(0x9c7bff);
    const cOrange = new THREE.Color(0xff782e);

    for (let i = 0; i < outsideParticleCount; i++) {
      outPositions[i * 3] = (Math.random() - 0.5) * 20;
      outPositions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      outPositions[i * 3 + 2] = (Math.random() - 0.5) * 18 - 2;
      const pick = i % 9 === 0 ? cOrange : i % 2 === 0 ? cBlue : cViolet;
      outColors[i * 3] = pick.r;
      outColors[i * 3 + 1] = pick.g;
      outColors[i * 3 + 2] = pick.b;
    }

    const outParticleGeo = track(new THREE.BufferGeometry());
    outParticleGeo.setAttribute('position', new THREE.BufferAttribute(outPositions, 3));
    outParticleGeo.setAttribute('color', new THREE.BufferAttribute(outColors, 3));
    const outParticles = new THREE.Points(
      outParticleGeo,
      track(
        new THREE.PointsMaterial({
          size: 0.055,
          vertexColors: true,
          transparent: true,
          opacity: 0.72,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      )
    );
    outsideGroup.add(outParticles);

    // =====================================================
    // INSIDE VIRTUAL WORLD: FUTURISTIC EDUCATIONAL REALM
    // =====================================================
    const insideWorldGroup = new THREE.Group();
    insideWorldGroup.visible = false;
    scene.add(insideWorldGroup);

    const virtualGrid = new THREE.GridHelper(70, 48, 0x52b8ff, 0x2c2559);
    virtualGrid.position.set(0, -2.2, -10);
    (virtualGrid.material as THREE.Material).transparent = true;
    (virtualGrid.material as THREE.Material).opacity = 0.45;
    insideWorldGroup.add(virtualGrid);

    const pathwayStrip = new THREE.Mesh(
      track(new THREE.PlaneGeometry(3.2, 46)),
      track(
        new THREE.MeshBasicMaterial({
          color: 0x52b8ff,
          transparent: true,
          opacity: 0.16,
          side: THREE.DoubleSide,
        })
      )
    );
    pathwayStrip.rotation.x = -Math.PI / 2;
    pathwayStrip.position.set(0, -2.18, -12);
    insideWorldGroup.add(pathwayStrip);

    const railGeo = track(new THREE.BoxGeometry(0.04, 0.03, 46));
    const railMat = track(
      new THREE.MeshBasicMaterial({ color: 0x9c7bff, transparent: true, opacity: 0.75 })
    );
    [-1.65, 1.65].forEach((rx) => {
      const rail = new THREE.Mesh(railGeo, railMat);
      rail.position.set(rx, -2.16, -12);
      insideWorldGroup.add(rail);
    });

    // Planetary System
    const planetSystem = new THREE.Group();
    planetSystem.position.set(-3.4, 0.9, -4.5);
    const planetCore = new THREE.Mesh(
      track(new THREE.SphereGeometry(0.82, 24, 24)),
      track(
        new THREE.MeshStandardMaterial({
          color: 0x3b82f6,
          emissive: 0x1d4ed8,
          emissiveIntensity: 0.55,
          roughness: 0.35,
          metalness: 0.2,
        })
      )
    );
    planetSystem.add(planetCore);

    const saturnRing = new THREE.Mesh(
      track(new THREE.RingGeometry(1.12, 1.65, 48)),
      track(
        new THREE.MeshBasicMaterial({
          color: 0x52b8ff,
          transparent: true,
          opacity: 0.55,
          side: THREE.DoubleSide,
        })
      )
    );
    saturnRing.rotation.x = Math.PI * 0.38;
    saturnRing.rotation.y = 0.25;
    planetSystem.add(saturnRing);

    const moonPivot = new THREE.Group();
    const moonMesh = new THREE.Mesh(
      track(new THREE.SphereGeometry(0.18, 14, 14)),
      track(new THREE.MeshStandardMaterial({ color: 0xff782e, emissive: 0xff782e, emissiveIntensity: 0.8 }))
    );
    moonMesh.position.set(1.95, 0.25, 0);
    moonPivot.add(moonMesh);
    planetSystem.add(moonPivot);
    insideWorldGroup.add(planetSystem);

    // 3D DNA Double Helix (reused shared geometries & materials)
    const dnaGroup = new THREE.Group();
    dnaGroup.position.set(3.55, 0.55, -4.2);
    dnaGroup.rotation.z = -0.22;
    const dnaNodeGeo = track(new THREE.SphereGeometry(0.085, 12, 12));
    const dnaRungGeo = track(new THREE.CylinderGeometry(0.02, 0.02, 1.16, 6));
    const dnaMatA = track(
      new THREE.MeshStandardMaterial({ color: 0x52b8ff, emissive: 0x52b8ff, emissiveIntensity: 0.9 })
    );
    const dnaMatB = track(
      new THREE.MeshStandardMaterial({ color: 0x9c7bff, emissive: 0x9c7bff, emissiveIntensity: 0.9 })
    );
    const dnaRungMat = track(
      new THREE.MeshBasicMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.5 })
    );

    const dnaRungs = 13;
    for (let i = 0; i < dnaRungs; i++) {
      const y = (i - dnaRungs / 2) * 0.28;
      const theta = i * 0.55;
      const r = 0.58;
      const x1 = Math.cos(theta) * r;
      const z1 = Math.sin(theta) * r;

      const nodeA = new THREE.Mesh(dnaNodeGeo, dnaMatA);
      nodeA.position.set(x1, y, z1);
      dnaGroup.add(nodeA);

      const nodeB = new THREE.Mesh(dnaNodeGeo, dnaMatB);
      nodeB.position.set(-x1, y, -z1);
      dnaGroup.add(nodeB);

      const rung = new THREE.Mesh(dnaRungGeo, dnaRungMat);
      rung.position.set(0, y, 0);
      rung.rotation.z = Math.PI / 2;
      rung.rotation.y = -theta;
      dnaGroup.add(rung);
    }
    insideWorldGroup.add(dnaGroup);

    // Atomic Orbitals
    const atomGroup = new THREE.Group();
    atomGroup.position.set(0, 2.35, -7.8);
    const nucleus = new THREE.Mesh(
      track(new THREE.SphereGeometry(0.28, 18, 18)),
      track(new THREE.MeshStandardMaterial({ color: 0xff782e, emissive: 0xff782e, emissiveIntensity: 1.4 }))
    );
    atomGroup.add(nucleus);

    const orbitRingGeo = track(new THREE.TorusGeometry(1.15, 0.022, 10, 48));
    const orbitColors = [0x52b8ff, 0x9c7bff, 0x38bdf8];
    const orbitRings: THREE.Mesh[] = [];
    orbitColors.forEach((col, idx) => {
      const ring = new THREE.Mesh(
        orbitRingGeo,
        track(new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.78 }))
      );
      ring.rotation.x = Math.PI * 0.32 * (idx + 1);
      ring.rotation.y = idx * 1.05;
      atomGroup.add(ring);
      orbitRings.push(ring);
    });
    insideWorldGroup.add(atomGroup);

    // Geometric Crystal
    const geoCrystal = new THREE.Mesh(
      track(new THREE.IcosahedronGeometry(0.75, 0)),
      track(new THREE.MeshBasicMaterial({ color: 0x9c7bff, wireframe: true, transparent: true, opacity: 0.65 }))
    );
    geoCrystal.position.set(-2.3, -0.7, -9.5);
    insideWorldGroup.add(geoCrystal);

    // Deep cosmos starfield
    const starCount = lowPowerDevice ? 240 : 520;
    const starPos = new Float32Array(starCount * 3);
    const starCol = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPos[i * 3] = (Math.random() - 0.5) * 42;
      starPos[i * 3 + 1] = (Math.random() - 0.5) * 24;
      starPos[i * 3 + 2] = -Math.random() * 34 + 6;
      const col = i % 7 === 0 ? cOrange : i % 2 === 0 ? cBlue : cViolet;
      starCol[i * 3] = col.r;
      starCol[i * 3 + 1] = col.g;
      starCol[i * 3 + 2] = col.b;
    }
    const starGeo = track(new THREE.BufferGeometry());
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(starCol, 3));
    const starField = new THREE.Points(
      starGeo,
      track(
        new THREE.PointsMaterial({
          size: 0.08,
          vertexColors: true,
          transparent: true,
          opacity: 0.85,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      )
    );
    insideWorldGroup.add(starField);

    // =====================================================
    // SYNCHRONIZED 60FPS ANIMATION LOOP (WITH IDLE PAUSE)
    // =====================================================
    let animId = 0;
    let isDisposed = false;
    let cachedWidth = container.clientWidth;
    let cachedHeight = Math.max(container.clientHeight, 1);
    let prevFov = camera.fov;
    let smoothMx = 0;
    let smoothMy = 0;
    let lastTime = performance.now();
    let elapsedTime = 0;

    const handleResize = () => {
      if (!container) return;
      cachedWidth = container.clientWidth;
      cachedHeight = Math.max(container.clientHeight, 1);
      camera.aspect = cachedWidth / cachedHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(cachedWidth, cachedHeight);
    };
    window.addEventListener('resize', handleResize, { passive: true });

    const animate = (now: number) => {
      if (isDisposed) return;
      animId = requestAnimationFrame(animate);

      // Skip expensive GPU draw when hero is scrolled out of view or tab hidden
      if (!isActiveRef.current || document.hidden) {
        lastTime = now;
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsedTime += dt;

      const t = elapsedTime;
      const p = clamp(smoothProgressRef.current, 0, 1);
      const mouseDamp = 1 - Math.exp(-8 * dt);
      smoothMx += ((reducedMotion ? 0 : mouseRef.current.x) - smoothMx) * mouseDamp;
      smoothMy += ((reducedMotion ? 0 : mouseRef.current.y) - smoothMy) * mouseDamp;

      portalUniforms.uTime.value = t;

      const rotateT = smoothstep(0.02, 0.36, p);
      const approachT = smoothstep(0.3, 0.7, p);
      const insideT = smoothstep(0.64, 0.88, p);
      const controllersOutT = smoothstep(0.02, 0.22, p);

      const showOutside = p < 0.74;
      const showInside = p > 0.62;

      outsideGroup.visible = showOutside;
      insideWorldGroup.visible = showInside;

      const isNarrow = cachedWidth < 1024;

      if (showOutside) {
        const baseOffsetX = isNarrow ? 0 : 1.72;
        const baseOffsetY = isNarrow ? 0.92 : 0.24;
        const baseScale = isNarrow ? 0.7 : 0.86;
        const floatY = reducedMotion ? 0 : Math.sin(t * 1.15) * 0.075;
        const floatRotZ = reducedMotion ? 0 : Math.sin(t * 0.8) * 0.02;

        const shiftToRightLens = smoothstep(0.32, 0.62, p);
        const targetHeadsetX =
          lerp(baseOffsetX, 0, rotateT) + lerp(0, LENS_X_OFFSET, shiftToRightLens);
        const targetHeadsetY = lerp(baseOffsetY, 0, rotateT) + floatY * (1 - approachT);
        headsetGroup.position.set(targetHeadsetX, targetHeadsetY, 0);

        const targetRotY = lerp(-0.36, Math.PI, rotateT);
        const targetRotX = lerp(0.14, 0.0, rotateT);

        const parallaxStrength = (1 - approachT) * 0.14;
        headsetGroup.rotation.y = targetRotY + smoothMx * parallaxStrength;
        headsetGroup.rotation.x = targetRotX - smoothMy * parallaxStrength * 0.7;
        headsetGroup.rotation.z = floatRotZ * (1 - approachT);

        const scaleBoost = lerp(baseScale, 1.32, approachT);
        headsetGroup.scale.setScalar(scaleBoost);

        controllersGroup.visible = controllersOutT < 0.98;
        if (controllersGroup.visible) {
          const ctrlDrop = controllersOutT * 3.2;
          const ctrlScale = baseScale * (1 - controllersOutT);
          controllersGroup.scale.setScalar(Math.max(0.001, ctrlScale));

          const cBaseX = isNarrow ? 0 : baseOffsetX / baseScale;
          const cFloatL = reducedMotion ? 0 : Math.sin(t * 1.3 + 0.8) * 0.06;
          const cFloatR = reducedMotion ? 0 : Math.sin(t * 1.3 + 2.2) * 0.06;

          leftController.position.set(cBaseX - 1.12, -1.18 + cFloatL - ctrlDrop, 0.45);
          leftController.rotation.set(0.15, 0.42 + smoothMx * 0.08, -0.35);

          rightController.position.set(cBaseX + 1.05, -1.24 + cFloatR - ctrlDrop, 0.3);
          rightController.rotation.set(0.12, -0.32 + smoothMx * 0.08, 0.28);
        }

        portalUniforms.uIntensity.value = lerp(0.38, 1.85, approachT);
        lensGlowLight.intensity = lerp(0.4, 5.0, approachT);
        lensGlowLight.position.set(0, 0, lerp(0.2, 0.9, approachT));

        outParticles.rotation.y = t * 0.03;
        outParticles.position.z = approachT * 4.5;
      }

      if (!showInside) {
        const camZ = lerp(6.4, 3.15, rotateT) - approachT * 3.55;
        const camY = lerp(0.15, 0.0, rotateT);
        camera.position.set(
          smoothMx * 0.12 * (1 - approachT),
          camY + smoothMy * 0.08 * (1 - approachT),
          camZ
        );
        camera.lookAt(isNarrow ? 0 : lerp(0.35, 0, rotateT), 0, camZ - 4);
        const nextFov = lerp(46, 62, approachT);
        if (Math.abs(nextFov - prevFov) > 0.01) {
          camera.fov = nextFov;
          camera.updateProjectionMatrix();
          prevFov = nextFov;
        }
      } else {
        const flyT = smoothstep(0.66, 1.0, p);
        const camZ = lerp(5.2, 1.1, flyT);
        const camY = lerp(0.55, 0.18, flyT);
        camera.position.set(smoothMx * 0.35, camY + smoothMy * 0.2, camZ);
        camera.lookAt(smoothMx * 0.2, 0.15, -8);
        const nextFov = lerp(68, 52, insideT);
        if (Math.abs(nextFov - prevFov) > 0.01) {
          camera.fov = nextFov;
          camera.updateProjectionMatrix();
          prevFov = nextFov;
        }

        planetSystem.rotation.y = t * 0.22;
        moonPivot.rotation.y = t * 0.75;
        dnaGroup.rotation.y = t * 0.45;
        atomGroup.rotation.y = t * 0.28;
        orbitRings.forEach((ring, i) => {
          ring.rotation.z = t * (0.35 + i * 0.12);
        });
        geoCrystal.rotation.x = t * 0.25;
        geoCrystal.rotation.y = t * 0.32;
        starField.rotation.z = t * 0.015;
      }

      renderer.render(scene, camera);
    };

    animId = requestAnimationFrame(animate);

    return () => {
      isDisposed = true;
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      disposables.forEach((d) => d.dispose());
      envRT.dispose();
      pmrem.dispose();
      renderer.dispose();
    };
  }, [smoothProgressRef, mouseRef, isActiveRef, onWebGLUnsupported, reducedMotion, isCompactViewport]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full pointer-events-none gpu-layer"
      aria-hidden="true"
    />
  );
}
