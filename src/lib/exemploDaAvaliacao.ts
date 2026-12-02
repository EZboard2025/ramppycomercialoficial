import type { Locale } from "@/i18n/LocaleContext";
import pt from "@/data/avaliacao-exemplo.json";
import en from "@/data/avaliacao-exemplo.en.json";
import es from "@/data/avaliacao-exemplo.es.json";

// Os dados da simulação de exemplo (notas, falas, objeções, consciência). A conversa foi em português: o inglês e o
// espanhol são as mesmas falas traduzidas, com as mesmas notas, minutos e estrutura.

export type ExemploDaAvaliacao = typeof pt;

const EXEMPLOS: Record<Locale, ExemploDaAvaliacao> = { pt, en, es };

export function exemploDaAvaliacao(locale: Locale): ExemploDaAvaliacao {
  return EXEMPLOS[locale];
}
