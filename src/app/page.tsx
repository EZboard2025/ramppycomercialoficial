import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ClientsMarquee from "@/components/ClientsMarquee";
import PartnersMarquee from "@/components/PartnersMarquee";
import ProblemStats from "@/components/ProblemStats";
import Features from "@/components/Features";
import Results from "@/components/Results";
import RoiCalculator from "@/components/RoiCalculator";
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
  title: "Ramppy: aceleradora comercial com IA",
  description:
    "Aumentamos em 70% a conversão do seu time de vendas. Seu time treina vendendo para clientes sintéticos, com nota por etapa, e você vê o candidato vender antes de contratar.",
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
    "Aceleradora comercial com IA: aumenta a conversão do time de vendas com simulação de contratação para avaliar candidatos, treinamento em jornadas e acompanhamento do time.",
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
        <RoiCalculator />
        <HowItWorks />
        {/* <Testimonials /> */}
        <Pricing />
        <Footer />
      </main>
    </GridBeam>
  );
}
