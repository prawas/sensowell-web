// Builds the 3D Forma topper and keeps drawing it. Used by components/sections/InsideTopper.tsx.
// There is no 3D file: every part is made here in code, so the layers can move apart.
// All sizes are in metres. x = left/right, y = up, z = towards the foot of the bed.
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export type LayerKey = "cover" | "wool" | "sensor" | "core" | "cotton" | "base";

// What the section needs to know after every drawing, to place its labels.
export type TopperFrame = {
  open: number; // 0 = closed, 1 = fully open
  hovered: LayerKey | null;
  isDragging: boolean;
  width: number;
  height: number;
  points: Record<LayerKey, { x: number; y: number; isCovered: boolean }>; // where each layer is on the screen
};

// The topper is 160 x 200 cm.
const WIDTH = 1.6;
const LENGTH = 2;
const CORNER = 0.09;
const SIDE = 0.105; // height of the fabric side
const COVER = 0.012; // thickness of the fabric side
const BASE = 0.014;
const CORE = 0.066;
const FLUFF = 0.075; // height of a fluffy layer once it is free

// The quilting: a wide border around 6 x 7 squares.
const BORDER = 0.13;
const COLUMNS = 6;
const ROWS = 7;

const clamp = (value: number, min = 0, max = 1) => Math.max(min, Math.min(max, value));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

// ---------- Textures, drawn on a small canvas ----------

function makeTexture(size: number, repeatX: number, repeatY: number, draw: (pen: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  draw(canvas.getContext("2d")!);
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(repeatX, repeatY);
  texture.anisotropy = 8;
  return texture;
}

// Tiny dots, like the knitted cover.
const knit = (repeatX: number, repeatY: number) =>
  makeTexture(128, repeatX, repeatY, (pen) => {
    pen.fillStyle = "#8a8a8a";
    pen.fillRect(0, 0, 128, 128);
    pen.fillStyle = "#4e4e4e";
    for (let y = 0; y <= 128; y += 16) {
      for (let x = ((y / 16) % 2) * 8; x <= 128; x += 16) {
        pen.beginPath();
        pen.arc(x, y, 3.6, 0, 7);
        pen.fill();
      }
    }
  });

// Loose fibres, for the fluffy layers. Every line is drawn 4 times, so the edges of the picture fit together.
const fibres = () =>
  makeTexture(256, 2.5, 2.5, (pen) => {
    pen.fillStyle = "#ece9e2";
    pen.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 1500; i++) {
      const x = Math.random() * 256;
      const y = Math.random() * 256;
      const toX = (Math.random() - 0.5) * 26;
      const toY = (Math.random() - 0.5) * 26;
      pen.strokeStyle = Math.random() < 0.55 ? "rgba(255,255,255,.55)" : "rgba(150,135,110,.28)";
      for (const [left, up] of [[0, 0], [256, 0], [0, 256], [256, 256]]) {
        pen.beginPath();
        pen.moveTo(x - left, y - up);
        pen.quadraticCurveTo(x - left + toY, y - up - toX, x - left + toX, y - up + toY);
        pen.stroke();
      }
    }
  });

// Thin hairs on a see-through background, for the fuzzy edge of the fluffy layers.
const hairs = () =>
  makeTexture(256, 9, 1, (pen) => {
    for (let i = 0; i < 420; i++) {
      const x = Math.random() * 256;
      const height = 60 + Math.random() * 180;
      pen.strokeStyle = `rgba(255,255,255,${0.25 + Math.random() * 0.5})`;
      pen.lineWidth = 1 + Math.random() * 2;
      pen.beginPath();
      pen.moveTo(x, 256);
      pen.quadraticCurveTo(x + (Math.random() - 0.5) * 50, 256 - height / 2, x + (Math.random() - 0.5) * 70, 256 - height);
      pen.stroke();
    }
  });

// The side of the latex: upright grooves.
const latexGrooves = () =>
  makeTexture(128, 9, 1, (pen) => {
    pen.fillStyle = "#efe5cb";
    pen.fillRect(0, 0, 128, 128);
    for (let x = 0; x < 128; x += 32) {
      const groove = pen.createLinearGradient(x + 8, 0, x + 22, 0);
      groove.addColorStop(0, "rgba(120,98,62,0)");
      groove.addColorStop(0.45, "rgba(120,98,62,.75)");
      groove.addColorStop(0.6, "rgba(255,252,240,.8)");
      groove.addColorStop(1, "rgba(255,252,240,0)");
      pen.fillStyle = groove;
      pen.fillRect(x + 8, 0, 14, 128);
    }
  });

