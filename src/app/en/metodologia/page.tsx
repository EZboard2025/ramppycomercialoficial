import PageShell from "@/components/PageShell";
import MetodologiaContent from "@/components/pages/MetodologiaContent";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  locale: "en",
  path: "/metodologia",
  title: "Evaluation methodology | Ramppy",
  description:
    "How Ramppy evaluates a sales rep: our own methodology, built in partnership with several sales acceleration firms, scoring 0 to 10 across the 5 parts of the sale, the customer's awareness and every objection. Open a real evaluation.",
});

export default function Page() {
  return (
    <PageShell>
      <MetodologiaContent locale="en" />
    </PageShell>
  );
}
