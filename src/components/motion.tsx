"use client";

import { useEffect } from "react";
import { FILM, FILM_TALL_QUERY } from "@/lib/frames";
import { createFilm } from "./film";

// Todo o movimento da página que depende de rolagem ou ponteiro. O HTML do servidor já está completo e legível:
// aqui só se acrescenta. Com prefers-reduced-motion nada disto roda (sem rolagem suave, sem pin, sem scrub).
// GSAP, ScrollTrigger, SplitText e Lenis entram por import() para não pesar no carregamento inicial.
export function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    // Avisa o vigia do <head> (layout.tsx) que o movimento subiu e o texto escondido vai aparecer.
    const up = () => ((window as unknown as { __atrioMotion?: boolean }).__atrioMotion = true);

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      up();
      root.classList.add("motion-off");
      return;
    }

    let dead = false;
    let cleanup = () => {};
    const off = new AbortController(); // ouvintes soltos (replay, load) saem juntos na limpeza

    const steps = document.querySelector<HTMLElement>(".steps");
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;

    (async () => {
      const [{ gsap }, { ScrollTrigger }, { SplitText }, { default: Lenis }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
        import("gsap/SplitText"),
        import("lenis"),
      ]);
      if (dead) return;
      up();
      gsap.registerPlugin(ScrollTrigger, SplitText);
      ScrollTrigger.config({ ignoreMobileResize: true }); // barra de endereço do celular não refaz o pin

      // Rolagem suave (só roda e trackpad; no toque a rolagem é a nativa) em sincronia com o ScrollTrigger.
      const lenis = new Lenis({ anchors: true });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      const mm = gsap.matchMedia();
      const ctx = gsap.context(() => {
        // Títulos: palavra por palavra, subindo de dentro da linha. Nos títulos o SplitText guarda o texto inteiro
        // em aria-label; em parágrafo aria-label não é permitido, então as palavras ficam legíveis como estão.
        gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
          SplitText.create(el, {
            aria: /^H[1-6]$/.test(el.tagName) ? "auto" : "none",
            type: "lines,words",
            mask: "lines",
            autoSplit: true,
            onSplit(self) {
              el.classList.add("is-split");
              return gsap.from(self.words, {
                yPercent: 115,
                duration: 1,
                ease: "power4.out",
                stagger: 0.04,
                scrollTrigger: { trigger: el, start: "top 88%", once: true },
              });
            },
          });
        });

        // Entradas em grupo: o que aparece junto entra em sequência.
        const reveals = gsap.utils.toArray<HTMLElement>("[data-reveal]");
        gsap.set(reveals, { y: 32 });
        ScrollTrigger.batch(reveals, {
          start: "top 90%",
          once: true,
          onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 1, ease: "power3.out", stagger: 0.09, overwrite: true }),
        });

        // Imagens: deslizam dentro da moldura enquanto a página rola (entrada e saída).
        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          const amount = Number(el.dataset.parallax) || 8;
          gsap.fromTo(
            el,
            { yPercent: -amount },
            { yPercent: amount, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } },
          );
        });

        // Hero: o texto sobe e apaga enquanto a seção sai.
        gsap.to(".hero-copy", {
          yPercent: -18,
          opacity: 0,
          ease: "none",
          scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom 35%", scrub: true },
        });

        // Nav: some ao descer, volta ao subir.
        const nav = document.querySelector<HTMLElement>(".nav");
        ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate(self) {
            nav?.classList.toggle("is-hidden", self.direction === 1 && self.scroll() > 320);
            nav?.classList.toggle("is-scrolled", self.scroll() > 40);
          },
        });

        // Conversa demonstrativa: as mensagens chegam uma a uma e a ficha do lead se preenche junto.
        const chat = document.querySelector<HTMLElement>(".demo");
        if (chat) {
          const msgs = gsap.utils.toArray<HTMLElement>(".chat-msg", chat);
          const fields = gsap.utils.toArray<HTMLElement>("[data-at]", chat);
          const tl = gsap.timeline({ paused: true });
          gsap.set(msgs, { autoAlpha: 0, y: 14 });
          gsap.set(fields, { autoAlpha: 0.22 });
          msgs.forEach((msg, i) => {
            const sofia = msg.classList.contains("is-sofia");
            if (sofia) {
              tl.call(() => msg.classList.add("is-typing"));
              tl.to(msg, { autoAlpha: 1, y: 0, duration: 0.3, ease: "power2.out" });
              tl.call(() => msg.classList.remove("is-typing"), undefined, "+=0.65");
            } else {
              tl.to(msg, { autoAlpha: 1, y: 0, duration: 0.35, ease: "power2.out" }, "+=0.5");
            }
            const filled = fields.filter((f) => Number(f.dataset.at) === i);
            if (filled.length) tl.to(filled, { autoAlpha: 1, duration: 0.5, stagger: 0.12 }, "<");
            tl.to({}, { duration: 0.45 });
          });
          ScrollTrigger.create({ trigger: chat.querySelector(".chat"), start: "top 70%", once: true, onEnter: () => tl.play() });
          chat.querySelector("[data-chat-replay]")?.addEventListener(
            "click",
            () => {
              msgs.forEach((m) => m.classList.remove("is-typing"));
              tl.restart();
            },
            { signal: off.signal },
          );
        }

        // Cartões em camadas que acompanham o ponteiro (só com mouse).
        mm.add("(hover: hover) and (pointer: fine)", () => {
          const offs: Array<() => void> = [];
          gsap.utils.toArray<HTMLElement>("[data-tilt]").forEach((area) => {
            const layers = gsap.utils.toArray<HTMLElement>("[data-depth]", area).map((layer) => ({
              depth: Number(layer.dataset.depth),
              x: gsap.quickTo(layer, "x", { duration: 0.9, ease: "power3.out" }),
              y: gsap.quickTo(layer, "y", { duration: 0.9, ease: "power3.out" }),
            }));
            const move = (e: PointerEvent) => {
              const r = area.getBoundingClientRect();
              const nx = (e.clientX - r.left) / r.width - 0.5;
              const ny = (e.clientY - r.top) / r.height - 0.5;
              for (const l of layers) {
                l.x(nx * l.depth);
                l.y(ny * l.depth);
              }
            };
            const leave = () => layers.forEach((l) => (l.x(0), l.y(0)));
            area.addEventListener("pointermove", move);
            area.addEventListener("pointerleave", leave);
            offs.push(() => (area.removeEventListener("pointermove", move), area.removeEventListener("pointerleave", leave)));
          });
          return () => offs.forEach((off) => off());
        });

        // Como funciona: a seção prende e a rolagem passa o filme quadro a quadro, com o passo do texto acompanhando.
        // Com economia de dados o filme não baixa: fica a lista com uma imagem por passo, como sem JavaScript.
        mm.add({ tall: FILM_TALL_QUERY, any: "all" }, (context) => {
          const canvas = steps?.querySelector<HTMLCanvasElement>(".steps-film");
          if (!steps || !canvas || saveData) return;
          const stage = steps.querySelector<HTMLElement>(".steps-stage")!;
          const items = [...steps.querySelectorAll<HTMLElement>(".step")];
          let current = -1;
          const activate = (i: number) => {
            if (i === current) return;
            current = i;
            items.forEach((item, k) => item.classList.toggle("is-active", k === i));
          };
          // Quem já está abaixo da seção (link para #faq, recarga) não pode ver a página pular quando ela cresce.
          const before = steps.offsetHeight;
          const below = steps.getBoundingClientRect().bottom < 0;
          steps.classList.add("is-film");
          activate(0);
          const film = createFilm(canvas, context.conditions!.tall ? FILM.tall : FILM.wide);
          const io = new IntersectionObserver(
            ([entry]) => {
              if (!entry.isIntersecting) return;
              io.disconnect();
              film.preload();
            },
            { rootMargin: "150% 0px" },
          );
          io.observe(steps);
          const st = ScrollTrigger.create({
            trigger: stage,
            start: "top top",
            end: () => `+=${innerHeight * 4}`,
            pin: true,
            scrub: true,
            invalidateOnRefresh: true,
            refreshPriority: 1, // criado por último, mas mede antes: quem está abaixo desconta o espaço do pin
            onUpdate(self) {
              film.seek(self.progress);
              activate(Math.min(items.length - 1, Math.floor(self.progress * items.length)));
              steps.style.setProperty("--film", self.progress.toFixed(4));
            },
          });
          if (below) scrollBy(0, steps.offsetHeight - before);
          return () => {
            st.kill();
            io.disconnect();
            film.destroy();
            steps.classList.remove("is-film");
            steps.style.removeProperty("--film");
            items.forEach((item) => item.classList.remove("is-active"));
          };
        });
      });

      // Fontes e imagens mudam a altura da página: medir de novo.
      document.fonts.ready.then(() => !dead && ScrollTrigger.refresh());
      addEventListener("load", () => ScrollTrigger.refresh(), { once: true, signal: off.signal });
      root.classList.add("motion-on");

      cleanup = () => {
        ctx.revert();
        mm.revert();
        gsap.ticker.remove(tick);
        lenis.destroy();
        root.classList.remove("motion-on");
      };
      if (dead) cleanup();
    })().catch(() => root.classList.remove("js")); // pacote que não baixou: a página fica como sem JavaScript

    return () => {
      dead = true;
      off.abort();
      cleanup();
    };
  }, []);

  return null;
}
