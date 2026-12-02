import SectionWrapper from "./SectionWrapper";
import { BotaoAbrirAvaliacao, FotoDaAvaliacao } from "./pages/MetodologiaContent";
import type { Locale } from "@/i18n/LocaleContext";
import { textosDaMetodologia } from "@/lib/metodologia";

// Seção da home (português, inglês e espanhol) entre os pilares e a calculadora: a pergunta "como vocês avaliam?"
// respondida com uma avaliação real para abrir, e o caminho para a página de metodologia.

export default function MetodologiaHome({ locale }: { locale: Locale }) {
  const { ui } = textosDaMetodologia(locale);
  return (
    <SectionWrapper id="metodologia">
      <div className="py-14 md:py-24 grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10 lg:gap-14 items-center">
        <div>
          <h2 className="font-[var(--font-fustat)] text-[30px] md:text-[40px] lg:text-[48px] font-semibold leading-[108%] tracking-[-0.045em] text-teal-dark">
            {ui.homeTitulo}
          </h2>
          <p className="mt-5 text-base md:text-lg leading-relaxed text-text-secondary max-w-md">
            {ui.homeTexto}
          </p>
          <div className="mt-8 flex flex-col items-start gap-5">
            <BotaoAbrirAvaliacao locale={locale} />
            <a
              href={locale === "pt" ? "/metodologia" : `/${locale}/metodologia`}
              className="group inline-flex items-center gap-2 whitespace-nowrap pl-1 text-base font-medium text-text-secondary hover:text-teal-dark transition-colors"
            >
              {ui.entenderMetodologia}
              <span className="transition-transform group-hover:translate-x-0.5">→</span>
            </a>
          </div>
        </div>
        <FotoDaAvaliacao locale={locale} />
      </div>
    </SectionWrapper>
  );
}
