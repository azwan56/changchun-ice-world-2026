import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

import {
  createIceBlockTextures,
  createSnowTexture,
  createGlowSpriteTexture,
  createSnowflakeTexture,
} from './textures.js';
import { LANDMARKS, buildChangchunIceWorld } from './landmarks.js';
import {
  createSkyAndAurora,
  SnowSystem,
  FireworksSystem,
  AmbientPlumes,
} from './effects.js';
import { WinterSoundscape } from './audio.js';

// =========================================================
// Modern Web Guidance: Conditional Polyfills & A11y Helpers
// =========================================================
if (!('commandForElement' in HTMLButtonElement.prototype)) {
  import('invokers-polyfill');
}
if (!Object.hasOwn(HTMLElement.prototype, 'popover')) {
  import('@oddbird/popover-polyfill');
}

function setupToolbarRovingFallback(toolbar) {
  if ('focusGroup' in HTMLElement.prototype) return;
  const items = Array.from(toolbar.querySelectorAll('button'));
  items.forEach((b, i) => {
    b.tabIndex = i === 0 ? 0 : -1;
  });
  toolbar.addEventListener('focusin', ({ target }) => {
    if (items.includes(target)) {
      items.forEach((b) => {
        b.tabIndex = b === target ? 0 : -1;
      });
    }
  });
  toolbar.addEventListener('keydown', (e) => {
    const idx = items.indexOf(document.activeElement);
    if (idx === -1) return;
    const rtl = getComputedStyle(toolbar).direction === 'rtl';
    const steps = { ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1 };
    let nextIdx = null;
    if (e.key in steps) {
      nextIdx = (idx + steps[e.key] + items.length) % items.length;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = items.length - 1;
    }
    if (nextIdx !== null) {
      e.preventDefault();
      items[nextIdx].focus();
    }
  });
}

// =========================================================
// Lighting / Time-of-Day Atmosphere Presets
// =========================================================
const TIME_PRESETS = {
  dusk: {
    label: '蓝调暮色',
    skyTop: new THREE.Color(0x051026),
    skyMid: new THREE.Color(0x102d59),
    skyHorizon: new THREE.Color(0x456b96),
    fogColor: new THREE.Color(0x122b4f),
    fogDensity: 0.0028,
    hemiSky: new THREE.Color(0x7cc4fa),
    hemiGround: new THREE.Color(0x182b47),
    hemiInt: 0.78,
    sunColor: new THREE.Color(0xffbe7a),
    sunInt: 0.95,
    sunPos: new THREE.Vector3(-85, 26, -70),
    starOpacity: 0.62,
    auroraOpacity: 0.22,
    iceEmissiveMul: 0.78,
    parkLightMul: 0.85,
    bloomStrength: 0.34,
    exposure: 1.0,
  },
  night: {
    label: '璀璨夜色',
    skyTop: new THREE.Color(0x020712),
    skyMid: new THREE.Color(0x06152e),
    skyHorizon: new THREE.Color(0x0f2545),
    fogColor: new THREE.Color(0x061326),
    fogDensity: 0.0031,
    hemiSky: new THREE.Color(0x316296),
    hemiGround: new THREE.Color(0x081222),
    hemiInt: 0.45,
    sunColor: new THREE.Color(0x9bd3ff),
    sunInt: 0.35,
    sunPos: new THREE.Vector3(60, 75, -50),
    starOpacity: 0.96,
    auroraOpacity: 0.56,
    iceEmissiveMul: 0.95,
    parkLightMul: 1.05,
    bloomStrength: 0.42,
    exposure: 1.02,
  },
  day: {
    label: '晴雪白昼',
    skyTop: new THREE.Color(0x1f6bb8),
    skyMid: new THREE.Color(0x69b2e8),
    skyHorizon: new THREE.Color(0xd8eefc),
    fogColor: new THREE.Color(0xbce0f7),
    fogDensity: 0.0022,
    hemiSky: new THREE.Color(0xe6f5ff),
    hemiGround: new THREE.Color(0x99bddb),
    hemiInt: 1.25,
    sunColor: new THREE.Color(0xfff5e0),
    sunInt: 1.95,
    sunPos: new THREE.Vector3(70, 62, 55),
    starOpacity: 0.0,
    auroraOpacity: 0.0,
    iceEmissiveMul: 0.14,
    parkLightMul: 0.1,
    bloomStrength: 0.12,
    exposure: 0.96,
  },
  festival: {
    label: '极光盛宴',
    skyTop: new THREE.Color(0x020a18),
    skyMid: new THREE.Color(0x071e38),
    skyHorizon: new THREE.Color(0x103654),
    fogColor: new THREE.Color(0x071a30),
    fogDensity: 0.0029,
    hemiSky: new THREE.Color(0x47b5cf),
    hemiGround: new THREE.Color(0x0d1c30),
    hemiInt: 0.52,
    sunColor: new THREE.Color(0x8be9fd),
    sunInt: 0.42,
    sunPos: new THREE.Vector3(-40, 80, -60),
    starOpacity: 0.95,
    auroraOpacity: 0.85,
    iceEmissiveMul: 1.02,
    parkLightMul: 1.12,
    bloomStrength: 0.46,
    exposure: 1.04,
  },
};

