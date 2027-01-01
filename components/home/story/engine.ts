/*
 * Scroll story of the landing page: a day of light on the cup (#hero), the label
 * (#label) and the spoon in the yogurt (#spoon). Plain DOM code, started by
 * StoryEngine and stopped by the function it returns. Sizes come from the sticky
 * stage, not the window, so phone address bars don't make the picture jump.
 */
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

type SceneId = "hero" | "label" | "spoon";
type Point = readonly [number, number];

/** Where the "continue" button stops in each scene. */
const STOPS: Record<SceneId, readonly number[]> = {
  hero: [0.2, 0.5, 0.72, 0.95, 1],
  label: [0.3, 0.56, 1],
  spoon: [0.56, 1],
};

const DAY_FRAMES = 37; // one every half hour, 05:00 to 23:00
const TURN_FRAMES = 72; // one every 5 degrees
const pad = (n: number) => String(n).padStart(2, "0");

export function startStory(): (() => void) | undefined {
  const section = (id: SceneId) => document.getElementById(id);
  const hero = section("hero");
  const label = section("label");
  const spoonScene = section("spoon");
  if (!hero || !label || !spoonScene) return;

  const scenes: Record<SceneId, HTMLElement> = { hero, label, spoon: spoonScene };
  const part = <T extends HTMLElement>(root: HTMLElement, name: string) =>
    root.querySelector<T>(`[data-part="${name}"]`)!;
  const track = (id: SceneId) => part(scenes[id], "track");
  const stage = part(hero, "stage");

  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const stop = new AbortController();
  const on = { signal: stop.signal };
  let alive = true;
  let W = 0;
  let H = 0;

  const progress = (id: SceneId) => {
    if (calm) return id === "hero" ? 0.05 : 1;
    const r = track(id).getBoundingClientRect();
    return clamp(-r.top / (r.height - H));
  };
  const near = (id: SceneId, margin = 0) => {
    const r = scenes[id].getBoundingClientRect();
    return r.top < H * (1 + margin) && r.bottom > -H * margin;
  };
  const load = (src: string) => {
    const image = new Image();
    image.onload = () => tick();
    image.src = `/story/${src}`;
    return image;
  };
  const ready = (image?: HTMLImageElement): image is HTMLImageElement =>
    Boolean(image?.complete && image.naturalWidth);

  /** Fades each text in and out at its place in the scroll. */
  function captions(id: SceneId, p: number) {
    for (const el of scenes[id].querySelectorAll<HTMLElement>("[data-from]")) {
      const from = Number(el.dataset.from);
      const to = Number(el.dataset.to);
      const o = smooth(from, from + 0.035, p) * (1 - smooth(to, to + 0.035, p));
      el.style.opacity = String(o);
      // The text stays readable for screen readers; only its button leaves the tab order.
      el.toggleAttribute("data-off", o < 0.02);
    }
    part(scenes[id], "next").hidden = calm || p > (id === "spoon" ? 0.3 : 0.985);
  }

  /* ---- A day of light ------------------------------------------------------ */
  const day = part<HTMLCanvasElement>(hero, "day");
  const dayCtx = day.getContext("2d")!;
  const clock = part(hero, "clock");
  const narrow = stage.clientWidth / stage.clientHeight < 0.62;
  const dayFrames: HTMLImageElement[] = [];
  const loadDay = (to: number) => {
    for (let i = dayFrames.length; i < to; i++)
      dayFrames.push(load(`${narrow ? "day-phone" : "day"}/${pad(i)}.webp`));
  };
  const hours: [number, number][] = [
    [0, calm ? 6.2 : 5],
    [0.14, 6.2],
    [0.32, 7.5],
    [0.5, 12.5],
    [0.64, 16],
    [0.76, 19.5],
    [0.87, 23],
    [1, 23],
  ];
  const hourAt = (p: number) => {
    let i = 0;
    while (i < hours.length - 2 && hours[i + 1]![0] < p) i++;
    const [p0, h0] = hours[i]!;
    const [p1, h1] = hours[i + 1]!;
    return mix(h0, h1, clamp((p - p0) / (p1 - p0)));
  };

  function drawDay(p: number) {
    captions("hero", p);
    const time = hourAt(p);
    const at = (time - 5) * 2;
    const i = Math.floor(at);
    const minutes = Math.floor((time * 60) / 5) * 5;
    clock.textContent = `${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`;

    // The scene is 1440 x 1000 units; phones get only its middle 640.
    const { width: w, height: h } = day;
    const wide = W > 860;
    const k = Math.max(w / 1440, h / 1000) * (wide ? 1.3 : 1);
    const x = wide ? clamp(w * 0.6 - 720 * k, w - 1440 * k, 0) : (w - 1440 * k) / 2;
    const y = wide ? clamp(h * 0.62 - 610 * k, h - 1000 * k, 0) : (h - 1000 * k) * 0.86;
    const draw = (frame: HTMLImageElement | undefined, alpha: number) => {
      if (!ready(frame)) return;
      dayCtx.globalAlpha = alpha;
      if (narrow) dayCtx.drawImage(frame, x + 400 * k, y, 640 * k, 1000 * k);
      else dayCtx.drawImage(frame, x, y, 1440 * k, 1000 * k);
    };
    draw(dayFrames[Math.min(DAY_FRAMES - 1, i)], 1);
    if (at - i > 0.01) draw(dayFrames[Math.min(DAY_FRAMES - 1, i + 1)], at - i);
    dayCtx.globalAlpha = 1;
    const night = smooth(21, 23, time) * 0.42;
    if (night > 0) {
      dayCtx.fillStyle = `rgba(4,8,20,${night})`;
      dayCtx.fillRect(0, 0, w, h);
    }
  }

  const nowButton = part(hero, "now");
  const nowTime = part(hero, "now-time");
  const tbilisiHour = () => {
    const text = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Tbilisi",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    }).format(new Date());
    nowTime.textContent = text;
    const [h, m] = text.split(":");
    return Number(h) + Number(m) / 60;
  };
  tbilisiHour();
  const minuteTimer = setInterval(tbilisiHour, 20_000);
  nowButton.addEventListener(
    "click",
    () => {
      const time = clamp(tbilisiHour(), 5, 23);
      let p = 0;
      while (p < 1 && hourAt(p) < time) p += 0.002;
      jump("hero", p);
    },
    on,
  );

  /* ---- The label ------------------------------------------------------------ */
  const turn = part(label, "turn");
  const turnCanvas = part<HTMLCanvasElement>(label, "turn-canvas");
  const turnCtx = turnCanvas.getContext("2d")!;
  const back = part(label, "back");
  const dim = part(label, "dim");
  const turnFrames: HTMLImageElement[] = [];
  const loadTurn = () => {
    // Scrolling turns the cup from the back (270 degrees) to the front: those frames first.
    for (let n = 0; n < TURN_FRAMES; n++) {
      const i = (54 + n) % TURN_FRAMES;
      turnFrames[i] ??= load(`turn/${pad(i)}.webp`);
    }
  };
  let drag = 0;

  function drawLabel(p: number) {
    captions("label", p);
    const wide = W > 860;
    const box = wide ? Math.min(H, W * 0.64, 860) : Math.min(W * 1.12, H * 0.8);
    const close = smooth(0.12, 0.22, p) * (1 - smooth(0.66, 0.76, p));
    const lower = smooth(0.4, 0.49, p);
    const spin = smooth(0.68, 0.88, p);
    const scale = mix(1, wide ? 1.95 : 1.62, close);
    const focusY = mix(0, mix(0.09, -0.13, lower), close);
    const x = mix(wide ? W * 0.19 : 0, 0, close);
    const y = mix(wide ? H * 0.08 : H * 0.12, -H * 0.07, close);
    turn.style.cssText = `width:${box}px;height:${box}px;margin:${-box / 2}px 0 0 ${-box / 2}px;transform:translate(${x}px,${y + focusY * box * scale}px) scale(${scale})`;

    const yaw = (((270 + 90 * spin + drag) % 360) + 360) % 360;
    const frame = turnFrames[Math.round(yaw / 5) % TURN_FRAMES];
    if (ready(frame)) {
      turnCtx.clearRect(0, 0, 720, 720);
      turnCtx.drawImage(frame, 0, 0, 720, 720);
    }
    const sharp = Math.abs(drag) < 1 && spin < 0.01;
    back.style.opacity = sharp ? "1" : "0";
    turnCanvas.style.opacity = sharp ? "0" : "1";

    const size = box * scale;
    dim.style.opacity = String(close);
    dim.style.background = `linear-gradient(0deg,#0a0e20f5 20%,#0a0e2000 46%),radial-gradient(${size * 0.27}px ${size * mix(0.075, 0.125, lower)}px at 50% ${H * 0.43}px,transparent 70%,#0a0e20f7 112%)`;
  }

  turn.addEventListener(
    "pointerdown",
    (e) => {
      const p = progress("label");
      if (!calm && p > 0.12 && p < 0.86) return;
      turn.setPointerCapture(e.pointerId);
      const startX = e.clientX;
      const startDrag = drag;
      turn.onpointermove = (move) => {
        drag = startDrag + (move.clientX - startX) * 0.55;
        tick();
      };
      turn.onpointerup = turn.onpointercancel = () => (turn.onpointermove = null);
    },
    on,
  );

  /* ---- The spoon: a height field drawn with light in WebGL ------------------- */
  const N = 640;
  const yogurt = part<HTMLCanvasElement>(spoonScene, "yogurt");
  const cup = part(spoonScene, "cup");
  const lid = part(spoonScene, "lid");
  const spoon = part(spoonScene, "spoon");
  let field: Float32Array | undefined;
  let gl: WebGL2RenderingContext | null = null;
  let dirty: [number, number, number, number] | null = null;
  let sag = 0;
  let repaint = true;

  const hash = (x: number, y: number) => {
    const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
    return s - Math.floor(s);
  };
  const noise = (x: number, y: number) => {
    const i = Math.floor(x);
    const j = Math.floor(y);
    const f = x - i;
    const g = y - j;
    const u = f * f * (3 - 2 * f);
    const v = g * g * (3 - 2 * g);
    return mix(mix(hash(i, j), hash(i + 1, j), u), mix(hash(i, j + 1), hash(i + 1, j + 1), u), v);
  };

  function freshField() {
    const h = new Float32Array(N * N);
    for (let j = 0; j < N; j++)
      for (let i = 0; i < N; i++) {
        const x = i / N - 0.5;
        const y = j / N - 0.5;
        const r = Math.hypot(x, y);
        const swirl = Math.sin(Math.atan2(y, x) - r * 17 + 1);
        h[j * N + i] =
          0.01 * swirl * smooth(0.02, 0.14, r) * (1 - smooth(0.4, 0.5, r)) +
          0.012 * (noise(i / 90, j / 90) - 0.5) +
          0.0028 * (noise(i / 26, j / 26) - 0.5);
      }
    repaint = true;
    return h;
  }

  /** Presses one short piece of spoon track into the field and raises its edges. */
  function press(h: Float32Array, [x0, y0]: Point, [x1, y1]: Point, first: boolean) {
    const w = 0.064;
    const dx = x1 - x0;
    const dy = y1 - y0;
    const length = Math.hypot(dx, dy);
    if (length < 0.0015) return false;
    const ux = dx / length;
    const uy = dy / length;
    const reach = w * 2.1;
    const i0 = Math.max(0, Math.trunc((Math.min(x0, x1) - reach) * N));
    const i1 = Math.min(N - 1, Math.trunc((Math.max(x0, x1) + reach) * N));
    const j0 = Math.max(0, Math.trunc((Math.min(y0, y1) - reach) * N));
    const j1 = Math.min(N - 1, Math.trunc((Math.max(y0, y1) + reach) * N));
    for (let j = j0; j <= j1; j++)
      for (let i = i0; i <= i1; i++) {
        const px = i / N - x0;
        const py = j / N - y0;
        const along = px * ux + py * uy;
        const across = px * uy - py * ux;
        if (along < 0 && !first) continue;
        const past = along > length ? along - length : along < 0 ? -along : 0;
        const d = Math.hypot(past, across);
        const k = j * N + i;
        const now = h[k]!;
        if (d < w) {
          const n = d / w;
          const grain = 0.003 * (noise(across * 210 + 40, along * 1.2 + 7) - 0.5) * (1 - n);
          h[k] = Math.min(now, -0.038 * (1 - n ** 2.4) + grain);
        } else {
          const n = (d - w) / (w * 0.55);
          const ridge = Math.exp(-((n - 0.42) ** 2) * 5.5);
          const height = 0.02 * (0.65 + 0.7 * noise(i / 34, j / 34)) * ridge;
          if (now < height) h[k] = now + (height - now) * ridge * smooth(0, 0.35, n);
        }
      }
    dirty = dirty
      ? [
          Math.min(dirty[0], i0),
          Math.max(dirty[1], i1),
          Math.min(dirty[2], j0),
          Math.max(dirty[3], j1),
        ]
      : [i0, i1, j0, j1];
    sag = 14;
    repaint = true;
    return true;
  }

  function stroke(from: Point, to: Point, first: boolean) {
    if (!field) return false;
    const length = Math.hypot(to[0] - from[0], to[1] - from[1]);
    const n = Math.min(36, Math.ceil(length / 0.012));
    if (n <= 1) return press(field, from, to, first);
    const point = (t: number): Point => [mix(from[0], to[0], t), mix(from[1], to[1], t)];
    for (let i = 0; i < n; i++) press(field, point(i / n), point((i + 1) / n), first && i === 0);
    return true;
  }

  /** The yogurt sags softly for a moment after each stroke and then stays. */
  function settle(h: Float32Array) {
    if (!dirty || sag <= 0) return;
    sag--;
    const [i0, i1, j0, j1] = dirty;
    for (let j = Math.max(1, j0); j < Math.min(N - 1, j1); j++)
      for (let i = Math.max(1, i0); i < Math.min(N - 1, i1); i++) {
        const k = j * N + i;
        const mean = (h[k - 1]! + h[k + 1]! + h[k - N]! + h[k + N]!) * 0.25;
        h[k]! += 0.16 * (mean - h[k]!);
      }
    repaint = true;
    if (!sag) dirty = null;
  }

  function startYogurt() {
    field = freshField();
    gl = yogurt.getContext("webgl2", { antialias: false, preserveDrawingBuffer: true });
    if (!gl) return;
    const program = gl.createProgram();
    for (const [type, source] of [
      [gl.VERTEX_SHADER, VERTEX],
      [gl.FRAGMENT_SHADER, FRAGMENT.replaceAll("SIZE", `${N}.`)],
    ] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl = null; // the CSS background of the canvas stays visible
      return;
    }
    gl.useProgram(program);
    gl.bindVertexArray(gl.createVertexArray());
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  }

  function paint(h: Float32Array) {
    if (!gl || !repaint) return;
    repaint = false;
    gl.viewport(0, 0, yogurt.width, yogurt.height);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.R16F, N, N, 0, gl.RED, gl.FLOAT, h);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  const placeSpoon = ([x, y]: Point) => {
    spoon.style.left = `${7.4 + x * 85.2 - 16.5}%`;
    spoon.style.top = `${7.4 + y * 85.2 - 14.85}%`;
    spoon.style.opacity = "1";
  };
  const demoPath = (t: number): Point => {
    const s = Math.min(1, W / H);
    const phone = W < 760;
    return [
      (phone ? 0.47 : 0.5) + (t - 0.5) * mix(0.34, 0.6, s * s) * (phone ? 0.62 : 1),
      W < H ? 0.55 + 0.045 * Math.sin(t * 4.4 + 0.4) : 0.53 + 0.075 * Math.sin(t * 6.6 + 0.5),
    ];
  };

  // The first stroke draws itself, so the visitor sees what the spoon does.
  let demo: {
    start: number;
    last: number;
    time: number;
    eased: number;
    at: Point;
    first: boolean;
  } | null = null;
  let demoDone = false;
  function runDemo(now: number) {
    if (!demo || now < demo.start) return;
    demo.time += Math.min(600, now - (demo.last || now));
    demo.last = now;
    const t = clamp(demo.time / 2300);
    const eased = t * t * (3 - 2 * t);
    const steps = Math.max(1, Math.ceil((eased - demo.eased) / 0.014));
    for (let i = 1; i <= steps; i++) {
      const next = demoPath(mix(demo.eased, eased, i / steps));
      if (stroke(demo.at, next, demo.first)) {
        demo.at = next;
        demo.first = false;
      }
    }
    demo.eased = eased;
    placeSpoon(demoPath(eased));
    if (t >= 1) demo = null;
  }

  let last: Point | null = null;
  let first = true;
  const pointAt = (e: PointerEvent): Point => {
    const r = yogurt.getBoundingClientRect();
    return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height];
  };
  const release = () => {
    last = null;
    spoon.style.opacity = "0";
  };
  yogurt.addEventListener(
    "pointermove",
    (e) => {
      if (progress("spoon") > 0.45) return;
      demo = null;
      const at = pointAt(e);
      if (!last) {
        last = at;
        first = true;
      } else if ((e.pointerType === "mouse" || e.buttons) && stroke(last, at, first)) {
        last = at;
        first = false;
      }
      placeSpoon(at);
    },
    on,
  );
  yogurt.addEventListener(
    "pointerdown",
    (e) => {
      if (progress("spoon") > 0.45) return;
      demo = null;
      last = pointAt(e);
      first = true;
      placeSpoon(last);
    },
    on,
  );
  yogurt.addEventListener("pointerleave", release, on);
  yogurt.addEventListener("pointercancel", release, on);

  function drawSpoon(p: number) {
    captions("spoon", p);
    const wide = W > 860;
    const size = Math.min(W * 0.86, H * (wide ? 0.5 : 0.6));
    const full = (Math.hypot(W, H) * 1.14) / (size * 0.852);
    const out = smooth(0.18, 0.48, p);
    const scale = Math.exp(mix(Math.log(full), 0, out));
    const y = mix(-H * 0.06, H * (wide ? 0.12 : 0.03), out);
    cup.style.cssText = `width:${size}px;height:${size}px;margin:${-size / 2}px 0 0 ${-size / 2}px;transform:translateY(${y}px) scale(${scale})`;

    const on = smooth(0.66, 0.84, p);
    const off = 1 - on;
    lid.style.opacity = on > 0 ? "1" : "0";
    lid.style.transform = `translate(${((off * W * 0.9) / size) * 100}%,${off * -22}%) rotate(${off * 38}deg) scale(${mix(1.14, 1, on)})`;
    lid.style.filter = `drop-shadow(0 0 ${34 * on}px #ffce7059) drop-shadow(${-26 * off}px ${44 * off + 6}px ${26 * off + 8}px #0009)`;
    spoon.style.visibility = p > 0.4 ? "hidden" : "";

    if (!demoDone && !calm && scenes.spoon.getBoundingClientRect().top < H * 0.35) {
      demoDone = true;
      const at = demoPath(0);
      demo = { start: performance.now() + 500, last: 0, time: 0, eased: 0, at, first: true };
      placeSpoon(at);
    }
  }

  /* ---- Scrolling -------------------------------------------------------------- */
  function jump(id: SceneId, p: number) {
    const t = track(id);
    const top = t.getBoundingClientRect().top + scrollY + p * (t.offsetHeight - H);
    scrollTo({ top, behavior: calm ? "instant" : "smooth" });
  }
  for (const id of ["hero", "label", "spoon"] as const)
    part(scenes[id], "next").addEventListener(
      "click",
      () => {
        const p = progress(id);
        jump(id, STOPS[id].find((s) => s > p + 0.02) ?? 1);
      },
      on,
    );

  function layout() {
    W = stage.clientWidth;
    H = stage.clientHeight;
    const ratio = Math.min(devicePixelRatio || 1, 2);
    const w = Math.round(W * ratio);
    const h = Math.round(H * ratio);
    // Setting a canvas size clears it, so only do it on a real change.
    if (day.width !== w || day.height !== h) {
      day.width = w;
      day.height = h;
    }
    tick();
  }

  let queued = false;
  function tick() {
    if (queued || !alive) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      if (!alive) return;
      if (near("hero")) drawDay(progress("hero"));
      if (near("label", 1.5)) loadTurn();
      if (near("label")) drawLabel(progress("label"));
      if (near("spoon", 1) && !field) startYogurt();
      if (near("spoon")) {
        drawSpoon(progress("spoon"));
        startLoop();
      }
      // Lets styles/story.css keep the site header clear while a scene is under it.
      const root = document.documentElement;
      const end = spoonScene!.getBoundingClientRect();
      if (end.bottom < 60) delete root.dataset.story;
      else root.dataset.story = end.top < 40 && progress("spoon") < 0.3 ? "cream" : "navy";
    });
  }

  let looping = false;
  function startLoop() {
    if (looping) return;
    looping = true;
    const frame = (now: number) => {
      if (!alive || !near("spoon") || !field) {
        looping = false;
        return;
      }
      runDemo(now);
      settle(field);
      paint(field);
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }

  addEventListener(
    "scroll",
    () => {
      if (drag) {
        drag *= 0.85; // the cup turns back by itself as the visitor scrolls on
        if (Math.abs(drag) < 2) drag = 0;
      }
      tick();
    },
    { passive: true, signal: stop.signal },
  );
  addEventListener("resize", layout, on);

  loadDay(5);
  const loadRest = () => alive && loadDay(DAY_FRAMES);
  if (document.readyState === "complete") loadRest();
  else addEventListener("load", loadRest, { once: true, signal: stop.signal });
  layout();

  // Dawn: the light comes up by itself when the page opens.
  if (!calm) {
    const start = performance.now();
    const dawn = () => {
      if (!alive) return;
      const t = clamp((performance.now() - start - 500) / 3200);
      hours[0]![1] = 5 + 0.95 * t * t * (3 - 2 * t);
      tick();
      if (t < 1) requestAnimationFrame(dawn);
    };
    dawn();
  }

  return () => {
    alive = false;
    stop.abort();
    clearInterval(minuteTimer);
    delete document.documentElement.dataset.story;
  };
}

