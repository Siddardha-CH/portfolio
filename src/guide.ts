// The guide: a small toy figure of Siddardha, built from rounded blocks.
// He changes his hoodie and picks up a new prop for every project.
import {
  AmbientLight, Color, CylinderGeometry, DirectionalLight, Group, Mesh, MeshBasicMaterial, MeshLambertMaterial,
  PerspectiveCamera, Scene, TorusGeometry, WebGLRenderer, type Object3D,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

// His looks, in one place.
const LOOK = {
  skin: 0xb5754c, shade: 0x97593a, hair: 0x1a1412, beard: 0x38261d, eye: 0x14110f, white: 0xffffff, mouth: 0x5a1f1a,
  trousers: 0xd9cba3, shoe: 0xf4f4f4, sole: 0xd0d0d0, clip: 0x22242a,
};
// One hoodie per screen, in the order of content.ts.
const HOODIES = [0xffffff, 0x7a1fff, 0xffc91f, 0x2438ff, 0x7dffb0, 0xffffff, 0xff9fd2, 0x7a1fff, 0xff6a3d, 0xff5533];
const HOP = 0.62; // seconds

export interface Guide {
  dress(i: number): void;
  hop(i: number): void;
  talk(on: boolean): void;
  walk(on: boolean): void;
  wave(): void;
  look(x: number, y: number): void;
  resize(): void;
  awake(on: boolean): void;
  portrait(): string;
}

export function createGuide(canvas: HTMLCanvasElement, calm: boolean): Guide {
  const gl = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  const scene = new Scene();
  const cam = new PerspectiveCamera(24, 0.92, 1, 200);
  scene.add(new AmbientLight(0xffffff, 1.5));
  const sun = new DirectionalLight(0xffffff, 2.6);
  sun.position.set(-8, 16, 18);
  const rim = new DirectionalLight(0xffffff, 0.9);
  rim.position.set(12, 6, -8);
  scene.add(sun, rim);

  const paint = (c: number) => new MeshLambertMaterial({ color: c });
  const cloth = paint(HOODIES[0]), trim = paint(HOODIES[0]);
  const group = (p: Object3D, x = 0, y = 0, z = 0) => {
    const g = new Group();
    g.position.set(x, y, z);
    p.add(g);
    return g;
  };
  function box(p: Object3D, w: number, h: number, d: number, c: number | MeshLambertMaterial, x: number, y: number, z: number, r = 0.35) {
    const m = new Mesh(new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.01, h / 2.01, d / 2.01)), typeof c === "number" ? paint(c) : c);
    m.position.set(x, y, z);
    p.add(m);
    return m;
  }
  function disc(p: Object3D, r: number, h: number, c: number, x: number, y: number, z: number) {
    const m = new Mesh(new CylinderGeometry(r, r, h, 24), paint(c));
    m.position.set(x, y, z);
    p.add(m);
    return m;
  }

  /* ---- the figure ---- */
  const root = group(scene);
  const leg = (s: number) => {
    const g = group(root, s * 1.45, 4.6, 0);
    box(g, 2.5, 4.2, 2.9, LOOK.trousers, 0, -1.7, 0);
    box(g, 2.7, 1.1, 4, LOOK.shoe, 0, -3.9, 0.5, 0.45);
    box(g, 2.75, 0.4, 4.1, LOOK.sole, 0, -4.35, 0.5, 0.18);
    return g;
  };
  const legs = [leg(-1), leg(1)];
  const body = group(root, 0, 4.6, 0);
  box(body, 6.4, 6, 3.9, cloth, 0, 2.7, 0, 0.8);
  box(body, 6.5, 0.8, 4, trim, 0, 0.1, 0, 0.35);
  box(body, 3.9, 1.7, 0.5, trim, 0, 1.6, 1.95, 0.25);
  box(body, 4.8, 1.5, 4.5, trim, 0, 5.7, -0.1, 0.7);
  box(body, 0.28, 1.7, 0.28, LOOK.white, -0.8, 4.2, 2.05, 0.1);
  box(body, 0.28, 1.4, 0.28, LOOK.white, 0.8, 4.35, 2.05, 0.1);
  const arm = (s: number) => {
    const g = group(body, s * 3.9, 5.1, 0);
    box(g, 1.9, 5, 2.4, cloth, 0, -2, 0, 0.7);
    box(g, 2, 0.6, 2.5, trim, 0, -4.3, 0, 0.25);
    box(g, 1.5, 1.5, 1.8, LOOK.skin, 0, -5.2, 0, 0.5);
    return g;
  };
  const armL = arm(-1), armR = arm(1); // left and right as you see him

  const head = group(body, 0, 6.3, 0);
  box(head, 6.9, 6.3, 6, LOOK.skin, 0, 3.2, 0, 1);
  for (const s of [-1, 1]) {
    box(head, 0.9, 1.5, 1.4, LOOK.shade, s * 3.5, 3, 0);
    box(head, 0.7, 1.9, 1.2, LOOK.hair, s * 3.4, 4.7, 1.2, 0.25);
  }
  box(head, 7.3, 2.3, 6.5, LOOK.hair, 0, 6, -0.2, 0.8);
  box(head, 7.2, 4.4, 2.2, LOOK.hair, 0, 4.1, -2.3, 0.7);
  box(head, 4.6, 1.5, 1.7, LOOK.hair, -1.2, 6.5, 2.7, 0.6).rotation.z = 0.16;
  box(head, 2.6, 1.3, 1.5, LOOK.hair, 2, 6.2, 2.6, 0.5).rotation.z = -0.22;
  // Loose curls along the top and the fringe.
  const curls = [[-2.9, 6.9, 1.9, 1.7], [-1.5, 7.4, 2.4, 1.8], [0.1, 7.5, 2.3, 1.9], [1.7, 7.3, 2.3, 1.8], [2.9, 6.8, 1.8, 1.6], [-2.2, 7.4, -0.4, 2.1], [0.2, 7.7, 0, 2.2], [2.3, 7.4, -0.4, 2], [-0.6, 6.3, 3, 1.4], [1, 6.2, 3, 1.3]];
  for (const [x, y, z, size] of curls) box(head, size, size * 0.9, size, LOOK.hair, x, y, z, size * 0.42).rotation.z = x * 0.22;
  // A short full beard: chin, both cheeks, moustache.
  box(head, 7.02, 1.15, 5.2, LOOK.beard, 0, 0.45, 0.5, 0.55);
  for (const s of [-1, 1]) {
    box(head, 0.95, 2.1, 2.3, LOOK.beard, s * 3.02, 1.5, 1.92, 0.35);
    box(head, 1.35, 0.42, 0.3, LOOK.beard, s * 0.72, 2.1, 3.02, 0.14).rotation.z = s * -0.14;
  }
  const eyes = [-1.5, 1.5].map((x) => {
    const g = group(head, x, 3.5, 3);
    box(g, 1, 1.35, 0.25, LOOK.eye, 0, 0, 0, 0.12);
    box(g, 0.34, 0.38, 0.1, LOOK.white, 0.18, 0.32, 0.12, 0.04);
    return g;
  });
  const brows = [-1.5, 1.5].map((x) => box(head, 1.5, 0.32, 0.3, LOOK.hair, x, 4.85, 3.02, 0.12));
  brows[0].rotation.z = 0.1;
  brows[1].rotation.z = -0.1;
  box(head, 0.8, 0.7, 0.5, LOOK.shade, 0, 2.6, 3.05, 0.2);
  // A smile: a wide middle with both corners turned up. It stretches open when he talks.
  // Sunglasses, for the winner's screen.
  const shades = group(head, 0, 3.6, 3.3);
  for (const s of [-1, 1]) {
    box(shades, 2.5, 1.7, 0.4, 0x0c0c10, s * 1.5, 0, 0, 0.4);
    box(shades, 0.9, 0.22, 0.1, 0x8f97ab, s * 1.5 - 0.35, 0.4, 0.2, 0.05).rotation.z = 0.5;
    box(shades, 0.3, 0.4, 3.4, 0x0c0c10, s * 3.55, 0.35, -1.5, 0.1);
  }
  box(shades, 0.9, 0.35, 0.35, 0x0c0c10, 0, 0.35, 0, 0.12);
  const lips = group(head, 0, 1.4, 3);
  box(lips, 1.9, 0.42, 0.2, LOOK.mouth, 0, 0, 0, 0.12);
  for (const s of [-1, 1]) box(lips, 0.85, 0.42, 0.2, LOOK.mouth, s * 1.15, 0.26, 0, 0.12).rotation.z = s * 0.75;
  box(lips, 1.6, 0.16, 0.1, LOOK.white, 0, 0.12, 0.09, 0.04);

  /* ---- one prop per screen; the ghost and the bug float by themselves ---- */
  const held = () => { const g = group(armL, 0, -5.6, 0.9); g.rotation.x = 1.1; return g; };

  const trophy = held();
  const gold = 0xffc91f;
  box(trophy, 2.6, 0.9, 2.2, 0x04192b, 0, 0.2, 0.8, 0.15);
  disc(trophy, 0.42, 1.5, gold, 0, 1.2, 0.8);
  const cup = new Mesh(new CylinderGeometry(1.75, 0.8, 2.8, 24), paint(gold));
  cup.position.set(0, 3.1, 0.8);
  trophy.add(cup);
  disc(trophy, 1.9, 0.35, gold, 0, 4.5, 0.8);
  for (const s of [-1, 1]) {
    const ear = new Mesh(new TorusGeometry(0.8, 0.22, 8, 20), paint(gold));
    ear.position.set(s * 1.75, 3.4, 0.8);
    trophy.add(ear);
  }

  // A branch that joins the main line again.
  const branch = held();
  const rod = (x: number, y: number, long: number, lean: number) => (box(branch, 0.42, long, 0.42, 0x150a2b, x, y, 0.8, 0.15).rotation.z = lean);
  rod(-0.9, 2.3, 4, 0);
  rod(0.35, 2.05, 2.9, -0.95);
  for (const [x, y, c] of [[-0.9, 0.3, 0x2438ff], [-0.9, 4.4, 0xffc91f], [1.6, 2.95, 0xff5533]]) box(branch, 1.5, 1.5, 1.5, c, x, y, 0.8, 0.5);

  const clipboard = held();
  box(clipboard, 4, 5, 0.4, 0x8a5a33, 0, 1.6, 0.6, 0.15);
  box(clipboard, 3.4, 4.1, 0.2, LOOK.white, 0, 1.4, 0.85, 0.08);
  box(clipboard, 1.4, 0.6, 0.5, LOOK.clip, 0, 3.9, 0.85, 0.15);
  for (const y of [2.5, 1.6, 0.7]) box(clipboard, 2.4, 0.3, 0.1, 0x2438ff, 0, y, 1, 0.04);

  const coins = held();
  for (let n = 0; n < 4; n++) disc(coins, 1.5, 0.5, n % 2 ? 0xf2f2f2 : 0x17130a, 0.15 * (n % 2), 0.9 + n * 0.56, 0.8);

  const ghost = group(root, -6.3, 13.4, 1);
  box(ghost, 3.4, 4, 2.6, LOOK.white, 0, 0, 0, 1.2);
  for (const x of [-1.1, 0, 1.1]) box(ghost, 1, 1.3, 2, LOOK.white, x, -2.1, 0, 0.45);
  for (const x of [-0.65, 0.65]) box(ghost, 0.5, 0.9, 0.2, LOOK.eye, x, 0.4, 1.3, 0.1);

  const lens = held();
  disc(lens, 0.36, 2.6, 0x1c0602, 0, 1, 0.8);
  const hoop = new Mesh(new TorusGeometry(1.5, 0.34, 10, 30), paint(0x1c0602));
  hoop.position.set(0, 3.8, 0.8);
  const glass = new Mesh(new CylinderGeometry(1.45, 1.45, 0.1, 30), new MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.5 }));
  glass.rotation.x = Math.PI / 2;
  glass.position.copy(hoop.position);
  lens.add(hoop, glass);

  const phone = held();
  box(phone, 2.4, 4.4, 0.5, 0x03150f, 0, 1.9, 0.8, 0.22);
  box(phone, 2, 3.7, 0.1, 0x3dffbe, 0, 1.9, 1.07, 0.04);
  box(phone, 1.2, 0.3, 0.1, 0x03150f, 0, 2.4, 1.14, 0.04);

  const camera = held();
  box(camera, 3.9, 2.7, 1.6, 0x2b0519, 0, 1.4, 0.8);
  disc(camera, 0.95, 1.1, 0xffffff, 0, 1.4, 1.8).rotation.x = Math.PI / 2;
  disc(camera, 0.62, 1.2, 0x2b0519, 0, 1.4, 1.85).rotation.x = Math.PI / 2;
  box(camera, 0.8, 0.5, 0.8, 0xc2126b, 1.2, 2.9, 0.8, 0.15);

  const bug = group(root, -6, 12, 2);
  box(bug, 2.6, 2, 2.9, 0x6fe39a, 0, 0, 0, 0.8);
  box(bug, 2, 1.3, 1.2, 0x2a6b45, 0, 0, 1.6, 0.45);
  for (const s of [-1, 1]) {
    for (const z of [-0.9, 0, 0.9]) box(bug, 1.3, 0.28, 0.28, 0x2a6b45, s * 1.7, -0.5, z, 0.1).rotation.z = s * -0.5;
    box(bug, 0.4, 0.4, 0.2, LOOK.white, s * 0.5, 0.2, 2.2, 0.12);
  }

  const pencil = held();
  box(pencil, 1, 5.4, 1, 0xffc91f, 0, 2, 0.8, 0.15);
  box(pencil, 1.02, 0.8, 1.02, 0xff9fd2, 0, 5, 0.8, 0.2);
  box(pencil, 0.6, 0.8, 0.6, LOOK.hair, 0, -0.9, 0.8, 0.25);

  const props = [trophy, branch, clipboard, coins, ghost, lens, phone, camera, bug, pencil];

  let wearing = 0;
  function wear(i: number) {
    wearing = Math.max(0, i) % props.length;
    cloth.color.setHex(HOODIES[wearing]);
    trim.color.copy(new Color(HOODIES[wearing])).multiplyScalar(0.82);
    props.forEach((p, n) => (p.visible = n === wearing));
    shades.visible = props[wearing] === trophy;
  }

  /* ---- movement: every joint eases toward where it should be ---- */
  const aim = { x: 0, y: 0 };
  let talking = false, walking = false, running = false;
  let waveAt = -9, hopAt = -9, next = 0, changed = true, frame = 0, last = 0;
  const ease = (a: number, b: number, k: number) => a + (b - a) * k;
  const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

  function draw(ms: number) {
    const t = ms / 1000;
    const k = calm ? 1 : 1 - Math.exp(-clamp(t - last, 0, 0.05) * 13);
    last = t;
    const waving = !calm && t - waveAt < 1.5;
    const h = (t - hopAt) / HOP, up = h >= 0 && h < 1;
    const step = walking ? Math.sin(t * 13) : 0;
    const breathe = calm ? 0 : Math.sin(t * 2.1);

    // The jump: a crouch, a full turn in the air, a soft landing. The costume changes while his back is to you.
    let y = 0, squash = 1, spin = 0;
    if (up) {
      if (h < 0.15) squash = 1 - 0.14 * Math.sin((h / 0.15) * Math.PI);
      else {
        const a = Math.min(1, (h - 0.15) / 0.75);
        y = Math.sin(a * Math.PI) * 4.4;
        spin = (1 - Math.cos(a * Math.PI)) * Math.PI;
        if (h > 0.9) squash = 1 - 0.1 * Math.sin(((h - 0.9) / 0.1) * Math.PI);
      }
    }
    if (!changed && h > 0.5) { changed = true; wear(next); }

    root.position.y = y + Math.abs(step) * 0.35;
    root.scale.set(2 - squash, squash, 2 - squash);
    root.rotation.y = (walking ? 1.05 : 0.3) + spin;
    body.scale.y = 1 + breathe * 0.008;
    const tuck = y > 0.5 ? 0.5 : 0;
    legs[0].rotation.x = ease(legs[0].rotation.x, tuck + step * 0.7, k);
    legs[1].rotation.x = ease(legs[1].rotation.x, -tuck - step * 0.7, k);

    head.rotation.y = ease(head.rotation.y, walking ? 0 : clamp(aim.x * 0.8 - 0.05, -0.8, 0.7), k * 0.6);
    head.rotation.x = ease(head.rotation.x, clamp(aim.y * 0.4, -0.3, 0.35) + (talking ? Math.sin(t * 9) * 0.04 : 0), k * 0.6);
    head.rotation.z = ease(head.rotation.z, talking ? Math.sin(t * 3.3) * 0.06 : 0, k);

    const emptyHanded = props[wearing] === ghost || props[wearing] === bug;
    armL.rotation.x = ease(armL.rotation.x, walking ? -step * 0.7 : emptyHanded ? 0.05 : -1.15 + breathe * 0.03, k);
    armL.rotation.z = ease(armL.rotation.z, up && emptyHanded ? -1 : -0.1, k);
    const reach = walking ? 0.1 : waving ? 2.65 + Math.sin(t * 15) * 0.32 : up ? 1.5 : talking ? 0.95 + Math.sin(t * 5) * 0.22 : 0.14;
    armR.rotation.z = ease(armR.rotation.z, reach, k);
    armR.rotation.x = ease(armR.rotation.x, walking ? step * 0.7 : talking && !waving ? -0.35 : 0, k);

    const lid = !calm && t % 3.7 < 0.12 ? 0.1 : 1;
    eyes.forEach((e) => (e.scale.y = lid));
    brows.forEach((b) => (b.position.y = ease(b.position.y, up || waving ? 5.15 : 4.85, k)));
    lips.scale.y = ease(lips.scale.y, talking ? 1.2 + Math.abs(Math.sin(t * 17)) * 2.2 : 1, calm ? 1 : 0.6);

    if (!calm) {
      ghost.position.y = 13.4 + Math.sin(t * 2.4) * 0.8;
      ghost.rotation.y = Math.sin(t * 1.3) * 0.35;
      bug.position.set(-6 + Math.sin(t * 1.9) * 0.6, 12 + Math.sin(t * 3.1) * 0.7, 2);
      bug.rotation.set(0.2, Math.sin(t * 1.4) * 0.5 + 0.3, Math.sin(t * 6) * 0.1);
    }
    gl.render(scene, cam);
  }

  const still = () => { if (!running) draw(performance.now()); };
  const loop = (ms: number) => { if (running) { draw(ms); frame = requestAnimationFrame(loop); } };
  function frameUp() {
    const w = canvas.parentElement!.clientWidth, h = canvas.parentElement!.clientHeight;
    gl.setPixelRatio(Math.min(2, devicePixelRatio));
    gl.setSize(w, h, false);
    cam.aspect = w / h;
    cam.position.set(0, 12, 58);
    cam.lookAt(0, 9.6, 0);
    cam.updateProjectionMatrix();
  }
  frameUp();

  return {
    dress(i) { changed = true; wear(i); still(); },
    hop(i) { next = i; changed = false; hopAt = performance.now() / 1000; },
    talk(v) { talking = v; },
    walk(v) { walking = v; },
    wave() { waveAt = performance.now() / 1000; },
    look(x, y) { aim.x = x; aim.y = y; if (calm) still(); },
    resize() { frameUp(); still(); },
    awake(v) {
      if (calm) { still(); return; }
      if (v === running) return;
      running = v;
      cancelAnimationFrame(frame);
      if (v) { last = performance.now() / 1000; frame = requestAnimationFrame(loop); }
    },
    // A still of him waving, for the About section until there is a photo.
    portrait() {
      const was = wearing;
      gl.setPixelRatio(1);
      gl.setSize(880, 1100, false);
      cam.aspect = 0.8;
      cam.position.set(-0.6, 13, 60);
      cam.lookAt(-0.6, 9.9, 0);
      cam.updateProjectionMatrix();
      wear(2);
      root.rotation.y = -0.2;
      head.rotation.set(0, 0.1, 0.07);
      armL.rotation.set(-1.15, 0, -0.1);
      armR.rotation.set(0, 0, 2.6);
      gl.render(scene, cam);
      const url = canvas.toDataURL("image/webp", 0.9);
      armR.rotation.set(0, 0, 0.14);
      wear(was);
      frameUp();
      still();
      return url;
    },
  };
}
