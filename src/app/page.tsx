"use client";

import { useState } from "react";
import { Header } from "@/components/sections/header";
import { HeroSwitchboard } from "@/components/sections/hero-switchboard";
import { ServicesSpotlight } from "@/components/sections/services-spotlight";
import { ProcessManifesto } from "@/components/sections/process-manifesto";
import { WhatsAppDiagnostic } from "@/components/sections/whatsapp-diagnostic";
import { ReviewsMasonry } from "@/components/sections/reviews-masonry";
import { FaqCoverage } from "@/components/sections/faq-coverage";
import { CtaFinal } from "@/components/sections/cta-final";
import { Footer } from "@/components/sections/footer";

export default function HomePage() {
  const [preselectedService, setPreselectedService] = useState<string>();

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />
      <main>
        <HeroSwitchboard />
        <ServicesSpotlight onSelectService={setPreselectedService} />
        <ProcessManifesto />
        <WhatsAppDiagnostic preselectedService={preselectedService} />
        <ReviewsMasonry />
        <FaqCoverage />
        <CtaFinal />
      </main>
      <Footer />
    </div>
  );
}
