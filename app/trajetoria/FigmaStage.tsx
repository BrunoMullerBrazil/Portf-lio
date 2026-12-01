"use client";

/*
 * Trajetória — the Figma frame rebuilt as live layers.
 *
 * Every layer of the frame is its own element, absolutely placed in Figma px
 * scaled to the stage width (1 Figma px = 100cqw / 1279). Images are the
 * layer exports; texts are real HTML so they can be read, copied and indexed.
 *
 * Each element animates its own entrance when it scrolls into view. Elements
 * that enter together are staggered top-to-bottom. Without JS, or with
 * reduced motion, everything is simply visible.
 */

import { useEffect, useRef } from "react";
import { withBasePath } from "@/lib/basePath";
import { STAGE, FRAME_W, FRAME_H, type StageItem, type TextItem } from "./stage";
import styles from "./stage.module.css";

// Font CSS variables are set by page.tsx (next/font in ./fonts.ts).
const FONT = {
  poppins: "var(--font-traj-poppins), sans-serif",
  syne: "var(--font-traj-syne), monospace",
  montserrat: "var(--font-traj-montserrat), sans-serif",
};

const IMG_DIR = "/assets/trajetoria/figma/";
const u = (n: number) => `calc(${n} * var(--u))`;

function box(it: StageItem): React.CSSProperties {
  const s: React.CSSProperties = { left: u(it.x), top: u(it.y), width: u(it.w) };
  if (it.kind !== "text") s.height = u(it.h);
  if (it.blend) s.mixBlendMode = it.blend as React.CSSProperties["mixBlendMode"];
  if (it.kind === "text" && it.rot) s.transform = `rotate(${it.rot}deg)`;
  if (it.z) s.zIndex = it.z;
  return s;
}

function textStyle(t: TextItem): React.CSSProperties {
  return {
    fontFamily: FONT[t.font],
    fontWeight: t.weight,
    fontSize: u(t.size),
    lineHeight: t.lh,
    letterSpacing: `${t.ls}em`,
    color: t.color,
    textAlign: t.align,
    opacity: t.opacity,
    textShadow: t.shadow ? `0 ${u(4)} ${u(14)} rgba(0,0,0,.22)` : undefined,
  };
}

function Content({ it }: { it: StageItem }) {
  if (it.kind === "img") {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={withBasePath(IMG_DIR + it.src)}
        alt=""
        width={it.w}
        height={it.h}
        loading={it.y < 2600 ? "eager" : "lazy"}
        decoding="async"
        draggable={false}
      />
    );
  }
  if (it.kind === "rect") return <div className={styles.fill} style={{ background: it.color }} />;
  const Tag = it.tag ?? "p";
  if (it.items) {
    return (
      <ul className={styles.list} style={textStyle(it)}>
        {it.items.map(([line, y]) => (
          <li key={line} style={{ top: u(y - it.y) }}>
            {line}
          </li>
        ))}
      </ul>
    );
  }
  if (it.html) return <Tag className={styles.text} style={textStyle(it)} dangerouslySetInnerHTML={{ __html: it.html }} />;
  return (
    <Tag className={styles.text} style={textStyle(it)}>
      {it.text}
    </Tag>
  );
}

/*
 * Motion tirado do filme da trajetória:
 *  - o boneco (camada 32) cai junto com o scroll, preso a ~28% da tela, com
 *    atraso de mola, girando com a velocidade e balançando de lado, até sumir
 *    entre as nuvens da seção da câmera (camadas 33/34, que ficam por cima);
 *  - as nuvens fazem parallax em sentidos opostos;
 *  - textos marcados como "type" são digitados letra a letra (cada letra já
 *    ocupa o seu lugar, então o layout não mexe); na checklist, o ✓ de cada
 *    linha estoura quando a linha termina.
 * Só transform/opacity: a posição de cada camada continua a do Figma.
 */
const FALL = { i: 32, from: 446, to: 3150, pin: 0.28 };
const DRIFT: Record<number, number> = { 6: 70, 33: -110, 34: 120 }; // Figma px de deslize por tela rolada
const CHECKS = [48, 49, 50, 51]; // ✓ das linhas da checklist (camada 53)

function prepareTyping(stage: HTMLElement) {
  stage.querySelectorAll<HTMLElement>('[data-anim="type"]').forEach((host) => {
    const targets = Array.from(host.querySelectorAll<HTMLElement>("li"));
    const blocks = targets.length ? targets : Array.from(host.querySelectorAll<HTMLElement>("p, h1"));
    blocks.forEach((b) => {
      const text = b.textContent || "";
      b.setAttribute("aria-label", text);
      b.textContent = "";
      for (const ch of Array.from(text)) {
        const sp = document.createElement("span");
        sp.textContent = ch;
        sp.className = styles.ch;
        sp.setAttribute("aria-hidden", "true");
        b.appendChild(sp);
      }
    });
  });
}

