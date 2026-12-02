import type { Locale } from "@/i18n/LocaleContext";
import { exemploDaAvaliacao } from "@/lib/exemploDaAvaliacao";
import { textosDaMetodologia } from "@/lib/metodologia";

// Objeções: o caminho de uma objeção da simulação de exemplo (passos feitos e o opcional), a desculpa e a condição.

const VERDE = "#2D8C3C";

export default function Objecoes({ locale }: { locale: Locale }) {
  const c = exemploDaAvaliacao(locale).caminho;
  const { ui, desculpaECondicao } = textosDaMetodologia(locale);
  return (
    <div className="grid lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] gap-8 lg:gap-16 items-start">
      <div className="rounded-3xl border border-border-light bg-white p-5 md:p-8">
        <p className="text-sm font-medium text-ctr-soft">{ui.umaObjecao}</p>
        <div className="mt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
          <p className="font-[var(--font-fustat)] text-lg md:text-xl font-semibold tracking-[-0.015em] text-teal-dark">“{c.objecao}”</p>
          <span className="flex shrink-0 items-center gap-1.5 text-sm font-medium text-teal-dark">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={VERDE} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20 6 9 17l-5-5" />
            </svg>
            {ui.quebrada}
          </span>
        </div>
        <ol className="mt-6 space-y-4 border-t border-border-light pt-6">
          {c.passos.map((p, i) => (
            <li key={i} className="flex gap-3">
              <span
                className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${p.feito ? "bg-primary-green text-white" : "border border-[#C9CEC6] bg-white"}`}
                aria-label={p.feito ? ui.feito : ui.naoFeito}
              >
                {p.feito && (
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                )}
              </span>
              <p className={`text-[15px] md:text-base leading-relaxed ${p.feito ? "text-teal-dark" : "text-ctr-soft"}`}>
                {p.passo}.
                {!p.essencial && <span className="ml-2 whitespace-nowrap text-[13px] font-medium text-ctr-muted">{ui.opcional}</span>}
              </p>
            </li>
          ))}
        </ol>
      </div>

      <div className="space-y-8">
        {desculpaECondicao.map((a) => (
          <div key={a.titulo} className="border-t border-border-light pt-6">
            <h3 className="font-[var(--font-fustat)] text-xl font-semibold tracking-[-0.02em] text-teal-dark">{a.titulo}</h3>
            <p className="mt-2.5 text-[15px] md:text-base leading-relaxed text-text-secondary">{a.texto}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
