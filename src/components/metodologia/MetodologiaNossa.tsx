import type { Locale } from "@/i18n/LocaleContext";
import { textosDaMetodologia } from "@/lib/metodologia";

// Uma metodologia nossa: criada pela Ramppy em parceria com diversas aceleradoras comerciais (dono, 2026-12-02: sem
// citar nome de parceiro), e que não é SPIN Selling. Depois, o que ela avalia, em quatro frentes.

export default function MetodologiaNossa({ locale }: { locale: Locale }) {
  const { ui, frentes } = textosDaMetodologia(locale);
  return (
    <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10 lg:gap-20">
      <div>
        <h2 className="font-[var(--font-fustat)] text-[28px] md:text-[36px] lg:text-[44px] font-semibold leading-[110%] tracking-[-0.04em] text-teal-dark">
          {ui.nossaTitulo}
        </h2>
        <p className="mt-5 text-base md:text-lg leading-relaxed text-text-secondary">
          {ui.nossaCriada}
        </p>
        <p className="mt-4 text-base md:text-lg leading-relaxed text-text-secondary">
          {ui.nossaSpin}
        </p>
      </div>

      <div>
        <p className="text-sm font-medium text-ctr-soft">{ui.oQueAvalia}</p>
        <ol className="mt-4 border-b border-border-light">
          {frentes.map((f, i) => (
            <li key={f.titulo} className="grid grid-cols-[44px_1fr] md:grid-cols-[56px_1fr] gap-3 border-t border-border-light py-6 md:py-7">
              <span className="font-[var(--font-fustat)] text-[28px] md:text-[34px] font-semibold leading-none tracking-[-0.03em] text-teal-dark/25 tabular-nums">
                {i + 1}
              </span>
              <div>
                <h3 className="font-[var(--font-fustat)] text-xl md:text-[22px] font-semibold tracking-[-0.02em] text-teal-dark">{f.titulo}</h3>
                <p className="mt-2 text-[15px] md:text-base leading-relaxed text-text-secondary">{f.texto}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
