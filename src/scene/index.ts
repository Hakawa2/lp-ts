import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { ease } from "../motion/progress";
import { room, desk, chairs, table, olive } from "./layout";

export function createScene(
  stage: HTMLElement,
  logo: HTMLImageElement,
  onLoss: () => void,
) {
  const renderer = new T.WebGLRenderer({ alpha: true, antialias: true });
  const canvas = renderer.domElement;
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(35, 1.5, 0.05, 50);
  const interior = new T.Group();
  scene.add(interior);
  const textures: T.Texture[] = [];
  function texture(source: HTMLCanvasElement | HTMLImageElement) {
    const tex = new T.Texture(source);
    tex.wrapS = tex.wrapT = T.RepeatWrapping;
    tex.colorSpace = T.SRGBColorSpace;
    tex.needsUpdate = true;
    textures.push(tex);
    return tex;
  }
  let seed = 19;
  function random() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  function surface(base: string, wood = false) {
    const c = document.createElement("canvas");
    c.width = c.height = 512;
    const ctx = c.getContext("2d")!;
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 12000; i++) {
      ctx.fillStyle = random() > 0.5 ? "#ffe3ba20" : "#35170915";
      const x = random() * 512,
        y = random() * 512;
      ctx.fillRect(
        x,
        y,
        wood ? random() * 2 : random() * 13,
        wood ? random() * 220 : random() * 2,
      );
    }
    return new T.MeshStandardMaterial({ map: texture(c) });
  }
  const wood = surface("#875437", true),
    stone = surface("#f1d5b4"),
    plaster = surface("#efdfcb"),
    rug = surface("#c6a98b"),
    linen = surface("#fff3e5");
  const bronze = new T.MeshStandardMaterial({ color: 0x553823 }),
    dark = new T.MeshStandardMaterial({ color: 0x302821 });
  function mesh(
    shape: T.BufferGeometry,
    material: T.Material,
    x: number,
    y: number,
    z: number,
    parent: T.Object3D = interior,
  ) {
    const m = new T.Mesh(shape, material);
    m.position.set(x, y, z);
    parent.add(m);
    return m;
  }
  function box(
    w: number,
    h: number,
    d: number,
    mat: T.Material,
    x: number,
    y: number,
    z: number,
    r = 0,
  ) {
    return mesh(
      r ? new RoundedBoxGeometry(w, h, d, 4, r) : new T.BoxGeometry(w, h, d),
      mat,
      x,
      y,
      z,
    );
  }
  function round(
    r: number,
    h: number,
    mat: T.Material,
    x: number,
    y: number,
    z: number,
  ) {
    return mesh(new T.CylinderGeometry(r, r, h, 48), mat, x, y, z);
  }
  const shade = document.createElement("canvas");
  shade.width = shade.height = 128;
  const ctx = shade.getContext("2d")!,
    gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  gradient.addColorStop(0, "#351a0ca6");
  gradient.addColorStop(0.6, "#38170960");
  gradient.addColorStop(1, "#38170900");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 128, 128);
  const shadow = new T.MeshBasicMaterial({
    map: texture(shade),
    transparent: true,
    depthWrite: false,
  });
  function ground(x: number, z: number, w: number, d: number, y = 0.008) {
    mesh(new T.PlaneGeometry(w, d), shadow, x, y, z).rotation.x = -Math.PI / 2;
  }
  const { width: w, height: h, depth: d } = room;
  mesh(new T.BoxGeometry(w + 0.2, 0.12, d + 0.1), stone, 4, -0.06, 2.7, scene);
  box(w, 0.024, d, plaster, 4, 0, 2.75);
  box(w, h, 0.12, plaster, 4, h / 2, -0.06);
  box(0.12, h, d, wood, 8.06, h / 2, d / 2);
  box(1.42, h, 0.06, dark, 0.71, h / 2, 0.03);
  for (let i = 0; i < 24; i++)
    box(0.041, h, 0.09, wood, 0.03 + i * 0.059, h / 2, 0.09);
  for (let i = 0; i <= 4; i++)
    box(0.065, h, 0.045, bronze, 0, h / 2, (i * d) / 4);
  for (const y of [0.04, h - 0.04]) box(0.065, 0.08, d, bronze, 0, y, d / 2);
  box(
    0.01,
    h,
    d,
    new T.MeshBasicMaterial({
      color: 0xb2c2b7,
      transparent: true,
      opacity: 0.14,
      depthWrite: false,
    }),
    0,
    h / 2,
    d / 2,
  );
  box(
    6.55,
    0.045,
    0.1,
    new T.MeshBasicMaterial({ color: 0xffe5b5 }),
    4.7,
    h - 0.08,
    0.06,
  );
  const ink = document.createElement("canvas");
  ink.width = ink.height = 500;
  const pen = ink.getContext("2d")!;
  pen.drawImage(logo, 0, 0, 500, 500);
  const pixels = pen.getImageData(0, 0, 500, 500);
  for (let i = 0; i < pixels.data.length; i += 4) {
    pixels.data[i + 3] = (235 - pixels.data[i]) * 1.55;
    pixels.data[i] = 49;
    pixels.data[i + 1] = 28;
    pixels.data[i + 2] = 11;
  }
  pen.putImageData(pixels, 0, 0);
  const emblem = texture(ink);
  mesh(
    new T.PlaneGeometry(3.1, 3.1),
    new T.MeshBasicMaterial({
      map: emblem,
      transparent: true,
      depthWrite: false,
    }),
    4,
    2.08,
    0.015,
  );
  box(2.65, 0.025, 2.91, rug, 6.475, 0.026, 3.845);
  for (const [x, z, a] of chairs) {
    ground(x, z, 1.75, 1.6, 0.042);
    round(0.43, 0.34, linen, x, 0.25, z);
    const back = mesh(
      new T.CylinderGeometry(0.52, 0.49, 0.69, 48, 1, true, 0, Math.PI * 1.15),
      linen,
      x,
      0.45,
      z,
    );
    back.rotation.y = -Math.PI * 0.575 - (a * Math.PI) / 180 + Math.PI / 2;
    const shell = mesh(
      new T.CylinderGeometry(0.425, 0.42, 0.69, 48, 1, true, 0, Math.PI * 1.15),
      linen,
      x,
      0.45,
      z,
    );
    shell.rotation.y = back.rotation.y;
    linen.side = T.DoubleSide;
    const rim = mesh(
      new T.TorusGeometry(0.472, 0.05, 12, 48, Math.PI * 1.15),
      linen,
      x,
      0.792,
      z,
    );
    rim.rotation.order = "YXZ";
    rim.rotation.set(Math.PI / 2, back.rotation.y + Math.PI * 0.15, 0);
  }
  ground(table[0], table[1], 1.5, 1.4, 0.044);
  round(0.42, 0.27, bronze, table[0], 0.185, table[1]);
  round(0.48, 0.075, wood, table[0], 0.355, table[1]);
  box(0.27, 0.04, 0.32, plaster, 6.05, 0.414, 3.66);
  round(0.075, 0.1, stone, 6.22, 0.445, 3.5);
  const { x, z, width, depth } = desk;
  ground(x, z, 5.4, 1.82, 0.018);
  // Perfil em planta com extremidades arredondadas.
  function counter(y: number, height: number, inset: number, mat: T.Material) {
    const shape = new T.Shape(),
      a = width / 2 - depth / 2,
      r = depth / 2 - inset;
    shape.absarc(a, 0, r, -Math.PI / 2, Math.PI / 2, false);
    shape.absarc(-a, 0, r, Math.PI / 2, Math.PI * 1.5, false);
    shape.closePath();
    mesh(
      new T.ExtrudeGeometry(shape, {
        depth: height,
        bevelThickness: 0.012,
        bevelSize: 0.012,
        bevelSegments: 3,
      }),
      mat,
      x,
      y,
      z,
    ).rotation.x = -Math.PI / 2;
  }
  counter(0.04, 0.1, 0.07, bronze);
  counter(0.14, 0.76, 0.025, wood);
  counter(0.9, 0.16, 0, stone);
  const face = new T.Shape();
  face.moveTo(-1.52, 0.16);
  face.bezierCurveTo(-0.58, 0.17, -0.52, 0.85, 1.52, 0.87);
  face.lineTo(1.52, 1.06);
  face.lineTo(-1.52, 1.06);
  face.closePath();
  mesh(
    new T.ExtrudeGeometry(face, { depth: 0.034, bevelEnabled: false }),
    stone,
    x,
    0,
    z + 0.404,
  );
  box(0.72, 0.27, 0.052, dark, 3.71, 1.22, 1.49, 0.023);
  box(0.15, 0.12, 0.06, bronze, 3.71, 1.125, 1.46);
  round(0.13, 0.28, plaster, 2.17, 1.21, 1.62);
  const [ox, oz] = olive;
  ground(ox, oz, 1.58, 1.58, 0.018);
  round(0.38, 0.54, stone, ox, 0.29, oz);
  round(0.33, 0.02, bronze, ox, 0.56, oz);
  round(0.037, 1.4, bronze, ox, 1.23, oz);
  const leaves = new T.InstancedMesh(
    new T.SphereGeometry(1, 5, 3),
    new T.MeshStandardMaterial({ color: 0x728052 }),
    1250,
  );
  const leaf = new T.Object3D();
  for (let i = 0; i < 1250; i++) {
    const angle = random() * 6.28,
      r = Math.sqrt(random()) * 0.68;
    leaf.position.set(
      ox + Math.sin(angle) * r,
      2.02 + (random() - 0.5) * 1.65 * Math.sqrt(1 - r * r * 2),
      oz + Math.cos(angle) * r,
    );
    leaf.rotation.set(random() * 3, random() * 3, random() * 3);
    leaf.scale.set(0.024, 0.106, 0.014);
    leaf.updateMatrix();
    leaves.setMatrixAt(i, leaf.matrix);
  }
  interior.add(leaves);
  scene.add(new T.HemisphereLight(0xfff6e8, 0xe6c7b4, 1.84));
  const sun = new T.DirectionalLight(0xffebd4, 2.02);
  sun.position.set(-5, 7, 5);
  scene.add(sun);
  sun.target.position.set(4, 0, 2);
  scene.add(sun.target);
  sun.position.set(-3, 6, 4);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6 });
  sun.shadow.normalBias = 0.015;
  interior.traverse((o) => {
    if (o instanceof T.Mesh && !o.material.transparent) {
      o.castShadow = true;
      o.receiveShadow = true;
    }
  });
  renderer.shadowMap.autoUpdate = false;
  let shadowReady = false;
  const glow = new T.PointLight(0xffbb6a, 3, 5);
  glow.position.set(4, 3, 0.8);
  interior.add(glow);
  canvas.addEventListener("webglcontextlost", onLoss);
  stage.append(canvas);
  let last = "";
  return {
    canvas,
    draw(p: number) {
      const width = stage.clientWidth,
        height = stage.clientHeight;
      const key = [width, height, p, devicePixelRatio].join("/");
      if (last === key || !width || !height) return;
      last = key;
      const scale = Math.min(devicePixelRatio, 1.5, 1400 / width);
      if (
        canvas.width !== Math.floor(width * scale) ||
        canvas.height !== Math.floor(height * scale)
      )
        renderer.setSize(width * scale, height * scale, false);
      camera.aspect = width / height;
      const lift = ease(p, 0.35, 0.6),
        walk = ease(p, 0.6, 0.97);
      interior.scale.y = Math.max(0.001, lift);
      camera.position.set(
        4,
        12 - 4 * lift - 6.38 * walk,
        2.751 + 10.5 * lift - 7.95 * walk,
      );
      camera.lookAt(
        4,
        1.34 * lift + 0.16 * walk,
        2.75 - 1.07 * lift - 1.68 * walk,
      );
      camera.fov = 35 + 5 * walk;
      camera.updateProjectionMatrix();
      renderer.shadowMap.needsUpdate = !shadowReady;
      shadowReady = lift === 1;
      renderer.render(scene, camera);
    },
    dispose() {
      canvas.removeEventListener("webglcontextlost", onLoss);
      const materials = new Set<T.Material>();
      scene.traverse((m) => {
        if (m instanceof T.Mesh) {
          m.geometry.dispose();
          materials.add(m.material);
        }
      });
      for (const mat of materials) mat.dispose();
      for (const tex of textures) tex.dispose();
      sun.shadow.dispose();
      leaves.dispose();
      renderer.dispose();
      canvas.remove();
    },
  };
}
