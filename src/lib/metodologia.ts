// Metodologia de avaliação da Ramppy no site, em português, inglês e espanhol (dono, 2026-12-02: "deixa o site
// atualizado em inglês e espanhol"). Os nomes das categorias e dos critérios são os do produto (bloco `methodology`
// de lib/i18n/locales/pt-BR.ts e en-US.ts do app; o espanhol não existe no app e foi escrito aqui). O relatório que a
// página abre e a simulação de exemplo são em português: em inglês e espanhol as falas aparecem traduzidas e o site
// avisa isso. Nunca mostrar peso de critério nem conta de como a nota se forma: para quem lê, cada nota é de 0 a 10 e
// pronto. E a metodologia mostra O QUE a Ramppy avalia, não a receita de cada nota (dono, 2026-12-02: "não entregar
// muito o osso"): nada de régua faixa a faixa, tetos de nota ou regras do avaliador aqui.

import type { Locale } from "@/i18n/LocaleContext";

/**
 * A avaliação de exemplo: o relatório de verdade do app, compilado num pacote estático que mora no próprio site
 * (public/exemplo/avaliacao/, gerado no repositório do app por scripts/exemplo-avaliacao/build.mjs) e abre num
 * iframe do mesmo domínio. Dono, 2026-12-02: "não pode abrir na ramppy.site, tem que ser na própria ramppy.com".
 */
export const AVALIACAO_EXEMPLO_URL =
  // A Vercel serve o index.html da pasta em /exemplo/avaliacao (o caminho com "index.html" dá 404 lá); o servidor de
  // desenvolvimento do Next só acha o arquivo pelo nome completo.
  process.env.NODE_ENV === "production" ? "/exemplo/avaliacao" : "/exemplo/avaliacao/index.html";

/** Foto do relatório de exemplo (a tela real, em português). */
export const AVALIACAO_EXEMPLO_FOTO = "/images/metodologia/avaliacao-exemplo.jpg";

/** Quem vende e quem compra na simulação de exemplo (nomes iguais nos três idiomas). */
export const VENDEDOR_DO_EXEMPLO = "Gabriel";
export const CLIENTE_DO_EXEMPLO = "Thiago";

/** Nota com a vírgula do português e do espanhol, ou o ponto do inglês. */
export function formatarNota(n: number, locale: Locale): string {
  const texto = Number.isInteger(n) ? String(n) : n.toFixed(1);
  return locale === "en" ? texto : texto.replace(".", ",");
}

export type Criterio = { chave: string; nome: string; texto: string };
export type Categoria = { chave: string; nome: string; curto: string; texto: string; criterios: Criterio[] };
type Bloco = { titulo: string; texto: string };

type Textos = {
  /** O que a avaliação de exemplo é, em uma linha (topo da janela). */
  resumoDoExemplo: string;
  /** A conversa de exemplo é em português: aviso para inglês e espanhol (null em português). */
  avisoDeIdioma: string | null;
  categorias: Categoria[];
  /** O que a metodologia avalia, em quatro frentes. */
  frentes: Bloco[];
  /** Os níveis da nota geral, como aparecem no relatório (embaixo do arco). */
  niveis: { nome: string; de: number; ate: number }[];
  /** Como a nota é dada, no nível do princípio (sem número de regra). */
  principios: Bloco[];
  /** Os níveis de consciência do cliente, como no relatório (do 1 ao 5). */
  degraus: string[];
  /** O que mais a avaliação acompanha nas objeções. */
  desculpaECondicao: Bloco[];
  ui: {
    abrirAvaliacaoReal: string;
    abrirAvaliacao: string;
    rotuloDaFoto: string;
    altDaFoto: (nota: string) => string;
    janelaTitulo: string;
    fechar: string;
    linhaDoExemplo: (nota: string) => string;
    topoTitulo: string;
    topoTexto: (criterios: number) => string;
    partesTitulo: string;
    partesTexto: (nota: string) => string;
    conscienciaTitulo: string;
    conscienciaTexto: string;
    objecoesTitulo: string;
    objecoesTexto: string;
    notaTitulo: string;
    notaTexto: string;
    nossaTitulo: string;
    nossaCriada: string;
    nossaSpin: string;
    oQueAvalia: string;
    homeTitulo: string;
    homeTexto: string;
    entenderMetodologia: string;
    partesDaVenda: string;
    notaNaSimulacao: string;
    objecoesQueApareceram: string;
    quebrada: string;
    naoQuebrada: string;
    quebraNaoEOpiniao: string;
    oQueACitou: string;
    oCliente: string;
    paraChegarAo10: string;
    verNaAvaliacao: string;
    comecou: string;
    terminou: string;
    escadaAria: (ini: number, fim: number) => string;
    escadaTexto: (ini: number, fim: number) => string;
    subida: (de: number, para: number) => string;
    umaObjecao: string;
    feito: string;
    naoFeito: string;
    opcional: string;
    notaGeralTexto: string;
  };
};