// =========================================================
// Core Scene, Renderer, Post-Processing Setup
// =========================================================
const canvas = document.getElementById('scene-canvas');
const stageEl = document.getElementById('canvas-stage');
const liveStatus = document.getElementById('live-status');

function announce(msg) {
  if (liveStatus) liveStatus.textContent = msg;
}

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  powerPreference: 'high-performance',
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = TIME_PRESETS.dusk.exposure;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(TIME_PRESETS.dusk.fogColor, TIME_PRESETS.dusk.fogDensity);

const camera = new THREE.PerspectiveCamera(52, window.innerWidth / window.innerHeight, 0.25, 420);
camera.position.set(10, 40, 108);

const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.maxPolarAngle = Math.PI * 0.485;
controls.minDistance = 7;
controls.maxDistance = 155;
controls.target.set(0, 9, 2);
controls.update();

// Post-processing with selective UnrealBloom for glowing translucent ice!
const composer = new EffectComposer(renderer);
const renderPass = new RenderPass(scene, camera);
composer.addPass(renderPass);

const bloomPass = new UnrealBloomPass(
  new THREE.Vector2(window.innerWidth, window.innerHeight),
  TIME_PRESETS.dusk.bloomStrength,
  0.42,
  0.84
);
composer.addPass(bloomPass);
composer.addPass(new OutputPass());

// Ambient & Directional Lights
const hemiLight = new THREE.HemisphereLight(
  TIME_PRESETS.dusk.hemiSky,
  TIME_PRESETS.dusk.hemiGround,
  TIME_PRESETS.dusk.hemiInt
);
scene.add(hemiLight);

const sunLight = new THREE.DirectionalLight(TIME_PRESETS.dusk.sunColor, TIME_PRESETS.dusk.sunInt);
sunLight.position.copy(TIME_PRESETS.dusk.sunPos);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(2048, 2048);
sunLight.shadow.camera.near = 10;
sunLight.shadow.camera.far = 260;
const d = 88;
sunLight.shadow.camera.left = -d;
sunLight.shadow.camera.right = d;
sunLight.shadow.camera.top = d;
sunLight.shadow.camera.bottom = -d;
sunLight.shadow.bias = -0.0005;
scene.add(sunLight);

// =========================================================
// Build Procedural Textures, Landmarks, Sky, Snow, Fireworks
// =========================================================
const iceTextures = createIceBlockTextures();
const textures = {
  colorMap: iceTextures.colorMap,
  bumpMap: iceTextures.bumpMap,
  snowBump: createSnowTexture(),
  glow: createGlowSpriteTexture(),
  snowflake: createSnowflakeTexture(),
};

const soundscape = new WinterSoundscape();
const skyRig = createSkyAndAurora(scene);
const world = buildChangchunIceWorld(scene, textures);
const snowSystem = new SnowSystem(scene, textures.snowflake, 2800);
const fireworks = new FireworksSystem(scene, textures.glow, soundscape);
const plumes = new AmbientPlumes(scene, textures.glow, {
  torchPos: world.torchWorldPos,
  bonfirePos: world.bonfireWorldPos,
  chimneyPos: world.chimneyWorldPos,
});

