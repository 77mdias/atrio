// Cena Three.js da maquete. Carregada só por import() dinâmico (scene.tsx), quando a seção entra na tela.
// Mesma composição da cena do Blender (assets-src/blender/build.py): o poster e o vídeo são o mesmo desenho.
import {
  AmbientLight,
  CanvasTexture,
  DirectionalLight,
  Group,
  Box3,
  type Material,
  Mesh,
  MeshBasicMaterial,
  NeutralToneMapping,
  type Object3D,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  Scene,
  type Texture,
  Vector3,
  WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

export type SceneVariant = "hero" | "key";

type Item = {
  model: string;
  size: number; // maior dimensão, em metros
  pos: [number, number, number]; // x, altura, profundidade (para a câmera = +z)
  rot: number; // giro de repouso, em graus
  ground?: boolean;
  bob: number; // amplitude do flutuar
  sway: number; // amplitude do giro, em graus
  phase: number;
};

const LAYOUT: Record<SceneVariant, { items: Item[]; fit: [number, number]; look: [number, number, number]; cam: [number, number, number] }> = {
  hero: {
    fit: [6.2, 4.4],
    look: [0.05, 1.35, 0],
    cam: [0, 2.3, 10.5],
    items: [
      { model: "house", size: 2.3, pos: [0.35, 0, -0.3], rot: -58, ground: true, bob: 0, sway: 3, phase: 0 },
      { model: "key", size: 1.2, pos: [-1.55, 1.0, 1.3], rot: 16, bob: 0.07, sway: 9, phase: 1.2 },
      { model: "phone", size: 1.25, pos: [2.0, 0.95, 1.1], rot: -22, bob: 0.06, sway: 7, phase: 2.1 },
      { model: "calendar", size: 1.0, pos: [-1.45, 2.45, -0.6], rot: 20, bob: 0.05, sway: 6, phase: 3.4 },
    ],
  },
  key: {
    fit: [2.9, 2.9],
    look: [0, 1.15, 0],
    cam: [0, 1.35, 9],
    items: [{ model: "key", size: 2.2, pos: [0, 1.15, 0], rot: 8, bob: 0.05, sway: 14, phase: 0 }],
  },
};

const DEG = Math.PI / 180;

function shadowTexture(): Texture {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, "rgba(26,29,27,0.34)");
  grad.addColorStop(0.55, "rgba(26,29,27,0.10)");
  grad.addColorStop(1, "rgba(26,29,27,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  return new CanvasTexture(c);
}

export async function mountScene(
  canvas: HTMLCanvasElement,
  variant: SceneVariant,
  onContextLost: () => void,
): Promise<() => void> {
  const layout = LAYOUT[variant];
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.toneMapping = NeutralToneMapping;
  renderer.toneMappingExposure = 0.92;

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const envMap = pmrem.fromScene(room, 0.04).texture;
  scene.environment = envMap;
  scene.environmentIntensity = 0.7;
  scene.add(new AmbientLight(0xfff6e8, 0.15));
  const sun = new DirectionalLight(0xfff1dd, 1.5);
  sun.position.set(-3.5, 6.5, 4);
  scene.add(sun);

  const camera = new PerspectiveCamera(30, 1, 0.1, 60);
  const look = new Vector3(...layout.look);
  const stage = new Group();
  scene.add(stage);

  const shadowTex = shadowTexture();
  const shadowGeo = new PlaneGeometry(1, 1);
  const shadowMat = new MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false });

  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  const box = new Box3();
  const dims = new Vector3();
  const center = new Vector3();
  const parts = await Promise.all(
    layout.items.map(async (item) => {
      const gltf = await loader.loadAsync(`/models/${item.model}.glb`);
      const model = gltf.scene;
      box.setFromObject(model).getSize(dims);
      box.getCenter(center);
      const scale = item.size / Math.max(dims.x, dims.y, dims.z);
      model.position.copy(center).multiplyScalar(-scale);
      model.scale.setScalar(scale);
      const holder = new Group();
      holder.add(model);
      const baseY = item.pos[1] + (item.ground ? (dims.y * scale) / 2 : 0);
      holder.position.set(item.pos[0], baseY, item.pos[2]);
      holder.rotation.y = item.rot * DEG;
      stage.add(holder);

      const shadow = new Mesh(shadowGeo, shadowMat);
      shadow.rotation.x = -Math.PI / 2;
      const spread = item.ground ? 1.5 : 0.9;
      shadow.scale.set(dims.x * scale * spread + 0.4, dims.z * scale * spread + 0.4, 1);
      shadow.position.set(item.pos[0], 0.005, item.pos[2]);
      stage.add(shadow);
      return { item, holder, baseY };
    }),
  ).catch((error) => {
    // Modelo que não baixou: solta o contexto antes de devolver o erro (a moldura cai para o vídeo).
    pmrem.dispose();
    renderer.dispose();
    throw error;
  });

  // Ponteiro: alvo em [-1, 1]; a câmera e o palco seguem com interpolação (lerp), sem pular.
  const pointer = { x: 0, y: 0 };
  const eased = { x: 0, y: 0 };
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const onPointer = (e: PointerEvent) => {
    pointer.x = (e.clientX / innerWidth) * 2 - 1;
    pointer.y = (e.clientY / innerHeight) * 2 - 1;
  };
  const onLeave = () => {
    pointer.x = pointer.y = 0;
  };
  if (fine) {
    addEventListener("pointermove", onPointer, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    addEventListener("blur", onLeave);
  }

  const resize = () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Enquadra o conjunto inteiro (largura × altura de layout.fit) em qualquer proporção do contêiner.
    const half = Math.max(layout.fit[1] / 2, layout.fit[0] / 2 / camera.aspect);
    camera.fov = (2 * Math.atan(half / layout.cam[2])) / DEG;
    camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  resize();

  let raf = 0;
  let visible = true;
  const t0 = performance.now();
  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    const t = (now - t0) / 1000;
    eased.x += (pointer.x - eased.x) * 0.055;
    eased.y += (pointer.y - eased.y) * 0.055;

    // Rolagem: o conjunto gira e afunda um pouco enquanto a seção sai da tela.
    const rect = canvas.getBoundingClientRect();
    const out = Math.min(1, Math.max(0, -rect.top / Math.max(1, rect.height)));

    camera.position.set(
      layout.cam[0] + eased.x * 0.9 + Math.sin(t * 0.35) * 0.12,
      layout.cam[1] - eased.y * 0.45 + Math.cos(t * 0.28) * 0.06,
      layout.cam[2],
    );
    camera.lookAt(look);
    stage.rotation.y = eased.x * 0.16 + out * 0.5;
    stage.rotation.x = eased.y * 0.05;
    stage.position.y = -out * 0.6;

    for (const p of parts) {
      const w = t * 0.8 + p.item.phase;
      p.holder.position.y = p.baseY + Math.sin(w) * p.item.bob;
      p.holder.rotation.y = p.item.rot * DEG + Math.sin(w * 0.7) * p.item.sway * DEG - eased.x * 0.1;
      if (!p.item.ground) p.holder.rotation.z = Math.sin(w * 1.3) * 0.04;
    }
    renderer.render(scene, camera);
  };
  const start = () => {
    if (!raf && visible && !document.hidden) raf = requestAnimationFrame(frame);
  };
  const stop = () => {
    cancelAnimationFrame(raf);
    raf = 0;
  };
  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) start();
    else stop();
  });
  io.observe(canvas);
  const onVisibility = () => (document.hidden ? stop() : start());
  document.addEventListener("visibilitychange", onVisibility);
  const onLost = (e: Event) => {
    e.preventDefault();
    stop();
    onContextLost();
  };
  canvas.addEventListener("webglcontextlost", onLost);

  renderer.render(scene, camera); // primeiro quadro já pronto antes de o canvas aparecer
  start();

  return () => {
    stop();
    io.disconnect();
    ro.disconnect();
    document.removeEventListener("visibilitychange", onVisibility);
    canvas.removeEventListener("webglcontextlost", onLost);
    if (fine) {
      removeEventListener("pointermove", onPointer);
      document.removeEventListener("pointerleave", onLeave);
      removeEventListener("blur", onLeave);
    }
    scene.traverse((o: Object3D) => {
      const mesh = o as Mesh;
      if (!mesh.isMesh) return;
      mesh.geometry.dispose();
      for (const m of (Array.isArray(mesh.material) ? mesh.material : [mesh.material]) as Material[]) {
        for (const value of Object.values(m)) (value as Texture | null)?.isTexture && (value as Texture).dispose();
        m.dispose();
      }
    });
    shadowTex.dispose();
    envMap.dispose();
    room.dispose();
    pmrem.dispose();
    renderer.dispose();
  };
}