const PT: Textos = {
  resumoDoExemplo: "Gabriel Gomide, da Ramppy, vendendo a própria Ramppy para um gestor comercial",
  avisoDeIdioma: null,
  categorias: [
    {
      chave: "abertura",
      nome: "Abertura e condução",
      curto: "Abertura",
      texto: "Os primeiros minutos da conversa: como o vendedor se apresenta, cria conexão com aquela pessoa e combina o que a conversa vai resolver.",
      criterios: [
        { chave: "apresentacao_clara", nome: "Apresentação clara e objetiva", texto: "Diz quem é, de onde fala e por que está ali, sem rodeio." },
        { chave: "rapport_inicial", nome: "Rapport inicial", texto: "A abertura fala com aquela pessoa, e não com um cliente qualquer." },
        { chave: "objetivo_call", nome: "Objetivo da call", texto: "Combina no começo o que a conversa vai resolver." },
      ],
    },
    {
      chave: "qualificacao",
      nome: "Qualificação",
      curto: "Qualificação",
      texto: "Antes de apresentar qualquer coisa, o quanto o vendedor entende o cliente: a situação, a dor e o que pesa na decisão.",
      criterios: [
        { chave: "perguntas_estrategicas", nome: "Perguntas estratégicas", texto: "Perguntas abertas e encadeadas, que fazem o cliente enxergar o próprio problema." },
        { chave: "adaptacao_discurso", nome: "Adaptação do discurso", texto: "Muda o jeito de vender por causa de quem está do outro lado." },
        { chave: "conhecimento_icp", nome: "Conhecimento do ICP", texto: "Mostra que conhece o mercado e a rotina de quem compra." },
        { chave: "sinais_interesse", nome: "Sinais de interesse", texto: "Percebe quando o cliente esquenta ou esfria e usa isso a favor da conversa." },
      ],
    },
    {
      chave: "solucao",
      nome: "Apresentação da solução",
      curto: "Solução",
      texto: "Se a solução aparece ligada ao que o cliente contou, e não como um catálogo de funcionalidades.",
      criterios: [
        { chave: "conexao_dor_beneficio", nome: "Conexão dor x benefício", texto: "Cada benefício ligado a uma dor que o próprio cliente contou." },
        { chave: "argumentos_valor", nome: "Argumentos de valor", texto: "Números, provas e exemplos que pesam para aquele cliente." },
      ],
    },
    {
      chave: "objecoes",
      nome: "Objeções",
      curto: "Objeções",
      texto: "Como o vendedor recebe cada resistência do cliente, e se ela é de fato superada até o fim da conversa.",
      criterios: [
        { chave: "escuta_validacao", nome: "Escuta e validação", texto: "Ouve a objeção inteira e reconhece a preocupação antes de responder." },
        { chave: "confianca_resposta", nome: "Confiança na resposta", texto: "Responde com segurança e com honestidade, inclusive sobre o que o produto não faz." },
        { chave: "quebra_objecoes", nome: "Quebra das objeções", texto: "Das objeções que apareceram, quantas foram de fato superadas até o fim da conversa." },
      ],
    },
    {
      chave: "encerramento",
      nome: "Encerramento e próximos passos",
      curto: "Encerramento",
      texto: "Se a conversa termina com um próximo passo concreto, combinado na hora certa.",
      criterios: [
        { chave: "confirmacao_fit", nome: "Confirmação de fit", texto: "Confirma que faz sentido para o caso do cliente antes de propor o próximo passo." },
        { chave: "aplicacao_cta", nome: "Aplicação do CTA", texto: "Propõe o próximo passo na hora certa, com dia, horário e quem participa." },
      ],
    },
  ],
  frentes: [
    { titulo: "As 5 partes da venda", texto: "Da abertura ao próximo passo, em 14 critérios. Cada um com nota de 0 a 10 e a fala da conversa que a justifica." },
    { titulo: "A consciência do cliente", texto: "O quanto o cliente enxerga o problema e a solução, do 1 ao 5, e o que o vendedor fez para ele subir." },
    { titulo: "Cada objeção", texto: "Se ela foi superada até o fim da conversa e o caminho que o vendedor percorreu até ela cair." },
    { titulo: "O desfecho", texto: "Como a conversa terminou: o cliente aceitou o próximo passo, adiou, recusou ou a conversa parou no meio." },
  ],
  niveis: [
    { nome: "Fraco", de: 0, ate: 4 },
    { nome: "Precisa melhorar", de: 4, ate: 6 },
    { nome: "Bom", de: 6, ate: 7.5 },
    { nome: "Muito bom", de: 7.5, ate: 8.5 },
    { nome: "Excelente", de: 8.5, ate: 9.5 },
    { nome: "Lendário", de: 9.5, ate: 10 },
  ],
  principios: [
    { titulo: "Toda nota tem a fala que a justifica.", texto: "A avaliação lê a conversa inteira e cita os trechos que pesaram em cada critério. Dá para conferir tudo na transcrição." },
    { titulo: "O que a conversa não pediu não pesa contra.", texto: "Se o cliente não levantou objeção, os critérios de objeção ficam de fora em vez de derrubar a nota." },
    { titulo: "A nota acompanha o desfecho.", texto: "Conversa em que o cliente não aceitou o próximo passo não tira nota alta de encerramento." },
    { titulo: "Abaixo de 10, mostra o caminho para o 10.", texto: "Todo critério que não chegou ao 10 termina com o que fazer diferente na próxima simulação." },
    { titulo: "O jeito de vender da sua empresa entra junto.", texto: "Se a empresa tem playbook, a avaliação confere também se o vendedor seguiu o que a casa ensina." },
    { titulo: "A mesma régua para todo mundo.", texto: "Candidato e vendedor do time são avaliados pelos mesmos critérios, então dá para comparar de verdade." },
  ],
  degraus: ["Nem vê problema", "Sente o incômodo", "Sabe que existe saída", "Conhece a sua solução", "Pronto para decidir"],
  desculpaECondicao: [
    {
      titulo: "A desculpa do cliente",
      texto:
        "O cliente pode dar uma desculpa (\"me manda por e-mail que eu vejo\") que esconde a objeção de verdade. A avaliação mostra se o vendedor atravessou a desculpa até a preocupação real ou aceitou e encerrou.",
    },
    {
      titulo: "A condição do cliente",
      texto: "Uma restrição real, como só decidir com o sócio. A avaliação mostra se o vendedor acomodou a condição, pressionou o cliente ou fingiu que ela não existia.",
    },
  ],
  ui: {
    abrirAvaliacaoReal: "Abrir uma avaliação real",
    abrirAvaliacao: "Abrir a avaliação",
    rotuloDaFoto: "Abrir a avaliação de uma simulação real",
    altDaFoto: (nota) => `Relatório da simulação de Gabriel Gomide, nota ${nota}`,
    janelaTitulo: "Avaliação de uma simulação real.",
    fechar: "Fechar",
    linhaDoExemplo: (nota) => `Simulação real de 14 minutos, nota ${nota}`,
    topoTitulo: "Como a Ramppy avalia um vendedor.",
    topoTexto: (n) =>
      `Com uma metodologia própria, criada em parceria com diversas aceleradoras comerciais. Cada simulação vira uma nota de 0 a 10 em 5 partes da venda e ${n} critérios, e toda nota vem com o trecho da conversa que a justifica.`,
    partesTitulo: "Cinco partes da venda, quatorze critérios.",
    partesTexto: (nota) =>
      `Do primeiro oi ao próximo passo. Aqui eles aparecem como na avaliação real de ${nota}: a nota de cada critério, as falas que pesaram nela e o que faltou para o 10.`,
    conscienciaTitulo: "A consciência do cliente.",
    conscienciaTexto:
      "Vender bem é fazer o cliente enxergar. A avaliação acompanha o quanto ele vê o problema e a solução, do 1 ao 5, e mostra cada subida com a fala do vendedor que a provocou e a fala do cliente que prova a mudança.",
    objecoesTitulo: "Objeção cai num caminho, não numa frase pronta.",
    objecoesTexto:
      "Cada objeção tem os passos que resolvem a preocupação do cliente. A avaliação mostra quais o vendedor percorreu, em qualquer ordem e com as palavras dele, e se a objeção caiu até o fim da conversa.",
    notaTitulo: "Como a nota é dada.",
    notaTexto:
      "Quem dá a nota é a IA da Ramppy, lendo a conversa inteira com o cenário daquela simulação: quem era o cliente, o que ele precisava e quais objeções tinha.",
    nossaTitulo: "Uma metodologia nossa.",
    nossaCriada: "A Ramppy criou a própria metodologia de avaliação, em parceria com diversas aceleradoras comerciais.",
    nossaSpin:
      "Ela não é SPIN Selling. O SPIN organiza as perguntas da descoberta em quatro tipos: situação, problema, implicação e necessidade. A nossa avalia a venda inteira, do primeiro oi ao próximo passo, e o que acontece com o cliente ao longo da conversa.",
    oQueAvalia: "O que ela avalia",
    homeTitulo: "Veja como a Ramppy avalia um vendedor.",
    homeTexto:
      "Abra a avaliação de uma simulação real: a nota em cada parte da venda, os 14 critérios com o trecho da conversa, as objeções e o que faltou para chegar no 10.",
    entenderMetodologia: "Entender a metodologia",
    partesDaVenda: "Partes da venda",
    notaNaSimulacao: "Nota na simulação do Gabriel",
    objecoesQueApareceram: "As objeções que apareceram na simulação do Gabriel",
    quebrada: "Quebrada",
    naoQuebrada: "Não quebrada",
    quebraNaoEOpiniao: "Essa nota não é opinião: a Ramppy registra, durante a conversa, cada objeção que aparece e se ela foi superada.",
    oQueACitou: "O que a avaliação citou da conversa do Gabriel",
    oCliente: "Thiago, o cliente",
    paraChegarAo10: "Para chegar ao 10",
    verNaAvaliacao: "Ver na avaliação completa",
    comecou: "Começou",
    terminou: "Terminou",
    escadaAria: (ini, fim) => `Começou no nível ${ini} e terminou no ${fim}`,
    escadaTexto: (ini, fim) =>
      `Na simulação do Gabriel, o Thiago começou no nível ${ini}: sentia o incômodo, mas não sabia o tamanho dele. Terminou no ${fim}, pronto para decidir.`,
    subida: (de, para) => `Do ${de} para o ${para}`,
    umaObjecao: "Uma objeção da simulação do Gabriel",
    feito: "Feito",
    naoFeito: "Não feito",
    opcional: "Opcional",
    notaGeralTexto: "A nota geral vai de 0 a 10 e vem com um nível. A simulação do Gabriel ficou em",
  },
};

