import { createFileRoute } from "@tanstack/react-router";
import { HeroSection, PainSection, SolutionSection, OfferSection, TestimonialsSection, FAQSection, GuaranteeSection, FooterSection, MobileStickyCTA } from "../components/LandingSections";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "+500 Dinâmicas para Culto de Jovens | Acervo para Líderes" },
    { name: "description", content: "Tenha +500 dinâmicas prontas para seus cultos de jovens. Acesso imediato e vitalício, 3 bônus e garantia de 7 dias por R$ 19,90." },
    { property: "og:title", content: "+500 Dinâmicas para Culto de Jovens" },
    { property: "og:description", content: "Quebre o gelo, aumente a participação e aproxime os jovens com dinâmicas prontas para usar." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ] }),
  component: Index,
});
function Index() {
  return <main><HeroSection/><PainSection/><SolutionSection/><OfferSection/><TestimonialsSection/><FAQSection/><GuaranteeSection/><FooterSection/><MobileStickyCTA/></main>;
}
