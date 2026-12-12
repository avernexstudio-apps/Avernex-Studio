/* The 3D logo (modelled in Blender from the traced logo). One fixed canvas; the logo follows whichever slot is on screen:
   in the hero it assembles after the intro, the app icons circle it, and as you scroll the ring opens and the arrow flies off;
   at the contact section it assembles again. */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const R = document.documentElement;
const canvas = document.getElementById('stage');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const slots = [...document.querySelectorAll('.slot')];
const hero = document.querySelector('.hero');

function webgl() { try { return !!(canvas.getContext('webgl2') || canvas.getContext('webgl')) } catch (e) { return false } }
if (!reduce && webgl()) start();

function start() {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 0.92;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  camera.position.z = 16;
  const key = new THREE.DirectionalLight(0xfff4e8, 1.1); key.position.set(-5, 6, 7); scene.add(key);
  const rim = new THREE.DirectionalLight(0x9fd8ff, 1.6); rim.position.set(5, 3, -5); scene.add(rim);

  const group = new THREE.Group(); scene.add(group);
  const spin = new THREE.Group(); group.add(spin);
  const parts = {};
  // where each part starts before it assembles (logo-plane units: x right, y up, z towards you)
  const OFF = {
    arcTop: { p: [0.4, 2.8, -3], r: 1.4, d: 0.0 },
    arcR: { p: [3.0, -0.4, -3], r: -1.4, d: 0.05 },
    legL: { p: [-3.0, -2.2, -2], r: 0.7, d: 0.12 },
    legRtop: { p: [1.8, 2.6, -1.5], r: -0.6, d: 0.2 },
    legRbot: { p: [3.0, -2.8, -1.5], r: -0.7, d: 0.24 },
    arrow: { p: [-5.5, -4.8, 2.5], r: 0, d: 0.38 },
  };

  const state = { hero: 0, px: 0, py: 0, tx: 0, ty: 0, ready: false, ang: 0, speed: 0.11, last: 0, paused: false };
  // per-pixel normals baked from the logo outline (object space), so the rounded rims stay smooth at any size
  const nmap = new THREE.TextureLoader().load('assets/logo-normal.webp' + new URL(import.meta.url).search);
  nmap.flipY = false; nmap.colorSpace = THREE.NoColorSpace; nmap.anisotropy = 4;
  const mat = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.2, metalness: 0, envMapIntensity: 0.85,
    normalMap: nmap, normalMapType: THREE.ObjectSpaceNormalMap, side: THREE.DoubleSide,
    iridescence: 0.25, iridescenceIOR: 1.3, iridescenceThicknessMinimum: 120, iridescenceThicknessMaximum: 420, sheen: 0.35, sheenRoughness: 0.4, sheenColor: 0xffffff });
  // the map holds front-side normals; on the back shell (seen when the logo sits high on screen) mirror them through the logo plane
  mat.onBeforeCompile = (sh) => {
    sh.fragmentShader = sh.fragmentShader.replace('#include <normal_fragment_maps>', `
      normal = normalize( normalMatrix * ( texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0 ) );
      vec3 ay = normalize( normalMatrix * vec3( 0.0, 1.0, 0.0 ) );
      if ( dot( nonPerturbedNormal, ay ) < 0.0 ) normal = normalize( normal - 2.0 * dot( normal, ay ) * ay );
    `);
  };

  const draco = new DRACOLoader().setDecoderPath('https://cdn.jsdelivr.net/npm/three@0.187.0/examples/jsm/libs/draco/gltf/');
  new GLTFLoader().setDRACOLoader(draco).load('assets/logo.glb' + new URL(import.meta.url).search, (g) => {
    g.scene.traverse((o) => {
      if (o.isMesh) {
        o.material = mat;
        parts[o.name] = { o, p: o.position.clone(), r: o.rotation.z, s: o.scale.clone() };
      }
    });
    spin.add(g.scene);
    state.ready = true;
    const go = () => {
      if (window.gsap) gsap.to(state, { hero: 1, duration: 3, ease: 'power3.out' }); else state.hero = 1;
    };
    if (window.av && window.av.introDone) go(); else document.addEventListener('av:intro-done', go, { once: true });
  });

  // the hero's ring: the studio's 15 apps and 2 games, circling the logo on a tilted orbit
  const BTNS = [...document.querySelectorAll('.hero__apps [data-app]')];   // the page's app buttons are the list
  const ICONS = BTNS.map((b) => b.dataset.app);
  const ring = new THREE.Group(); group.add(ring);
  const tiles = ICONS.map((name, i) => {
    const c = document.createElement('canvas'); c.width = c.height = 512;   // drawn at 2x so the tiles stay sharp on dense screens
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1),
      new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false, opacity: 0 }));
    ring.add(m);
    const x = c.getContext('2d'); x.scale(2, 2); x.imageSmoothingQuality = 'high';
    const paint = (img) => {
      x.clearRect(0, 0, 256, 256);
      x.save(); x.beginPath(); x.roundRect(8, 8, 240, 240, 58); x.clip();
      x.drawImage(img, 8, 8, 240, 240);
      // a soft top light and a thin rim, so each tile reads as a glossy object in the scene
      const gl = x.createLinearGradient(0, 8, 0, 248); gl.addColorStop(0, 'rgba(255,255,255,.28)'); gl.addColorStop(.45, 'rgba(255,255,255,0)'); x.fillStyle = gl; x.fillRect(8, 8, 240, 240);
      x.restore(); x.lineWidth = 3; x.strokeStyle = 'rgba(255,255,255,.35)'; x.beginPath(); x.roundRect(9.5, 9.5, 237, 237, 57); x.stroke();
      tex.needsUpdate = true;
    };
    const src = BTNS[i].querySelector('img');
    const img = new Image(); img.onload = () => paint(img); img.src = src.getAttribute('src');
    m.userData.i = i;
    return { m, a0: (i / ICONS.length) * Math.PI * 2, d: i / ICONS.length, h: 0 };
  });
  // the icons drop in from above the screen once the logo has formed: gravity, a bounce that loses energy on each
  // landing, a squash-and-stretch spring on impact and a tilt spring, integrated per frame (not a CSS curve)
  const G = 34, BOUNCE = 0.42, REST = 1.1, DROP = 9;
  const order = tiles.map((_, i) => (i * 7) % tiles.length);      // a scattered order, not round the ring
  tiles.forEach((T, i) => Object.assign(T, { y: DROP, vy: 0, sq: 0, sqv: 0, rz: 0, rzv: 0, live: false, landed: false, at: order[i] * 0.085 }));
  let dropT = -1;
  function physics(T, dt) {
    if (T.landed) { if (Math.abs(T.sq) + Math.abs(T.rz) < 1e-3) return }
    else {
      T.vy -= G * dt; T.y += T.vy * dt;
      if (T.y <= 0) {
        T.y = 0;
        const hitV = -T.vy;
        T.sqv += hitV * 0.9;                                       // squash impulse, proportional to the impact
        T.rzv += (Math.random() - 0.5) * hitV * 0.25;
        if (hitV < REST) { T.vy = 0; T.landed = true } else T.vy = hitV * BOUNCE;
      }
    }
    // damped springs back to rest: squash (scale) and tilt (rotation)
    T.sqv += (-260 * T.sq - 16 * T.sqv) * dt; T.sq += T.sqv * dt;
    T.rzv += (-70 * T.rz - 7 * T.rzv) * dt; T.rz += T.rzv * dt;
  }
  // the icons land in two rows under the logo; as you scroll away they fall out of the hero
  function orbit(t, dt, a, leave, wide) {
    const per = Math.ceil(tiles.length / 2), pitch = wide ? 0.82 : 0.72, size = wide ? 0.68 : 0.64;
    const floor = wide ? -1.7 : -2.2, fade = clamp(1 - leave * 2.2), fall = leave * leave * 5;
    if (dropT < 0 && a > 0.55) dropT = t;
    const since = dropT < 0 ? -1 : t - dropT;
    tiles.forEach((T, i) => {
      if (!T.live && since >= T.at) { T.live = true; T.rz = (Math.random() - 0.5) * 1.2; T.vy = -2 }
      if (T.live) physics(T, dt);
      const r = Math.floor(i / per), c = i % per, n = Math.min(per, tiles.length - r * per);
      T.h += ((hover ? hover === T : ICONS[T.m.userData.i] === focus) - T.h) * 0.15;
      T.m.position.set((c - (n - 1) / 2) * pitch + state.px * 0.06, floor - r * pitch * 1.08 + T.y + T.h * 0.16 - fall
        + (T.landed ? Math.sin(t * 0.9 + i * 1.7) * 0.025 : 0), 1.2);
      const k = size * (1 + T.h * 0.32);
      T.m.scale.set(k * (1 + T.sq * 0.5), k * (1 - T.sq), 1);
      T.m.rotation.z = T.rz + (T.landed ? Math.sin(t * 0.7 + i) * 0.03 : 0);
      T.m.renderOrder = T.h > 0.05 ? 2 : 1;
      T.m.material.opacity = fade;
      T.m.visible = T.live && fade > 0.01;
    });
  }


  // picking: hover slows the ring and lifts the icon; a click opens that app's panel (js/site.js draws it)
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  let hover = null, ptr = null, focus = null;
  const hit = () => {
    if (!ptr || !ring.visible || state.paused) return null;
    ndc.set(ptr.x / innerWidth * 2 - 1, -(ptr.y / innerHeight) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const h = ray.intersectObjects(tiles.filter((T) => T.landed && T.m.visible && T.m.material.opacity > 0.3).map((T) => T.m), false)[0];
    return h ? tiles[h.object.userData.i] : null;
  };
  const onUi = (el) => el.closest && el.closest('a,button,input,.bar,.panel');
  addEventListener('pointermove', (e) => { ptr = onUi(e.target) ? null : { x: e.clientX, y: e.clientY } }, { passive: true });
  addEventListener('click', (e) => {
    if (onUi(e.target) || !hero.contains(e.target) && e.target !== document.body && e.target !== R) return;
    const T = hit(); if (!T) return;
    const v = T.m.getWorldPosition(new THREE.Vector3()).project(camera);
    const x = (v.x + 1) / 2 * innerWidth, y = (1 - v.y) / 2 * innerHeight;
    const e2 = new THREE.Vector3(T.m.scale.x / 2, 0, 0).add(T.m.position).applyMatrix4(ring.matrixWorld).project(camera);
    const half = Math.abs((e2.x + 1) / 2 * innerWidth - x);
    document.dispatchEvent(new CustomEvent('av:app-open', { detail: { app: ICONS[T.m.userData.i], x, y, size: half * 2 } }));
  });
  document.addEventListener('av:panel', (e) => { state.paused = e.detail.open; hover = null; document.body.style.cursor = '' });

  addEventListener('pointermove', (e) => { state.tx = e.clientX / innerWidth * 2 - 1; state.ty = e.clientY / innerHeight * 2 - 1 }, { passive: true });

  function size() {
    renderer.setSize(innerWidth, innerHeight, false);
    camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
  }
  addEventListener('resize', size); size();

  const ease = (t) => 1 - Math.pow(1 - t, 3);
  const clamp = (v) => Math.min(1, Math.max(0, v));
  function pose(a, leave) {
    for (const k in parts) {
      const P = parts[k], f = OFF[k] || { p: [0, 0, 0], r: 0, d: 0 };
      const t = ease(clamp((a - f.d) / 0.6)), u = 1 - t;
      P.o.position.set(P.p.x + f.p[0] * u, P.p.y + f.p[1] * u, P.p.z + f.p[2] * u);
      P.o.rotation.z = P.r + f.r * u;
      const g = clamp(a * 1.6 - f.d);
      P.o.visible = g > 0.3;
      P.o.scale.copy(P.s).multiplyScalar(Math.max(g, 0.001));
    }
    if (parts.arrow && leave > 0) {   // the arrow leaves the logo, up and to the right, to become the page's ribbon
      const l = leave * leave;
      parts.arrow.o.position.x += l * 7; parts.arrow.o.position.y += l * 6; parts.arrow.o.position.z += l * 2;
    }
  }

  let shown = true;
  function frame(time) {
    if (!state.ready) return;
    const vh = innerHeight, vw = innerWidth;
    let slot = null, rect = null;
    for (const s of slots) { const r = s.getBoundingClientRect(); if (r.bottom > 0 && r.top < vh) { slot = s; rect = r; break } }
    if (!slot) { if (shown) { renderer.clear(); shown = false } return }
    shown = true;
    const H = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z, W = H * camera.aspect;
    const cx = rect.left + rect.width / 2, cy = rect.top + rect.height / 2;
    // shift the projection, not the logo, so it is always seen head-on (lighting stays the same anywhere on screen)
    camera.setViewOffset(vw, vh, vw / 2 - cx, vh / 2 - cy, vw, vh);
    const isHero = slot.dataset.slot === 'hero', wide = rect.width > 720;
    // in the hero the ring sets the width the scene needs; elsewhere it is the logo alone
    group.scale.setScalar(Math.min(rect.height / vh * H / (isHero ? (wide ? 6.4 : 5.6) : 4.4), rect.width / vw * W / (isHero ? (wide ? 9.8 : 6.6) : 5)));
    ring.visible = isHero;

    let a, leave = 0;
    if (slot.dataset.slot === 'hero') {
      const hr = hero.getBoundingClientRect();
      leave = clamp(-hr.top / (vh * 0.75));
      a = state.hero;
    } else {
      a = clamp((vh * 0.75 - rect.top) / (vh * 0.5));
    }
    pose(a, leave);

    const t = time / 1000;
    const dt = state.last ? Math.min(0.05, t - state.last) : 0; state.last = t;
    if (isHero) {
      const h = hit();
      if (h !== hover) { hover = h; document.body.style.cursor = h ? 'pointer' : ''; document.dispatchEvent(new CustomEvent('av:hover', { detail: { app: h && ICONS[h.m.userData.i] } })) }
      focus = window.av && window.av.ringFocus;
      state.speed += ((hover || state.paused ? 0 : 0.11) - state.speed) * 0.06;
      state.ang += state.speed * dt;
      orbit(t, dt, a, leave, wide);
    }
    state.px += (state.tx - state.px) * 0.05; state.py += (state.ty - state.py) * 0.05;
    spin.rotation.y = state.px * 0.38 + Math.sin(t * 0.45) * 0.1 + leave * 0.9 + (1 - a) * -0.8;
    spin.rotation.x = state.py * 0.22 + Math.sin(t * 0.6) * 0.04;
    spin.position.y = Math.sin(t * 0.8) * 0.08 + (isHero ? (wide ? 1.0 : 0.6) : 0);
    renderer.render(scene, camera);
    if (!R.classList.contains('gl-ready')) R.classList.add('gl-ready');
  }
  if (window.gsap) gsap.ticker.add((t) => frame(t * 1000)); else renderer.setAnimationLoop(frame);
}