const EN: Textos = {
  resumoDoExemplo: "Gabriel Gomide, from Ramppy, selling Ramppy itself to a sales manager. The simulation and the report are in Portuguese",
  avisoDeIdioma: "The simulation was in Portuguese, so the quotes below are translated.",
  categorias: [
    {
      chave: "abertura",
      nome: "Opening & Conduct",
      curto: "Opening",
      texto: "The first minutes of the conversation: how the rep introduces themselves, connects with that specific person and agrees on what the conversation will solve.",
      criterios: [
        { chave: "apresentacao_clara", nome: "Clear and concise intro", texto: "Says who they are, where they are calling from and why, without beating around the bush." },
        { chave: "rapport_inicial", nome: "Initial rapport", texto: "The opening speaks to that person, not to just any customer." },
        { chave: "objetivo_call", nome: "Call objective", texto: "Agrees at the start on what the conversation will solve." },
      ],
    },
    {
      chave: "qualificacao",
      nome: "Qualification",
      curto: "Qualification",
      texto: "Before presenting anything, how well the rep understands the customer: the situation, the pain and what weighs on the decision.",
      criterios: [
        { chave: "perguntas_estrategicas", nome: "Strategic questions", texto: "Open, chained questions that make the customer see their own problem." },
        { chave: "adaptacao_discurso", nome: "Pitch adaptation", texto: "Changes the way they sell because of who is on the other side." },
        { chave: "conhecimento_icp", nome: "ICP knowledge", texto: "Shows they know the market and the buyer's day-to-day." },
        { chave: "sinais_interesse", nome: "Interest signals", texto: "Notices when the customer warms up or cools down and uses it in the conversation's favor." },
      ],
    },
    {
      chave: "solucao",
      nome: "Solution Presentation",
      curto: "Solution",
      texto: "Whether the solution shows up tied to what the customer said, and not as a catalog of features.",
      criterios: [
        { chave: "conexao_dor_beneficio", nome: "Pain-to-benefit link", texto: "Each benefit tied to a pain the customer described in their own words." },
        { chave: "argumentos_valor", nome: "Value arguments", texto: "Numbers, proof and examples that matter to that customer." },
      ],
    },
    {
      chave: "objecoes",
      nome: "Objections",
      curto: "Objections",
      texto: "How the rep handles each pushback from the customer, and whether it is actually overcome by the end of the conversation.",
      criterios: [
        { chave: "escuta_validacao", nome: "Active listening & validation", texto: "Hears the whole objection and acknowledges the concern before answering." },
        { chave: "confianca_resposta", nome: "Confident response", texto: "Answers with confidence and honesty, including about what the product does not do." },
        { chave: "quebra_objecoes", nome: "Objections overcome", texto: "Of the objections that came up, how many were actually overcome by the end of the conversation." },
      ],
    },
    {
      chave: "encerramento",
      nome: "Closing & Next Steps",
      curto: "Closing",
      texto: "Whether the conversation ends with a concrete next step, agreed at the right moment.",
      criterios: [
        { chave: "confirmacao_fit", nome: "Fit confirmation", texto: "Confirms it makes sense for the customer's case before proposing the next step." },
        { chave: "aplicacao_cta", nome: "CTA application", texto: "Proposes the next step at the right time, with the day, the time and who will join." },
      ],
    },
  ],
  frentes: [
    { titulo: "The 5 parts of the sale", texto: "From the opening to the next step, in 14 criteria. Each one scored from 0 to 10, with the line from the conversation that backs it up." },
    { titulo: "The customer's awareness", texto: "How clearly the customer sees the problem and the solution, from 1 to 5, and what the rep did to move them up." },
    { titulo: "Every objection", texto: "Whether it was overcome by the end of the conversation, and the path the rep took to get there." },
    { titulo: "The outcome", texto: "How the conversation ended: the customer accepted the next step, postponed it, declined, or the conversation stopped midway." },
  ],
  niveis: [
    { nome: "Poor", de: 0, ate: 4 },
    { nome: "Needs improvement", de: 4, ate: 6 },
    { nome: "Good", de: 6, ate: 7.5 },
    { nome: "Very good", de: 7.5, ate: 8.5 },
    { nome: "Excellent", de: 8.5, ate: 9.5 },
    { nome: "Legendary", de: 9.5, ate: 10 },
  ],
  principios: [
    { titulo: "Every score comes with the line that justifies it.", texto: "The evaluation reads the entire conversation and quotes the passages that weighed on each criterion. You can check everything in the transcript." },
    { titulo: "What the conversation didn't call for doesn't count against you.", texto: "If the customer raised no objection, the objection criteria are left out instead of dragging the score down." },
    { titulo: "The score follows the outcome.", texto: "A conversation where the customer didn't accept the next step doesn't get a high closing score." },
    { titulo: "Below 10, it shows the way to 10.", texto: "Every criterion that didn't reach 10 ends with what to do differently in the next simulation." },
    { titulo: "Your company's way of selling counts too.", texto: "If the company has a playbook, the evaluation also checks whether the rep followed what the company teaches." },
    { titulo: "The same yardstick for everyone.", texto: "Candidates and current reps are scored on the same criteria, so you can really compare them." },
  ],
  degraus: ["Doesn't see a problem", "Feels the discomfort", "Knows there is a way out", "Knows your solution", "Ready to decide"],
  desculpaECondicao: [
    {
      titulo: "The customer's excuse",
      texto:
        "The customer may give an excuse (\"just email it to me and I'll take a look\") that hides the real objection. The evaluation shows whether the rep got past the excuse to the real concern, or accepted it and wrapped up.",
    },
    {
      titulo: "The customer's condition",
      texto: "A real constraint, like only deciding together with a business partner. The evaluation shows whether the rep worked with the condition, pressured the customer or acted as if it didn't exist.",
    },
  ],
  ui: {
    abrirAvaliacaoReal: "Open a real evaluation",
    abrirAvaliacao: "Open the evaluation",
    rotuloDaFoto: "Open the evaluation of a real simulation",
    altDaFoto: (nota) => `Simulation report for Gabriel Gomide, score ${nota}`,
    janelaTitulo: "Evaluation of a real simulation.",
    fechar: "Close",
    linhaDoExemplo: (nota) => `Real 14-minute simulation, score ${nota}, in Portuguese`,
    topoTitulo: "How Ramppy evaluates a sales rep.",
    topoTexto: (n) =>
      `With our own methodology, built in partnership with several sales acceleration firms. Every simulation becomes a score from 0 to 10 across the 5 parts of the sale and ${n} criteria, and every score comes with the part of the conversation that justifies it.`,
    partesTitulo: "Five parts of the sale, fourteen criteria.",
    partesTexto: (nota) =>
      `From the first hello to the next step. Here they appear as in the real evaluation that scored ${nota}: the score for each criterion, the lines that weighed on it and what was missing to get a 10.`,
    conscienciaTitulo: "The customer's awareness.",
    conscienciaTexto:
      "Selling well means helping the customer see. The evaluation tracks how clearly they see the problem and the solution, from 1 to 5, and shows each step up with the rep's line that caused it and the customer's line that proves the change.",
    objecoesTitulo: "An objection falls along a path, not to a canned line.",
    objecoesTexto:
      "Each objection has the steps that resolve the customer's concern. The evaluation shows which ones the rep took, in any order and in their own words, and whether the objection fell by the end of the conversation.",
    notaTitulo: "How the score is given.",
    notaTexto:
      "The score comes from Ramppy's AI, reading the entire conversation together with the scenario of that simulation: who the customer was, what they needed and which objections they had.",
    nossaTitulo: "A methodology of our own.",
    nossaCriada: "Ramppy built its own evaluation methodology, in partnership with several sales acceleration firms.",
    nossaSpin:
      "It is not SPIN Selling. SPIN sorts discovery questions into four types: situation, problem, implication and need-payoff. Ours evaluates the entire sale, from the first hello to the next step, and what happens to the customer throughout the conversation.",
    oQueAvalia: "What it evaluates",
    homeTitulo: "See how Ramppy evaluates a sales rep.",
    homeTexto:
      "Open the evaluation of a real simulation: the score in each part of the sale, the 14 criteria with the part of the conversation behind them, the objections and what was missing to get a 10.",
    entenderMetodologia: "Understand the methodology",
    partesDaVenda: "Parts of the sale",
    notaNaSimulacao: "Score in Gabriel's simulation",
    objecoesQueApareceram: "The objections that came up in Gabriel's simulation",
    quebrada: "Overcome",
    naoQuebrada: "Not overcome",
    quebraNaoEOpiniao: "This score is not an opinion: during the conversation, Ramppy records every objection that comes up and whether it was overcome.",
    oQueACitou: "What the evaluation quoted from Gabriel's conversation",
    oCliente: "Thiago, the customer",
    paraChegarAo10: "To get a 10",
    verNaAvaliacao: "See it in the full evaluation",
    comecou: "Started",
    terminou: "Ended",
    escadaAria: (ini, fim) => `Started at level ${ini} and ended at ${fim}`,
    escadaTexto: (ini, fim) =>
      `In Gabriel's simulation, Thiago started at level ${ini}: he felt the discomfort but didn't know how big it was. He ended at ${fim}, ready to decide.`,
    subida: (de, para) => `From ${de} to ${para}`,
    umaObjecao: "An objection from Gabriel's simulation",
    feito: "Done",
    naoFeito: "Not done",
    opcional: "Optional",
    notaGeralTexto: "The overall score goes from 0 to 10 and comes with a level. Gabriel's simulation landed at",
  },
};