// =========================================================
// Application State & Interactive Modes
// =========================================================
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const state = {
  mode: 'orbit', // 'orbit' | 'walk' | 'slide' | 'wheel'
  timeMode: 'dusk', // 'dusk' | 'night' | 'day' | 'festival'
  snowMode: 'light', // 'light' | 'heavy' | 'clear'
  activeLandmarkId: 'overview',
  isPaused: false,
  isHiddenOrSkipped: false,
  slideProgress: 0,
  slideSpeed: 0,
  festivalTimer: 0,
  walkYaw: Math.PI,
  walkPitch: 0.04,
  walkDragActive: false,
  walkLastPointer: { x: 0, y: 0 },
  keys: new Set(),
  flight: null, // { startPos, endPos, startTarget, endTarget, t, duration }
  currentTimeParams: {
    skyTop: TIME_PRESETS.dusk.skyTop.clone(),
    skyMid: TIME_PRESETS.dusk.skyMid.clone(),
    skyHorizon: TIME_PRESETS.dusk.skyHorizon.clone(),
    fogColor: TIME_PRESETS.dusk.fogColor.clone(),
    fogDensity: TIME_PRESETS.dusk.fogDensity,
    hemiSky: TIME_PRESETS.dusk.hemiSky.clone(),
    hemiGround: TIME_PRESETS.dusk.hemiGround.clone(),
    hemiInt: TIME_PRESETS.dusk.hemiInt,
    sunColor: TIME_PRESETS.dusk.sunColor.clone(),
    sunInt: TIME_PRESETS.dusk.sunInt,
    sunPos: TIME_PRESETS.dusk.sunPos.clone(),
    starOpacity: TIME_PRESETS.dusk.starOpacity,
    auroraOpacity: TIME_PRESETS.dusk.auroraOpacity,
    iceEmissiveMul: TIME_PRESETS.dusk.iceEmissiveMul,
    parkLightMul: TIME_PRESETS.dusk.parkLightMul,
    bloomStrength: TIME_PRESETS.dusk.bloomStrength,
    exposure: TIME_PRESETS.dusk.exposure,
  },
};

if (prefersReducedMotion) {
  snowSystem.setMode('clear');
  state.snowMode = 'clear';
}

// =========================================================
// UI Wiring
// =========================================================
const landmarkPillsEl = document.getElementById('landmark-pills');
const landmarkCardEl = document.getElementById('landmark-card');
const cardTagEl = document.getElementById('card-tag');
const cardTitleEl = document.getElementById('card-title');
const cardSubtitleEl = document.getElementById('card-subtitle');
const cardDescEl = document.getElementById('card-desc');
const btnCardAction = document.getElementById('btn-card-action');
const btnCardWalk = document.getElementById('btn-card-walk');
const btnCloseCard = document.getElementById('btn-close-card');

const rideBannerEl = document.getElementById('ride-banner');
const rideTitleEl = document.getElementById('ride-title');
const rideMetricEl = document.getElementById('ride-metric');
const btnExitMode = document.getElementById('btn-exit-mode');

const modeButtons = {
  orbit: document.getElementById('mode-orbit'),
  walk: document.getElementById('mode-walk'),
  slide: document.getElementById('mode-slide'),
  wheel: document.getElementById('mode-wheel'),
};

const timeButtons = {
  dusk: document.getElementById('time-dusk'),
  night: document.getElementById('time-night'),
  day: document.getElementById('time-day'),
  festival: document.getElementById('time-festival'),
};

const btnFirework = document.getElementById('btn-firework');
const btnSnow = document.getElementById('btn-snow');
const btnSound = document.getElementById('btn-sound');
const btnPause = document.getElementById('btn-pause');
const btnPhoto = document.getElementById('btn-photo');
const toolbarEl = document.getElementById('park-toolbar');
const guidePopoverEl = document.getElementById('park-guide-popover');
const btnGuide = document.getElementById('btn-guide');

setupToolbarRovingFallback(toolbarEl);

// Return focus cleanly when guide popover closes via its internal close button
guidePopoverEl.addEventListener('toggle', (e) => {
  if (e.newState === 'closed' && document.activeElement === document.body) {
    btnGuide.focus();
  }
});

// Build Landmark Quick-Jump Pills
const landmarkPillButtons = new Map();
LANDMARKS.forEach((lm) => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'lm-pill';
  btn.textContent = lm.name;
  btn.setAttribute('aria-current', lm.id === 'overview' ? 'true' : 'false');
  btn.addEventListener('click', () => {
    focusLandmark(lm.id, lm.id !== 'overview');
  });
  landmarkPillsEl.appendChild(btn);
  landmarkPillButtons.set(lm.id, btn);
});

function updateLandmarkHighlight(id) {
  state.activeLandmarkId = id;
  landmarkPillButtons.forEach((btn, key) => {
    btn.setAttribute('aria-current', key === id ? 'true' : 'false');
  });
}

