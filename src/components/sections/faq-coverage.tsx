"use client";

import { useState } from "react";
import { ChevronDown, Clock, MapPin, Phone } from "lucide-react";
import { BUSINESS, FAQS } from "@/lib/business-data";

export function FaqCoverage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="duvidas"
      className="border-b border-border bg-background py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left: Location & 24h Details */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-4xl font-extrabold tracking-tight uppercase text-foreground sm:text-5xl">
              Atendimento em Jacareí e dúvidas frequentes
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Base operacional no Jardim Primavera com atendimento 24 horas para
              toda a cidade de Jacareí - SP.
            </p>

            <div className="mt-8 space-y-4 rounded-sm border border-border bg-card p-6">
              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <div>
                  <div className="font-mono text-xs uppercase text-muted-foreground">
                    Endereço
                  </div>
                  <div className="mt-1 text-sm font-medium text-foreground">
                    {BUSINESS.address.full}
                  </div>
                  <div className="mt-0.5 font-mono text-xs text-muted-foreground">
                    Plus Code: {BUSINESS.address.plusCode}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-border pt-4">
                <Clock
                  className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <div>
                  <div className="font-mono text-xs uppercase text-muted-foreground">
                    Horário de funcionamento
                  </div>
                  <div className="mt-1 text-sm font-medium text-foreground">
                    {BUSINESS.hours}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-border pt-4">
                <Phone
                  className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <div>
                  <div className="font-mono text-xs uppercase text-muted-foreground">
                    Telefone &amp; WhatsApp
                  </div>
                  <a
                    href={BUSINESS.telHref}
                    className="mt-1 inline-block font-mono text-base font-semibold text-primary hover:text-accent tabular-nums cursor-pointer"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Accordion */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-border rounded-sm border border-border bg-card">
              {FAQS.map((faq, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-secondary/50 cursor-pointer"
                    >
                      <span className="text-base font-semibold text-foreground">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-primary transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 text-sm leading-relaxed text-muted-foreground">
                        <p className="max-w-[65ch]">{faq.answer}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
