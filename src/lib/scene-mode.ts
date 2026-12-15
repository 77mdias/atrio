// Decide o que mostrar no lugar da cena 3D, do mais leve ao mais pesado:
//   "poster": imagem parada (movimento reduzido ou economia de dados)
//   "video":  loop renderizado no Blender (sem WebGL, ou celular fraco)
//   "webgl":  cena Three.js interativa
export type SceneMode = "poster" | "video" | "webgl";

export type SceneEnv = {
  reducedMotion: boolean;
  saveData: boolean;
  webgl: boolean;
  coarsePointer: boolean;
  memoryGb?: number; // navigator.deviceMemory (só Chromium)
  cores?: number; // navigator.hardwareConcurrency
};

export function pickSceneMode(env: SceneEnv): SceneMode {
  if (env.reducedMotion || env.saveData) return "poster";
  if (!env.webgl) return "video";
  const weak = (env.memoryGb !== undefined && env.memoryGb <= 4) || (env.cores !== undefined && env.cores <= 4);
  return env.coarsePointer && weak ? "video" : "webgl";
}

/** WebGL desenhado pela CPU (sem placa de vídeo): trava a página, então conta como "sem WebGL". */
export function isSoftwareRenderer(renderer: string): boolean {
  return /swiftshader|llvmpipe|software|basic render/i.test(renderer);
}
