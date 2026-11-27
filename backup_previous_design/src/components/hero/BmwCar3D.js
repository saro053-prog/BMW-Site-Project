// Refined Sculptural BMW M8 Gran Coupé 3D Model
// High-fidelity automotive geometry with realistic aerodynamic curves, clearcoat paint lacquer, and glowing Laserlight optics

import * as THREE from 'three';

export function createBmwCar(options = {}) {
  const carGroup = new THREE.Group();
  carGroup.name = 'BmwM8GranCoupe';

  const defaultPaintColor = options.paintColor || '#0a4d3c'; // Isle of Man Green

  // 1. Premium Automotive Physical Materials
  const paintMaterial = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(defaultPaintColor),
    metalness: 0.88,
    roughness: 0.16,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
    reflectivity: 0.95,
  });

  const carbonMaterial = new THREE.MeshStandardMaterial({
    color: 0x14151a,
    roughness: 0.3,
    metalness: 0.8,
  });

  const chromeMaterial = new THREE.MeshStandardMaterial({
    color: 0xf1f5f9,
    metalness: 0.98,
    roughness: 0.05,
  });

  const glossBlackMaterial = new THREE.MeshStandardMaterial({
    color: 0x050608,
    metalness: 0.9,
    roughness: 0.1,
  });

  const glassMaterial = new THREE.MeshPhysicalMaterial({
    color: 0x070b12,
    transmission: 0.85,
    opacity: 0.88,
    transparent: true,
    roughness: 0.04,
    metalness: 0.1,
    ior: 1.52,
  });

  const angelEyeGlow = new THREE.MeshStandardMaterial({
    color: 0xe0f2fe,
    emissive: new THREE.Color('#38bdf8'),
    emissiveIntensity: 4.5,
    roughness: 0.05,
  });

  const laserAccentBlue = new THREE.MeshStandardMaterial({
    color: 0x0284c7,
    emissive: new THREE.Color('#00a3e0'),
    emissiveIntensity: 3.5,
  });

  const taillightGlow = new THREE.MeshStandardMaterial({
    color: 0xef4444,
    emissive: new THREE.Color('#dc2626'),
    emissiveIntensity: 3.8,
    roughness: 0.1,
  });

  const goldCaliperMaterial = new THREE.MeshStandardMaterial({
    color: 0xf59e0b, // M Carbon Ceramic Caliper
    metalness: 0.9,
    roughness: 0.15,
  });

  const tireRubberMaterial = new THREE.MeshStandardMaterial({
    color: 0x18181b,
    roughness: 0.9,
    metalness: 0.05,
  });

  const rimAlloyMaterial = new THREE.MeshStandardMaterial({
    color: 0xd4d4d8,
    metalness: 0.95,
    roughness: 0.15,
  });

  const rotorMaterial = new THREE.MeshStandardMaterial({
    color: 0x52525b,
    metalness: 0.9,
    roughness: 0.3,
  });

  // 2. Sculpted Lower Body & Side Sills
  // Main Lower Tub
  const lowerTubGeom = new THREE.BoxGeometry(1.86, 0.35, 4.7);
  const lowerTub = new THREE.Mesh(lowerTubGeom, paintMaterial);
  lowerTub.position.y = 0.42;
  lowerTub.castShadow = true;
  lowerTub.receiveShadow = true;
  carGroup.add(lowerTub);

  // Carbon Fiber Side Skirts
  const skirtLeft = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.06, 2.7), carbonMaterial);
  skirtLeft.position.set(-0.95, 0.26, 0);
  carGroup.add(skirtLeft);

  const skirtRight = skirtLeft.clone();
  skirtRight.position.x = 0.95;
  carGroup.add(skirtRight);

  // 3. Aerodynamic Sloping Hood
  const hoodGeom = new THREE.BoxGeometry(1.8, 0.16, 1.65);
  const hood = new THREE.Mesh(hoodGeom, paintMaterial);
  hood.position.set(0, 0.58, 1.25);
  hood.rotation.x = -0.11; // Sleek downward rake
  hood.castShadow = true;
  carGroup.add(hood);

  // M Twin Power-Bulges on Hood
  const bulgeLeft = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.035, 1.2), paintMaterial);
  bulgeLeft.position.set(-0.35, 0.68, 1.25);
  bulgeLeft.rotation.x = -0.11;
  carGroup.add(bulgeLeft);

  const bulgeRight = bulgeLeft.clone();
  bulgeRight.position.x = 0.35;
  carGroup.add(bulgeRight);

  // Front Apron / Lower Bumper with Large M Air Intakes
  const frontBumperGeom = new THREE.BoxGeometry(1.82, 0.28, 0.5);
  const frontBumper = new THREE.Mesh(frontBumperGeom, paintMaterial);
  frontBumper.position.set(0, 0.32, 2.25);
  carGroup.add(frontBumper);

  // Lower Carbon Front Splitter
  const splitter = new THREE.Mesh(new THREE.BoxGeometry(1.84, 0.04, 0.35), carbonMaterial);
  splitter.position.set(0, 0.18, 2.38);
  carGroup.add(splitter);

  // Left & Right M Honeycomb Air Intakes
  const intakeLeft = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.18, 0.1), glossBlackMaterial);
  intakeLeft.position.set(-0.62, 0.28, 2.45);
  carGroup.add(intakeLeft);

  const intakeRight = intakeLeft.clone();
  intakeRight.position.x = 0.62;
  carGroup.add(intakeRight);

  // 4. Streamlined Greenhouse (Curving Roof & Fastback Pillars)
  // Cabin Base Core
  const cabinGeom = new THREE.BoxGeometry(1.52, 0.54, 2.35);
  const cabin = new THREE.Mesh(cabinGeom, glassMaterial);
  cabin.position.set(0, 0.85, -0.15);
  cabin.castShadow = true;
  carGroup.add(cabin);

  // Aerodynamic Carbon Roof with Double-Bubble Indentation
  const roofGeom = new THREE.BoxGeometry(1.48, 0.04, 1.7);
  const roof = new THREE.Mesh(roofGeom, carbonMaterial);
  roof.position.set(0, 1.13, -0.15);
  roof.castShadow = true;
  carGroup.add(roof);

  // Sloping Fastback Rear Window
  const rearWindowGeom = new THREE.BoxGeometry(1.44, 0.05, 0.95);
  const rearWindow = new THREE.Mesh(rearWindowGeom, glassMaterial);
  rearWindow.position.set(0, 0.92, -1.25);
  rearWindow.rotation.x = 0.45;
  carGroup.add(rearWindow);

  // Sloping Front Windshield
  const frontWindshield = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.05, 0.85), glassMaterial);
  frontWindshield.position.set(0, 0.88, 0.92);
  frontWindshield.rotation.x = -0.52;
  carGroup.add(frontWindshield);

  // 5. BMW Signature Kidney Grille with Iconic Glow Contour
  const grilleGroup = new THREE.Group();
  grilleGroup.position.set(0, 0.48, 2.38);

  // Left & Right Kidney Chrome Rings
  const kidneyGeom = new THREE.TorusGeometry(0.22, 0.024, 16, 32);

  const leftRing = new THREE.Mesh(kidneyGeom, chromeMaterial);
  leftRing.position.x = -0.26;
  leftRing.scale.set(0.9, 1.25, 1.0);
  grilleGroup.add(leftRing);

  const rightRing = leftRing.clone();
  rightRing.position.x = 0.26;
  grilleGroup.add(rightRing);

  // Iconic Glow Fiber-Optic Illuminator
  const glowMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: new THREE.Color('#38bdf8'),
    emissiveIntensity: 3.5,
  });
  const glowL = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.012, 12, 32), glowMat);
  glowL.position.x = -0.26;
  glowL.scale.set(0.88, 1.22, 1.0);
  grilleGroup.add(glowL);

  const glowR = glowL.clone();
  glowR.position.x = 0.26;
  grilleGroup.add(glowR);

  // Vertical Active Slats (Gloss Black)
  for (let i = -2; i <= 2; i++) {
    const slatL = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.36, 0.03), glossBlackMaterial);
    slatL.position.set(-0.26 + i * 0.055, 0, 0.01);
    grilleGroup.add(slatL);

    const slatR = slatL.clone();
    slatR.position.x = 0.26 + i * 0.055;
    grilleGroup.add(slatR);
  }

  // BMW Roundel Emblem on Hood Edge
  const emblem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.065, 0.065, 0.015, 24),
    new THREE.MeshStandardMaterial({ color: 0x0066b1, metalness: 0.8, roughness: 0.15 })
  );
  emblem.rotation.x = Math.PI / 2 + 0.1;
  emblem.position.set(0, 0.28, 0.05);
  grilleGroup.add(emblem);

  carGroup.add(grilleGroup);

  // 6. Laserlight Slender Headlight Clusters with Angel-Eye Hex Signatures
  function createHeadlightCluster(isLeft = true) {
    const group = new THREE.Group();
    const sign = isLeft ? -1 : 1;

    // Headlight Dark Casing
    const casing = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.11, 0.22), glossBlackMaterial);
    group.add(casing);

    // Dual Hexagonal Angel-Eye Glowing Projectors
    const hex1 = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.045, 0.03), angelEyeGlow);
    hex1.position.set(-0.08, 0.01, 0.11);
    group.add(hex1);

    const hex2 = hex1.clone();
    hex2.position.x = 0.08;
    group.add(hex2);

    // Laserlight Blue Accent Strip
    const laserStrip = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.018, 0.02), laserAccentBlue);
    laserStrip.position.set(0, 0.04, 0.115);
    group.add(laserStrip);

    group.position.set(sign * 0.72, 0.54, 2.22);
    group.rotation.y = sign * -0.22;
    return group;
  }

  const leftHeadlightGroup = createHeadlightCluster(true);
  const rightHeadlightGroup = createHeadlightCluster(false);
  carGroup.add(leftHeadlightGroup);
  carGroup.add(rightHeadlightGroup);

  // 7. L-Shaped 3D LED Sculpted Taillights (Rear)
  function createTaillightCluster(isLeft = true) {
    const group = new THREE.Group();
    const sign = isLeft ? -1 : 1;

    // Horizontal Tube
    const tubeH = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.05, 0.08), taillightGlow);
    group.add(tubeH);

    // Upturned L Edge
    const tubeV = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.09, 0.08), taillightGlow);
    tubeV.position.set(sign * 0.21, 0.04, 0);
    group.add(tubeV);

    group.position.set(sign * 0.65, 0.62, -2.36);
    group.rotation.y = sign * 0.12;
    return group;
  }

  carGroup.add(createTaillightCluster(true));
  carGroup.add(createTaillightCluster(false));

  // 8. Rear Carbon Diffuser & Quad Exhaust Tips
  const diffuser = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.16, 0.35), carbonMaterial);
  diffuser.position.set(0, 0.26, -2.32);
  carGroup.add(diffuser);

  // Quad 100mm Performance Exhaust Pipes
  const exhaustGeom = new THREE.CylinderGeometry(0.048, 0.048, 0.18, 16);
  const exhaustMat = new THREE.MeshStandardMaterial({ color: 0x1f242d, metalness: 0.98, roughness: 0.1 });

  [-0.56, -0.44, 0.44, 0.56].forEach((xPos) => {
    const tip = new THREE.Mesh(exhaustGeom, exhaustMat);
    tip.rotation.x = Math.PI / 2;
    tip.position.set(xPos, 0.26, -2.44);
    carGroup.add(tip);
  });

  // Carbon Fiber Ducktail Trunk Spoiler
  const spoiler = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.04, 0.18), carbonMaterial);
  spoiler.position.set(0, 0.74, -2.3);
  spoiler.rotation.x = 0.2;
  carGroup.add(spoiler);

  // 9. Aerodynamic M Double-Stalk Side Mirrors
  const mirrorLeft = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.08, 0.14), carbonMaterial);
  mirrorLeft.position.set(-0.94, 0.82, 0.52);
  mirrorLeft.rotation.y = -0.15;
  carGroup.add(mirrorLeft);

  const mirrorRight = mirrorLeft.clone();
  mirrorRight.position.x = 0.94;
  mirrorRight.rotation.y = 0.15;
  carGroup.add(mirrorRight);

  // 10. Wheels, Low-Profile Tires, Carbon Ceramic Rotors & Gold Calipers
  const wheels = [];

  function createDetailedWheel(_isFront = true) {
    const group = new THREE.Group();

    // Tire Rubber with Rounded Shoulder
    const tire = new THREE.Mesh(
      new THREE.CylinderGeometry(0.36, 0.36, 0.27, 32),
      tireRubberMaterial
    );
    tire.rotation.z = Math.PI / 2;
    tire.castShadow = true;
    group.add(tire);

    // Deep-Dish Rim Outer Lip
    const rimLip = new THREE.Mesh(
      new THREE.CylinderGeometry(0.26, 0.26, 0.28, 24),
      rimAlloyMaterial
    );
    rimLip.rotation.z = Math.PI / 2;
    group.add(rimLip);

    // 5 M Double-Spoke Architecture
    for (let i = 0; i < 5; i++) {
      const angle = (i * Math.PI * 2) / 5;
      const spoke1 = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.22, 0.025), chromeMaterial);
      spoke1.position.set(0, Math.sin(angle) * 0.11, Math.cos(angle) * 0.11);
      spoke1.rotation.x = angle;
      group.add(spoke1);
    }

    // Carbon-Ceramic Perforated Rotor
    const rotor = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.22, 0.025, 24),
      rotorMaterial
    );
    rotor.rotation.z = Math.PI / 2;
    rotor.position.x = -0.02;
    group.add(rotor);

    // Gold 6-Piston M Caliper
    const caliper = new THREE.Mesh(
      new THREE.BoxGeometry(0.07, 0.11, 0.15),
      goldCaliperMaterial
    );
    caliper.position.set(0.02, 0.14, 0.07);
    group.add(caliper);

    return group;
  }

  const wheelPositions = [
    { x: -0.91, y: 0.36, z: 1.42, isFront: true },
    { x: 0.91, y: 0.36, z: 1.42, isFront: true },
    { x: -0.93, y: 0.36, z: -1.42, isFront: false },
    { x: 0.93, y: 0.36, z: -1.42, isFront: false },
  ];

  wheelPositions.forEach((pos) => {
    const wheel = createDetailedWheel(pos.isFront);
    wheel.position.set(pos.x, pos.y, pos.z);
    if (pos.x > 0) {
      wheel.rotation.y = Math.PI;
    }
    carGroup.add(wheel);
    wheels.push(wheel);
  });

  // 11. Headlight Volumetric Beam Cones
  const beamMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.15,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    depthWrite: false,
  });

  const beamGeom = new THREE.ConeGeometry(0.65, 3.8, 24, 1, true);

  const leftBeam = new THREE.Mesh(beamGeom, beamMat);
  leftBeam.position.set(-0.72, 0.54, 4.15);
  leftBeam.rotation.x = Math.PI / 2 + 0.05;
  carGroup.add(leftBeam);

  const rightBeam = leftBeam.clone();
  rightBeam.position.x = 0.72;
  carGroup.add(rightBeam);

  return {
    group: carGroup,
    wheels,
    paintMaterial,
    angelEyeGlow,
    leftBeam,
    rightBeam,
    setPaintColor(hex) {
      paintMaterial.color.set(hex);
    },
    setHeadlights(active) {
      angelEyeGlow.emissiveIntensity = active ? 4.5 : 0.3;
      leftBeam.visible = active;
      rightBeam.visible = active;
    },
    rotateWheels(delta) {
      wheels.forEach((w) => {
        w.rotation.x += delta;
      });
    },
  };
}
