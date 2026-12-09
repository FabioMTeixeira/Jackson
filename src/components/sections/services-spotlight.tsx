"use client";

import { useState, type MouseEvent } from "react";
import Image from "next/image";
import { ArrowUpRight, Check, Clock, ShieldAlert } from "lucide-react";
import { SERVICE_PILLARS, type ServicePillar } from "@/lib/business-data";

function ServiceCard({
  pillar,
  onSelectService,
}: {
  pillar: ServicePillar;
  onSelectService?: (label: string) => void;
}) {
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpot({ x, y, active: true });
  };

  return (
    <article
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpot((prev) => ({ ...prev, active: false }))}
      className="group relative flex flex-col overflow-hidden rounded-sm border border-border bg-card transition-colors hover:border-primary/50"
    >
      {/* Subtle Spotlight Sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${spot.x}% ${spot.y}%, rgba(245, 158, 11, 0.08), transparent 65%)`,
        }}
      />

      {/* Media or Interactive Circuit Diagram */}
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-border bg-background">
        {pillar.image ? (
          <Image
            src={pillar.image}
            alt={pillar.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full flex-col justify-between bg-secondary/40 p-6">
            <div className="flex items-center justify-between font-mono text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5 text-primary">
                <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                <span>PLANTÃO ELÉTRICO 24H</span>
              </span>
              <span className="inline-flex items-center gap-1 tabular-nums">
                <Clock className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                <span>0–1H RESPOSTA</span>
              </span>
            </div>

            {/* Authored Electrical Busbar Schematic SVG */}
            <svg
              viewBox="0 0 400 170"
              className="my-auto h-36 w-full"
              fill="none"
              aria-hidden="true"
            >
              <rect
                x="16"
                y="24"
                width="96"
                height="48"
                rx="2"
                stroke="#2C2721"
                fill="#161412"
              />
              <text
                x="64"
                y="53"
                textAnchor="middle"
                fill="#F7F3EC"
                fontSize="11"
                fontFamily="monospace"
              >
                ENTRADA 220V
              </text>

              <rect
                x="152"
                y="24"
                width="96"
                height="48"
                rx="2"
                stroke="#F59E0B"
                fill="#161412"
              />
              <text
                x="200"
                y="53"
                textAnchor="middle"
                fill="#F59E0B"
                fontSize="11"
                fontFamily="monospace"
              >
                TESTE CARGA
              </text>

              <rect
                x="288"
                y="24"
                width="96"
                height="48"
                rx="2"
                stroke="#2C2721"
                fill="#161412"
              />
              <text
                x="336"
                y="53"
                textAnchor="middle"
                fill="#F7F3EC"
                fontSize="11"
                fontFamily="monospace"
              >
                NORMA NBR
              </text>

              <path
                d="M 112 48 L 152 48 M 248 48 L 288 48 M 200 72 L 200 124 L 64 124 L 64 72 M 200 124 L 336 124 L 336 72"
                stroke="#F59E0B"
                strokeWidth="1.5"
                strokeDasharray="5 5"
              />
              <circle cx="200" cy="124" r="4" fill="#F59E0B" />
            </svg>

            <p className="font-handwriting text-xs text-muted-foreground">
              Diagnóstico objetivo para quedas de disjuntor, curtos e fiação.
            </p>
          </div>
        )}
        <span className="absolute left-3 top-3 rounded-sm border border-border bg-background/90 px-2.5 py-1 font-mono text-xs font-medium text-primary backdrop-blur-sm">
          {pillar.code}
        </span>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-1 flex-col p-6">
        <h3 className="font-display text-2xl font-bold tracking-tight uppercase text-foreground sm:text-3xl">
          {pillar.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {pillar.summary}
        </p>

        <ul className="mt-5 space-y-2 border-t border-border pt-4">
          {pillar.items.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-sm text-foreground/90"
            >
              <Check
                className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 pt-2">
          <a
            href="#diagnostico"
            onClick={() => onSelectService?.(pillar.diagnosticLabel)}
            className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-primary transition-colors hover:text-accent cursor-pointer"
          >
            <span>Solicitar este serviço</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}

export function ServicesSpotlight({
  onSelectService,
}: {
  onSelectService?: (label: string) => void;
}) {
  return (
    <section
      id="servicos"
      className="border-b border-border bg-background py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-border pb-8 md:flex-row md:items-end">
          <div>
            <h2 className="font-display text-4xl font-extrabold tracking-tight uppercase text-foreground sm:text-5xl">
              Serviços executados com rigor técnico
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            Da troca de um disjuntor à iluminação completa e instalação de
            ar-condicionado com circuito exclusivo em Jacareí.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {SERVICE_PILLARS.map((pillar) => (
            <ServiceCard
              key={pillar.id}
              pillar={pillar}
              onSelectService={onSelectService}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