function showLandmarkCard(lm) {
  cardTagEl.textContent = lm.tag;
  cardTitleEl.textContent = lm.name;
  cardSubtitleEl.textContent = lm.subtitle;
  cardDescEl.textContent = lm.description;

  if (lm.action) {
    btnCardAction.hidden = false;
    btnCardAction.textContent = lm.action.label;
    btnCardAction.onclick = () => {
      if (lm.action.type === 'rideSlide') setMode('slide');
      if (lm.action.type === 'rideWheel') setMode('wheel');
    };
  } else {
    btnCardAction.hidden = true;
  }

  btnCardWalk.onclick = () => {
    enterWalkAt(lm.walkPos, lm.target);
  };

  landmarkCardEl.hidden = false;
}

btnCloseCard.addEventListener('click', () => {
  landmarkCardEl.hidden = true;
});

function flyCameraTo(posArr, targetArr, duration = 1.25) {
  if (prefersReducedMotion) {
    camera.position.set(...posArr);
    controls.target.set(...targetArr);
    controls.update();
    state.flight = null;
    return;
  }
  state.flight = {
    startPos: camera.position.clone(),
    endPos: new THREE.Vector3(...posArr),
    startTarget: controls.target.clone(),
    endTarget: new THREE.Vector3(...targetArr),
    t: 0,
    duration,
  };
}

function focusLandmark(id, openCard = true) {
  const lm = LANDMARKS.find((item) => item.id === id);
  if (!lm) return;

  if (state.mode !== 'orbit') {
    setMode('orbit', true);
  }
  updateLandmarkHighlight(id);
  flyCameraTo(lm.camPos, lm.target);
  if (openCard) {
    showLandmarkCard(lm);
  } else {
    landmarkCardEl.hidden = true;
  }
  announce(`已切换视角至${lm.name}`);
}

function enterWalkAt(walkPos, lookAtArr) {
  setMode('walk', true);
  camera.position.set(walkPos[0], 1.8, walkPos[2]);
  const dx = lookAtArr[0] - walkPos[0];
  const dz = lookAtArr[2] - walkPos[2];
  state.walkYaw = Math.atan2(-dx, -dz);
  state.walkPitch = 0.08;
  landmarkCardEl.hidden = true;
  announce('已进入第一人称漫步模式，可用WASD或方向键游览园区');
}

function setMode(newMode, silent = false) {
  state.mode = newMode;
  state.flight = null;

  Object.entries(modeButtons).forEach(([key, btn]) => {
    btn.setAttribute('aria-pressed', key === newMode ? 'true' : 'false');
  });

  if (newMode === 'orbit') {
    controls.enabled = true;
    rideBannerEl.hidden = true;
    soundscape.setWindIntensity(0);
    if (!silent) {
      const lm = LANDMARKS[0];
      flyCameraTo(lm.camPos, lm.target, 1.0);
      updateLandmarkHighlight('overview');
      announce('已返回自由俯瞰探索模式');
    }
  } else if (newMode === 'walk') {
    controls.enabled = false;
    landmarkCardEl.hidden = true;
    rideBannerEl.hidden = false;
    rideTitleEl.textContent = '第一人称漫步游园';
    rideMetricEl.textContent = 'WASD / 方向键移动 · 拖拽环顾';
    soundscape.setWindIntensity(0.08);
    if (!silent) {
      camera.position.set(0, 1.8, 42);
      state.walkYaw = 0;
      state.walkPitch = 0.1;
      announce('已进入漫步游园模式');
    }
  } else if (newMode === 'slide') {
    controls.enabled = false;
    landmarkCardEl.hidden = true;
    state.slideProgress = 0;
    state.slideSpeed = 0.04;
    rideBannerEl.hidden = false;
    rideTitleEl.textContent = '激情超长冰滑梯';
    rideMetricEl.textContent = '准备出发...';
    updateLandmarkHighlight('iceSlide');
    announce('正在第一视角体验激情超长冰滑梯');
  } else if (newMode === 'wheel') {
    controls.enabled = false;
    landmarkCardEl.hidden = true;
    rideBannerEl.hidden = false;
    rideTitleEl.textContent = '雪花摩天轮全景轿厢';
    rideMetricEl.textContent = '海拔 22m';
    updateLandmarkHighlight('ferrisWheel');
    soundscape.setWindIntensity(0.15);
    announce('已登上雪花摩天轮高空观景');
  }
}

Object.entries(modeButtons).forEach(([key, btn]) => {
  btn.addEventListener('click', () => setMode(key));
});
btnExitMode.addEventListener('click', () => setMode('orbit'));

