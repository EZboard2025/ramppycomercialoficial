"use client";

// As 5 partes da venda mostradas por uma avaliação real (a simulação de 8,4 do Gabriel, a mesma que abre em tela
// cheia). Uma parte por vez, no controle segmentado claro (trilho cinza, pastilha branca). À esquerda, a parte com a
// nota em arco e os critérios com barra; à direita, o critério escolhido com as falas da conversa em balões e o que
// faltou para o 10. Pedido do dono (2026-12-02): a lista só de texto ficou "confusa, apertada e feia" e tinha de
// "ficar mais visual". Sem peso de critério, sem caixa colorida.

import { useRef, useState } from "react";
import AbrirAvaliacao from "@/components/AbrirAvaliacao";
import { useLocale } from "@/i18n/LocaleContext";
import { exemploDaAvaliacao } from "@/lib/exemploDaAvaliacao";
import { VENDEDOR_DO_EXEMPLO, formatarNota, textosDaMetodologia } from "@/lib/metodologia";

type Fala = { quem: string; texto: string; minuto: string };
type CriterioDoExemplo = { nota: number | null; falas: Fala[]; para10: string | null };
type CategoriaDoExemplo = { nota: number; criterios: Record<string, CriterioDoExemplo> };

const VERDE = "#2D8C3C";
const corDaNota = (n: number) => (n < 5 ? "#C2412D" : n < 7 ? "#D9622B" : VERDE);

/** A nota em arco (o mesmo desenho do relatório): 3/4 de volta, aberto embaixo. */
function Arco({ nota, texto }: { nota: number; texto: string }) {
  const R = 42;
  const volta = 2 * Math.PI * R;
  const trilho = volta * 0.75;
  return (
    <div className="relative h-[92px] w-[92px] md:h-[104px] md:w-[104px] shrink-0">
      <svg viewBox="0 0 100 100" className="h-full w-full rotate-[135deg]">
        <circle cx="50" cy="50" r={R} fill="none" stroke="#ECEEE9" strokeWidth="7" strokeLinecap="round" strokeDasharray={`${trilho} ${volta}`} />
        <circle
          cx="50"
          cy="50"
          r={R}
          fill="none"
          stroke={corDaNota(nota)}
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray={`${trilho * (nota / 10)} ${volta}`}
          className="transition-[stroke-dasharray] duration-700 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="font-[var(--font-fustat)] text-[28px] md:text-[32px] font-semibold tracking-[-0.03em] text-teal-dark">{texto}</span>
        <span className="mt-2.5 ml-0.5 text-xs font-medium text-ctr-muted">/10</span>
      </div>
    </div>
  );
}

function Barra({ nota }: { nota: number }) {
  return (
    <span className="max-sm:hidden block h-1.5 w-16 md:w-20 overflow-hidden rounded-full bg-[#ECEEE9]">
      <span className="block h-full rounded-full" style={{ width: `${nota * 10}%`, background: corDaNota(nota) }} />
    </span>
  );
}

/** Uma fala da conversa em balão: o cliente à esquerda, o vendedor à direita, como numa conversa. */
function Balao({ fala, cliente }: { fala: Fala; cliente: string }) {
  const vendedor = fala.quem === "vendedor";
  return (
    <div className={`flex flex-col ${vendedor ? "items-end" : "items-start"}`}>
      <p className="mb-1.5 px-1 text-[13px] text-ctr-soft">
        <span className="font-semibold text-teal-dark">{vendedor ? VENDEDOR_DO_EXEMPLO : cliente}</span>
        <span className="ml-2 tabular-nums text-ctr-muted">{fala.minuto}</span>
      </p>
      <p
        className={`max-w-[92%] rounded-2xl px-4 py-3 text-[15px] leading-relaxed text-teal-dark ${
          vendedor ? "rounded-tr-md bg-[#F1F2EF]" : "rounded-tl-md border border-border-light bg-white"
        }`}
      >
        “{fala.texto}”
      </p>
    </div>
  );
}

