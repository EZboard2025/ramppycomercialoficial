import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ClientsMarquee from "@/components/ClientsMarquee";
import PartnersMarquee from "@/components/PartnersMarquee";
import ProblemStats from "@/components/ProblemStats";
import Features from "@/components/Features";
import Results from "@/components/Results";
import RoiCalculator from "@/components/RoiCalculator";
import MetodologiaHome from "@/components/MetodologiaHome";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import GridBeam from "@/components/GridBeam";
import JsonLd from "@/components/JsonLd";
import { buildMetadata, SITE_URL } from "@/lib/seo";

export const metadata = buildMetadata({
  locale: "pt",
  path: "/",
  title: "Ramppy — Simulação de vendas para contratar vendedores",
  description:
    "Veja o candidato vender antes de contratar: ele conduz uma venda real com um cliente sintético e você recebe nota por etapa e ranking. Depois, a mesma IA treina e avalia o time que já está em campo.",
});

const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Ramppy",
  url: SITE_URL,
  logo: `${SITE_URL}/images/Ramppy logo branca site.png`,
  sameAs: [
    "https://www.instagram.com/ramppy.ai",
    "https://www.linkedin.com/company/108633945/",
  ],
};

const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Ramppy",
  url: SITE_URL,
  inLanguage: ["pt-BR", "en"],
};

const softwareLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Ramppy",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description:
    "Plataforma de vendas com IA: simulação de contratação para avaliar candidatos a vendedor, treinamento em jornadas e acompanhamento de times comerciais.",
};

export default function Home() {
  return (
    <GridBeam className="min-h-screen">
      <JsonLd data={organizationLd} />
      <JsonLd data={websiteLd} />
      <JsonLd data={softwareLd} />
      <main className="bg-bg-main/80 min-h-screen space-y-[1px] relative z-10 max-w-[1920px] mx-auto">
        <Navbar />
        <Hero />
        <ClientsMarquee />
        <PartnersMarquee />
        {/* <ProblemStats /> */}
        <Features />
        {/* <Results /> */}
        <MetodologiaHome locale="pt" />
        <RoiCalculator />
        <HowItWorks />
        {/* <Testimonials /> */}
        <Pricing />
        <Footer />
      </main>
    </GridBeam>
  );
}
