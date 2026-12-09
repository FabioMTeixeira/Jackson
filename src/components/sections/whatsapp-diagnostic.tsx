"use client";

import { useEffect, useState } from "react";
import { Camera, MessageCircle, Send } from "lucide-react";
import {
  BUSINESS,
  NEIGHBORHOOD_PRESETS,
  SERVICE_PILLARS,
  buildWhatsAppUrl,
} from "@/lib/business-data";

const URGENCY_OPTIONS = [
  "Emergência 24h (agora)",
  "Hoje mesmo",
  "Agendar na semana",
];

export function WhatsAppDiagnostic({
  preselectedService,
}: {
  preselectedService?: string;
}) {
  const [selectedService, setSelectedService] = useState(
    SERVICE_PILLARS[0].diagnosticLabel
  );
  const [urgency, setUrgency] = useState(URGENCY_OPTIONS[1]);
  const [neighborhood, setNeighborhood] = useState("Jardim Primavera");

  useEffect(() => {
    if (preselectedService) {
      setSelectedService(preselectedService);
    }
  }, [preselectedService]);

  const formattedMessage = `Olá Jackson! Preciso de atendimento em Jacareí.\n• Serviço: ${selectedService}\n• Urgência: ${urgency}\n• Bairro: ${
    neighborhood.trim() || "Jacareí"
  }\nPosso enviar uma foto do local/disjuntor para avaliação?`;

  const whatsappUrl = buildWhatsAppUrl(formattedMessage);

  return (
    <section
      id="diagnostico"
      className="border-b border-border bg-background py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left: Interactive 3-Step Selector */}
          <div className="lg:col-span-7">
            <h2 className="font-display text-4xl font-extrabold tracking-tight uppercase text-foreground sm:text-5xl">
              Diagnóstico rápido por foto no WhatsApp
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Selecione o que você precisa, informe seu bairro e envie direto
              para o WhatsApp {BUSINESS.phoneDisplay}. Se preferir, já anexe uma
              foto do quadro ou ambiente na conversa.
            </p>

            {/* Step 1: Service */}
            <div className="mt-8">
              <label className="block font-mono text-xs uppercase tracking-wider text-muted-foreground">
                1. Tipo de serviço
              </label>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {SERVICE_PILLARS.map((pillar) => {
                  const active = selectedService === pillar.diagnosticLabel;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => setSelectedService(pillar.diagnosticLabel)}
                      aria-pressed={active}
                      className={`rounded-sm border px-4 py-3 text-left text-sm font-medium transition-colors cursor-pointer ${
                        active
                          ? "border-primary bg-primary/10 text-foreground"
                          : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
                      }`}
                    >
                      <span className="mr-2 font-mono text-xs text-primary">
                        {pillar.code}
                      </span>
                      {pillar.diagnosticLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Urgency */}
            <div className="mt-6">
              <label className="block font-mono text-xs uppercase tracking-wider text-muted-foreground">
                2. Quando precisa do atendimento
              </label>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {URGENCY_OPTIONS.map((option) => {
                  const active = urgency === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setUrgency(option)}
                      aria-pressed={active}
                      className={`rounded-sm border px-4 py-2 text-sm font-medium transition-colors cursor-pointer ${
                        active
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Neighborhood */}
            <div className="mt-6">
              <label
                htmlFor="bairro-input"
                className="block font-mono text-xs uppercase tracking-wider text-muted-foreground"
              >
                3. Bairro em Jacareí
              </label>
              <div className="mt-3 flex flex-wrap gap-2">
                {NEIGHBORHOOD_PRESETS.map((b) => {
                  const active = neighborhood === b;
                  return (
                    <button
                      key={b}
                      type="button"
                      onClick={() => setNeighborhood(b)}
                      className={`rounded-sm border px-3 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
                        active
                          ? "border-primary bg-secondary text-primary"
                          : "border-border bg-card text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {b}
                    </button>
                  );
                })}
              </div>
              <input
                id="bairro-input"
                type="text"
                value={neighborhood}
                onChange={(e) => setNeighborhood(e.target.value)}
                placeholder="Ou digite seu bairro..."
                className="mt-3 w-full rounded-sm border border-border bg-card px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
              />
            </div>
          </div>

          {/* Right: Live Message Preview Card */}
          <div className="lg:col-span-5">
            <div className="rounded-sm border border-border bg-card p-6">
              <div className="flex items-center justify-between border-b border-border pb-4">
                <div className="flex items-center gap-2 font-mono text-xs text-primary">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>PRÉVIA DA MENSAGEM</span>
                </div>
                <span className="font-mono text-xs text-muted-foreground">
                  RESPOSTA 0–1H
                </span>
              </div>

              <div className="mt-4 bg-background/70 p-4 font-sans text-sm leading-relaxed whitespace-pre-line text-foreground">
                {formattedMessage}
              </div>

              <div className="mt-4 flex items-start gap-2.5 border-t border-border pt-4 text-xs text-muted-foreground">
                <Camera
                  className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <span>
                  Dica: ao abrir o WhatsApp, toque no clipe/câmera e envie uma
                  foto do disjuntor ou local — agiliza a lista de materiais.
                </span>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-sm bg-primary px-6 py-3.5 text-sm font-bold tracking-wide uppercase text-primary-foreground transition-colors hover:bg-accent cursor-pointer"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Enviar para {BUSINESS.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
