import type { Locale } from "@/i18n/LocaleContext";
import { exemploDaAvaliacao } from "@/lib/exemploDaAvaliacao";
import { VENDEDOR_DO_EXEMPLO, formatarNota, textosDaMetodologia } from "@/lib/metodologia";

// Como a nota é dada, no nível do princípio: a barra dos níveis da nota geral com a nota do exemplo marcada e os
// princípios. Sem régua faixa a faixa nem regra com número (o "osso" fica com a Ramppy).

export default function NotaGeral({ locale }: { locale: Locale }) {
  const { ui, niveis, principios } = textosDaMetodologia(locale);
  const virgula = (n: number) => formatarNota(n, locale);
  const nota = exemploDaAvaliacao(locale).nota as number;
  const nivel = niveis.find((n) => nota >= n.de && nota < n.ate) ?? niveis[niveis.length - 1];

  return (
    <div className="mt-10 md:mt-14">
      <div className="rounded-3xl border border-border-light bg-white px-5 md:px-10 pt-16 md:pt-20 pb-6 md:pb-8">
        <div className="relative">
          <div className="absolute -top-12 md:-top-14 -translate-x-1/2 flex flex-col items-center" style={{ left: `${nota * 10}%` }}>
            <span className="whitespace-nowrap rounded-full bg-teal-dark px-3 py-1 text-[13px] font-semibold text-white">{VENDEDOR_DO_EXEMPLO}, {virgula(nota)}</span>
            <span className="h-4 w-px bg-teal-dark" />
          </div>
          <div className="relative h-3 overflow-hidden rounded-full bg-[#ECEEE9]">
            <div className="absolute inset-y-0 left-0 rounded-full bg-primary-green" style={{ width: `${nota * 10}%` }} />
            {niveis.slice(1).map((n) => (
              <span key={n.nome} className="absolute inset-y-0 w-[2px] bg-white" style={{ left: `${n.de * 10}%` }} />
            ))}
          </div>
          <div className="relative mt-3 h-6 md:h-10">
            {niveis.map((n) => (
              <div key={n.nome} className="absolute top-0 px-1 md:px-2" style={{ left: `${n.de * 10}%`, width: `${(n.ate - n.de) * 10}%` }}>
                <p className="font-[var(--font-fustat)] text-xs md:text-sm font-semibold tabular-nums text-ctr-muted">{virgula(n.de)}</p>
                <p className={`max-md:hidden mt-0.5 text-[13px] leading-tight ${n.nome === nivel.nome ? "font-semibold text-teal-dark" : "text-ctr-soft"}`}>{n.nome}</p>
              </div>
            ))}
          </div>
        </div>
        {/* No celular os nomes não cabem embaixo da barra: vão numa lista */}
        <ul className="md:hidden mt-5 grid grid-cols-2 gap-x-4 gap-y-2">
          {niveis.map((n) => (
            <li key={n.nome} className={`text-[13px] ${n.nome === nivel.nome ? "font-semibold text-teal-dark" : "text-ctr-soft"}`}>
              <span className="tabular-nums text-ctr-muted">{virgula(n.de)}</span> {n.nome}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-[15px] leading-relaxed text-text-secondary">
          {ui.notaGeralTexto}{" "}
          <span className="font-semibold text-teal-dark">{nivel.nome.toLowerCase()}</span>.
        </p>
      </div>

      <div className="mt-10 md:mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-10">
        {principios.map((p) => (
          <div key={p.titulo} className="border-t border-border-light pt-6">
            <h3 className="font-[var(--font-fustat)] text-lg md:text-xl font-semibold leading-snug tracking-[-0.015em] text-teal-dark">{p.titulo}</h3>
            <p className="mt-2.5 text-[15px] md:text-base leading-relaxed text-text-secondary">{p.texto}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
