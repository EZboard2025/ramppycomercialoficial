import PageShell from "@/components/PageShell";
import MetodologiaContent from "@/components/pages/MetodologiaContent";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  locale: "pt",
  path: "/metodologia",
  title: "Metodologia de avaliação | Ramppy",
  description:
    "Como a Ramppy avalia um vendedor: uma metodologia própria, criada em parceria com diversas aceleradoras comerciais, com nota de 0 a 10 em 5 partes da venda, a consciência do cliente e cada objeção. Abra uma avaliação real.",
});

export default function MetodologiaPage() {
  return (
    <PageShell>
      <MetodologiaContent locale="pt" />
    </PageShell>
  );
}
