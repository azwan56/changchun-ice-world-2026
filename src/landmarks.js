import * as THREE from 'three';

export const LANDMARKS = [
  {
    id: 'overview',
    name: '园区全景',
    subtitle: '第八届长春冰雪新天地 · 莲花山',
    tag: '2026 旗舰冰境',
    description:
      '2026年12月开园的第八届长春冰雪新天地以「一园冰境，一眼千年」为主题，坐落于长春莲花山生态旅游度假区，涵盖国潮名著、大冬会火炬广场、超长冰滑梯与雪花摩天轮等核心冰雪地标。',
    camPos: [10, 40, 108],
    target: [0, 9, 2],
    walkPos: [0, 1.8, 42],
  },
  {
    id: 'mainTower',
    name: '万卷冰书主塔',
    subtitle: '42米国潮名著中央原景',
    tag: '核心主塔',
    description:
      '以「万卷冰书」为灵感构筑的42米级冰雕主塔，层叠冰页向四周舒展，底层设有可穿行的水晶穹拱门厅，夜幕降临后流光自塔基逐层升腾，是全园视觉与文化中枢。',
    camPos: [22, 16, 32],
    target: [0, 14, 0],
    walkPos: [0, 1.8, 18],
  },
  {
    id: 'iceSlide',
    name: '激情超长冰滑梯',
    subtitle: '多弯道流光冰槽 · 支持第一视角畅滑',
    tag: '必玩体验',
    description:
      '从高耸冰堡平台出发，沿多段S形倾斜冰道穿梭于流光彩虹冰拱之间，伴随飞溅雪雾与呼啸北风直冲冰雪广场。点击「立即滑行」即可坐上雪圈体验俯冲快感！',
    camPos: [58, 22, 18],
    target: [32, 8, -10],
    walkPos: [22, 1.8, 32],
    action: { type: 'rideSlide', label: '立即坐雪圈畅滑' },
  },
  {
    id: 'ferrisWheel',
    name: '雪花摩天轮',
    subtitle: '巨型晶莹雪花轮辐 · 高空俯瞰全园',
    tag: '浪漫地标',
    description:
      '六角雪花晶格轮辐与16座发光全景轿厢缓缓旋转，将整座长春冰雪新天地的灯海与远方莲花山雪景尽收眼底。点击「登上轿厢」即可随摩天轮升空观景！',
    camPos: [-22, 20, 22],
    target: [-46, 20, -14],
    walkPos: [-32, 1.8, 4],
    action: { type: 'rideWheel', label: '登上雪花轿厢' },
  },
  {
    id: 'icePalace',
    name: '国潮名著冰殿',
    subtitle: '重檐飞檐翘角 · 冰桥映雪',
    tag: '非遗国潮',
    description:
      '以传统重檐殿阁与四大名著意境为蓝本精雕细琢，晶莹蓝冰与鎏金宫灯交相辉映，门前拱形水晶冰桥横跨镜面冰湖，再现「一眼千年」的东方冰雪美学。',
    camPos: [-8, 13, -18],
    target: [-28, 7, -46],
    walkPos: [-20, 1.8, -26],
  },
  {
    id: 'torchPlaza',
    name: '大冬会火炬广场',
    subtitle: '长春冰雪盛会 · 寒冰圣火',
    tag: '国际视野',
    description:
      '以长春大冬会火炬传递带为主题打造，螺旋冰晶火炬塔顶燃起跃动的冰焰华光，四周环绕世界地标冰雕拱廊，展现北国春城开放热烈的冬日情怀。',
    camPos: [-18, 12, 48],
    target: [-38, 7, 30],
    walkPos: [-26, 1.8, 36],
  },
  {
    id: 'roseWaterfall',
    name: '冰封玫瑰与冰瀑',
    subtitle: '吉林雾凇奇观 · 浪漫打卡长廊',
    tag: '网红打卡',
    description:
      '一朵朵盛放的红粉玫瑰被封存于晶莹冰砖之中，织就梦幻冰封玫瑰拱廊；一侧巨型冰瀑垂落如银河凝霜，周围松枝挂满晶莹吉林雾凇，出片率满分。',
    camPos: [30, 9, 26],
    target: [48, 5.5, 8],
    walkPos: [36, 1.8, 14],
  },
  {
    id: 'warmCabin',
    name: '永兴暖屋夜市',
    subtitle: '热饮小吃 · 雪地篝火取暖驿站',
    tag: '暖冬烟火',
    description:
      '零下十余度的寒夜里，最治愈的莫过于亮起暖黄灯火的东北木屋暖驿与户外雪地篝火。屋前红灯笼高挂、热气升腾，一站式感受长春永兴夜市的滚烫烟火气。',
    camPos: [16, 10, 56],
    target: [34, 4, 42],
    walkPos: [25, 1.8, 45],
  },
  {
    id: 'welcomeGate',
    name: '冰雪迎宾门',
    subtitle: '吉冰吉雪雪雕迎宾 · 冰上碰碰车',
    tag: '迎宾起点',
    description:
      '双塔耸立的冰雕迎宾大门拉开奇幻冬夜序幕，憨态可掬的巨型「吉冰吉雪」迎宾雪人笑迎八方来客，西侧镜面冰场上还有流光冰上碰碰车欢快穿梭。',
    camPos: [16, 12, 78],
    target: [0, 7, 54],
    walkPos: [0, 1.8, 66],
  },
];

/**
 * Helper to tag every mesh inside a landmark group with landmarkId for raycasting.
 */
function tagLandmark(group, landmarkId) {
  group.userData.landmarkId = landmarkId;
  group.traverse((obj) => {
    if (obj.isMesh) {
      obj.userData.landmarkId = landmarkId;
    }
  });
}

/**
 * Creates a translucent crystalline ice material that responds beautifully to
 * both directional sunlight (day) and internal LED emissive glow (blue hour / night).
 */
function makeIceMaterial(textures, { color = 0xbfe9ff, emissive = 0x1688d4, emissiveIntensity = 0.55, opacity = 0.88, roughness = 0.14 } = {}) {
  return new THREE.MeshPhysicalMaterial({
    color,
    map: textures.colorMap,
    bumpMap: textures.bumpMap,
    bumpScale: 0.18,
    emissive,
    emissiveIntensity,
    roughness,
    metalness: 0.04,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
    reflectivity: 0.95,
    transparent: true,
    opacity,
  });
}

/**
 * Builds the entire 2026 Changchun Ice & Snow World 3D park and returns interactive handles.
 */