function setTimeMode(modeKey) {
  state.timeMode = modeKey;
  Object.entries(timeButtons).forEach(([key, btn]) => {
    btn.setAttribute('aria-pressed', key === modeKey ? 'true' : 'false');
  });
  if (modeKey === 'festival') {
    fireworks.launchSalvo(3);
  }
  announce(`光影已切换为${TIME_PRESETS[modeKey].label}`);
}

Object.entries(timeButtons).forEach(([key, btn]) => {
  btn.addEventListener('click', () => setTimeMode(key));
});

// Fireworks button
btnFirework.addEventListener('click', () => {
  fireworks.launchSalvo(3);
  announce('已发射冰雪庆典烟花');
});

// Snow intensity toggle
const snowOrder = ['light', 'heavy', 'clear'];
const snowLabels = { light: '微雪', heavy: '瑞雪', clear: '晴空' };
btnSnow.textContent = snowLabels[state.snowMode];
btnSnow.addEventListener('click', () => {
  const nextIdx = (snowOrder.indexOf(state.snowMode) + 1) % snowOrder.length;
  state.snowMode = snowOrder[nextIdx];
  snowSystem.setMode(state.snowMode);
  btnSnow.textContent = snowLabels[state.snowMode];
  announce(`降雪切换为${snowLabels[state.snowMode]}`);
});

// Sound toggle
btnSound.addEventListener('click', () => {
  const on = soundscape.toggle();
  btnSound.setAttribute('aria-pressed', on ? 'true' : 'false');
  announce(on ? '冬日环境音效已开启' : '冬日环境音效已关闭');
});

// Pause/Resume animation toggle (no aria-pressed since label changes, per WCAG 2.2.2)
btnPause.addEventListener('click', () => {
  state.isPaused = !state.isPaused;
  btnPause.textContent = state.isPaused ? '继续' : '暂停';
  announce(state.isPaused ? '动态动画已暂停' : '动态动画已继续');
});

// Snapshot PNG Photo Capture
btnPhoto.addEventListener('click', () => {
  composer.render();
  const dataUrl = canvas.toDataURL('image/png');
  const link = document.createElement('a');
  link.download = `changchun-ice-world-2026-${Date.now()}.png`;
  link.href = dataUrl;
  link.click();
  announce('已保存2026长春冰雪大世界3D明信片截图');
});

// =========================================================
// Raycasting: Click Landmark to Inspect, Double-Click Sky for Fireworks
// =========================================================
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let pointerDownPos = { x: 0, y: 0 };

function updatePointerNDC(e) {
  const rect = canvas.getBoundingClientRect();
  pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
}

canvas.addEventListener('pointerdown', (e) => {
  pointerDownPos = { x: e.clientX, y: e.clientY };
  if (state.mode === 'walk') {
    state.walkDragActive = true;
    state.walkLastPointer = { x: e.clientX, y: e.clientY };
  }
  // Cancel smooth camera flight if user starts dragging manually
  if (state.mode === 'orbit' && state.flight) {
    state.flight = null;
  }
});

canvas.addEventListener('pointermove', (e) => {
  if (state.mode === 'walk' && state.walkDragActive) {
    const dx = e.clientX - state.walkLastPointer.x;
    const dy = e.clientY - state.walkLastPointer.y;
    state.walkLastPointer = { x: e.clientX, y: e.clientY };
    state.walkYaw -= dx * 0.0045;
    state.walkPitch = Math.max(-0.55, Math.min(0.85, state.walkPitch - dy * 0.0038));
    return;
  }

  if (state.mode === 'orbit') {
    updatePointerNDC(e);
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(world.interactiveRoots, true);
    canvas.classList.toggle('is-hovering', hits.length > 0);
  }
});

window.addEventListener('pointerup', (e) => {
  state.walkDragActive = false;
  if (state.mode !== 'orbit') return;
  const distMoved = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
  if (distMoved > 6 || e.target !== canvas) return;

  updatePointerNDC(e);
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(world.interactiveRoots, true);
  if (hits.length > 0) {
    const id = hits[0].object.userData.landmarkId;
    if (id) focusLandmark(id, true);
  }
});

// Double-click anywhere in the sky to launch a firework there!
canvas.addEventListener('dblclick', (e) => {
  updatePointerNDC(e);
  raycaster.setFromCamera(pointer, camera);
  const burstPoint = new THREE.Vector3();
  raycaster.ray.at(78, burstPoint);
  burstPoint.y = Math.max(24, Math.min(68, burstPoint.y));
  fireworks.launch(burstPoint.x, burstPoint.y, burstPoint.z);
});

