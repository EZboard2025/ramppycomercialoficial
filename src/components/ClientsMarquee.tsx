"use client";

import { LogoMarquee, type LogoItem } from "./PartnersMarquee";
import { useLocale } from "@/i18n/LocaleContext";

const labelByLocale = {
  pt: "Empresas que usam a Ramppy",
  en: "Companies that use Ramppy",
  es: "Empresas que usan Ramppy",
};

export const clientesLabel = labelByLocale;

/** A faixa de clientes mora no topo do hero (no celular no lugar da pílula, no desktop acima das duas colunas). Nasceu
 *  no lançamento do Diagnóstico, em português, e ficou depois dele (dono, 2026-12-02); no mesmo dia foi para o inglês
 *  e o espanhol ("deixa o site atualizado em inglês e espanhol"). A chave fica para um idioma voltar à faixa de baixo. */
export const faixaNoTopoDoHero = (locale: string) => ["pt", "en", "es"].includes(locale);

// Os mesmos logos da página /diagnostico; a altura de cada um equilibra o peso visual entre eles.
export const clientes: LogoItem[] = [
  { name: "Zoppy", logo: "/images/diagnostico/zoppy.svg", altura: "h-6 md:h-9" },
  { name: "G4 Educação", logo: "/images/diagnostico/g4.png", altura: "h-8 md:h-11" },
  { name: "Allu", logo: "/images/diagnostico/allu.png", altura: "h-7 md:h-10" },
  { name: "Sambatech", logo: "/images/diagnostico/sambatech-horizontal.png", altura: "h-[22px] md:h-8" },
  { name: "Grupo Escalar", logo: "/images/diagnostico/grupo-escalar.png", altura: "h-5 md:h-7" },
];

/** Os clientes, logo acima dos parceiros; rola no sentido contrário para as duas faixas não parecerem uma só.
 *  Hoje ela mora no topo do hero nos três idiomas (`faixaNoTopoDoHero`), então aqui some. */
export default function ClientsMarquee() {
  const locale = useLocale();
  const noHero = faixaNoTopoDoHero(locale);
  return (
    <div className={noHero ? "hidden" : undefined}>
      <LogoMarquee label={labelByLocale[locale] ?? labelByLocale.pt} logos={clientes} reverso />
    </div>
  );
}