export default function PartesDaVenda() {
  const locale = useLocale();
  const { ui, categorias } = textosDaMetodologia(locale);
  const exemplo = exemploDaAvaliacao(locale);
  const CATS = exemplo.categorias as Record<string, CategoriaDoExemplo>;
  const virgula = (n: number) => formatarNota(n, locale);
  const [iCat, setICat] = useState(0);
  const [iCrit, setICrit] = useState(0);
  const detalhe = useRef<HTMLDivElement>(null);

  const cat = categorias[iCat];
  const dados = CATS[cat.chave];
  const crit = cat.criterios[iCrit] ?? cat.criterios[0];
  const dadosCrit = dados.criterios[crit.chave];
  const quebra = crit.chave === "quebra_objecoes";

  const escolherCat = (i: number) => {
    setICat(i);
    setICrit(0);
  };
  const escolherCrit = (i: number) => {
    setICrit(i);
    // No celular o detalhe fica embaixo da lista: leva a pessoa até ele.
    if (window.matchMedia("(max-width: 1023px)").matches) {
      window.setTimeout(() => detalhe.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
    }
  };

  return (
    <div className="mt-10 md:mt-12">
      <div className="-mx-6 px-6 md:mx-0 md:px-0 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div role="tablist" aria-label={ui.partesDaVenda} className="inline-flex gap-1 rounded-full bg-[#F1F2EF] p-1">
          {categorias.map((c, i) => {
            const ativa = i === iCat;
            return (
              <button
                key={c.chave}
                type="button"
                role="tab"
                aria-selected={ativa}
                onClick={() => escolherCat(i)}
                className={`whitespace-nowrap rounded-full px-4 md:px-6 py-2.5 text-[15px] md:text-base font-medium transition-all duration-200 ${
                  ativa ? "bg-white text-teal-dark shadow-[0_1px_3px_rgba(0,0,0,0.08),0_1px_1px_rgba(0,0,0,0.04)]" : "text-text-secondary hover:text-teal-dark"
                }`}
              >
                {c.curto}
              </button>
            );
          })}
        </div>
      </div>

      <div key={cat.chave} role="tabpanel" className="mt-8 md:mt-10 grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-5 lg:gap-6 items-start animate-[fadeSlideIn_0.35s_ease-out_both]">
        {/* A parte da venda: nota em arco e os critérios */}
        <div className="rounded-3xl border border-border-light bg-white p-5 md:p-8 lg:sticky lg:top-28">
          <div className="flex items-center gap-5">
            <Arco nota={dados.nota} texto={virgula(dados.nota)} />
            <div className="min-w-0">
              <h3 className="font-[var(--font-fustat)] text-[24px] md:text-[28px] font-semibold leading-[112%] tracking-[-0.03em] text-teal-dark">{cat.nome}</h3>
              <p className="mt-1.5 text-sm text-ctr-soft">{ui.notaNaSimulacao}</p>
            </div>
          </div>
          <p className="mt-6 text-[15px] md:text-base leading-relaxed text-text-secondary">{cat.texto}</p>
          <ul className="mt-6 -mx-2 space-y-1">
            {cat.criterios.map((k, i) => {
              const n = dados.criterios[k.chave]?.nota;
              const ativo = i === iCrit;
              return (
                <li key={k.chave}>
                  <button
                    type="button"
                    onClick={() => escolherCrit(i)}
                    aria-pressed={ativo}
                    className={`flex w-full items-center justify-between gap-4 rounded-2xl px-4 py-3.5 text-left transition-colors ${
                      ativo ? "bg-[#F1F2EF]" : "hover:bg-[#F7F8F5]"
                    }`}
                  >
                    <span className={`text-[15px] md:text-base ${ativo ? "font-semibold text-teal-dark" : "font-medium text-text-secondary"}`}>{k.nome}</span>
                    <span className="flex shrink-0 items-center gap-3">
                      {n != null && <Barra nota={n} />}
                      <span className="w-7 text-right font-[var(--font-fustat)] text-[15px] font-semibold tabular-nums text-teal-dark">{n == null ? "N/A" : virgula(n)}</span>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`transition-colors ${ativo ? "text-teal-dark" : "text-ctr-muted"}`} aria-hidden="true">
                        <path d="m9 18 6-6-6-6" />
                      </svg>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* O critério escolhido: o que é olhado e o que aconteceu na conversa */}
        <div
          ref={detalhe}
          key={crit.chave}
          className="scroll-mt-28 rounded-3xl border border-border-light bg-white p-5 md:p-8 shadow-[0_24px_60px_-30px_rgba(22,32,26,0.22)] animate-[fadeSlideIn_0.3s_ease-out_both]"
        >
          <div className="flex items-start justify-between gap-6">
            <h4 className="min-w-0 pt-1 font-[var(--font-fustat)] text-[22px] md:text-[26px] font-semibold leading-tight tracking-[-0.025em] text-teal-dark">{crit.nome}</h4>
            {dadosCrit?.nota != null && (
              <p className="shrink-0 text-right">
                <span className="font-[var(--font-fustat)] text-[34px] md:text-[48px] font-semibold leading-none tracking-[-0.04em]" style={{ color: corDaNota(dadosCrit.nota) }}>
                  {virgula(dadosCrit.nota)}
                </span>
                <span className="ml-0.5 text-sm font-medium text-ctr-muted">/10</span>
              </p>
            )}
          </div>

          <p className="mt-2 text-[15px] md:text-base leading-relaxed text-text-secondary">{crit.texto}</p>

          <div className="mt-7 border-t border-border-light pt-6">
            {quebra ? (
              <>
                <p className="text-sm font-medium text-ctr-soft">{ui.objecoesQueApareceram}</p>
                <ul className="mt-4 space-y-3">
                  {exemplo.objecoes.map((o) => (
                    <li key={o.titulo} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 sm:gap-4 rounded-2xl border border-border-light px-4 py-3.5">
                      <span className="text-[15px] md:text-base text-teal-dark">“{o.titulo}”</span>
                      <span className="flex shrink-0 items-center gap-1.5 text-sm font-medium text-teal-dark">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={VERDE} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M20 6 9 17l-5-5" />
                        </svg>
                        {o.quebrada ? ui.quebrada : ui.naoQuebrada}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-[15px] leading-relaxed text-text-secondary">
                  {ui.quebraNaoEOpiniao}
                </p>
              </>
            ) : (
              <>
                <p className="text-sm font-medium text-ctr-soft">{ui.oQueACitou}</p>
                <div className="mt-4 space-y-4">
                  {dadosCrit?.falas.map((f, i) => <Balao key={i} fala={f} cliente={ui.oCliente} />)}
                </div>
              </>
            )}
          </div>

          {dadosCrit?.para10 && (
            <div className="mt-7 border-l-[3px] border-primary-green pl-4">
              <p className="text-sm font-semibold text-primary-green">{ui.paraChegarAo10}</p>
              <p className="mt-1 text-[15px] md:text-base leading-relaxed text-teal-dark">{dadosCrit.para10}</p>
            </div>
          )}

          <div className="mt-7">
            <AbrirAvaliacao className="group inline-flex items-center gap-2 text-[15px] font-medium text-text-secondary hover:text-teal-dark transition-colors">
              {ui.verNaAvaliacao}
              <span className="transition-transform group-hover:translate-x-0.5">→</span>
            </AbrirAvaliacao>
          </div>
        </div>
      </div>
    </div>
  );
}