// Cream latex with the small round holes of Talalay.
const latexHoles = () =>
  makeTexture(256, 5, 5, (pen) => {
    pen.fillStyle = "#efe5cb";
    pen.fillRect(0, 0, 256, 256);
    for (let row = 0; row <= 8; row++) {
      for (let column = 0; column <= 8; column++) {
        const x = column * 32 + (row % 2) * 16;
        const y = row * 32;
        const hole = pen.createRadialGradient(x, y, 2, x, y, 8);
        hole.addColorStop(0, "#6f5a38");
        hole.addColorStop(1, "rgba(168,145,106,0)");
        pen.fillStyle = hole;
        pen.fillRect(x - 8, y - 8, 16, 16);
      }
    }
  });

// ---------- Shapes ----------

function roundedShape(width: number, length: number, corner: number) {
  const x = width / 2;
  const y = length / 2;
  const shape = new THREE.Shape();
  shape.moveTo(-x + corner, -y);
  shape.absarc(x - corner, -y + corner, corner, -Math.PI / 2, 0, false);
  shape.absarc(x - corner, y - corner, corner, 0, Math.PI / 2, false);
  shape.absarc(-x + corner, y - corner, corner, Math.PI / 2, Math.PI, false);
  shape.absarc(-x + corner, -y + corner, corner, Math.PI, Math.PI * 1.5, false);
  shape.closePath();
  return shape;
}

function withShadow<T extends THREE.Mesh>(mesh: T) {
  mesh.castShadow = mesh.receiveShadow = true;
  return mesh;
}

// A solid block with rounded corners. Its underside is at y = 0.
// "material" can also be two: one for the top, one for the side.
function block(width: number, length: number, height: number, corner: number, material: THREE.Material | THREE.Material[]) {
  const bevel = 0.005;
  const geometry = new THREE.ExtrudeGeometry(roundedShape(width - bevel * 2, length - bevel * 2, corner), {
    depth: height - bevel * 2,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 3,
    curveSegments: 16,
  });
  geometry.rotateX(-Math.PI / 2);
  geometry.translate(0, bevel, 0);
  return withShadow(new THREE.Mesh(geometry, material));
}

// The fabric side of the cover: a wall that is hollow inside, so the core fits in it.
function wall(material: THREE.Material) {
  const shape = roundedShape(WIDTH, LENGTH, CORNER);
  shape.holes.push(roundedShape(WIDTH - COVER * 2, LENGTH - COVER * 2, CORNER - COVER));
  const geometry = new THREE.ExtrudeGeometry(shape, { depth: SIDE, bevelEnabled: false, curveSegments: 20 });
  geometry.rotateX(-Math.PI / 2);
  return withShadow(new THREE.Mesh(geometry, material));
}

// The thin round cord sewn along an edge.
function piping(width: number, length: number, corner: number, y: number, thickness: number, material: THREE.Material) {
  const points = roundedShape(width, length, corner)
    .getSpacedPoints(240)
    .map((point) => new THREE.Vector3(point.x, y, -point.y));
  points.pop(); // The last point is the first one again. Keeping both would make a spike.
  const curve = new THREE.CatmullRomCurve3(points, true);
  return withShadow(new THREE.Mesh(new THREE.TubeGeometry(curve, 480, thickness, 8, true), material));
}

