import SectionWrapper from "@/components/SectionWrapper";
import AbrirAvaliacao from "@/components/AbrirAvaliacao";
import Consciencia from "@/components/metodologia/Consciencia";
import MetodologiaNossa from "@/components/metodologia/MetodologiaNossa";
import NotaGeral from "@/components/metodologia/NotaGeral";
import Objecoes from "@/components/metodologia/Objecoes";
import PartesDaVenda from "@/components/metodologia/PartesDaVenda";
import type { Locale } from "@/i18n/LocaleContext";
import { AVALIACAO_EXEMPLO_FOTO, TOTAL_CRITERIOS, formatarNota, textosDaMetodologia } from "@/lib/metodologia";

/** A nota geral da simulação de exemplo (8,4). */
const NOTA_DO_EXEMPLO = 8.4;

// Página de metodologia (português, inglês e espanhol): como a Ramppy avalia um vendedor, com uma avaliação real para
// abrir (a simulação e o relatório são em português; nos outros idiomas o site avisa e as falas aparecem traduzidas).
// É a resposta à pergunta que mais aparece nas reuniões de venda ("como vocês avaliam?"), e um endereço para mandar
// a quem pergunta. A avaliação abre por cima da página: é o relatório de verdade do app (AbrirAvaliacao).
// Sem peso de critério, sem etiqueta em cima de título e sem caixa colorida.

function Titulo({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-[var(--font-fustat)] text-[28px] md:text-[36px] lg:text-[44px] font-semibold leading-[110%] tracking-[-0.04em] text-teal-dark">
      {children}
    </h2>
  );
}

function Seta() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="M12 5l7 7-7 7" />
    </svg>
  );
}

export function BotaoAbrirAvaliacao({ locale }: { locale: Locale }) {
  return (
    <AbrirAvaliacao className="font-[var(--font-fustat)] inline-flex items-center justify-center gap-2 whitespace-nowrap text-base md:text-lg font-semibold px-7 md:px-9 py-3.5 md:py-4 rounded-full bg-primary-green text-white hover:bg-green-dark transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-[0_18px_40px_-18px_rgba(45,140,60,0.7)]">
      {textosDaMetodologia(locale).ui.abrirAvaliacaoReal}
      <Seta />
    </AbrirAvaliacao>
  );
}

/** A foto do relatório; clicar abre a avaliação de verdade. */
export function FotoDaAvaliacao({ locale, className = "" }: { locale: Locale; className?: string }) {
  const { ui } = textosDaMetodologia(locale);
  return (
    <AbrirAvaliacao
      rotulo={ui.rotuloDaFoto}
      className={`group relative block w-full overflow-hidden rounded-2xl md:rounded-3xl border border-gray-200/70 bg-white shadow-[0_25px_80px_-12px_rgba(0,0,0,0.22),0_12px_35px_-8px_rgba(0,0,0,0.12)] ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={AVALIACAO_EXEMPLO_FOTO}
        alt={ui.altDaFoto(formatarNota(NOTA_DO_EXEMPLO, locale))}
        width={2880}
        height={1800}
        className="block w-full h-auto transition-transform duration-500 group-hover:scale-[1.01]"
      />
      <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-300 group-hover:bg-black/20">
        <span className="font-[var(--font-fustat)] inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm md:text-base font-semibold text-teal-dark opacity-0 shadow-lg transition-all duration-300 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0">
          {ui.abrirAvaliacao}
          <Seta />
        </span>
      </span>
    </AbrirAvaliacao>
  );
}

export default function MetodologiaContent({ locale }: { locale: Locale }) {
  const { ui, avisoDeIdioma } = textosDaMetodologia(locale);
  const nota = formatarNota(NOTA_DO_EXEMPLO, locale);
  return (
    <>
      {/* Topo: a pergunta, a resposta curta e a avaliação para abrir */}
      <SectionWrapper>
        <div className="py-12 md:py-20">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="font-[var(--font-fustat)] text-[38px] md:text-[54px] lg:text-[64px] font-semibold leading-[105%] tracking-[-0.045em] text-teal-dark">
              {ui.topoTitulo}
            </h1>
            <p className="mt-5 text-base md:text-lg leading-relaxed text-text-secondary max-w-2xl mx-auto">
              {ui.topoTexto(TOTAL_CRITERIOS)}
            </p>
            <div className="mt-8 flex flex-col items-center gap-3">
              <BotaoAbrirAvaliacao locale={locale} />
              <p className="text-sm text-ctr-soft">{ui.linhaDoExemplo(nota)}</p>
            </div>
          </div>
          <div className="mt-10 md:mt-14 max-w-6xl mx-auto">
            <FotoDaAvaliacao locale={locale} />
          </div>
        </div>
      </SectionWrapper>

      {/* Uma metodologia nossa: criada com aceleradoras comerciais, não é SPIN, e o que ela avalia */}
      <SectionWrapper>
        <div className="py-14 md:py-20">
          <MetodologiaNossa locale={locale} />
        </div>
      </SectionWrapper>

      {/* As 5 partes da venda e os critérios, na avaliação real */}
      <SectionWrapper>
        <div className="py-14 md:py-20">
          <div className="max-w-3xl">
            <Titulo>{ui.partesTitulo}</Titulo>
            <p className="mt-5 text-base md:text-lg leading-relaxed text-text-secondary">{ui.partesTexto(nota)}</p>
            {avisoDeIdioma && <p className="mt-3 text-sm text-ctr-soft">{avisoDeIdioma}</p>}
          </div>
          <PartesDaVenda />
        </div>
      </SectionWrapper>

      {/* A consciência do cliente */}
      <SectionWrapper>
        <div className="py-14 md:py-20">
          <div className="max-w-3xl">
            <Titulo>{ui.conscienciaTitulo}</Titulo>
            <p className="mt-5 text-base md:text-lg leading-relaxed text-text-secondary">{ui.conscienciaTexto}</p>
          </div>
          <div className="mt-10 md:mt-14">
            <Consciencia locale={locale} />
          </div>
        </div>
      </SectionWrapper>

      {/* As objeções */}
      <SectionWrapper>
        <div className="py-14 md:py-20">
          <div className="max-w-3xl">
            <Titulo>{ui.objecoesTitulo}</Titulo>
            <p className="mt-5 text-base md:text-lg leading-relaxed text-text-secondary">{ui.objecoesTexto}</p>
          </div>
          <div className="mt-10 md:mt-14">
            <Objecoes locale={locale} />
          </div>
        </div>
      </SectionWrapper>

      {/* A nota */}
      <SectionWrapper>
        <div className="py-14 md:py-20">
          <div className="max-w-3xl">
            <Titulo>{ui.notaTitulo}</Titulo>
            <p className="mt-5 text-base md:text-lg leading-relaxed text-text-secondary">{ui.notaTexto}</p>
          </div>
          <NotaGeral locale={locale} />
        </div>
      </SectionWrapper>
    </>
  );
}
