import * as THREE from 'three';

/**
 * Creates a procedural gradient sky dome + twinkling starfield + GLSL Aurora curtain.
 */
export function createSkyAndAurora(scene) {
  // 1. Gradient Sky Dome
  const skyUniforms = {
    uTopColor: { value: new THREE.Color(0x06132b) },
    uMidColor: { value: new THREE.Color(0x163968) },
    uHorizonColor: { value: new THREE.Color(0x3a6a9c) },
  };

  const skyGeo = new THREE.SphereGeometry(240, 32, 24);
  const skyMat = new THREE.ShaderMaterial({
    uniforms: skyUniforms,
    side: THREE.BackSide,
    depthWrite: false,
    vertexShader: `
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform vec3 uTopColor;
      uniform vec3 uMidColor;
      uniform vec3 uHorizonColor;
      varying vec3 vWorldPos;
      void main() {
        float h = clamp(normalize(vWorldPos).y, 0.0, 1.0);
        vec3 col = mix(uHorizonColor, uMidColor, smoothstep(0.0, 0.28, h));
        col = mix(col, uTopColor, smoothstep(0.22, 0.85, h));
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  const skyMesh = new THREE.Mesh(skyGeo, skyMat);
  scene.add(skyMesh);

  // 2. Twinkling Starfield
  const starCount = 900;
  const starPositions = new Float32Array(starCount * 3);
  const starColors = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(0.15 + Math.random() * 0.85);
    const r = 215;
    starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    starPositions[i * 3 + 1] = r * Math.cos(phi);
    starPositions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

    const tint = 0.8 + Math.random() * 0.2;
    starColors[i * 3] = tint;
    starColors[i * 3 + 1] = 0.9 + Math.random() * 0.1;
    starColors[i * 3 + 2] = 1.0;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
  starGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3));
  const starMat = new THREE.PointsMaterial({
    size: 1.45,
    vertexColors: true,
    transparent: true,
    opacity: 0.75,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const stars = new THREE.Points(starGeo, starMat);
  scene.add(stars);

  // 3. Flowing GLSL Aurora Borealis Ribbons (no purple-on-dark: emerald, glacier-cyan & soft gold-teal)
  const auroraUniforms = {
    uTime: { value: 0 },
    uOpacity: { value: 0.22 },
  };
  const auroraGeo = new THREE.PlaneGeometry(240, 56, 64, 16);
  const auroraMat = new THREE.ShaderMaterial({
    uniforms: auroraUniforms,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    vertexShader: `
      uniform float uTime;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 pos = position;
        float wave = sin(pos.x * 0.032 + uTime * 0.45) * 9.0 + cos(pos.x * 0.018 - uTime * 0.3) * 6.0;
        pos.z += wave;
        pos.y += sin(pos.x * 0.025 + uTime * 0.35) * 4.0;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform float uOpacity;
      varying vec2 vUv;
      void main() {
        float vertical = smoothstep(0.0, 0.35, vUv.y) * smoothstep(1.0, 0.2, vUv.y);
        float edge = smoothstep(0.0, 0.16, vUv.x) * smoothstep(1.0, 0.84, vUv.x);
        float streak1 = sin(vUv.x * 24.0 + uTime * 0.8) * 0.5 + 0.5;
        float streak2 = cos(vUv.x * 42.0 - uTime * 0.55 + vUv.y * 2.5) * 0.5 + 0.5;
        float curtain = (0.45 + 0.55 * streak1) * (0.55 + 0.45 * streak2);

        vec3 emerald = vec3(0.08, 0.86, 0.62);
        vec3 cyan = vec3(0.14, 0.78, 0.96);
        vec3 goldTint = vec3(0.95, 0.78, 0.36);
        vec3 col = mix(emerald, cyan, vUv.y);
        col = mix(col, goldTint, smoothstep(0.65, 1.0, streak1) * 0.25);

        float alpha = vertical * edge * curtain * uOpacity;
        gl_FragColor = vec4(col, alpha);
      }
    `,
  });

  const aurora1 = new THREE.Mesh(auroraGeo, auroraMat);
  aurora1.position.set(0, 66, -125);
  aurora1.rotation.x = 0.18;
  scene.add(aurora1);

  const aurora2 = new THREE.Mesh(auroraGeo, auroraMat);
  aurora2.position.set(-45, 72, -105);
  aurora2.rotation.y = 0.45;
  aurora2.rotation.x = 0.2;
  scene.add(aurora2);

  return {
    skyUniforms,
    starMat,
    auroraUniforms,
    update(time) {
      auroraUniforms.uTime.value = time;
    },
  };
}

/**
 * 3D Drifting Snowfall System (supports 'light', 'heavy', 'clear' modes).
 */
export class SnowSystem {
  constructor(scene, snowflakeTexture, count = 2800) {
    this.count = count;
    this.mode = 'light'; // 'light' | 'heavy' | 'clear'
    this.positions = new Float32Array(count * 3);
    this.velocities = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      this.positions[i * 3] = (Math.random() - 0.5) * 190;
      this.positions[i * 3 + 1] = Math.random() * 68;
      this.positions[i * 3 + 2] = (Math.random() - 0.5) * 190;

      this.velocities[i * 3] = (Math.random() - 0.35) * 1.4;
      this.velocities[i * 3 + 1] = -(1.4 + Math.random() * 2.2);
      this.velocities[i * 3 + 2] = (Math.random() - 0.5) * 1.2;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.positions, 3));

    this.material = new THREE.PointsMaterial({
      size: 0.72,
      map: snowflakeTexture,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    this.points = new THREE.Points(geo, this.material);
    scene.add(this.points);
  }

  setMode(mode) {
    this.mode = mode;
    if (mode === 'clear') {
      this.points.visible = false;
    } else if (mode === 'light') {
      this.points.visible = true;
      this.material.opacity = 0.72;
      this.material.size = 0.68;
    } else {
      this.points.visible = true;
      this.material.opacity = 0.94;
      this.material.size = 0.92;
    }
  }

  update(dt, time) {
    if (!this.points.visible) return;
    const speedMul = this.mode === 'heavy' ? 1.95 : 1.0;
    const activeCount = this.mode === 'heavy' ? this.count : Math.floor(this.count * 0.55);
    const pos = this.points.geometry.attributes.position.array;

    for (let i = 0; i < this.count; i++) {
      const idx = i * 3;
      if (i >= activeCount) {
        pos[idx + 1] = -20; // Hide surplus flakes below ground in light mode
        continue;
      }
      if (pos[idx + 1] < -1) {
        pos[idx + 1] = 62 + Math.random() * 8;
      }
      pos[idx] += (this.velocities[idx] + Math.sin(time * 0.8 + i * 0.1) * 0.55) * dt * speedMul;
      pos[idx + 1] += this.velocities[idx + 1] * dt * speedMul;
      pos[idx + 2] += (this.velocities[idx + 2] + Math.cos(time * 0.7 + i * 0.13) * 0.45) * dt * speedMul;

      if (pos[idx + 1] < 0) {
        pos[idx + 1] = 66;
        pos[idx] = (Math.random() - 0.5) * 190;
        pos[idx + 2] = (Math.random() - 0.5) * 190;
      }
    }
    this.points.geometry.attributes.position.needsUpdate = true;
  }
}

/**
 * Interactive 3D Fireworks System with dynamic sky flash lights and colorful particle blooms.
 */
export class FireworksSystem {
  constructor(scene, glowTexture, soundscape) {
    this.scene = scene;
    this.glowTexture = glowTexture;
    this.soundscape = soundscape;
    this.bursts = [];
    this.palette = [
      0xfbbf24, // Festival gold
      0x38bdf8, // Glacial cyan
      0xf43f5e, // Lantern crimson
      0x34d399, // Aurora emerald
      0xfb923c, // Warm tangerine
      0xe0f2fe, // Diamond white
    ];
  }

  /** Launches a celebratory firework explosion at (x, y, z) or a scenic random spot above the park. */
  launch(x, y, z) {
    const bx = x ?? (Math.random() - 0.5) * 90;
    const by = y ?? 34 + Math.random() * 24;
    const bz = z ?? (Math.random() - 0.5) * 85 - 8;

    const primaryHex = this.palette[Math.floor(Math.random() * this.palette.length)];
    const secondaryHex = this.palette[Math.floor(Math.random() * this.palette.length)];
    const c1 = new THREE.Color(primaryHex);
    const c2 = new THREE.Color(secondaryHex);

    const count = 110;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);
    const isRing = Math.random() < 0.35;

    for (let i = 0; i < count; i++) {
      positions[i * 3] = bx;
      positions[i * 3 + 1] = by;
      positions[i * 3 + 2] = bz;

      let vx, vy, vz;
      if (isRing) {
        const a = (i / count) * Math.PI * 2;
        const spd = 11 + Math.random() * 4.5;
        vx = Math.cos(a) * spd;
        vy = (Math.random() - 0.5) * 3.5;
        vz = Math.sin(a) * spd;
      } else {
        // Spherical chrysanthemum burst
        const u = Math.random() * 2 - 1;
        const theta = Math.random() * Math.PI * 2;
        const s = Math.sqrt(1 - u * u);
        const spd = 6 + Math.random() * 12;
        vx = s * Math.cos(theta) * spd;
        vy = u * spd + 2.5;
        vz = s * Math.sin(theta) * spd;
      }

      velocities[i * 3] = vx;
      velocities[i * 3 + 1] = vy;
      velocities[i * 3 + 2] = vz;

      const col = i % 3 === 0 ? c2 : c1;
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.PointsMaterial({
      size: 1.85,
      map: this.glowTexture,
      vertexColors: true,
      transparent: true,
      opacity: 1,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const points = new THREE.Points(geo, mat);
    this.scene.add(points);

    const flash = new THREE.PointLight(primaryHex, 48, 85, 1.4);
    flash.position.set(bx, by, bz);
    this.scene.add(flash);

    this.bursts.push({
      points,
      geo,
      mat,
      velocities,
      flash,
      age: 0,
      life: 2.3 + Math.random() * 0.7,
    });

    this.soundscape?.playFireworkBurst();
  }

  launchSalvo(count = 3) {
    for (let i = 0; i < count; i++) {
      window.setTimeout(() => this.launch(), i * 280);
    }
  }

  update(dt) {
    for (let i = this.bursts.length - 1; i >= 0; i--) {
      const b = this.bursts[i];
      b.age += dt;
      const progress = b.age / b.life;

      if (progress >= 1) {
        this.scene.remove(b.points);
        this.scene.remove(b.flash);
        b.geo.dispose();
        b.mat.dispose();
        this.bursts.splice(i, 1);
        continue;
      }

      const pos = b.geo.attributes.position.array;
      const vel = b.velocities;
      const drag = Math.pow(0.96, dt * 60);

      for (let p = 0; p < pos.length; p += 3) {
        vel[p] *= drag;
        vel[p + 1] = vel[p + 1] * drag - 4.8 * dt; // Gravity
        vel[p + 2] *= drag;

        pos[p] += vel[p] * dt;
        pos[p + 1] += vel[p + 1] * dt;
        pos[p + 2] += vel[p + 2] * dt;
      }

      b.geo.attributes.position.needsUpdate = true;
      b.mat.opacity = Math.max(0, 1 - Math.pow(progress, 1.7));
      b.flash.intensity = Math.max(0, 48 * Math.pow(1 - progress, 3.2));
    }
  }
}

/**
 * Ambient rising particles for Universiade Torch Flame, Snow Bonfire Embers, and Warm Cabin Steam.
 */
export class AmbientPlumes {
  constructor(scene, glowTexture, { torchPos, bonfirePos, chimneyPos }) {
    this.emitters = [
      this._createEmitter(scene, glowTexture, torchPos, 36, 0xff8c1a, 1.5, 4.5, 0.9),
      this._createEmitter(scene, glowTexture, bonfirePos, 28, 0xff621a, 1.2, 3.8, 0.7),
      this._createEmitter(scene, glowTexture, chimneyPos, 22, 0xe2f1ff, 2.2, 5.2, 0.45),
    ];
  }

  _createEmitter(scene, glowTexture, origin, count, colorHex, size, maxHeight, spread) {
    const positions = new Float32Array(count * 3);
    const phases = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      phases[i] = Math.random();
      positions[i * 3] = origin.x;
      positions[i * 3 + 1] = origin.y;
      positions[i * 3 + 2] = origin.z;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({
      color: colorHex,
      size,
      map: glowTexture,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const points = new THREE.Points(geo, mat);
    scene.add(points);
    return { origin, count, phases, geo, maxHeight, spread };
  }

  update(dt, time) {
    for (const em of this.emitters) {
      const pos = em.geo.attributes.position.array;
      for (let i = 0; i < em.count; i++) {
        em.phases[i] = (em.phases[i] + dt * (0.42 + (i % 5) * 0.06)) % 1;
        const p = em.phases[i];
        const swirl = time * 1.4 + i * 1.1;
        pos[i * 3] = em.origin.x + Math.cos(swirl) * p * em.spread;
        pos[i * 3 + 1] = em.origin.y + p * em.maxHeight;
        pos[i * 3 + 2] = em.origin.z + Math.sin(swirl) * p * em.spread;
      }
      em.geo.attributes.position.needsUpdate = true;
    }
  }
}
