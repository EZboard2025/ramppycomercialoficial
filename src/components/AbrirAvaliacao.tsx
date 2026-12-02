"use client";

// Abre a avaliação de exemplo por cima do site: o relatório de verdade do app num iframe, em tela cheia.
// Qualquer coisa clicável pode abrir (o botão, a foto do relatório): o conteúdo do gatilho vem em `children`.

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useLocale } from "@/i18n/LocaleContext";
import { AVALIACAO_EXEMPLO_URL, textosDaMetodologia } from "@/lib/metodologia";

export default function AbrirAvaliacao({
  children,
  className = "",
  rotulo,
}: {
  children: React.ReactNode;
  className?: string;
  /** Nome acessível quando o gatilho não tem texto (a foto). */
  rotulo?: string;
}) {
  const [aberta, setAberta] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setAberta(true)} className={className} aria-label={rotulo}>
        {children}
      </button>
      {aberta && <JanelaDaAvaliacao onFechar={() => setAberta(false)} />}
    </>
  );
}

function JanelaDaAvaliacao({ onFechar }: { onFechar: () => void }) {
  const [carregou, setCarregou] = useState(false);
  const { ui, resumoDoExemplo } = textosDaMetodologia(useLocale());

  useEffect(() => {
    const antes = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const tecla = (e: KeyboardEvent) => {
      if (e.key === "Escape") onFechar();
    };
    window.addEventListener("keydown", tecla);
    return () => {
      document.body.style.overflow = antes;
      window.removeEventListener("keydown", tecla);
    };
  }, [onFechar]);

  return createPortal(
    <div
      className="fixed inset-0 z-[200] bg-black/40 backdrop-blur-sm md:p-6 flex"
      role="dialog"
      aria-modal="true"
      aria-label={ui.janelaTitulo}
      onClick={onFechar}
    >
      <div
        className="relative flex flex-1 flex-col overflow-hidden bg-white md:rounded-2xl shadow-[0_40px_120px_-30px_rgba(0,0,0,0.45)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex shrink-0 items-center justify-between gap-4 border-b border-border-light px-4 md:px-6 py-3">
          <p className="min-w-0 text-sm text-text-secondary truncate">
            <span className="font-semibold text-teal-dark">{ui.janelaTitulo}</span>{" "}
            <span className="max-md:hidden">{resumoDoExemplo}.</span>
          </p>
          <button
            type="button"
            onClick={onFechar}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium text-teal-dark hover:bg-surface-hover transition-colors"
          >
            {ui.fechar}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>
        <div className="relative flex-1">
          {/* O carregando fica POR BAIXO do iframe, que é visível desde o começo: enquanto o relatório não pinta,
              o iframe é transparente e o carregando aparece; quando pinta, o fundo da página cobre o carregando.
              Esconder o iframe até o onLoad escondia a entrada animada do relatório (os blocos em sequência e a
              nota subindo acabam antes do load). */}
          {!carregou && (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="h-6 w-6 animate-spin rounded-full border-2 border-border-light border-t-primary-green" />
            </div>
          )}
          <iframe
            src={AVALIACAO_EXEMPLO_URL}
            title={ui.janelaTitulo}
            onLoad={() => setCarregou(true)}
            className="absolute inset-0 h-full w-full border-0"
          />
        </div>
      </div>
    </div>,
    document.body,
  );
}
