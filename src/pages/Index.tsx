import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useSeo } from "@/lib/seo";
import DigiNav from "@/components/DigiNav";
import FormationHero from "@/components/FormationHero";
import FormationPillars from "@/components/FormationPillars";
import FreeWebsitePromo from "@/components/FreeWebsitePromo";
import FormationServicesGrid from "@/components/FormationServicesGrid";
import FormationCostCalculator from "@/components/FormationCostCalculator";
import DigiStats from "@/components/DigiStats";
import DigiWhyChoose from "@/components/DigiWhyChoose";
import DigiAbout from "@/components/DigiAbout";
import DigiTrustBar from "@/components/DigiTrustBar";
import DigiCTA from "@/components/DigiCTA";
import DigiFooter from "@/components/DigiFooter";

const Index = () => {
  useScrollReveal();

  useSeo({
    title: "Formation Space Ltd | UK LTD & US LLC Formation, Fastify, Banking & Business Growth",
    description:
      "Formation Space Ltd — Build • Grow • Transform. Fully-managed UK Limited Company & US LLC formation, Fastify services, Wise & PayPal business banking guidance, Companies House filings, IRS U.S. tax support, and complimentary business website design.",
    keywords:
      "Formation Space Ltd, UK LTD formation, US LLC formation, Fastify, Wise business banking, PayPal account setup, Companies House ID verification, IRS EIN ITIN, business formation UK USA, free business website offer",
    path: "/",
  });

  return (
    <div className="min-h-screen bg-background overflow-x-hidden relative selection:bg-primary/30 selection:text-foreground">
      <DigiNav />
      <main>
        {/* 1. Bespoke Brand Hero with Interactive Live Console */}
        <FormationHero />

        {/* 2. Official Trust & Compliance Registry Badges */}
        <div id="trust"><DigiTrustBar /></div>

        {/* 3. The 3-Phase Core Methodology: BUILD • GROW • TRANSFORM */}
        <FormationPillars />

        {/* 4. Complete Services Suite (LLC, LTD, Fastify, Wise, PayPal, IRS) */}
        <div id="services"><FormationServicesGrid /></div>

        {/* 5. Special Promotional Offer: Free Business Website with Any Service */}
        <FreeWebsitePromo />

        {/* 6. Interactive Custom Package Configurator & Instant WhatsApp Trigger */}
        <FormationCostCalculator />

        {/* 7. Key Performance & Speed Metrics */}
        <div id="stats"><DigiStats /></div>

        {/* 8. Why Founders Choose Formation Space Ltd */}
        <div id="why-choose"><DigiWhyChoose /></div>

        {/* 9. Official Brand Story & Emblem Showcase */}
        <div id="about"><DigiAbout /></div>

        {/* 10. Final Call to Action */}
        <DigiCTA />
      </main>
      <DigiFooter />
    </div>
  );
};

export default Index;
