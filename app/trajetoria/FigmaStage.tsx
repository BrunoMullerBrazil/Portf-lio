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

export default function FigmaStage() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = ref.current;
    if (!stage) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    stage.classList.add(styles.armed);
    const els = Array.from(stage.querySelectorAll<HTMLElement>("[data-anim]"));

    const io = new IntersectionObserver(
      (entries) => {
        const entering = entries
          .filter((e) => e.isIntersecting)
          .map((e) => e.target as HTMLElement)
          .sort((a, b) => Number(a.dataset.y) - Number(b.dataset.y) || Number(a.dataset.i) - Number(b.dataset.i));
        entering.forEach((el, n) => {
          el.style.transitionDelay = `${Math.min(n * 90, 900)}ms`;
          el.classList.add(styles.in);
          io.unobserve(el);
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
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
