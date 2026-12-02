import PageShell from "@/components/PageShell";
import MetodologiaContent from "@/components/pages/MetodologiaContent";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  locale: "es",
  path: "/metodologia",
  title: "Metodología de evaluación | Ramppy",
  description:
    "Cómo evalúa Ramppy a un vendedor: una metodología propia, creada junto con diversas aceleradoras comerciales, con nota de 0 a 10 en las 5 partes de la venta, la conciencia del cliente y cada objeción. Abre una evaluación real.",
});

export default function Page() {
  return (
    <PageShell>
      <MetodologiaContent locale="es" />
    </PageShell>
  );
}
