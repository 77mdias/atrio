"use client";

import { useEffect, useRef, useState } from "react";
import { isSoftwareRenderer, pickSceneMode, type SceneMode } from "@/lib/scene-mode";
import type { SceneVariant } from "./three-scene";

// No celular a moldura é mais alta que 16:9 e a imagem cobre (cover): ela ocupa perto de 190vw, não 100vw.
// Declarar isso entrega o arquivo maior (nítido) e mantém o poster, e não o vídeo que vem depois, como LCP.
const SIZES = "(max-width: 900px) 190vw, 62vw";

// Moldura da cena 3D. No HTML do servidor só existe o poster (o primeiro quadro do render do Blender).
// Quando a seção chega perto da tela, o aparelho decide: fica no poster, toca o vídeo ou carrega o Three.js.
export function Scene({ variant, media, alt, priority = false }: { variant: SceneVariant; media: string; alt: string; priority?: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [mode, setMode] = useState<SceneMode>("poster");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = box.current!;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
        const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
        const saveData = nav.connection?.saveData === true;
        // Quem fica no poster nem chega a abrir um contexto WebGL de teste.
        const gl = reducedMotion || saveData ? null : document.createElement("canvas").getContext("webgl");
        const info = gl?.getExtension("WEBGL_debug_renderer_info");
        const webgl = !!gl && !isSoftwareRenderer(String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER)));
        gl?.getExtension("WEBGL_lose_context")?.loseContext();
        setMode(
          pickSceneMode({
            reducedMotion,
            saveData,
            webgl,
            coarsePointer: matchMedia("(pointer: coarse)").matches,
            memoryGb: nav.deviceMemory,
            cores: nav.hardwareConcurrency,
          }),
        );
      },
      { rootMargin: "300px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (mode !== "webgl") return;
    let dispose: (() => void) | undefined;
    let dead = false;
    import("./three-scene")
      .then((m) => m.mountScene(canvas.current!, variant, () => setMode("video")))
      .then((d) => {
        if (dead) return d();
        dispose = d;
        setReady(true);
      })
      .catch(() => setMode("video")); // modelo que não carregou ou WebGL que falhou: fica o vídeo
    return () => {
      dead = true;
      setReady(false);
      dispose?.();
    };
  }, [mode, variant]);

  return (
    <div ref={box} className="scene" data-mode={mode} data-ready={ready}>
      <picture>
        <source type="image/avif" srcSet={`/media/${media}-960.avif 960w, /media/${media}-1920.avif 1920w`} sizes={SIZES} />
        <source type="image/webp" srcSet={`/media/${media}-960.webp 960w, /media/${media}-1920.webp 1920w`} sizes={SIZES} />
        <img
          className="scene-poster"
          src={`/media/${media}-960.webp`}
          alt={alt}
          width={1920}
          height={1080}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
        />
      </picture>
      {mode === "video" && (
        <video className="scene-video" autoPlay muted loop playsInline aria-hidden="true" onPlaying={() => setReady(true)}>
          <source src={`/media/${media}-720.webm`} type="video/webm" media="(max-width: 900px)" />
          <source src={`/media/${media}-720.mp4`} type="video/mp4" media="(max-width: 900px)" />
          <source src={`/media/${media}-1080.webm`} type="video/webm" />
          <source src={`/media/${media}-1080.mp4`} type="video/mp4" />
        </video>
      )}
      {mode === "webgl" && <canvas ref={canvas} className="scene-canvas" aria-hidden="true" />}
    </div>
  );
}