export function buildChangchunIceWorld(scene, textures) {
  const interactiveRoots = [];
  const glowingIceMaterials = []; // { mat, baseEmissive: THREE.Color, phase: number, role: 'primary'|'accent'|'warm'|'rose' }
  const parkLights = []; // PointLights to modulate by time of day
  const animatedObjects = {
    ferrisWheelRotor: null,
    gondolaPivots: [],
    gondolaCameraAnchor: null,
    slideCurve: null,
    slideSled: null,
    bumperCars: [],
    strollers: [],
    torchLight: null,
    bonfireLight: null,
    towerCrown: null,
    roseLights: [],
  };

  function registerIceMat(opts, role = 'primary', phase = 0) {
    const mat = makeIceMaterial(textures, opts);
    glowingIceMaterials.push({
      mat,
      baseColor: new THREE.Color(opts.color ?? 0xbfe9ff),
      baseEmissive: new THREE.Color(opts.emissive ?? 0x1890e8),
      baseIntensity: opts.emissiveIntensity ?? 0.55,
      role,
      phase,
    });
    return mat;
  }

  function addParkLight(color, intensity, distance, x, y, z, parent = scene) {
    const light = new THREE.PointLight(color, intensity, distance, 1.5);
    light.position.set(x, y, z);
    parent.add(light);
    parkLights.push({ light, baseIntensity: intensity, baseColor: new THREE.Color(color) });
    return light;
  }

  // Shared materials
  const snowMat = new THREE.MeshStandardMaterial({
    color: 0xeaf4ff,
    bumpMap: textures.snowBump,
    bumpScale: 0.14,
    roughness: 0.86,
    metalness: 0.02,
  });

  const packedSnowPathMat = new THREE.MeshStandardMaterial({
    color: 0xd3e6f7,
    bumpMap: textures.snowBump,
    bumpScale: 0.08,
    roughness: 0.62,
    metalness: 0.06,
  });

  const iceLakeMat = new THREE.MeshPhysicalMaterial({
    color: 0x7ac7f0,
    roughness: 0.06,
    metalness: 0.15,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    emissive: 0x092440,
    emissiveIntensity: 0.35,
  });
  glowingIceMaterials.push({
    mat: iceLakeMat,
    baseColor: new THREE.Color(0x7ac7f0),
    baseEmissive: new THREE.Color(0x0b2a4a),
    baseIntensity: 0.32,
    role: 'lake',
    phase: 0,
  });

  const goldTrimMat = new THREE.MeshStandardMaterial({
    color: 0xffe4a0,
    emissive: 0xf59e0b,
    emissiveIntensity: 1.15,
    roughness: 0.25,
    metalness: 0.6,
  });
  glowingIceMaterials.push({
    mat: goldTrimMat,
    baseColor: new THREE.Color(0xffe4a0),
    baseEmissive: new THREE.Color(0xf59e0b),
    baseIntensity: 1.15,
    role: 'warm',
    phase: 1.1,
  });

  const cyanLedMat = new THREE.MeshStandardMaterial({
    color: 0xd8f8ff,
    emissive: 0x22d3ee,
    emissiveIntensity: 1.4,
    roughness: 0.2,
  });
  glowingIceMaterials.push({
    mat: cyanLedMat,
    baseColor: new THREE.Color(0xd8f8ff),
    baseEmissive: new THREE.Color(0x22d3ee),
    baseIntensity: 1.4,
    role: 'accent',
    phase: 0.4,
  });

  // =========================================================
  // 1. TERRAIN, SNOWY LIANHUA MOUNTAINS, FROZEN PLAZAS & PATHS
  // =========================================================
  const groundGeo = new THREE.PlaneGeometry(360, 360, 72, 72);
  groundGeo.rotateX(-Math.PI / 2);
  const posAttr = groundGeo.attributes.position;
  for (let i = 0; i < posAttr.count; i++) {
    const x = posAttr.getX(i);
    const z = posAttr.getZ(i);
    const dist = Math.hypot(x, z);
    let y = 0;
    if (dist > 78) {
      // Gentle snow mounds rising toward Lianhua Mountain rim
      const t = Math.min(1, (dist - 78) / 85);
      const hill =
        (Math.sin(x * 0.045) * Math.cos(z * 0.04) + 0.6 * Math.sin((x + z) * 0.028)) * 7.5 +
        t * t * 24;
      y = Math.max(0, hill * t);
    } else if (dist > 26) {
      // Subtle micro snow undulations in outer park
      y = (Math.sin(x * 0.09) * Math.cos(z * 0.08)) * 0.22;
    }
    posAttr.setY(i, y);
  }
  groundGeo.computeVertexNormals();
  const ground = new THREE.Mesh(groundGeo, snowMat);
  ground.receiveShadow = true;
  scene.add(ground);

  // Central mirror-ice plaza beneath Main Tower
  const centerIcePlaza = new THREE.Mesh(new THREE.CylinderGeometry(20, 20.5, 0.14, 48), iceLakeMat);
  centerIcePlaza.position.set(0, 0.05, 0);
  centerIcePlaza.receiveShadow = true;
  scene.add(centerIcePlaza);

  // Glowing concentric ice inlay ring on central plaza
  const plazaRing = new THREE.Mesh(new THREE.RingGeometry(18.6, 19.3, 64), cyanLedMat);
  plazaRing.rotation.x = -Math.PI / 2;
  plazaRing.position.set(0, 0.13, 0);
  scene.add(plazaRing);

  // Frozen north reflection pond in front of Chinese Ice Palace
  const northPond = new THREE.Mesh(new THREE.CylinderGeometry(16, 16, 0.12, 40), iceLakeMat);
  northPond.scale.set(1.25, 1, 0.8);
  northPond.position.set(-24, 0.04, -30);
  northPond.receiveShadow = true;
  scene.add(northPond);

  // Skating & Bumper Car Ice Rink (South-West-Center)
  const bumperRink = new THREE.Mesh(new THREE.CylinderGeometry(12.5, 12.8, 0.14, 36), iceLakeMat);
  bumperRink.position.set(-15, 0.05, 27);
  bumperRink.receiveShadow = true;
  scene.add(bumperRink);

  const rinkBorder = new THREE.Mesh(
    new THREE.TorusGeometry(12.7, 0.35, 8, 42),
    registerIceMat({ color: 0xdff6ff, emissive: 0x0ea5e9, emissiveIntensity: 0.55 }, 'primary', 0.3)
  );
  rinkBorder.rotation.x = Math.PI / 2;
  rinkBorder.position.set(-15, 0.32, 27);
  scene.add(rinkBorder);

  // Snow walkways connecting landmarks
  const addWalkway = (x1, z1, x2, z2, width = 5.2) => {
    const dx = x2 - x1;
    const dz = z2 - z1;
    const len = Math.hypot(dx, dz);
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, 0.08, len), packedSnowPathMat);
    mesh.position.set((x1 + x2) / 2, 0.03, (z1 + z2) / 2);
    mesh.rotation.y = Math.atan2(dx, dz);
    mesh.receiveShadow = true;
    scene.add(mesh);
  };
  addWalkway(0, 62, 0, 18, 7.5); // Entrance grand avenue
  addWalkway(0, 0, -40, -12, 5); // To Ferris Wheel
  addWalkway(0, 0, -24, -38, 5); // To Ice Palace
  addWalkway(0, 0, 40, 8, 5); // To Rose Corridor
  addWalkway(0, 0, 28, 36, 4.8); // To Warm Cabin
  addWalkway(0, 0, -32, 26, 4.8); // To Torch Plaza

  // =========================================================
  // 2. LANDMARK 1: 42m 「万卷冰书」主塔 (MAIN TOWER)
  // =========================================================
  const mainTower = new THREE.Group();
  const towerIceA = registerIceMat({ color: 0x8cd5fa, emissive: 0x0284c7, emissiveIntensity: 0.42, opacity: 0.9 }, 'primary', 0);
  const towerIceB = registerIceMat({ color: 0xb4e7ff, emissive: 0x0ea5e9, emissiveIntensity: 0.5, opacity: 0.92 }, 'accent', 0.8);
  const towerGoldIce = registerIceMat({ color: 0xffe2a8, emissive: 0xd97706, emissiveIntensity: 0.52, opacity: 0.92 }, 'warm', 1.4);

  // Grand stepped octagonal plinth
  for (let s = 0; s < 3; s++) {
    const r = 13.5 - s * 1.4;
    const plinth = new THREE.Mesh(new THREE.CylinderGeometry(r - 0.3, r, 0.9, 8), towerIceA);
    plinth.position.y = 0.45 + s * 0.85;
    plinth.castShadow = true;
    plinth.receiveShadow = true;
    mainTower.add(plinth);

    const trim = new THREE.Mesh(new THREE.TorusGeometry(r - 0.1, 0.12, 6, 8), s === 2 ? goldTrimMat : cyanLedMat);
    trim.rotation.x = Math.PI / 2;
    trim.rotation.z = Math.PI / 8;
    trim.position.y = 0.9 + s * 0.85;
    mainTower.add(trim);
  }

  // Four massive corner piers forming a walkthrough crystal portal along Z & X
  const pierPositions = [
    [-4.6, -4.6],
    [4.6, -4.6],
    [-4.6, 4.6],
    [4.6, 4.6],
  ];
  pierPositions.forEach(([px, pz]) => {
    const pier = new THREE.Mesh(new THREE.BoxGeometry(3.2, 9.5, 3.2), towerIceA);
    pier.position.set(px, 7.2, pz);
    pier.castShadow = true;
    mainTower.add(pier);

    // Sculpted vertical book-scroll fins on each pier
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.65, 11.2, 4.6), towerIceB);
    fin.position.set(px * 1.12, 7.8, pz * 1.12);
    fin.rotation.y = Math.atan2(px, pz);
    mainTower.add(fin);
  });

  // Arched portal lintels framing the walkthrough gateway
  for (let i = 0; i < 4; i++) {
    const archGroup = new THREE.Group();
    archGroup.rotation.y = (i * Math.PI) / 2;
    const arch = new THREE.Mesh(new THREE.TorusGeometry(3.3, 0.65, 8, 18, Math.PI), towerGoldIce);
    arch.position.set(0, 8.6, 4.8);
    archGroup.add(arch);
    mainTower.add(archGroup);
  }

  // Layered "Ten-Thousand Scrolls" (万卷冰书) rising tower tiers
  const tiers = [
    { y: 12.2, rTop: 7.4, rBot: 8.6, h: 4.4, fins: 12, mat: towerIceB },
    { y: 17.2, rTop: 5.8, rBot: 7.0, h: 5.4, fins: 12, mat: towerIceA },
    { y: 22.8, rTop: 4.2, rBot: 5.3, h: 5.8, fins: 8, mat: towerIceB },
    { y: 28.0, rTop: 2.4, rBot: 3.6, h: 4.8, fins: 8, mat: towerGoldIce },
  ];

  tiers.forEach((t, idx) => {
    const core = new THREE.Mesh(new THREE.CylinderGeometry(t.rTop, t.rBot, t.h, 8), t.mat);
    core.position.y = t.y;
    core.castShadow = true;
    mainTower.add(core);

    // Radiating sculpted "open book page / scroll" vertical crystal blades
    for (let f = 0; f < t.fins; f++) {
      const a = (f / t.fins) * Math.PI * 2 + idx * 0.2;
      const blade = new THREE.Mesh(
        new THREE.BoxGeometry(0.45, t.h * 1.18, 2.2 - idx * 0.25),
        f % 3 === 0 ? towerGoldIce : towerIceB
      );
      const rad = (t.rTop + t.rBot) * 0.52;
      blade.position.set(Math.cos(a) * rad, t.y + 0.3, Math.sin(a) * rad);
      blade.rotation.y = -a + Math.PI / 2;
      mainTower.add(blade);
    }

    // Glowing cornice ledge
    const ledge = new THREE.Mesh(new THREE.CylinderGeometry(t.rTop + 1.1, t.rTop + 0.3, 0.55, 8), idx % 2 === 0 ? goldTrimMat : cyanLedMat);
    ledge.position.y = t.y + t.h / 2 + 0.15;
    mainTower.add(ledge);
  });

  // Glowing Crystal Spire Crown (slowly rotates in animation loop)
  const towerCrown = new THREE.Group();
  towerCrown.position.y = 31.2;
  const spire = new THREE.Mesh(new THREE.ConeGeometry(1.9, 8.8, 8), towerIceB);
  spire.position.y = 3.8;
  towerCrown.add(spire);

  const starCore = new THREE.Mesh(new THREE.OctahedronGeometry(1.65, 0), goldTrimMat);
  starCore.position.y = 8.4;
  towerCrown.add(starCore);

  const haloRing = new THREE.Mesh(new THREE.TorusGeometry(2.7, 0.16, 8, 32), cyanLedMat);
  haloRing.position.y = 5.4;
  haloRing.rotation.x = Math.PI / 2;
  towerCrown.add(haloRing);

  mainTower.add(towerCrown);
  animatedObjects.towerCrown = towerCrown;

  // 8 surrounding crystal light obelisks on the plaza perimeter
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const ob = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.72, 4.6, 6), i % 2 === 0 ? towerIceB : towerGoldIce);
    ob.position.set(Math.cos(a) * 16.5, 2.3, Math.sin(a) * 16.5);
    ob.castShadow = true;
    mainTower.add(ob);
    const tip = new THREE.Mesh(new THREE.OctahedronGeometry(0.45), goldTrimMat);
    tip.position.set(Math.cos(a) * 16.5, 5.0, Math.sin(a) * 16.5);
    mainTower.add(tip);
  }

  addParkLight(0x38bdf8, 42, 65, 0, 14, 0, mainTower);
  addParkLight(0xf59e0b, 30, 50, 0, 32, 0, mainTower);
  addParkLight(0x0ea5e9, 24, 38, 0, 4.5, 9, mainTower);

  tagLandmark(mainTower, 'mainTower');
  scene.add(mainTower);
  interactiveRoots.push(mainTower);

  // =========================================================
  // 3. LANDMARK 2: 激情超长冰滑梯 (RIDEABLE SUPER ICE SLIDE)
  // =========================================================
  const iceSlide = new THREE.Group();
  const slideIceMat = registerIceMat({ color: 0xbceeff, emissive: 0x0284c7, emissiveIntensity: 0.65, opacity: 0.85 }, 'primary', 1.2);
  const slideWallMat = registerIceMat({ color: 0xdff7ff, emissive: 0x38bdf8, emissiveIntensity: 0.9, opacity: 0.88 }, 'accent', 1.8);

  // Launch Ice Fortress at (46, 0, -48)
  const launchDeck = new THREE.Group();
  launchDeck.position.set(46, 0, -48);
  const fortBase = new THREE.Mesh(new THREE.BoxGeometry(12, 19, 10), slideIceMat);
  fortBase.position.y = 9.5;
  fortBase.castShadow = true;
  launchDeck.add(fortBase);

  // Twin castle turrets flanking the launch platform
  [-6.2, 6.2].forEach((tx) => {
    const turret = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.5, 25, 8), slideWallMat);
    turret.position.set(tx, 12.5, -1);
    turret.castShadow = true;
    launchDeck.add(turret);

    const roof = new THREE.Mesh(new THREE.ConeGeometry(2.8, 5.5, 8), towerGoldIce);
    roof.position.set(tx, 27.6, -1);
    launchDeck.add(roof);
  });

  // Glowing archway at launch start
  const launchArch = new THREE.Mesh(new THREE.TorusGeometry(3.5, 0.45, 8, 24, Math.PI), goldTrimMat);
  launchArch.position.set(0, 19.2, 4.5);
  launchDeck.add(launchArch);
  iceSlide.add(launchDeck);

  // Sweeping banked 3D Catmull-Rom curve for the Super Ice Slide
  const slidePoints = [
    new THREE.Vector3(46, 19.4, -44),
    new THREE.Vector3(46, 18.2, -33),
    new THREE.Vector3(53, 14.5, -20),
    new THREE.Vector3(43, 10.6, -6),
    new THREE.Vector3(30, 7.4, 5),
    new THREE.Vector3(36, 4.6, 18),
    new THREE.Vector3(24, 2.1, 29),
    new THREE.Vector3(16, 0.55, 36),
    new THREE.Vector3(12, 0.35, 42),
  ];
  const slideCurve = new THREE.CatmullRomCurve3(slidePoints);
  animatedObjects.slideCurve = slideCurve;

  // Build smooth U-shaped ice chute along the curve
  const samples = 96;
  const chuteHalfW = 2.05;
  const wallH = 1.25;
  const frames = slideCurve.computeFrenetFrames(samples, false);
  const upVec = new THREE.Vector3(0, 1, 0);

  const floorPositions = [];
  const floorIndices = [];
  const leftWallPositions = [];
  const rightWallPositions = [];
  const wallIndices = [];

  for (let i = 0; i <= samples; i++) {
    const t = i / samples;
    const p = slideCurve.getPointAt(t);
    const tangent = frames.tangents[i].clone().normalize();
    const right = new THREE.Vector3().crossVectors(tangent, upVec).normalize();

    const pL = p.clone().addScaledVector(right, -chuteHalfW);
    const pR = p.clone().addScaledVector(right, chuteHalfW);
    floorPositions.push(pL.x, pL.y, pL.z, pR.x, pR.y, pR.z);

    leftWallPositions.push(pL.x, pL.y, pL.z, pL.x, pL.y + wallH, pL.z);
    rightWallPositions.push(pR.x, pR.y, pR.z, pR.x, pR.y + wallH, pR.z);

    if (i < samples) {
      const a = i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      floorIndices.push(a, c, b, b, c, d);
      wallIndices.push(a, b, c, b, d, c);
    }

    // Add ice support pillars under elevated track
    if (i > 2 && i < samples - 6 && i % 9 === 0 && p.y > 1.8) {
      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 1.05, p.y, 6), slideIceMat);
      pillar.position.set(p.x, p.y / 2, p.z);
      pillar.castShadow = true;
      iceSlide.add(pillar);
    }

    // Add glowing neon light arches along the slide!
    if (i >= 8 && i <= samples - 12 && i % 7 === 0) {
      const archHue = [0x22d3ee, 0x38bdf8, 0xf59e0b, 0x34d399, 0xf43f5e][(i / 7) % 5];
      const archMat = registerIceMat(
        { color: 0xffffff, emissive: archHue, emissiveIntensity: 1.45, opacity: 0.92 },
        'accent',
        i * 0.25
      );
      const archMesh = new THREE.Mesh(new THREE.TorusGeometry(chuteHalfW + 0.3, 0.22, 8, 22, Math.PI), archMat);
      archMesh.position.copy(p);
      archMesh.position.y += 0.35;
      archMesh.lookAt(p.clone().add(tangent));
      iceSlide.add(archMesh);
    }
  }

  const floorGeo = new THREE.BufferGeometry();
  floorGeo.setAttribute('position', new THREE.Float32BufferAttribute(floorPositions, 3));
  floorGeo.setIndex(floorIndices);
  floorGeo.computeVertexNormals();
  const floorMat = new THREE.MeshPhysicalMaterial({
    color: 0xdff6ff,
    emissive: 0x0ea5e9,
    emissiveIntensity: 0.45,
    roughness: 0.05,
    clearcoat: 1.0,
    side: THREE.DoubleSide,
  });
  iceSlide.add(new THREE.Mesh(floorGeo, floorMat));

  const buildWall = (verts) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
    g.setIndex(wallIndices);
    g.computeVertexNormals();
    const m = slideWallMat.clone();
    m.side = THREE.DoubleSide;
    return new THREE.Mesh(g, m);
  };
  iceSlide.add(buildWall(leftWallPositions));
  iceSlide.add(buildWall(rightWallPositions));

  // Glowing Snow-Tube Sled riding visibly on the slide!
  const sledGroup = new THREE.Group();
  const tube = new THREE.Mesh(
    new THREE.TorusGeometry(0.95, 0.36, 12, 24),
    new THREE.MeshStandardMaterial({
      color: 0xf43f5e,
      emissive: 0xe11d48,
      emissiveIntensity: 0.55,
      roughness: 0.35,
    })
  );
  tube.rotation.x = Math.PI / 2;
  tube.position.y = 0.42;
  sledGroup.add(tube);

  const sledGlowRing = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.1, 8, 24), goldTrimMat);
  sledGlowRing.rotation.x = Math.PI / 2;
  sledGlowRing.position.y = 0.72;
  sledGroup.add(sledGlowRing);

  const sledStart = slideCurve.getPointAt(0);
  sledGroup.position.copy(sledStart);
  iceSlide.add(sledGroup);
  animatedObjects.slideSled = sledGroup;

  addParkLight(0x22d3ee, 28, 45, 46, 22, -45, iceSlide);
  addParkLight(0x38bdf8, 24, 40, 42, 12, -6, iceSlide);
  addParkLight(0xf59e0b, 20, 34, 24, 5, 28, iceSlide);

  tagLandmark(iceSlide, 'iceSlide');
  scene.add(iceSlide);
  interactiveRoots.push(iceSlide);

  // =========================================================
  // 4. LANDMARK 3: 雪花摩天轮 (SNOWFLAKE FERRIS WHEEL)
  // =========================================================
  const ferrisWheel = new THREE.Group();
  ferrisWheel.position.set(-46, 0, -14);
  ferrisWheel.rotation.y = Math.PI * 0.28; // Face toward central tower

  const wheelRadius = 17.5;
  const hubHeight = 22.5;
  const wheelFrameMat = registerIceMat({ color: 0xdff5ff, emissive: 0x0284c7, emissiveIntensity: 0.5, opacity: 0.94 }, 'primary', 2.0);
  const wheelNeonMat = registerIceMat({ color: 0xffffff, emissive: 0x38bdf8, emissiveIntensity: 1.35, opacity: 0.95 }, 'accent', 2.4);

  // Ice boarding base platform
  const wheelBase = new THREE.Mesh(new THREE.BoxGeometry(16, 1.8, 10), wheelFrameMat);
  wheelBase.position.y = 0.9;
  wheelBase.receiveShadow = true;
  ferrisWheel.add(wheelBase);

  // A-frame support legs (front and back)
  [-3.2, 3.2].forEach((zOff) => {
    [-1, 1].forEach((side) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.85, 25.5, 8), wheelFrameMat);
      leg.position.set(side * 6.2, 11.4, zOff);
      leg.rotation.z = side * 0.265;
      leg.castShadow = true;
      ferrisWheel.add(leg);
    });
  });

  // Central axle hub
  const axle = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 7.6, 16), goldTrimMat);
  axle.rotation.x = Math.PI / 2;
  axle.position.set(0, hubHeight, 0);
  ferrisWheel.add(axle);

  // Rotating Snowflake Wheel Rotor
  const rotor = new THREE.Group();
  rotor.position.set(0, hubHeight, 0);

  // Outer twin glowing rims
  [-1.5, 1.5].forEach((zOff) => {
    const outerRim = new THREE.Mesh(new THREE.TorusGeometry(wheelRadius, 0.34, 10, 64), wheelNeonMat);
    outerRim.position.z = zOff;
    rotor.add(outerRim);

    const innerRim = new THREE.Mesh(new THREE.TorusGeometry(wheelRadius * 0.62, 0.2, 8, 48), goldTrimMat);
    innerRim.position.z = zOff;
    rotor.add(innerRim);
  });

  // 6 giant crystalline Snowflake Spokes with V-branches!
  for (let s = 0; s < 6; s++) {
    const angle = (s / 6) * Math.PI * 2;
    const spokeGroup = new THREE.Group();
    spokeGroup.rotation.z = angle;

    const mainBeam = new THREE.Mesh(new THREE.BoxGeometry(0.45, wheelRadius * 2, 0.45), wheelNeonMat);
    spokeGroup.add(mainBeam);

    // Snowflake crystal branches along each arm
    [7.2, 12.2].forEach((dist, bIdx) => {
      const bLen = bIdx === 0 ? 4.2 : 3.1;
      [-1, 1].forEach((dir) => {
        const branch = new THREE.Mesh(new THREE.BoxGeometry(0.28, bLen, 0.28), goldTrimMat);
        branch.position.set(dir * bLen * 0.36, dist + bLen * 0.25, 0);
        branch.rotation.z = -dir * 0.72;
        spokeGroup.add(branch);
      });
    });

    rotor.add(spokeGroup);
  }

  // 16 Glowing Gondola Cabins (counter-rotated each frame so they stay level)
  const numGondolas = 16;
  const gondolaPalette = [0x38bdf8, 0xf59e0b, 0x34d399, 0xf43f5e];
  for (let i = 0; i < numGondolas; i++) {
    const a = (i / numGondolas) * Math.PI * 2;
    const pivot = new THREE.Group();
    pivot.position.set(Math.cos(a) * wheelRadius, Math.sin(a) * wheelRadius, 0);

    // Crossbar connecting front & back rim
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 3.2, 8), wheelFrameMat);
    bar.rotation.x = Math.PI / 2;
    pivot.add(bar);

    // Hanging cabin
    const cabinColor = gondolaPalette[i % gondolaPalette.length];
    const cabinMat = new THREE.MeshPhysicalMaterial({
      color: 0xe6f8ff,
      emissive: cabinColor,
      emissiveIntensity: 0.95,
      roughness: 0.15,
      transparent: true,
      opacity: 0.88,
    });
    const cabin = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 0.85, 1.85, 8), cabinMat);
    cabin.position.y = -1.3;
    pivot.add(cabin);

    const roof = new THREE.Mesh(new THREE.ConeGeometry(1.22, 0.6, 8), goldTrimMat);
    roof.position.y = -0.15;
    pivot.add(roof);

    // Camera anchor inside gondola #0 for Ferris Wheel Ride Mode!
    if (i === 0) {
      const camAnchor = new THREE.Object3D();
      camAnchor.position.set(0, -1.1, 0);
      pivot.add(camAnchor);
      animatedObjects.gondolaCameraAnchor = camAnchor;
    }

    rotor.add(pivot);
    animatedObjects.gondolaPivots.push(pivot);
  }

  ferrisWheel.add(rotor);
  animatedObjects.ferrisWheelRotor = rotor;

  addParkLight(0x38bdf8, 36, 60, 0, hubHeight, 4, ferrisWheel);
  addParkLight(0xf59e0b, 22, 42, 0, 8, 4, ferrisWheel);

  tagLandmark(ferrisWheel, 'ferrisWheel');
  scene.add(ferrisWheel);
  interactiveRoots.push(ferrisWheel);

  // =========================================================
  // 5. LANDMARK 4: 国潮名著 · 冰雕飞檐殿阁 & 冰桥 (ICE PALACE)
  // =========================================================
  const icePalace = new THREE.Group();
  icePalace.position.set(-28, 0, -48);
  icePalace.rotation.y = 0.25;

  const palaceIceMat = registerIceMat({ color: 0xc5ecff, emissive: 0x0284c7, emissiveIntensity: 0.65, opacity: 0.88 }, 'primary', 3.1);
  const palaceRoofMat = registerIceMat({ color: 0xfff3d4, emissive: 0xd97706, emissiveIntensity: 0.8, opacity: 0.9 }, 'warm', 3.4);

  // Carved marble-ice foundation terrace with stairs
  const terrace = new THREE.Mesh(new THREE.BoxGeometry(24, 2.2, 16), palaceIceMat);
  terrace.position.y = 1.1;
  terrace.castShadow = true;
  terrace.receiveShadow = true;
  icePalace.add(terrace);

  // Front steps
  for (let st = 0; st < 4; st++) {
    const step = new THREE.Mesh(new THREE.BoxGeometry(7, 0.5, 1.4), palaceIceMat);
    step.position.set(0, 0.25 + st * 0.5, 9.8 - st * 0.7);
    icePalace.add(step);
  }

  // First-floor colonnade hall
  const hall1 = new THREE.Mesh(new THREE.BoxGeometry(18, 6.2, 10.5), palaceIceMat);
  hall1.position.y = 5.3;
  hall1.castShadow = true;
  icePalace.add(hall1);

  // Glowing perimeter palace columns & red-gold lanterns
  const lanternMat = new THREE.MeshStandardMaterial({
    color: 0xffd0c0,
    emissive: 0xef4444,
    emissiveIntensity: 1.5,
  });
  for (let cx = -8; cx <= 8; cx += 4) {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.48, 6.5, 10), palaceRoofMat);
    col.position.set(cx, 5.4, 6.1);
    icePalace.add(col);

    // Hanging festival lantern
    const lantern = new THREE.Mesh(new THREE.SphereGeometry(0.55, 10, 10), lanternMat);
    lantern.scale.set(1, 1.25, 1);
    lantern.position.set(cx, 7.2, 7.2);
    icePalace.add(lantern);
  }

  // Sweeping first-tier upturned eaves (飞檐翘角)
  const buildPalaceRoof = (w, d, h, yPos) => {
    const rg = new THREE.Group();
    rg.position.y = yPos;
    const mainRoof = new THREE.Mesh(new THREE.ConeGeometry(Math.max(w, d) * 0.72, h, 4), palaceRoofMat);
    mainRoof.rotation.y = Math.PI / 4;
    mainRoof.scale.set(w / Math.max(w, d), 1, d / Math.max(w, d));
    mainRoof.position.y = h / 2;
    rg.add(mainRoof);

    // Upturned corner horn tips
    [
      [-w * 0.54, -d * 0.54],
      [w * 0.54, -d * 0.54],
      [-w * 0.54, d * 0.54],
      [w * 0.54, d * 0.54],
    ].forEach(([ex, ez]) => {
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.55, 2.2, 4), goldTrimMat);
      tip.position.set(ex, 0.8, ez);
      tip.rotation.z = -Math.sign(ex) * 0.55;
      tip.rotation.x = Math.sign(ez) * 0.55;
      rg.add(tip);
    });

    // Ridge beam
    const ridge = new THREE.Mesh(new THREE.BoxGeometry(w * 0.45, 0.45, 0.45), goldTrimMat);
    ridge.position.y = h;
    rg.add(ridge);
    return rg;
  };

  icePalace.add(buildPalaceRoof(22, 14.5, 3.8, 8.2));

  // Second story pavilion
  const hall2 = new THREE.Mesh(new THREE.BoxGeometry(12.5, 4.8, 7.6), palaceIceMat);
  hall2.position.y = 13.0;
  hall2.castShadow = true;
  icePalace.add(hall2);
  icePalace.add(buildPalaceRoof(16.5, 11.2, 4.2, 15.2));

  // Arched Crystal Ice Bridge in front of palace across the north pond
  const bridgeGroup = new THREE.Group();
  bridgeGroup.position.set(2, 0, 17);
  for (let b = -5; b <= 5; b++) {
    const t = b / 5;
    const archY = Math.cos(t * Math.PI * 0.5) * 2.4;
    const plank = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.45, 1.45), palaceIceMat);
    plank.position.set(0, archY + 0.25, b * 1.35);
    plank.rotation.x = Math.sin(t * Math.PI * 0.5) * 0.34;
    bridgeGroup.add(plank);

    [-2.0, 2.0].forEach((sideX) => {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 1.25, 6), palaceRoofMat);
      post.position.set(sideX, archY + 0.9, b * 1.35);
      bridgeGroup.add(post);
    });
  }
  icePalace.add(bridgeGroup);

  addParkLight(0xf59e0b, 32, 52, 0, 10, 6, icePalace);
  addParkLight(0x38bdf8, 24, 42, 0, 4, 17, icePalace);

  tagLandmark(icePalace, 'icePalace');
  scene.add(icePalace);
  interactiveRoots.push(icePalace);

  // =========================================================
  // 6. LANDMARK 5: 大冬会火炬广场 (UNIVERSIADE TORCH PLAZA)
  // =========================================================
  const torchPlaza = new THREE.Group();
  torchPlaza.position.set(-38, 0, 30);
  torchPlaza.rotation.y = Math.PI * 0.22;

  const torchIceMat = registerIceMat({ color: 0xd0f3ff, emissive: 0x0ea5e9, emissiveIntensity: 0.72, opacity: 0.88 }, 'primary', 4.0);

  // Circular podium
  const torchPodium = new THREE.Mesh(new THREE.CylinderGeometry(7.2, 8.2, 1.2, 24), torchIceMat);
  torchPodium.position.y = 0.6;
  torchPodium.receiveShadow = true;
  torchPlaza.add(torchPodium);

  // Spiraling Ribbon Crystal Torch Monument (16m tall)
  for (let i = 0; i < 3; i++) {
    const ribbonPts = [];
    const baseAng = (i / 3) * Math.PI * 2;
    for (let s = 0; s <= 18; s++) {
      const frac = s / 18;
      const a = baseAng + frac * Math.PI * 2.2;
      const rad = 2.6 * (1 - frac * 0.55) + Math.pow(frac, 2.5) * 1.4;
      ribbonPts.push(new THREE.Vector3(Math.cos(a) * rad, 1.2 + frac * 13.5, Math.sin(a) * rad));
    }
    const rCurve = new THREE.CatmullRomCurve3(ribbonPts);
    const tubeGeo = new THREE.TubeGeometry(rCurve, 32, 0.36, 8, false);
    const ribbon = new THREE.Mesh(tubeGeo, i === 0 ? goldTrimMat : cyanLedMat);
    ribbon.castShadow = true;
    torchPlaza.add(ribbon);
  }

  // Torch Cauldron Bowl
  const bowl = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 1.1, 1.8, 12), towerGoldIce);
  bowl.position.y = 14.8;
  torchPlaza.add(bowl);

  // Sculpted glowing flame crystal core
  const flameMesh = new THREE.Mesh(
    new THREE.ConeGeometry(1.4, 4.2, 7),
    new THREE.MeshStandardMaterial({
      color: 0xfff4d0,
      emissive: 0xff6b00,
      emissiveIntensity: 2.0,
      transparent: true,
      opacity: 0.92,
    })
  );
  flameMesh.position.y = 17.5;
  torchPlaza.add(flameMesh);

  // Flanking World-Landmark Ice Arches around the plaza
  for (let a = 0; a < 5; a++) {
    const ang = -Math.PI * 0.72 + (a / 4) * Math.PI * 1.44;
    const archUnit = new THREE.Group();
    archUnit.position.set(Math.cos(ang) * 10.5, 0, Math.sin(ang) * 10.5);
    archUnit.lookAt(torchPlaza.position.x, 0, torchPlaza.position.z);

    const p1 = new THREE.Mesh(new THREE.BoxGeometry(0.9, 5.2, 0.9), torchIceMat);
    p1.position.set(-1.5, 2.6, 0);
    const p2 = p1.clone();
    p2.position.x = 1.5;
    const topArch = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.38, 8, 14, Math.PI), a % 2 === 0 ? cyanLedMat : goldTrimMat);
    topArch.position.set(0, 5.1, 0);
    archUnit.add(p1, p2, topArch);
    torchPlaza.add(archUnit);
  }

  animatedObjects.torchLight = addParkLight(0xff7b1a, 34, 48, 0, 18, 0, torchPlaza);
  addParkLight(0x38bdf8, 20, 34, 0, 6, 4, torchPlaza);

  tagLandmark(torchPlaza, 'torchPlaza');
  scene.add(torchPlaza);
  interactiveRoots.push(torchPlaza);

  // =========================================================
  // 7. LANDMARK 6: 冰封玫瑰长廊 & 冰瀑 (FROZEN ROSE & WATERFALL)
  // =========================================================
  const roseWaterfall = new THREE.Group();
  roseWaterfall.position.set(48, 0, 8);

  const roseIceMat = registerIceMat({ color: 0xffe4ec, emissive: 0xe11d48, emissiveIntensity: 0.55, opacity: 0.72 }, 'rose', 5.0);
  const roseFlowerMat = new THREE.MeshStandardMaterial({
    color: 0xff2a5f,
    emissive: 0xf43f5e,
    emissiveIntensity: 1.45,
    roughness: 0.3,
  });

  // Romantic arched tunnel of clear ice blocks with glowing crimson roses trapped inside
  for (let i = 0; i < 6; i++) {
    const zOff = (i - 2.5) * 3.2;
    const arch = new THREE.Mesh(new THREE.TorusGeometry(3.4, 0.42, 8, 24, Math.PI), roseIceMat);
    arch.position.set(-4.5, 0.4, zOff);
    roseWaterfall.add(arch);

    // Clear ice display blocks with floating roses on both sides of the corridor
    [-3.4, 3.4].forEach((sideX) => {
      const block = new THREE.Mesh(new THREE.BoxGeometry(1.3, 2.4, 1.5), roseIceMat);
      block.position.set(-4.5 + sideX, 1.2, zOff);
      roseWaterfall.add(block);

      // Glowing rose bloom inside each ice block!
      const rose = new THREE.Mesh(new THREE.DodecahedronGeometry(0.42, 0), roseFlowerMat);
      rose.position.set(-4.5 + sideX, 1.55, zOff);
      roseWaterfall.add(rose);

      const stem = new THREE.Mesh(
        new THREE.CylinderGeometry(0.05, 0.05, 0.9, 6),
        new THREE.MeshStandardMaterial({ color: 0x10b981, emissive: 0x059669, emissiveIntensity: 0.6 })
      );
      stem.position.set(-4.5 + sideX, 0.95, zOff);
      roseWaterfall.add(stem);
    });
  }

  // Cascading Sculpted Ice Waterfall (冰瀑) behind the rose corridor
  const waterfallIceMat = registerIceMat({ color: 0x99e8ff, emissive: 0x0891b2, emissiveIntensity: 0.65, opacity: 0.88 }, 'accent', 5.5);
  const cragRockMat = new THREE.MeshStandardMaterial({ color: 0x2c4a66, roughness: 0.88, flatShading: true });
  const cragPeaks = [
    { x: 6.2, y: 7.4, z: -6.2, r: 5.2, h: 15.0 },
    { x: 6.8, y: 8.8, z: -0.6, r: 5.8, h: 17.8 },
    { x: 6.0, y: 6.8, z: 5.4, r: 4.9, h: 13.8 },
    { x: 4.4, y: 5.0, z: -3.2, r: 3.6, h: 10.2 },
    { x: 4.2, y: 5.2, z: 2.6, r: 3.8, h: 10.6 },
  ];
  cragPeaks.forEach((pk, idx) => {
    const crag = new THREE.Mesh(new THREE.ConeGeometry(pk.r, pk.h, 6), idx % 2 === 0 ? cragRockMat : snowMat);
    crag.position.set(pk.x, pk.y, pk.z);
    crag.rotation.y = idx * 0.7;
    crag.castShadow = true;
    roseWaterfall.add(crag);

    // Snow cap on each peak
    const cap = new THREE.Mesh(new THREE.ConeGeometry(pk.r * 0.56, pk.h * 0.48, 6), snowMat);
    cap.position.set(pk.x, pk.y + pk.h * 0.27, pk.z);
    cap.rotation.y = idx * 0.7;
    roseWaterfall.add(cap);
  });

  // 34 hanging jagged translucent icicle waterfall columns
  for (let c = 0; c < 34; c++) {
    const zPos = -9.5 + (c / 33) * 19;
    const h = 4.5 + Math.abs(Math.sin(c * 1.7)) * 7.8;
    const rad = 0.25 + (c % 3) * 0.16;
    const icicle = new THREE.Mesh(new THREE.ConeGeometry(rad, h, 6), waterfallIceMat);
    icicle.rotation.x = Math.PI; // Inverted hanging icicle
    icicle.position.set(1.2 + Math.sin(c * 2.3) * 0.9, 12.2 - h / 2, zPos);
    roseWaterfall.add(icicle);

    // Frozen splash mound at base
    const mound = new THREE.Mesh(new THREE.ConeGeometry(rad * 2.2, 1.8, 6), waterfallIceMat);
    mound.position.set(1.1, 0.9, zPos);
    roseWaterfall.add(mound);
  }

  const rLight = addParkLight(0xf43f5e, 24, 34, -4.5, 3.8, 0, roseWaterfall);
  animatedObjects.roseLights.push(rLight);
  addParkLight(0x22d3ee, 28, 42, 1.5, 7.5, 0, roseWaterfall);

  tagLandmark(roseWaterfall, 'roseWaterfall');
  scene.add(roseWaterfall);
  interactiveRoots.push(roseWaterfall);

  // =========================================================
  // 8. LANDMARK 7: 永兴暖屋 · 东北夜市驿站 (WARM CABIN & BONFIRE)
  // =========================================================
  const warmCabin = new THREE.Group();
  warmCabin.position.set(34, 0, 42);
  warmCabin.rotation.y = -Math.PI * 0.28;

  const woodMat = new THREE.MeshStandardMaterial({ color: 0x5c3a21, roughness: 0.85 });
  const warmWindowMat = new THREE.MeshStandardMaterial({
    color: 0xfff0c2,
    emissive: 0xf59e0b,
    emissiveIntensity: 1.7,
    roughness: 0.2,
  });

  // Main cozy log cabin body
  const cabinBody = new THREE.Mesh(new THREE.BoxGeometry(11.5, 4.8, 7.8), woodMat);
  cabinBody.position.y = 2.4;
  cabinBody.castShadow = true;
  cabinBody.receiveShadow = true;
  warmCabin.add(cabinBody);

  // Thick snow-blanketed pitched roof
  const cabinRoof = new THREE.Mesh(new THREE.ConeGeometry(9.2, 3.8, 4), snowMat);
  cabinRoof.rotation.y = Math.PI / 4;
  cabinRoof.scale.set(1.12, 1, 0.86);
  cabinRoof.position.y = 6.6;
  cabinRoof.castShadow = true;
  warmCabin.add(cabinRoof);

  // Chimney
  const chimney = new THREE.Mesh(new THREE.BoxGeometry(1.1, 3.2, 1.1), woodMat);
  chimney.position.set(3.4, 7.2, -1.2);
  warmCabin.add(chimney);

  // Glowing honey-amber panoramic windows & door
  [-3.4, 0, 3.4].forEach((wx) => {
    const win = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.2, 0.2), warmWindowMat);
    win.position.set(wx, 2.5, 3.92);
    warmCabin.add(win);
  });

  // Festive red lanterns strung across the porch
  for (let l = -4.5; l <= 4.5; l += 1.8) {
    const lan = new THREE.Mesh(new THREE.SphereGeometry(0.36, 10, 10), lanternMat);
    lan.scale.set(1, 1.2, 1);
    lan.position.set(l, 4.65 - Math.abs(l) * 0.04, 4.4);
    warmCabin.add(lan);
  }

  // Outdoor Snow Bonfire (雪地篝火) in front of the cabin
  const bonfirePos = new THREE.Vector3(-4.2, 0, 8.2);
  const firePitRing = new THREE.Mesh(new THREE.TorusGeometry(1.6, 0.35, 8, 16), snowMat);
  firePitRing.rotation.x = Math.PI / 2;
  firePitRing.position.set(bonfirePos.x, 0.3, bonfirePos.z);
  warmCabin.add(firePitRing);

  // Crossed logs
  for (let lg = 0; lg < 4; lg++) {
    const log = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 2.2, 6), woodMat);
    log.position.set(bonfirePos.x, 0.5, bonfirePos.z);
    log.rotation.z = 0.65;
    log.rotation.y = (lg / 4) * Math.PI * 2;
    warmCabin.add(log);
  }

  // Glowing fire core
  const fireCore = new THREE.Mesh(
    new THREE.ConeGeometry(0.95, 2.2, 7),
    new THREE.MeshStandardMaterial({
      color: 0xffe8a3,
      emissive: 0xff5a00,
      emissiveIntensity: 2.2,
      transparent: true,
      opacity: 0.92,
    })
  );
  fireCore.position.set(bonfirePos.x, 1.3, bonfirePos.z);
  warmCabin.add(fireCore);

  addParkLight(0xf59e0b, 30, 38, 0, 3.8, 5.2, warmCabin);
  animatedObjects.bonfireLight = addParkLight(0xff6b1a, 28, 30, bonfirePos.x, 2.4, bonfirePos.z, warmCabin);

  tagLandmark(warmCabin, 'warmCabin');
  scene.add(warmCabin);
  interactiveRoots.push(warmCabin);

  // =========================================================
  // 9. LANDMARK 8: 冰雪迎宾门 & 吉冰吉雪大雪人 (WELCOME GATE)
  // =========================================================
  const welcomeGate = new THREE.Group();
  welcomeGate.position.set(0, 0, 56);

  const gateIceMat = registerIceMat({ color: 0xcbefff, emissive: 0x0ea5e9, emissiveIntensity: 0.72, opacity: 0.88 }, 'primary', 0.6);

  // Twin crystalline entrance towers
  [-8.5, 8.5].forEach((gx) => {
    const tower = new THREE.Mesh(new THREE.BoxGeometry(4.4, 13.5, 4.4), gateIceMat);
    tower.position.set(gx, 6.75, 0);
    tower.castShadow = true;
    welcomeGate.add(tower);

    const spire = new THREE.Mesh(new THREE.ConeGeometry(3.2, 6.2, 4), towerGoldIce);
    spire.rotation.y = Math.PI / 4;
    spire.position.set(gx, 16.6, 0);
    welcomeGate.add(spire);
  });

  // Grand spanning ice arch with glowing crown
  const gateArch = new THREE.Mesh(new THREE.TorusGeometry(6.8, 1.1, 8, 28, Math.PI), towerIceB);
  gateArch.position.set(0, 6.5, 0);
  welcomeGate.add(gateArch);

  const gateSignBar = new THREE.Mesh(new THREE.BoxGeometry(11.5, 1.6, 1.2), goldTrimMat);
  gateSignBar.position.set(0, 12.6, 0.3);
  welcomeGate.add(gateSignBar);

  // Giant Welcome Snowman (吉冰吉雪大雪人) standing cheerfully beside the gate!
  const snowman = new THREE.Group();
  snowman.position.set(15.5, 0, 3);
  snowman.rotation.y = -0.35;

  const sBody = new THREE.Mesh(new THREE.SphereGeometry(3.1, 20, 20), snowMat);
  sBody.position.y = 2.6;
  sBody.castShadow = true;
  const sChest = new THREE.Mesh(new THREE.SphereGeometry(2.3, 20, 20), snowMat);
  sChest.position.y = 6.4;
  sChest.castShadow = true;
  const sHead = new THREE.Mesh(new THREE.SphereGeometry(1.65, 20, 20), snowMat);
  sHead.position.y = 9.4;
  sHead.castShadow = true;

  // Festive red scarf
  const scarfMat = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xb91c1c, emissiveIntensity: 0.35, roughness: 0.7 });
  const scarf = new THREE.Mesh(new THREE.TorusGeometry(1.68, 0.38, 10, 22), scarfMat);
  scarf.rotation.x = Math.PI / 2;
  scarf.position.y = 8.1;

  // Red winter hat with white pom-pom
  const hat = new THREE.Mesh(new THREE.ConeGeometry(1.45, 2.4, 14), scarfMat);
  hat.position.set(0.2, 11.4, 0);
  hat.rotation.z = -0.18;
  const pom = new THREE.Mesh(new THREE.SphereGeometry(0.42, 10, 10), snowMat);
  pom.position.set(0.6, 12.6, 0);

  // Eyes & carrot nose
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.2 });
  [-0.55, 0.55].forEach((ex) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.2, 8, 8), eyeMat);
    eye.position.set(ex, 9.7, 1.48);
    snowman.add(eye);
  });
  const nose = new THREE.Mesh(
    new THREE.ConeGeometry(0.24, 1.25, 8),
    new THREE.MeshStandardMaterial({ color: 0xf97316, emissive: 0xea580c, emissiveIntensity: 0.3 })
  );
  nose.rotation.x = Math.PI / 2;
  nose.position.set(0, 9.3, 1.95);

  snowman.add(sBody, sChest, sHead, scarf, hat, pom, nose);
  welcomeGate.add(snowman);

  addParkLight(0x38bdf8, 28, 42, 0, 12, 3, welcomeGate);
  addParkLight(0xf59e0b, 18, 28, 15.5, 9, 6, welcomeGate);

  tagLandmark(welcomeGate, 'welcomeGate');
  scene.add(welcomeGate);
  interactiveRoots.push(welcomeGate);

  // =========================================================
  // 10. ANIMATED ICE BUMPER CARS (冰上碰碰车) ON THE SKATING RINK
  // =========================================================
  const carColors = [0x38bdf8, 0xf59e0b, 0xf43f5e, 0x34d399, 0x60a5fa, 0xfbbf24];
  for (let i = 0; i < 6; i++) {
    const car = new THREE.Group();
    const bumper = new THREE.Mesh(
      new THREE.TorusGeometry(0.95, 0.28, 8, 18),
      new THREE.MeshStandardMaterial({
        color: carColors[i],
        emissive: carColors[i],
        emissiveIntensity: 0.9,
        roughness: 0.25,
      })
    );
    bumper.rotation.x = Math.PI / 2;
    bumper.position.y = 0.4;
    const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.78, 0.55, 10), snowMat);
    seat.position.y = 0.55;
    car.add(bumper, seat);
    scene.add(car);
    animatedObjects.bumperCars.push({
      mesh: car,
      angle: (i / 6) * Math.PI * 2,
      radius: 4.5 + (i % 3) * 2.6,
      speed: (i % 2 === 0 ? 1 : -1) * (0.45 + i * 0.08),
      centerX: -15,
      centerZ: 27,
    });
  }

  // =========================================================
  // 11. JILIN RIME-FROSTED PINES (吉林雾凇松林) & ICE LANTERN POSTS
  // =========================================================
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x4b382a, roughness: 0.9 });
  const rimeMat = new THREE.MeshStandardMaterial({
    color: 0xd9f0ff,
    emissive: 0x163858,
    emissiveIntensity: 0.25,
    roughness: 0.65,
  });

  const pineCoords = [];
  // Perimeter ring of frosted pine forests + cluster near ice waterfall
  for (let i = 0; i < 58; i++) {
    const a = (i / 58) * Math.PI * 2 + (i % 3) * 0.04;
    const r = 68 + (i % 5) * 6.5;
    const px = Math.cos(a) * r;
    const pz = Math.sin(a) * r;
    // Leave entrance corridor open
    if (Math.abs(px) < 15 && pz > 48) continue;
    pineCoords.push([px, pz, 0.85 + (i % 4) * 0.28]);
  }
  // Extra rime pines framing the Ice Waterfall & Warm Cabin
  pineCoords.push(
    [56, 22, 1.2], [58, -4, 1.3], [54, -10, 1.0],
    [45, 34, 1.1], [46, 50, 1.25], [22, 52, 0.95],
    [-16, -54, 1.15], [-46, -46, 1.2], [-56, 8, 1.1]
  );

  pineCoords.forEach(([px, pz, sc]) => {
    const tree = new THREE.Group();
    tree.position.set(px, 0, pz);
    tree.scale.setScalar(sc);

    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.38, 2.2, 6), trunkMat);
    trunk.position.y = 1.1;
    tree.add(trunk);

    for (let layer = 0; layer < 3; layer++) {
      const cone = new THREE.Mesh(
        new THREE.ConeGeometry(2.3 - layer * 0.55, 3.2 - layer * 0.4, 7),
        layer === 2 ? snowMat : rimeMat
      );
      cone.position.y = 2.8 + layer * 1.85;
      cone.castShadow = true;
      tree.add(cone);
    }
    scene.add(tree);
  });

  // Glowing Ice Lantern Posts lining the central avenue & plazas
  const postCoords = [];
  for (let z = 22; z <= 50; z += 7) {
    postCoords.push([-5.2, z], [5.2, z]);
  }
  postCoords.push(
    [-18, -8], [-28, -11],
    [-12, -22], [-18, -32],
    [20, 4], [30, 7],
    [16, 24], [24, 34],
    [-18, 14], [-28, 22]
  );
  postCoords.forEach(([lx, lz], idx) => {
    const post = new THREE.Group();
    post.position.set(lx, 0, lz);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.18, 3.8, 6), towerIceA);
    pole.position.y = 1.9;
    const bulb = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.42, 0),
      idx % 3 === 0 ? cyanLedMat : goldTrimMat
    );
    bulb.position.y = 4.05;
    post.add(pole, bulb);
    scene.add(post);
  });

  // Subtle strolling warm visitor lights bringing the avenues to life
  for (let v = 0; v < 18; v++) {
    const visitor = new THREE.Group();
    const body = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.24, 0.85, 4, 6),
      new THREE.MeshStandardMaterial({ color: [0x1e3a5f, 0x991b1b, 0xd97706, 0x0f766e][v % 4], roughness: 0.8 })
    );
    body.position.y = 0.85;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 8), snowMat);
    head.position.y = 1.55;
    visitor.add(body, head);
    scene.add(visitor);
    animatedObjects.strollers.push({
      mesh: visitor,
      phase: (v / 18) * Math.PI * 2,
      radius: 17 + (v % 4) * 6.5,
      speed: (v % 2 === 0 ? 1 : -1) * (0.06 + (v % 3) * 0.02),
    });
  }

  return {
    interactiveRoots,
    glowingIceMaterials,
    parkLights,
    animatedObjects,
    bonfireWorldPos: new THREE.Vector3(34 - 4.2 * Math.cos(-0.28 * Math.PI) + 8.2 * Math.sin(-0.28 * Math.PI), 1.4, 42 + 4.2 * Math.sin(-0.28 * Math.PI) + 8.2 * Math.cos(-0.28 * Math.PI)),
    torchWorldPos: new THREE.Vector3(-38, 17.5, 30),
    chimneyWorldPos: new THREE.Vector3(35.8, 9.2, 39.2),
  };
}
