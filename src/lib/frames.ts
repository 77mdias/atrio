// Filme da seção "Como funciona": sequência de quadros WebP que avança com a rolagem.
// Os quadros saem de assets-src/blender/film.py + film-encode.sh; as contagens abaixo têm de bater com o script.

export type FilmSet = {
  count: number;
  dir: string;
  /** Ponto do quadro que fica à vista quando a tela corta a imagem (0 a 1, x e y). */
  focus: readonly [number, number];
};

export const FILM = {
  wide: { count: 180, dir: "/frames/como-funciona/w", focus: [0.63, 0.5] },
  tall: { count: 120, dir: "/frames/como-funciona/t", focus: [0.5, 0.3] },
} as const satisfies Record<string, FilmSet>;

/** Tela estreita ou em pé: usa os quadros em retrato e o texto embaixo. O site.css repete esta consulta. */
export const FILM_TALL_QUERY = "(max-width: 899px), (max-aspect-ratio: 1/1)";

// Os quadros ficam uma semana no cache do navegador (worker/index.ts). Renderizou o filme de novo: suba este número,
// senão quem já visitou mistura quadros velhos e novos.
const FILM_VERSION = 5;

export const frameUrl = (set: FilmSet, n: number) => `${set.dir}/${String(n).padStart(3, "0")}.webp?v=${FILM_VERSION}`;

export function frameForProgress(progress: number, count: number): number {
  const p = Math.min(1, Math.max(0, progress));
  return Math.round(p * (count - 1)) + 1;
}

/** Quadro ainda não baixado não pode piscar em branco: usa o vizinho já pronto. */
export function nearestLoaded(requested: number, loaded: ReadonlySet<number>): number {
  let best = 1;
  let bestDist = Infinity;
  for (const n of loaded) {
    const d = Math.abs(n - requested);
    if (d < bestDist || (d === bestDist && n < best)) {
      best = n;
      bestDist = d;
    }
  }
  return best;
}

/** Ordem de download: passadas cada vez mais finas, para qualquer ponto da rolagem ter um vizinho cedo. */
export function loadOrder(count: number): number[] {
  const order = [1, count]; // as duas pontas primeiro: o fim da seção não fica esperando a última passada
  const seen = new Set(order);
  for (let step = 32; step >= 1; step /= 2) {
    for (let n = 1; n <= count; n += step) {
      if (!seen.has(n)) {
        seen.add(n);
        order.push(n);
      }
    }
  }
  return order;
}