// Keyboard shortcuts for Walk mode + Space for fireworks + Escape to exit ride
window.addEventListener('keydown', (e) => {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
  state.keys.add(e.code);
  if (e.code === 'Space' && document.activeElement === document.body) {
    e.preventDefault();
    fireworks.launchSalvo(2);
  } else if (e.code === 'Escape' && state.mode !== 'orbit') {
    setMode('orbit');
  }
});

window.addEventListener('keyup', (e) => {
  state.keys.delete(e.code);
});

// =========================================================
// Efficient Background Processing (Pause when hidden/offscreen)
// =========================================================
let rafId = null;
const clock = new THREE.Clock();

function checkVisibilityAndLoop() {
  const shouldStop = document.hidden || state.isHiddenOrSkipped;
  if (shouldStop && rafId !== null) {
    cancelAnimationFrame(rafId);
    rafId = null;
  } else if (!shouldStop && rafId === null) {
    clock.getDelta();
    rafId = requestAnimationFrame(animate);
  }
}

document.addEventListener('visibilitychange', checkVisibilityAndLoop);
stageEl.addEventListener('contentvisibilityautostatechange', (e) => {
  state.isHiddenOrSkipped = Boolean(e.skipped);
  checkVisibilityAndLoop();
});

// Responsive Resize
window.addEventListener('resize', () => {
  const w = window.innerWidth;
  const h = window.innerHeight;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
  composer.setSize(w, h);
  bloomPass.setSize(w, h);
});

// =========================================================
// Main Render & Animation Loop
// =========================================================
let elapsedTime = 0;
const tmpPos = new THREE.Vector3();
const tmpLook = new THREE.Vector3();
const tmpRight = new THREE.Vector3();
const worldUp = new THREE.Vector3(0, 1, 0);

function interpolateAtmosphere(dt) {
  const target = TIME_PRESETS[state.timeMode];
  const cur = state.currentTimeParams;
  const alpha = Math.min(1, dt * 2.6);

  cur.skyTop.lerp(target.skyTop, alpha);
  cur.skyMid.lerp(target.skyMid, alpha);
  cur.skyHorizon.lerp(target.skyHorizon, alpha);
  cur.fogColor.lerp(target.fogColor, alpha);
  cur.fogDensity += (target.fogDensity - cur.fogDensity) * alpha;
  cur.hemiSky.lerp(target.hemiSky, alpha);
  cur.hemiGround.lerp(target.hemiGround, alpha);
  cur.hemiInt += (target.hemiInt - cur.hemiInt) * alpha;
  cur.sunColor.lerp(target.sunColor, alpha);
  cur.sunInt += (target.sunInt - cur.sunInt) * alpha;
  cur.sunPos.lerp(target.sunPos, alpha);
  cur.starOpacity += (target.starOpacity - cur.starOpacity) * alpha;
  cur.auroraOpacity += (target.auroraOpacity - cur.auroraOpacity) * alpha;
  cur.iceEmissiveMul += (target.iceEmissiveMul - cur.iceEmissiveMul) * alpha;
  cur.parkLightMul += (target.parkLightMul - cur.parkLightMul) * alpha;
  cur.bloomStrength += (target.bloomStrength - cur.bloomStrength) * alpha;
  cur.exposure += (target.exposure - cur.exposure) * alpha;

  skyRig.skyUniforms.uTopColor.value.copy(cur.skyTop);
  skyRig.skyUniforms.uMidColor.value.copy(cur.skyMid);
  skyRig.skyUniforms.uHorizonColor.value.copy(cur.skyHorizon);
  skyRig.starMat.opacity = cur.starOpacity;
  skyRig.auroraUniforms.uOpacity.value = cur.auroraOpacity;

  scene.fog.color.copy(cur.fogColor);
  scene.fog.density = cur.fogDensity;
  hemiLight.color.copy(cur.hemiSky);
  hemiLight.groundColor.copy(cur.hemiGround);
  hemiLight.intensity = cur.hemiInt;
  sunLight.color.copy(cur.sunColor);
  sunLight.intensity = cur.sunInt;
  sunLight.position.copy(cur.sunPos);
  bloomPass.strength = cur.bloomStrength;
  renderer.toneMappingExposure = cur.exposure;

  // Modulate glowing ice sculptures smoothly (gentle festival wave in 'festival' mode, never rapid flashing)
  const isFestival = state.timeMode === 'festival';
  for (const item of world.glowingIceMaterials) {
    const wave = 0.88 + 0.16 * Math.sin(elapsedTime * 0.9 + item.phase);
    item.mat.emissiveIntensity = item.baseIntensity * cur.iceEmissiveMul * wave;

    if (isFestival && item.role === 'accent') {
      const hueShift = (0.52 + 0.12 * Math.sin(elapsedTime * 0.4 + item.phase)) % 1;
      item.mat.emissive.setHSL(hueShift, 0.88, 0.56);
    } else {
      item.mat.emissive.lerp(item.baseEmissive, alpha);
    }
  }

  for (const pl of world.parkLights) {
    pl.light.intensity = pl.baseIntensity * cur.parkLightMul;
  }
}

