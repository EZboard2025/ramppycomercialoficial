// Link de afiliado: quem chega por ?utm_source=<codigo>&utm_medium=afiliado
// fica marcado neste navegador, e todo botão de WhatsApp do site passa a abrir
// com "(Indicação: Nome)" no fim da mensagem. É assim que a equipe sabe de
// quem o lead veio.

export const CHAVE_INDICACAO = "ramppy_indicacao";
export const VALIDADE_MS = 30 * 24 * 60 * 60 * 1000;

const CODIGO = /^[a-z0-9]+(-[a-z0-9]+)*$/;

export function lerIndicacao(search: string): string | null {
  const params = new URLSearchParams(search);
  if ((params.get("utm_medium") || "").toLowerCase() !== "afiliado") return null;
  const codigo = (params.get("utm_source") || "").trim().toLowerCase();
  if (codigo.length < 2 || codigo.length > 40 || !CODIGO.test(codigo)) return null;
  return codigo;
}

export function nomeDaIndicacao(codigo: string): string {
  return codigo
    .split("-")
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
    .join(" ");
}

export function guardada(valor: string | null, agora: number): string | null {
  if (!valor) return null;
  try {
    const { codigo, quando } = JSON.parse(valor);
    if (typeof codigo !== "string" || !CODIGO.test(codigo)) return null;
    if (typeof quando !== "number" || agora - quando > VALIDADE_MS) return null;
    return codigo;
  } catch {
    return null;
  }
}

export function comIndicacao(href: string, codigo: string): string {
  let url: URL;
  try {
    url = new URL(href);
  } catch {
    return href;
  }
  if (url.hostname !== "wa.me" && url.hostname !== "api.whatsapp.com") return href;
  const marca = `(Indicação: ${nomeDaIndicacao(codigo)})`;
  const texto = url.searchParams.get("text") || "";
  if (texto.includes(marca)) return href;
  url.searchParams.set("text", texto ? `${texto} ${marca}` : marca);
  // URLSearchParams escreve espaço como "+"; o WhatsApp espera %20.
  return url.toString().replace(/\+/g, "%20");
}