// How high the quilted fabric is at one spot.
function quiltHeight(x: number, z: number, width: number, length: number, corner: number) {
  // How far this spot is from the nearest edge, following the round corners.
  const fromCornerX = Math.abs(x) - (width / 2 - corner);
  const fromCornerZ = Math.abs(z) - (length / 2 - corner);
  const outside = Math.hypot(Math.max(fromCornerX, 0), Math.max(fromCornerZ, 0));
  const edge = corner - outside - Math.min(Math.max(fromCornerX, fromCornerZ), 0);

  // Which square we are in, and where in that square (0 to 1).
  const innerX = width / 2 - BORDER;
  const innerZ = length / 2 - BORDER;
  const u = ((clamp(x, -innerX, innerX) + innerX) / (innerX * 2)) * COLUMNS;
  const v = ((clamp(z, -innerZ, innerZ) + innerZ) / (innerZ * 2)) * ROWS;
  const waveX = Math.abs(Math.sin(Math.PI * u));
  const waveZ = Math.abs(Math.sin(Math.PI * v));
  // Seams are deepest where they cross, like real stitching.
  const seam = 0.007 * (waveX + waveZ - waveX * waveZ);

  if (Math.abs(x) > innerX || Math.abs(z) > innerZ) {
    // The border: one long soft roll around the squares.
    const across = clamp(edge / BORDER);
    return 0.024 * Math.pow(Math.max(0, Math.sin(Math.PI * across)), 0.5) + seam * across * across;
  }
  return 0.034 * Math.pow(waveX * waveZ, 0.5) + seam;
}

// The quilted fabric: a fine grid of points, each pushed up to the right height.
function quilt(width: number, length: number, corner: number, puff: number, detail: number, material: THREE.Material) {
  const geometry = new THREE.PlaneGeometry(width, length, Math.round(detail * 0.8), detail);
  geometry.rotateX(-Math.PI / 2);
  const points = geometry.attributes.position;
  const shades = new Float32Array(points.count * 3);
  for (let i = 0; i < points.count; i++) {
    let x = points.getX(i);
    let z = points.getZ(i);
    // Bend the four sharp corners of the grid into round ones.
    const cornerX = Math.abs(x) - (width / 2 - corner);
    const cornerZ = Math.abs(z) - (length / 2 - corner);
    if (cornerX > 0 && cornerZ > 0) {
      x = Math.sign(x) * (width / 2 - corner + cornerX * Math.sqrt(1 - (cornerZ / corner) ** 2 / 2));
      z = Math.sign(z) * (length / 2 - corner + cornerZ * Math.sqrt(1 - (cornerX / corner) ** 2 / 2));
    }
    const height = quiltHeight(x, z, width, length, corner);
    points.setXYZ(i, x, puff * height, z);
    // Less light reaches the bottom of a seam, so the fabric gets darker there.
    const isInside = Math.abs(x) < width / 2 - BORDER * 0.6 && Math.abs(z) < length / 2 - BORDER * 0.6;
    shades.fill(isInside ? 1 - 0.6 * Math.exp(-height / 0.008) : 1, i * 3, i * 3 + 3);
  }
  geometry.setAttribute("color", new THREE.BufferAttribute(shades, 3));
  geometry.computeVertexNormals();
  return withShadow(new THREE.Mesh(geometry, material));
}