const ES: Textos = {
  resumoDoExemplo: "Gabriel Gomide, de Ramppy, vendiendo la propia Ramppy a un gerente comercial. La simulación y el informe están en portugués",
  avisoDeIdioma: "La simulación fue en portugués, así que las frases de abajo están traducidas.",
  categorias: [
    {
      chave: "abertura",
      nome: "Apertura y conducción",
      curto: "Apertura",
      texto: "Los primeros minutos de la conversación: cómo se presenta el vendedor, cómo conecta con esa persona y cómo acuerda lo que la conversación va a resolver.",
      criterios: [
        { chave: "apresentacao_clara", nome: "Presentación clara y objetiva", texto: "Dice quién es, desde dónde habla y por qué está ahí, sin rodeos." },
        { chave: "rapport_inicial", nome: "Rapport inicial", texto: "La apertura le habla a esa persona, y no a un cliente cualquiera." },
        { chave: "objetivo_call", nome: "Objetivo de la llamada", texto: "Acuerda al principio lo que la conversación va a resolver." },
      ],
    },
    {
      chave: "qualificacao",
      nome: "Calificación",
      curto: "Calificación",
      texto: "Antes de presentar nada, cuánto entiende el vendedor al cliente: su situación, su dolor y lo que pesa en la decisión.",
      criterios: [
        { chave: "perguntas_estrategicas", nome: "Preguntas estratégicas", texto: "Preguntas abiertas y encadenadas que hacen que el cliente vea su propio problema." },
        { chave: "adaptacao_discurso", nome: "Adaptación del discurso", texto: "Cambia la forma de vender según quién está del otro lado." },
        { chave: "conhecimento_icp", nome: "Conocimiento del ICP", texto: "Demuestra que conoce el mercado y el día a día de quien compra." },
        { chave: "sinais_interesse", nome: "Señales de interés", texto: "Percibe cuando el cliente se entusiasma o se enfría y lo usa a favor de la conversación." },
      ],
    },
    {
      chave: "solucao",
      nome: "Presentación de la solución",
      curto: "Solución",
      texto: "Si la solución aparece conectada con lo que el cliente contó, y no como un catálogo de funcionalidades.",
      criterios: [
        { chave: "conexao_dor_beneficio", nome: "Conexión dolor y beneficio", texto: "Cada beneficio conectado con un dolor que el propio cliente contó." },
        { chave: "argumentos_valor", nome: "Argumentos de valor", texto: "Números, pruebas y ejemplos que pesan para ese cliente." },
      ],
    },
    {
      chave: "objecoes",
      nome: "Objeciones",
      curto: "Objeciones",
      texto: "Cómo recibe el vendedor cada resistencia del cliente, y si de verdad se supera antes del final de la conversación.",
      criterios: [
        { chave: "escuta_validacao", nome: "Escucha y validación", texto: "Escucha la objeción completa y reconoce la preocupación antes de responder." },
        { chave: "confianca_resposta", nome: "Confianza en la respuesta", texto: "Responde con seguridad y con honestidad, incluso sobre lo que el producto no hace." },
        { chave: "quebra_objecoes", nome: "Objeciones superadas", texto: "De las objeciones que aparecieron, cuántas se superaron de verdad antes del final de la conversación." },
      ],
    },
    {
      chave: "encerramento",
      nome: "Cierre y próximos pasos",
      curto: "Cierre",
      texto: "Si la conversación termina con un próximo paso concreto, acordado en el momento justo.",
      criterios: [
        { chave: "confirmacao_fit", nome: "Confirmación de fit", texto: "Confirma que tiene sentido para el caso del cliente antes de proponer el próximo paso." },
        { chave: "aplicacao_cta", nome: "Aplicación del CTA", texto: "Propone el próximo paso en el momento justo, con día, hora y quién participa." },
      ],
    },
  ],
  frentes: [
    { titulo: "Las 5 partes de la venta", texto: "De la apertura al próximo paso, en 14 criterios. Cada uno con nota de 0 a 10 y la frase de la conversación que la justifica." },
    { titulo: "La conciencia del cliente", texto: "Cuánto ve el cliente el problema y la solución, del 1 al 5, y qué hizo el vendedor para que subiera." },
    { titulo: "Cada objeción", texto: "Si se superó antes del final de la conversación y el camino que recorrió el vendedor hasta que cayó." },
    { titulo: "El desenlace", texto: "Cómo terminó la conversación: el cliente aceptó el próximo paso, lo pospuso, lo rechazó o la conversación se cortó a la mitad." },
  ],
  niveis: [
    { nome: "Débil", de: 0, ate: 4 },
    { nome: "Necesita mejorar", de: 4, ate: 6 },
    { nome: "Bueno", de: 6, ate: 7.5 },
    { nome: "Muy bueno", de: 7.5, ate: 8.5 },
    { nome: "Excelente", de: 8.5, ate: 9.5 },
    { nome: "Legendario", de: 9.5, ate: 10 },
  ],
  principios: [
    { titulo: "Cada nota viene con la frase que la justifica.", texto: "La evaluación lee toda la conversación y cita los fragmentos que pesaron en cada criterio. Se puede verificar todo en la transcripción." },
    { titulo: "Lo que la conversación no pidió no resta.", texto: "Si el cliente no planteó objeciones, los criterios de objeciones quedan fuera en lugar de bajar la nota." },
    { titulo: "La nota acompaña el desenlace.", texto: "Una conversación en la que el cliente no aceptó el próximo paso no saca nota alta de cierre." },
    { titulo: "Por debajo de 10, muestra el camino al 10.", texto: "Todo criterio que no llegó al 10 termina con qué hacer distinto en la próxima simulación." },
    { titulo: "La forma de vender de tu empresa también cuenta.", texto: "Si la empresa tiene playbook, la evaluación también revisa si el vendedor siguió lo que la casa enseña." },
    { titulo: "La misma vara para todos.", texto: "Candidatos y vendedores del equipo se evalúan con los mismos criterios, así que se pueden comparar de verdad." },
  ],
  degraus: ["No ve el problema", "Siente la incomodidad", "Sabe que hay salida", "Conoce tu solución", "Listo para decidir"],
  desculpaECondicao: [
    {
      titulo: "La excusa del cliente",
      texto:
        "El cliente puede dar una excusa (\"mándamelo por correo y lo reviso\") que esconde la objeción de verdad. La evaluación muestra si el vendedor atravesó la excusa hasta la preocupación real o la aceptó y cerró.",
    },
    {
      titulo: "La condición del cliente",
      texto: "Una restricción real, como decidir solo junto con el socio. La evaluación muestra si el vendedor se adaptó a la condición, presionó al cliente o hizo como si no existiera.",
    },
  ],
  ui: {
    abrirAvaliacaoReal: "Abrir una evaluación real",
    abrirAvaliacao: "Abrir la evaluación",
    rotuloDaFoto: "Abrir la evaluación de una simulación real",
    altDaFoto: (nota) => `Informe de la simulación de Gabriel Gomide, nota ${nota}`,
    janelaTitulo: "Evaluación de una simulación real.",
    fechar: "Cerrar",
    linhaDoExemplo: (nota) => `Simulación real de 14 minutos, nota ${nota}, en portugués`,
    topoTitulo: "Cómo evalúa Ramppy a un vendedor.",
    topoTexto: (n) =>
      `Con una metodología propia, creada junto con diversas aceleradoras comerciales. Cada simulación se convierte en una nota de 0 a 10 en las 5 partes de la venta y ${n} criterios, y cada nota viene con el fragmento de la conversación que la justifica.`,
    partesTitulo: "Cinco partes de la venta, catorce criterios.",
    partesTexto: (nota) =>
      `Del primer hola al próximo paso. Aquí aparecen como en la evaluación real de ${nota}: la nota de cada criterio, las frases que pesaron en ella y lo que faltó para el 10.`,
    conscienciaTitulo: "La conciencia del cliente.",
    conscienciaTexto:
      "Vender bien es hacer que el cliente vea. La evaluación sigue cuánto ve el problema y la solución, del 1 al 5, y muestra cada subida con la frase del vendedor que la provocó y la frase del cliente que prueba el cambio.",
    objecoesTitulo: "La objeción cae por un camino, no por una frase hecha.",
    objecoesTexto:
      "Cada objeción tiene los pasos que resuelven la preocupación del cliente. La evaluación muestra cuáles recorrió el vendedor, en cualquier orden y con sus propias palabras, y si la objeción cayó antes del final de la conversación.",
    notaTitulo: "Cómo se da la nota.",
    notaTexto:
      "La nota la da la IA de Ramppy, leyendo toda la conversación junto con el escenario de esa simulación: quién era el cliente, qué necesitaba y qué objeciones tenía.",
    nossaTitulo: "Una metodología propia.",
    nossaCriada: "Ramppy creó su propia metodología de evaluación, junto con diversas aceleradoras comerciales.",
    nossaSpin:
      "No es SPIN Selling. SPIN organiza las preguntas del descubrimiento en cuatro tipos: situación, problema, implicación y necesidad. La nuestra evalúa la venta completa, del primer hola al próximo paso, y lo que le pasa al cliente a lo largo de la conversación.",
    oQueAvalia: "Qué evalúa",
    homeTitulo: "Mira cómo evalúa Ramppy a un vendedor.",
    homeTexto:
      "Abre la evaluación de una simulación real: la nota en cada parte de la venta, los 14 criterios con el fragmento de la conversación, las objeciones y lo que faltó para llegar al 10.",
    entenderMetodologia: "Entender la metodología",
    partesDaVenda: "Partes de la venta",
    notaNaSimulacao: "Nota en la simulación de Gabriel",
    objecoesQueApareceram: "Las objeciones que aparecieron en la simulación de Gabriel",
    quebrada: "Superada",
    naoQuebrada: "No superada",
    quebraNaoEOpiniao: "Esta nota no es una opinión: durante la conversación, Ramppy registra cada objeción que aparece y si se superó.",
    oQueACitou: "Lo que la evaluación citó de la conversación de Gabriel",
    oCliente: "Thiago, el cliente",
    paraChegarAo10: "Para llegar al 10",
    verNaAvaliacao: "Ver en la evaluación completa",
    comecou: "Empezó",
    terminou: "Terminó",
    escadaAria: (ini, fim) => `Empezó en el nivel ${ini} y terminó en el ${fim}`,
    escadaTexto: (ini, fim) =>
      `En la simulación de Gabriel, Thiago empezó en el nivel ${ini}: sentía la incomodidad, pero no sabía cuán grande era. Terminó en el ${fim}, listo para decidir.`,
    subida: (de, para) => `Del ${de} al ${para}`,
    umaObjecao: "Una objeción de la simulación de Gabriel",
    feito: "Hecho",
    naoFeito: "No hecho",
    opcional: "Opcional",
    notaGeralTexto: "La nota general va de 0 a 10 y viene con un nivel. La simulación de Gabriel quedó en",
  },
};

const TEXTOS: Record<Locale, Textos> = { pt: PT, en: EN, es: ES };

export function textosDaMetodologia(locale: Locale): Textos {
  return TEXTOS[locale];
}

export const TOTAL_CRITERIOS = PT.categorias.reduce((n, c) => n + c.criterios.length, 0);
