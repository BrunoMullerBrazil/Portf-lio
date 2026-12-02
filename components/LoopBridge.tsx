"use client";

import { useEffect, useRef } from "react";

/*
 * Loop — o site termina onde começa.
 *
 * Depois dos créditos vem uma última tela com o mesmo fundo da abertura
 * (grade, luz, sombra da janela, grão). Quando ela ocupa a tela inteira, o
 * scroll volta ao topo sem animação: o fundo é idêntico, então o salto não
 * se vê, e a abertura toca de novo (evento "site:loop", ouvido pelo Hero).
 */
export default function LoopBridge() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let armed = true;
    let raf = 0;
    const check = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const top = el.getBoundingClientRect().top;
      // a ponte cobre a tela (o fim do scroll): volta para o começo
      if (armed && top <= 1) {
        armed = false;
        const lenis = window._lenis;
        if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
        else window.scrollTo(0, 0);
        window.dispatchEvent(new Event("site:loop"));
        window.setTimeout(() => (armed = true), 600);
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return <div ref={ref} className="loop-bridge" aria-hidden="true" />;
}
