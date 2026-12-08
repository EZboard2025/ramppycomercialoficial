"use client";

import { useEffect } from "react";
import { CHAVE_INDICACAO, comIndicacao, guardada, lerIndicacao } from "@/lib/indicacao";

export default function Indicacao() {
  useEffect(() => {
    try {
      const chegou = lerIndicacao(window.location.search);
      if (chegou) {
        localStorage.setItem(CHAVE_INDICACAO, JSON.stringify({ codigo: chegou, quando: Date.now() }));
      }
    } catch {}

    const aoClicar = (e: MouseEvent) => {
      const alvo = e.target as Element | null;
      const link = alvo?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link) return;
      try {
        const codigo = guardada(localStorage.getItem(CHAVE_INDICACAO), Date.now());
        if (codigo) link.href = comIndicacao(link.href, codigo);
      } catch {}
    };
    // Na captura, antes de o navegador seguir o link.
    document.addEventListener("click", aoClicar, true);
    document.addEventListener("auxclick", aoClicar, true);
    return () => {
      document.removeEventListener("click", aoClicar, true);
      document.removeEventListener("auxclick", aoClicar, true);
    };
  }, []);
  return null;
}
