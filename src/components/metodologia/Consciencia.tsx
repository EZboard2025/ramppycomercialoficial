import type { Locale } from "@/i18n/LocaleContext";
import { exemploDaAvaliacao } from "@/lib/exemploDaAvaliacao";
import { CLIENTE_DO_EXEMPLO, VENDEDOR_DO_EXEMPLO, textosDaMetodologia } from "@/lib/metodologia";

// A consciência do cliente, com seção própria (o dono gostou muito dela, 2026-12-02): a escada do 1 ao 5 com onde o
// Thiago começou e terminou, e cada subida com a fala do vendedor que a provocou e a fala do cliente que prova a mudança.

const VERDE = "#2D8C3C";

export default function Consciencia({ locale }: { locale: Locale }) {
  const c = exemploDaAvaliacao(locale).consciencia;
  const { ui, degraus } = textosDaMetodologia(locale);
  return (
    <div className="grid lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] gap-6 lg:gap-8 items-start">
      {/* a escada: degraus numa linha, nomes em outra, para alinharem */}
      <div className="rounded-3xl border border-border-light bg-white p-5 md:p-10" aria-label={ui.escadaAria(c.inicial, c.final)}>
        <div className="grid grid-cols-5 items-end gap-2 md:gap-3">
          {degraus.map((nome, i) => {
            const nivel = i + 1;
            const percorrido = nivel > c.inicial && nivel <= c.final;
            const antes = nivel <= c.inicial;
            return (
              <div key={nome} className="flex flex-col">
                <p className="mb-2 h-5 text-center text-xs md:text-sm font-semibold text-teal-dark">
                  {nivel === c.inicial ? ui.comecou : nivel === c.final ? ui.terminou : ""}
                </p>
                <div className="rounded-xl" style={{ height: `${36 + i * 30}px`, background: percorrido ? VERDE : antes ? "#9DB8A2" : "#ECEEE9" }} />
              </div>
            );
          })}
        </div>
        <div className="mt-3 grid grid-cols-5 items-start gap-2 md:gap-3">
          {degraus.map((nome, i) => (
            <div key={nome}>
              <p className="font-[var(--font-fustat)] text-base md:text-lg font-semibold tabular-nums text-teal-dark">{i + 1}</p>
              <p className="text-[11px] md:text-[13px] leading-tight text-ctr-soft">{nome}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 border-t border-border-light pt-6 text-[15px] md:text-base leading-relaxed text-text-secondary">
          {ui.escadaTexto(c.inicial, c.final)}
        </p>
      </div>

      {/* cada subida, com as duas falas */}
      <ol className="space-y-3">
        {c.subidas.map((s) => (
          <li key={s.de} className="rounded-3xl border border-border-light bg-white p-5 md:p-6">
            <p className="flex items-baseline justify-between gap-3">
              <span className="font-[var(--font-fustat)] text-base md:text-lg font-semibold text-teal-dark">
                {ui.subida(s.de, s.para)}
              </span>
              <span className="text-[13px] tabular-nums text-ctr-muted">{s.minuto}</span>
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-ctr-soft">
              <span className="font-semibold text-text-secondary">{VENDEDOR_DO_EXEMPLO}:</span> “{s.vendedor}”
            </p>
            <p className="mt-2 text-[15px] leading-relaxed text-teal-dark">
              <span className="font-semibold">{CLIENTE_DO_EXEMPLO}:</span> “{s.cliente}”
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
