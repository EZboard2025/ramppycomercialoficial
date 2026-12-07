"use client";

import { useEffect, useRef } from "react";

export default function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            el.classList.add("visible");
          }, delay);
          observer.unobserve(el);
        }
      },
      // Aparece quando o topo da seção passa da faixa dos 10% de baixo da tela. Antes era `threshold: 0.1`
      // (10% da ÁREA da seção na tela): uma seção mais alta que 10 telas nunca chegava a isso e ficava
      // invisível para sempre (2026-12-07: a grade do blog no celular, uma coluna, 8.791 px numa tela de 664).
      { threshold: 0, rootMargin: "0px 0px -10% 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}