function updateWalkMode(dt) {
  const moveSpeed = 12.5 * dt;
  const forward = new THREE.Vector3(-Math.sin(state.walkYaw), 0, -Math.cos(state.walkYaw));
  const right = new THREE.Vector3().crossVectors(forward, worldUp).normalize();

  if (state.keys.has('KeyW') || state.keys.has('ArrowUp')) {
    camera.position.addScaledVector(forward, moveSpeed);
  }
  if (state.keys.has('KeyS') || state.keys.has('ArrowDown')) {
    camera.position.addScaledVector(forward, -moveSpeed);
  }
  if (state.keys.has('KeyD') || state.keys.has('ArrowRight')) {
    camera.position.addScaledVector(right, moveSpeed);
  }
  if (state.keys.has('KeyA') || state.keys.has('ArrowLeft')) {
    camera.position.addScaledVector(right, -moveSpeed);
  }

  // Keep player within scenic park perimeter
  camera.position.x = Math.max(-72, Math.min(72, camera.position.x));
  camera.position.z = Math.max(-70, Math.min(74, camera.position.z));
  camera.position.y = 1.8;

  const lookDir = new THREE.Vector3(
    -Math.sin(state.walkYaw) * Math.cos(state.walkPitch),
    Math.sin(state.walkPitch),
    -Math.cos(state.walkYaw) * Math.cos(state.walkPitch)
  );
  camera.lookAt(camera.position.clone().add(lookDir));
}

function updateSlideRide(dt) {
  const curve = world.animatedObjects.slideCurve;
  if (!curve) return;

  // Accelerate downhill, decelerate smoothly at the snow runout
  const targetSpd = state.slideProgress < 0.78 ? 0.135 : 0.055;
  state.slideSpeed += (targetSpd - state.slideSpeed) * Math.min(1, dt * 2.4);
  state.slideProgress += state.slideSpeed * dt;

  if (state.slideProgress >= 0.995) {
    state.slideProgress = 0;
    fireworks.launch(12, 28, 34);
  }

  const t = Math.min(0.995, state.slideProgress);
  const pos = curve.getPointAt(t);
  const lookAhead = curve.getPointAt(Math.min(0.999, t + 0.035));
  const tangent = curve.getTangentAt(t).normalize();

  // Position visible snow-tube sled
  const sled = world.animatedObjects.slideSled;
  if (sled) {
    sled.position.copy(pos);
    sled.lookAt(lookAhead);
  }

  // Position camera slightly above sled looking ahead down the glowing ice chute
  tmpPos.copy(pos).add(new THREE.Vector3(0, 1.48, 0)).addScaledVector(tangent, -0.55);
  camera.position.lerp(tmpPos, Math.min(1, dt * 12));
  tmpLook.copy(lookAhead).add(new THREE.Vector3(0, 0.95, 0));
  camera.lookAt(tmpLook);

  const kmh = Math.round(state.slideSpeed * 380);
  rideMetricEl.textContent = `滑行速度 ${kmh} km/h · 进度 ${Math.round(t * 100)}%`;
  soundscape.setWindIntensity(Math.min(1, state.slideSpeed * 6.5));
}

function updateWheelRide() {
  const anchor = world.animatedObjects.gondolaCameraAnchor;
  if (!anchor) return;
  anchor.getWorldPosition(tmpPos);
  camera.position.copy(tmpPos);
  // Look out panoramically toward the central Main Tower
  camera.lookAt(0, 13, 0);
  rideMetricEl.textContent = `当前高度 ${Math.max(4, Math.round(tmpPos.y))} 米 · 全景环视`;
}

