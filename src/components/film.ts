import { type FilmSet, frameForProgress, frameUrl, loadOrder, nearestLoaded } from "@/lib/frames";

/** Desenha num <canvas> o quadro do filme que corresponde ao ponto da rolagem. */
export function createFilm(canvas: HTMLCanvasElement, set: FilmSet) {
  const ctx = canvas.getContext("2d");
  const images = new Map<number, HTMLImageElement>();
  const loaded = new Set<number>();
  let wanted = 1;
  let shown = 0;
  let started = false;
  let dead = false;

  const paint = () => {
    if (!ctx || !loaded.size) return;
    const n = loaded.has(wanted) ? wanted : nearestLoaded(wanted, loaded);
    if (n === shown) return;
    const img = images.get(n)!;
    // Preenche a tela inteira (cover) mantendo o assunto à vista quando sobra imagem para cortar.
    const scale = Math.max(canvas.width / img.naturalWidth, canvas.height / img.naturalHeight);
    const w = img.naturalWidth * scale;
    const h = img.naturalHeight * scale;
    ctx.drawImage(img, (canvas.width - w) * set.focus[0], (canvas.height - h) * set.focus[1], w, h);
    shown = n;
  };

  const resize = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const w = Math.round(canvas.clientWidth * dpr);
    const h = Math.round(canvas.clientHeight * dpr);
    if (!w || !h || (w === canvas.width && h === canvas.height)) return;
    canvas.width = w;
    canvas.height = h;
    shown = 0;
    paint();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);

  const load = (n: number) =>
    new Promise<void>((done) => {
      const img = new Image();
      img.decoding = "async";
      img.src = frameUrl(set, n);
      // decode() entrega o quadro já decodificado: o drawImage não trava a rolagem.
      img
        .decode()
        .then(() => {
          if (dead) return;
          images.set(n, img);
          loaded.add(n);
          paint();
        })
        .catch(() => {}) // quadro que falhou: o vizinho cobre
        .finally(done);
    });

  return {
    /** Baixa os quadros, seis por vez, do mais espaçado ao mais fino. */
    async preload() {
      if (started) return;
      started = true;
      const queue = loadOrder(set.count);
      const worker = async () => {
        while (queue.length && !dead) await load(queue.shift()!);
      };
      await Promise.all(Array.from({ length: 6 }, worker));
    },
    seek(progress: number) {
      wanted = frameForProgress(progress, set.count);
      paint();
    },
    destroy() {
      dead = true;
      ro.disconnect();
      images.clear();
      loaded.clear();
      ctx?.clearRect(0, 0, canvas.width, canvas.height);
    },
  };
}