// A fluffy layer of wool or cotton: soft folds on top, a bulging lumpy side and a fuzzy edge.
function fluff(width: number, length: number, corner: number, seed: number, material: THREE.Material, hairMaterial: THREE.Material) {
  const outline = roundedShape(width, length, corner).getSpacedPoints(200);
  outline.pop();
  const count = outline.length;
  // The direction that points outwards, at every spot along the edge.
  const outwards = outline.map((_, i) => {
    const before = outline[(i + count - 1) % count];
    const after = outline[(i + 1) % count];
    return new THREE.Vector2(after.y - before.y, before.x - after.x).normalize();
  });
  const lump = (i: number) => Math.sin(i * 0.55 + seed) * 0.5 + Math.sin(i * 0.23 + seed * 2) * 0.5;
  const fold = (x: number, z: number) => 0.03 * Math.sqrt(Math.abs(Math.sin(x * 9 + Math.sin(z * 4 + seed) * 0.8 + seed))) + 0.004 * Math.sin(z * 21 + x * 8);

  const positions: number[] = [];
  const uvs: number[] = [];
  const colors: number[] = [];
  const triangles: number[] = [];
  const addRing = (place: (i: number) => [number, number, number], shade: (x: number, z: number) => number) => {
    for (let i = 0; i <= count; i++) {
      const [x, y, z] = place(i % count);
      positions.push(x, y, z);
      uvs.push(x + y * 0.7, z + y * 0.7);
      const light = shade(x, z);
      colors.push(light, light, light);
    }
  };
  // The side, from the bottom to the top.
  const sideRings = 7;
  const sidePoint = (i: number, angle: number, extra = 0): [number, number, number] => {
    const out = Math.cos(angle) * (0.02 + 0.008 * lump(i)) + extra * Math.cos(angle);
    const y = (FLUFF / 2) * (1 + Math.sin(angle)) + (angle > 0 ? 0.007 * lump(i + 9) * Math.sin(angle) : 0) + extra * Math.sin(angle);
    return [outline[i].x + outwards[i].x * out, y, -(outline[i].y + outwards[i].y * out)];
  };
  for (let ring = 0; ring < sideRings; ring++) {
    addRing((i) => sidePoint(i, -Math.PI / 2 + (Math.PI * ring) / (sideRings - 1)), () => 0.75 + (0.25 * ring) / (sideRings - 1));
  }
  // The top: rings that get smaller towards the middle.
  const topRings = 34;
  for (let ring = 1; ring <= topRings; ring++) {
    const size = 1 - ring / topRings;
    const soft = clamp(ring / 2);
    addRing((i) => {
      const x = outline[i].x * size;
      const z = -outline[i].y * size;
      return [x, FLUFF + 0.007 * lump(i + 9) * (1 - soft) + fold(x, z) * soft, z];
    }, (x, z) => 1 - soft * 0.3 * clamp(1 - fold(x, z) / 0.022)); // the folds are darker, like real shadows
  }
  for (let ring = 0; ring < sideRings + topRings - 1; ring++) {
    for (let i = 0; i < count; i++) {
      const a = ring * (count + 1) + i;
      const b = a + count + 1;
      triangles.push(a, a + 1, b, a + 1, b + 1, b);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  geometry.setIndex(triangles);
  geometry.computeVertexNormals();

  // The fuzz: three thin strips of hairs that stick out of the side.
  const hairPositions: number[] = [];
  const hairUvs: number[] = [];
  const hairTriangles: number[] = [];
  [-0.5, 0.35, 1.05].forEach((angle, strip) => {
    for (let i = 0; i <= count; i++) {
      hairPositions.push(...sidePoint(i % count, angle, -0.002), ...sidePoint(i % count, angle, 0.02));
      hairUvs.push(i / count + strip * 0.03, 0, i / count + strip * 0.03, 1);
      if (i === count) continue;
      const a = (strip * (count + 1) + i) * 2;
      hairTriangles.push(a, a + 2, a + 1, a + 2, a + 3, a + 1);
    }
  });
  const hairGeometry = new THREE.BufferGeometry();
  hairGeometry.setAttribute("position", new THREE.Float32BufferAttribute(hairPositions, 3));
  hairGeometry.setAttribute("uv", new THREE.Float32BufferAttribute(hairUvs, 2));
  hairGeometry.setIndex(hairTriangles);

  const layer = new THREE.Group();
  layer.add(new THREE.Mesh(geometry, material), new THREE.Mesh(hairGeometry, hairMaterial));
  return layer;
}

// ---------- The scene ----------

export function createTopperScene({
  canvas,
  section,
  onFrame,
}: {
  canvas: HTMLCanvasElement;
  section: HTMLElement;
  onFrame: (frame: TopperFrame) => void;
}) {
  const wantsLessMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Phones and simple computers get a lighter version: fewer points and fewer pixels.
  const isSimpleDevice = Math.min(screen.width, screen.height) < 768 || navigator.hardwareConcurrency <= 4;
  const detail = isSimpleDevice ? 150 : 220;
  let sharpness = Math.min(devicePixelRatio, isSimpleDevice ? 1.5 : 2);

  // This line fails when the browser can't show 3D. The section then shows a message.
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(sharpness);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false; // we ask for new shadows only when a layer moved
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  const environmentMaker = new THREE.PMREMGenerator(renderer);
  const environment = environmentMaker.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = environment.texture;
  environmentMaker.dispose();
  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 50);

  // Light: a low main light from the left makes the squares look deep, a cool one shines from behind.
  const mainLight = new THREE.DirectionalLight(0xfff8f0, 2.7);
  mainLight.position.set(-3.2, 3, 0.2);
  mainLight.castShadow = true;
  mainLight.shadow.mapSize.setScalar(isSimpleDevice ? 512 : 1024);
  Object.assign(mainLight.shadow.camera, { left: -2, right: 2, top: 2, bottom: -2, near: 0.5, far: 12 });
  mainLight.shadow.bias = -0.0004;
  mainLight.shadow.normalBias = 0.012;
  mainLight.shadow.radius = 8;
  const backLight = new THREE.DirectionalLight(0xd8e6ff, 0.8);
  backLight.position.set(2, 2.2, -3.5);
  // A soft light from the front, so the side facing the visitor isn't too dark.
  const frontLight = new THREE.DirectionalLight(0xffffff, 0.75);
  frontLight.position.set(4, 1, 3);
  scene.add(mainLight, backLight, frontLight);

  const floorShadow = new THREE.ShadowMaterial({ color: 0x0b111a });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), floorShadow);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  // Materials
  const fabric = (repeatX: number, repeatY: number) =>
    new THREE.MeshStandardMaterial({ color: 0xf9f7f4, roughness: 0.88, envMapIntensity: 0.46, bumpMap: knit(repeatX, repeatY), bumpScale: 0.5 });
  const sideFabric = fabric(18, 18);
  const topFabric = fabric(WIDTH * 18, LENGTH * 18);
  topFabric.vertexColors = true; // use the darker seams from quilt()
  const cord = new THREE.MeshStandardMaterial({ color: 0xf8f7f5, roughness: 0.6 });
  const latexTexture = latexHoles();
  latexTexture.colorSpace = THREE.SRGBColorSpace;
  const latex = new THREE.MeshStandardMaterial({ map: latexTexture, bumpMap: latexTexture, bumpScale: 1.5, roughness: 0.95, envMapIntensity: 0.5 });
  const grooveTexture = latexGrooves();
  grooveTexture.colorSpace = THREE.SRGBColorSpace;
  const latexSide = new THREE.MeshStandardMaterial({ map: grooveTexture, roughness: 0.95, envMapIntensity: 0.5 });
  const fibreTexture = fibres();
  fibreTexture.colorSpace = THREE.SRGBColorSpace;
  const hairTexture = hairs();
  const fluffy = (color: number) => new THREE.MeshStandardMaterial({ color, map: fibreTexture, vertexColors: true, bumpMap: fibreTexture, bumpScale: 4, roughness: 1, envMapIntensity: 0.5 });
  const fuzzy = (color: number) => new THREE.MeshBasicMaterial({ color, map: hairTexture, transparent: true, opacity: 0.7, depthWrite: false, side: THREE.DoubleSide });

  // The cover: quilted fabric with a side that reaches the floor. Closed, it hides everything else.
  const innerWidth = WIDTH - COVER * 2 - 0.006;
  const innerLength = LENGTH - COVER * 2 - 0.006;
  const innerCorner = CORNER - COVER;
  const cover = new THREE.Group();
  const coverQuilt = quilt(WIDTH - 0.004, LENGTH - 0.004, CORNER, 1, detail, topFabric);
  coverQuilt.castShadow = false; // the lining below casts the same shadow with far fewer points
  const lining = new THREE.Mesh(new THREE.ShapeGeometry(roundedShape(innerWidth, innerLength, innerCorner), 16), sideFabric);
  lining.rotation.x = Math.PI / 2;
  lining.position.y = -0.004;
  lining.castShadow = true;
  const coverSide = wall(sideFabric);
  const coverHem = piping(WIDTH, LENGTH, CORNER, 0.003, 0.003, cord);
  cover.add(coverSide, coverQuilt, lining, piping(WIDTH + 0.004, LENGTH + 0.004, CORNER, 0, 0.0048, cord), coverHem);

  // The insides, as in the real topper: wool, latex and cotton.
  const fluffWidth = innerWidth - 0.05;
  const fluffLength = innerLength - 0.05;
  const wool = fluff(fluffWidth, fluffLength, innerCorner, 1, fluffy(0xfffaf0), fuzzy(0xdcd8cf));
  const cotton = fluff(fluffWidth, fluffLength, innerCorner, 4, fluffy(0xeee6d8), fuzzy(0xcdc7ba));
  const core = new THREE.Group();
  core.add(block(innerWidth, innerLength, CORE, innerCorner, [latex, latexSide]));

  const base = new THREE.Group();
  base.add(block(innerWidth, innerLength, BASE, innerCorner, sideFabric), piping(innerWidth, innerLength, innerCorner, BASE - 0.003, 0.004, cord));

  // The sensor: only a stylised tube with a mint light. It shows no real hardware.
  const sensor = new THREE.Group();
  const tube = withShadow(
    new THREE.Mesh(
      new THREE.CapsuleGeometry(0.02, 0.6, 8, 24),
      new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.25, transparent: true, opacity: 0.5 }),
    ),
  );
  tube.rotation.z = Math.PI / 2;
  const glowMaterial = new THREE.MeshBasicMaterial({ color: 0x8ff0d0, toneMapped: false, transparent: true });
  const glowLine = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.46, 12), glowMaterial);
  glowLine.rotation.z = Math.PI / 2;
  glowLine.position.x = -0.04;
  const plastic = new THREE.MeshStandardMaterial({ color: 0xf6f4ef, roughness: 0.4 });
  const cap = withShadow(new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.06, 24), plastic));
  cap.rotation.z = Math.PI / 2;
  cap.position.x = 0.32;
  const cablePoints = [[0.34, 0], [0.45, 0.012], [0.56, 0.02], [0.66, 0.05]].map(([x, z]) => new THREE.Vector3(x, 0, z));
  const cable = withShadow(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(cablePoints), 40, 0.006, 8), plastic));
  const haloTexture = makeTexture(128, 1, 1, (pen) => {
    const glow = pen.createRadialGradient(64, 64, 0, 64, 64, 64);
    glow.addColorStop(0, "rgba(110,225,190,.9)");
    glow.addColorStop(1, "rgba(110,225,190,0)");
    pen.fillStyle = glow;
    pen.fillRect(0, 0, 128, 128);
  });
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloTexture, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
  halo.scale.set(0.9, 0.28, 1);
  halo.position.x = -0.04;
  const mintLight = new THREE.PointLight(0x5fd6b0, 0, 0.9, 2);
  sensor.add(tube, glowLine, cap, cable, halo, mintLight);
  sensor.position.set(0.1, 0, 0.48); // across the bed, where the chest lies (the head end faces us)

  // No shadows on the insides: the lifted cover would draw a hard dark line across them.
  for (const layer of [wool, core, cotton, base]) {
    layer.traverse((part) => {
      part.receiveShadow = false;
    });
  }

  const layers: Record<LayerKey, THREE.Group> = { cover, wool, sensor, core, cotton, base };
  scene.add(base, cotton, core, sensor, wool, cover);

  // Invisible simple boxes around the layers. Checking these for the mouse is much
  // faster than checking all the thousands of points of the quilting.
  const hitBoxes = (Object.keys(layers) as LayerKey[]).map((key) => {
    const [width, height, length, y] = {
      cover: [WIDTH, 0.07, LENGTH, -0.01],
      wool: [WIDTH, FLUFF, LENGTH, FLUFF / 2],
      sensor: [0.8, 0.09, 0.12, 0],
      core: [WIDTH, CORE, LENGTH, CORE / 2],
      cotton: [WIDTH, FLUFF, LENGTH, FLUFF / 2],
      base: [WIDTH, 0.03, LENGTH, 0.015],
    }[key];
    const box = new THREE.Mesh(new THREE.BoxGeometry(width, height, length));
    box.visible = false;
    box.position.y = y;
    box.name = key;
    layers[key].add(box);
    return box;
  });

  // The spot on each layer that its label points to.
  const anchors: Record<LayerKey, THREE.Vector3> = {
    cover: new THREE.Vector3(WIDTH / 2, -0.02, 0.2),
    wool: new THREE.Vector3(-WIDTH / 2 + 0.2, FLUFF / 2, LENGTH / 2 - 0.02),
    sensor: new THREE.Vector3(0.32, 0, 0),
    core: new THREE.Vector3(-WIDTH / 2 + 0.2, CORE / 2, LENGTH / 2 - COVER),
    cotton: new THREE.Vector3(WIDTH / 2 - 0.02, FLUFF / 2, 0.5),
    base: new THREE.Vector3(-WIDTH / 2 + 0.2, 0.01, LENGTH / 2 - COVER),
  };

  // ---------- Dragging and hovering ----------

  let drag: { x: number; y: number; turn: number; tilt: number; isMouse: boolean } | null = null;
  let turn = 0;
  let tilt = 0;
  let releasedAt = 0;
  let mouse: THREE.Vector2 | null = null;
  let needsDrawing = true; // something changed that the scroll position doesn't tell us
  const raycaster = new THREE.Raycaster();

  const onPointerDown = (event: PointerEvent) => {
    drag = { x: event.clientX, y: event.clientY, turn, tilt, isMouse: event.pointerType === "mouse" };
    canvas.setPointerCapture(event.pointerId);
  };
  const onPointerMove = (event: PointerEvent) => {
    if (drag) {
      turn = drag.turn - (event.clientX - drag.x) * 0.006;
      // Only a mouse can tilt. On a phone, moving up and down has to scroll the page.
      if (drag.isMouse) tilt = clamp(drag.tilt - (event.clientY - drag.y) * 0.004, -0.45, 0.2);
    } else if (event.pointerType === "mouse") {
      const box = canvas.getBoundingClientRect();
      mouse = new THREE.Vector2(((event.clientX - box.left) / box.width) * 2 - 1, 1 - ((event.clientY - box.top) / box.height) * 2);
    }
    needsDrawing = true;
  };
  const endDrag = () => {
    if (drag) releasedAt = performance.now();
    drag = null;
  };
  const onPointerLeave = () => {
    mouse = null;
    needsDrawing = true;
  };
  canvas.addEventListener("pointerdown", onPointerDown);
  canvas.addEventListener("pointermove", onPointerMove);
  canvas.addEventListener("pointerup", endDrag);
  canvas.addEventListener("pointercancel", endDrag);
  canvas.addEventListener("pointerleave", onPointerLeave);

  // ---------- Drawing ----------

  let width = 1;
  let height = 1;
  const resize = () => {
    width = canvas.clientWidth || 1;
    height = canvas.clientHeight || 1;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    needsDrawing = true;
  };
  const sizeWatcher = new ResizeObserver(resize);
  sizeWatcher.observe(canvas);
  resize();

  let open = 0;
  let drawnOpen = -1;
  let lastTime = 0;
  let lastDrawn = 0;
  let slowFrames = 0;
  const target = new THREE.Vector3();
  const spot = new THREE.Vector3();

  const draw = (time: number) => {
    // How far we have scrolled through the section, 0 to 1. The last screen doesn't
    // count: there the next section is already sliding over this one.
    const box = section.getBoundingClientRect();
    const progress = clamp(-box.top / (box.height - innerHeight * 2));
    // It opens, stays open for a while, and closes again before the next section comes.
    const goal = ease(clamp((progress - 0.06) / 0.34)) * (1 - ease(clamp((progress - 0.62) / 0.32)));
    open += (goal - open) * (wantsLessMotion ? 1 : 0.14);
    if (Math.abs(goal - open) < 0.0005) open = goal;

    // After a drag, wait a moment and turn back.
    if (!drag && performance.now() - releasedAt > 1400) {
      turn = Math.abs(turn) < 0.001 ? 0 : turn * 0.95;
      tilt = Math.abs(tilt) < 0.001 ? 0 : tilt * 0.95;
    }

    // Nothing changed? Then don't draw, so a resting page costs almost no power.
    // Only the slow glow of the sensor needs a new picture, and 12 times a second is enough.
    const isMoving = open !== drawnOpen || turn !== 0 || tilt !== 0;
    const isGlowDue = open > 0.4 && !wantsLessMotion && time - lastDrawn > 80;
    const frameTime = time - lastTime;
    lastTime = time;
    if (!isMoving && !isGlowDue && !needsDrawing) return;

    // Too slow for this device? Then draw fewer pixels.
    slowFrames = isMoving && frameTime > 24 && frameTime < 250 ? slowFrames + 1 : Math.max(0, slowFrames - 1);
    if (slowFrames > 12 && sharpness > 0.8) {
      slowFrames = 0;
      sharpness *= 0.8;
      renderer.setPixelRatio(sharpness);
    }
    if (open !== drawnOpen) renderer.shadowMap.needsUpdate = true;
    drawnOpen = open;
    lastDrawn = time;
    needsDrawing = false;

    // The base stays, the other layers lift.
    cover.position.y = SIDE + 1.1 * open;
    wool.position.y = 0.084 + 0.72 * open;
    sensor.position.y = 0.06 + 0.48 * open;
    core.position.y = 0.022 + 0.37 * open;
    cotton.position.y = BASE + 0.14 * open;
    // Inside the closed topper the wool and cotton are pressed flat. Free, they puff up.
    for (const layer of [wool, cotton]) layer.scale.set(0.95 + 0.05 * open, 0.15 + 0.85 * open, 0.95 + 0.05 * open);
    // The side of the cover gets shorter as it lifts, so it looks like fabric and not like a block.
    const sideHeight = 1 - 0.6 * open;
    coverSide.scale.y = sideHeight;
    coverSide.position.y = coverHem.position.y = -SIDE * sideHeight;

    floorShadow.opacity = 0.5 - 0.25 * open;

    // The sensor starts to glow as it rises, then "breathes" slowly.
    const breath = wantsLessMotion ? 1 : 0.8 + 0.2 * Math.sin(time / 900);
    const glow = clamp((open - 0.35) / 0.4) * breath;
    glowMaterial.opacity = 0.3 + 0.7 * glow;
    halo.material.opacity = 0.4 * glow;
    mintLight.intensity = 0.16 * glow;

    // The camera: from above a corner, like the product photo. It sinks while the layers open.
    const isPortrait = width < height;
    const isLow = !isPortrait && height < 500; // a phone held sideways: the navbar takes a lot of room
    const distance = isLow ? 7.2 : isPortrait ? Math.max(6.4, 5.9 / camera.aspect) : Math.max(5.7, 8.4 / camera.aspect) + 0.2 * open;
    const around = 0.8 + turn - 0.36 * open;
    const down = 1.08 + 0.17 * open + tilt;
    target.set(0, (isPortrait ? 0.1 : 0.24) + (isPortrait ? 0.1 : 0.34) * open + (isLow ? 0.14 : 0) - (isPortrait && height < 720 ? 0.2 * open : 0), 0); // on small phones it moves up, to make room for the labels
    camera.position.set(
      target.x + distance * Math.sin(down) * Math.sin(around),
      target.y + distance * Math.cos(down),
      target.z + distance * Math.sin(down) * Math.cos(around),
    );
    camera.lookAt(target);
    renderer.render(scene, camera);

    let hovered: LayerKey | null = null;
    if (mouse && !drag && open > 0.5) {
      raycaster.setFromCamera(mouse, camera);
      hovered = (raycaster.intersectObjects(hitBoxes, false)[0]?.object.name as LayerKey | undefined) ?? null;
    }

    // Turn the 3D spots into positions on the screen.
    const points = {} as TopperFrame["points"];
    for (const key of Object.keys(anchors) as LayerKey[]) {
      layers[key].localToWorld(spot.copy(anchors[key]));
      // Look from the camera to the spot. Is another layer in the way?
      const distanceToSpot = spot.distanceTo(camera.position);
      raycaster.set(camera.position, spot.clone().sub(camera.position).normalize());
      const isCovered = raycaster.intersectObjects(hitBoxes, false).some((hit) => hit.object.name !== key && hit.distance < distanceToSpot - 0.05);
      spot.project(camera);
      points[key] = { x: ((spot.x + 1) / 2) * width, y: ((1 - spot.y) / 2) * height, isCovered };
    }
    onFrame({ open, hovered, isDragging: drag !== null, width, height, points });
  };

  // Only draw while the section is on the screen. That saves battery.
  const screenWatcher = new IntersectionObserver(([entry]) => {
    renderer.setAnimationLoop(entry.isIntersecting ? draw : null);
  });
  // Prepare everything now, while the section is still off the screen. Otherwise it would stutter on arrival.
  draw(0);
  needsDrawing = true;
  screenWatcher.observe(section);

  // Clean up when the visitor leaves the page.
  return () => {
    renderer.setAnimationLoop(null);
    screenWatcher.disconnect();
    sizeWatcher.disconnect();
    canvas.removeEventListener("pointerdown", onPointerDown);
    canvas.removeEventListener("pointermove", onPointerMove);
    canvas.removeEventListener("pointerup", endDrag);
    canvas.removeEventListener("pointercancel", endDrag);
    canvas.removeEventListener("pointerleave", onPointerLeave);
    scene.traverse((object) => {
      if (!(object instanceof THREE.Mesh)) return;
      object.geometry.dispose();
      for (const material of [object.material].flat()) {
        material.map?.dispose();
        material.bumpMap?.dispose();
        material.dispose();
      }
    });
    haloTexture.dispose();
    environment.dispose();
    renderer.dispose();
  };
}