function animate() {
  rafId = requestAnimationFrame(animate);

  const rawDt = Math.min(0.05, clock.getDelta());
  const dt = state.isPaused ? 0 : rawDt;
  elapsedTime += dt;

  // Smooth atmosphere transitions even if motion is paused
  interpolateAtmosphere(rawDt);

  if (!state.isPaused) {
    skyRig.update(elapsedTime);
    snowSystem.update(dt, elapsedTime);
    fireworks.update(dt);
    plumes.update(dt, elapsedTime);

    // Slowly rotate Main Tower Crystal Crown
    if (world.animatedObjects.towerCrown) {
      world.animatedObjects.towerCrown.rotation.y += dt * 0.28;
    }

    // Rotate Snowflake Ferris Wheel & keep all 16 gondolas upright
    const rotor = world.animatedObjects.ferrisWheelRotor;
    if (rotor) {
      const wheelAngularSpd = state.mode === 'wheel' ? 0.14 : 0.11;
      rotor.rotation.z += dt * wheelAngularSpd;
      for (const pivot of world.animatedObjects.gondolaPivots) {
        pivot.rotation.z = -rotor.rotation.z;
      }
    }

    // Gently move idle sled along the slide when user is not riding it
    if (state.mode !== 'slide' && world.animatedObjects.slideCurve && world.animatedObjects.slideSled) {
      const idleT = (elapsedTime * 0.085) % 1;
      const p = world.animatedObjects.slideCurve.getPointAt(idleT);
      const ahead = world.animatedObjects.slideCurve.getPointAt(Math.min(0.999, idleT + 0.02));
      world.animatedObjects.slideSled.position.copy(p);
      world.animatedObjects.slideSled.lookAt(ahead);
    }

    // Animate Ice Bumper Cars gliding around the skating rink
    for (const car of world.animatedObjects.bumperCars) {
      car.angle += car.speed * dt;
      const nx = car.centerX + Math.cos(car.angle) * car.radius;
      const nz = car.centerZ + Math.sin(car.angle * 1.15) * (car.radius * 0.88);
      car.mesh.position.set(nx, 0.08, nz);
      car.mesh.rotation.y = -car.angle;
    }

    // Animate strolling park visitors
    for (const st of world.animatedObjects.strollers) {
      st.phase += st.speed * dt;
      const sx = Math.cos(st.phase) * st.radius;
      const sz = Math.sin(st.phase) * st.radius;
      st.mesh.position.set(sx, 0.05 + Math.abs(Math.sin(elapsedTime * 4 + st.phase)) * 0.05, sz);
      st.mesh.rotation.y = -st.phase;
    }

    // Subtle flicker on Torch Cauldron & Snow Bonfire point lights
    if (world.animatedObjects.torchLight) {
      world.animatedObjects.torchLight.intensity =
        (30 + Math.sin(elapsedTime * 6.5) * 4.5 + Math.cos(elapsedTime * 11) * 2.5) *
        state.currentTimeParams.parkLightMul;
    }
    if (world.animatedObjects.bonfireLight) {
      world.animatedObjects.bonfireLight.intensity =
        (25 + Math.sin(elapsedTime * 7.2) * 5.0) * state.currentTimeParams.parkLightMul;
    }

    // Periodic celebratory fireworks in Festival Show mode
    if (state.timeMode === 'festival') {
      state.festivalTimer += dt;
      if (state.festivalTimer > 2.6) {
        state.festivalTimer = 0;
        fireworks.launch();
      }
    }
  }

  // Camera Mode Controllers
  if (state.mode === 'orbit') {
    if (state.flight) {
      state.flight.t = Math.min(1, state.flight.t + rawDt / state.flight.duration);
      const ease = 1 - Math.pow(1 - state.flight.t, 3);
      camera.position.lerpVectors(state.flight.startPos, state.flight.endPos, ease);
      controls.target.lerpVectors(state.flight.startTarget, state.flight.endTarget, ease);
      if (state.flight.t >= 1) state.flight = null;
    }
    controls.update();
  } else if (state.mode === 'walk') {
    updateWalkMode(rawDt);
  } else if (state.mode === 'slide') {
    updateSlideRide(dt);
  } else if (state.mode === 'wheel') {
    updateWheelRide();
  }

  composer.render();
}

// Launch one welcoming firework 1.2s after load (unless reduced motion is preferred)
if (!prefersReducedMotion) {
  window.setTimeout(() => {
    fireworks.launch(12, 42, -16);
  }, 1200);
}

rafId = requestAnimationFrame(animate);