const VERTEX = `#version 300 es
out vec2 u;
void main() {
  vec2 p = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2.;
  u = vec2(p.x, 1. - p.y);
  gl_Position = vec4(p * 2. - 1., 0, 1);
}`;

const FRAGMENT = `#version 300 es
precision highp float;
in vec2 u;
out vec4 o;
uniform sampler2D t;
float H(vec2 p) { return texture(t, p).r; }
void main() {
  float e = 1.6 / SIZE;
  float c = H(u);
  vec3 n = normalize(vec3(H(u - vec2(e, 0)) - H(u + vec2(e, 0)),
                          H(u - vec2(0, e)) - H(u + vec2(0, e)), 2. * e * 1.15));
  vec3 l = normalize(vec3(-.62, -.50, .52));
  float sh = 0.;
  for (int i = 1; i <= 18; i++) {
    float s = float(i) * .0062;
    sh = max(sh, (H(u + l.xy * s) - c - l.z * s * .80) / (s * .55 + .004));
  }
  sh = 1. - .62 * smoothstep(0., 1., sh);
  float a = 0.;
  for (int i = 0; i < 12; i++) {
    float k = float(i) * 2.399;
    a += H(u + vec2(cos(k), sin(k)) * (.008 + .0035 * float(i))) - c;
  }
  a = clamp(1. - a / 12. * 13., .55, 1.08);
  float w = mix(.44, 1., clamp(dot(n, l), 0., 1.)) * mix(.80, 1., sh);
  vec3 col = mix(vec3(.76, .64, .50), vec3(1., .975, .93), clamp(w * a * 1.18, 0., 1.));
  float s = max(dot(n, normalize(l + vec3(0, 0, 1))), 0.);
  col += vec3(1., .96, .88) * (pow(s, 60.) * .07 + pow(s, 10.) * .05) * sh;
  col *= 1. - .26 * smoothstep(.80, 1., length(u - .5) * 2.);
  o = vec4(pow(min(col, 1.), vec3(1.04)), 1);
}`;
