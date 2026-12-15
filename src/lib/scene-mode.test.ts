import assert from "node:assert/strict";
import { test } from "node:test";
import { isSoftwareRenderer, pickSceneMode, type SceneEnv } from "./scene-mode.ts";

const desktop: SceneEnv = { reducedMotion: false, saveData: false, webgl: true, coarsePointer: false, memoryGb: 8, cores: 8 };

test("desktop com WebGL recebe a cena 3D", () => {
  assert.equal(pickSceneMode(desktop), "webgl");
});

test("movimento reduzido ou economia de dados ficam na imagem parada", () => {
  assert.equal(pickSceneMode({ ...desktop, reducedMotion: true }), "poster");
  assert.equal(pickSceneMode({ ...desktop, saveData: true }), "poster");
});

test("sem WebGL cai no vídeo", () => {
  assert.equal(pickSceneMode({ ...desktop, webgl: false }), "video");
});

test("celular fraco cai no vídeo; celular forte e desktop fraco ficam no 3D", () => {
  assert.equal(pickSceneMode({ ...desktop, coarsePointer: true, memoryGb: 4 }), "video");
  assert.equal(pickSceneMode({ ...desktop, coarsePointer: true, cores: 4 }), "video");
  assert.equal(pickSceneMode({ ...desktop, coarsePointer: true }), "webgl");
  assert.equal(pickSceneMode({ ...desktop, cores: 4 }), "webgl");
  // Safari não informa a memória: decide só pelos núcleos
  assert.equal(pickSceneMode({ ...desktop, coarsePointer: true, memoryGb: undefined, cores: 6 }), "webgl");
});

test("WebGL por software é reconhecido pelo nome do renderizador", () => {
  assert.equal(isSoftwareRenderer("ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (LLVM 10.0.0)), SwiftShader driver)"), true);
  assert.equal(isSoftwareRenderer("llvmpipe (LLVM 19.1, 256 bits)"), true);
  assert.equal(isSoftwareRenderer("ANGLE (Apple, ANGLE Metal Renderer: Apple M2, Unspecified Version)"), false);
  assert.equal(isSoftwareRenderer("Adreno (TM) 740"), false);
});