function typeOut(host: HTMLElement, delay: number) {
  const lines = Array.from(host.querySelectorAll<HTMLElement>("li"));
  const groups = lines.length ? lines : [host];
  const checks = host.dataset.i === "53" ? CHECKS.map((n) => document.querySelector<HTMLElement>(`[data-i="${n}"]`)) : [];
  let t = delay + (host.dataset.i === "53" ? 900 : 0); // a lista começa depois do título dela
  groups.forEach((g, gi) => {
    const chars = Array.from(g.querySelectorAll<HTMLElement>("." + styles.ch));
    const step = Math.max(14, Math.min(34, 2200 / Math.max(chars.length, 1))); // frase longa digita mais rápido
    chars.forEach((c, k) => window.setTimeout(() => c.classList.add(styles.on), t + k * step));
    t += chars.length * step;
    const chk = checks[gi];
    if (chk) window.setTimeout(() => chk.classList.add(styles.in), t + 60);
    t += lines.length ? 180 : 0;
  });
}

export default function FigmaStage() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = ref.current;
    if (!stage) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    stage.classList.add(styles.armed);
    prepareTyping(stage);
    const els = Array.from(stage.querySelectorAll<HTMLElement>("[data-anim]"));
    const synced = new Set(CHECKS.map(String));

    const io = new IntersectionObserver(
      (entries) => {
        const entering = entries
          .filter((e) => e.isIntersecting)
          .map((e) => (e.target.firstElementChild?.hasAttribute("data-anim") ? e.target.firstElementChild : e.target) as HTMLElement)
          .sort((a, b) => Number(a.dataset.y) - Number(b.dataset.y) || Number(a.dataset.i) - Number(b.dataset.i));
        entering.forEach((el, n) => {
          const delay = Math.min(n * 90, 900);
          io.unobserve(el.dataset.anim === "drive" && el.parentElement ? el.parentElement : el);
          if (synced.has(el.dataset.i || "")) return; // estoura quando a linha dela termina
          el.style.transitionDelay = `${delay}ms`;
          el.classList.add(styles.in);
          if (el.dataset.anim === "type") typeOut(el, delay + 250);
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 }
    );
    // o que entra deslocado para fora do quadro (drive) é observado pela posição original da camada
    els.forEach((el) => io.observe(el.dataset.anim === "drive" && el.parentElement ? el.parentElement : el));

    // ── scroll: queda do boneco + parallax das nuvens ──
    const box = (i: number) => stage.querySelector<HTMLElement>(`[data-i="${i}"]`)?.parentElement ?? null;
    const man = box(FALL.i);
    const drift = Object.entries(DRIFT)
      .map(([i, amp]) => ({ el: box(Number(i)), amp, it: STAGE.find((s) => s.i === Number(i))! }))
      .filter((d) => d.el);
    if (man) man.style.transformOrigin = "50% 45%";
    let cur = 0, vel = 0, raf = 0, last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const r = stage.getBoundingClientRect();
      const u = r.width / FRAME_W;
      const vh = window.innerHeight;
      if (man && u > 0) {
        // onde o boneco deveria estar para ficar preso na tela (em px do Figma)
        const target = Math.min(FALL.to - FALL.from, Math.max(0, (vh * FALL.pin - r.top) / u - FALL.from));
        // mola criticamente amortecida: segue o scroll com um atraso vivo
        const k = 90, c = 2 * Math.sqrt(k) * 0.72;
        vel += ((target - cur) * k - vel * c) * dt;
        cur += vel * dt;
        const fall = Math.min(1, cur / 160); // parado no topo, nada gira
        const spin = Math.max(-28, Math.min(28, vel * 0.02)) + 9 * Math.sin(cur * 0.006) * fall;
        const sway = 26 * Math.sin(cur * 0.0042) * fall;
        const stretch = 1 + Math.min(0.08, Math.abs(vel) * 0.00006);
        man.style.transform = `translate3d(${sway * u}px, ${cur * u}px, 0) rotate(${spin}deg) scale(${2 - stretch}, ${stretch})`;
      }
      for (const d of drift) {
        const it = d.it as { y: number; h?: number };
        const mid = r.top + (it.y + (it.h ?? 0) / 2) * u;
        const off = (mid - vh / 2) / vh; // -1..1 enquanto atravessa a tela
        if (off > -1.5 && off < 1.5) d.el!.style.transform = `translate3d(${off * d.amp * u}px, ${off * Math.abs(d.amp) * 0.25 * u}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} className={styles.stage} style={{ aspectRatio: `${FRAME_W} / ${FRAME_H}` }}>
      {STAGE.map((it) => (
        <div key={it.i} className={styles.el} style={box(it)}>
          <div
            className={styles.a}
            data-anim={it.anim && it.anim !== "none" ? it.anim : undefined}
            data-y={it.y}
            data-i={it.i}
          >
            <Content it={it} />
          </div>
        </div>
      ))}
    </div>
  );
}
