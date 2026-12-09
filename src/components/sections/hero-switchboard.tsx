"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { SmokeRing } from "@paper-design/shaders-react";
import { motion } from "motion/react";
import {
  Camera,
  CheckCircle2,
  Lightbulb,
  MessageCircle,
  ShieldCheck,
  Snowflake,
  Star,
  Zap,
} from "lucide-react";
import LetterSwapForward from "@/components/fancy/text/letter-swap-forward-anim";
import NumberTicker from "@/components/fancy/text/basic-number-ticker";
import { BUSINESS, buildWhatsAppUrl } from "@/lib/business-data";

interface CircuitState {
  c01: boolean; // Iluminação LED & Spots
  c02: boolean; // Quadro DIN · NBR 5410
  c03: boolean; // Ar-Condicionado · Circuito Dedicado
}

export function HeroSwitchboard() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [circuits, setCircuits] = useState<CircuitState>({
    c01: true,
    c02: true,
    c03: true,
  });

  useEffect(() => {
    setMounted(true);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const toggleCircuit = (key: keyof CircuitState) => {
    setCircuits((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const activeCount = Object.values(circuits).filter(Boolean).length;
  const whatsappHref = buildWhatsAppUrl(
    "Olá Jackson! Preciso de atendimento elétrico / ar-condicionado em Jacareí."
  );

  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-border bg-background pt-10 pb-16 sm:pt-14 sm:pb-24"
    >
      {/* Single WebGL Shader Background (SmokeRing) */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        {mounted && (
          <SmokeRing
            className="h-full w-full opacity-35"
            colorBack="#0C0B0A"
            colors={["#F59E0B", "#92400E", "#451A03"]}
            speed={reducedMotion ? 0 : 0.35}
            thickness={0.48}
            radius={0.72}
            innerShape={0.6}
            noiseScale={1.8}
            noiseIterations={4}
            fit="cover"
          />
        )}
        {/* Contrast scrim guaranteeing >= 14:1 legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/85 via-background/75 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/75 to-transparent" />
      </div>

      {/* Animated SVG Power Busbars on Load */}
      <svg
        className="pointer-events-none absolute inset-x-0 top-0 h-full w-full opacity-25"
        viewBox="0 0 1440 720"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <motion.path
          d="M 0 112 L 540 112 L 572 144 L 1440 144"
          stroke="#F59E0B"
          strokeWidth="1"
          initial={{ pathLength: reducedMotion ? 1 : 0, opacity: 0.3 }}
          animate={{ pathLength: 1, opacity: 0.7 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        />
        <motion.path
          d="M 0 608 L 780 608 L 812 576 L 1440 576"
          stroke="#F59E0B"
          strokeWidth="1"
          initial={{ pathLength: reducedMotion ? 1 : 0, opacity: 0.2 }}
          animate={{ pathLength: 1, opacity: 0.55 }}
          transition={{ duration: 1.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Direct Headline, Actions & Real Google Metrics */}
          <div className="lg:col-span-6">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            >
              <h1 className="font-display text-5xl leading-[0.94] font-extrabold tracking-tight uppercase text-foreground sm:text-6xl lg:text-[4.25rem]">
                Elétrica residencial{" "}
                <span className="inline-block text-primary">
                  <LetterSwapForward
                    label="dentro das normas"
                    staggerDuration={0.025}
                    className="inline-flex justify-start"
                  />
                </span>{" "}
                e ar-condicionado em Jacareí.
              </h1>

              <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-muted-foreground sm:text-lg">
                Quadros de disjuntores organizados, iluminação arquitetônica e
                instalação de ar-condicionado com circuito exclusivo.{" "}
                <span className="font-medium text-foreground">
                  Atendimento 24 horas
                </span>{" "}
                no Jardim Primavera e toda Jacareí com resposta média em{" "}
                <span className="font-mono text-primary">0–1h</span>.
              </p>
            </motion.div>

            {/* Primary & Secondary CTAs */}
            <motion.div
              className="mt-8 flex flex-wrap items-center gap-3"
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.12,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-sm bg-primary px-6 py-3.5 text-sm font-bold tracking-wide uppercase text-primary-foreground transition-colors hover:bg-accent cursor-pointer"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Chamar no WhatsApp · 24h</span>
              </a>

              <a
                href="#diagnostico"
                className="inline-flex items-center gap-2 rounded-sm border border-border bg-card px-5 py-3.5 text-sm font-semibold text-foreground transition-colors hover:border-primary/60 hover:bg-secondary cursor-pointer"
              >
                <Camera className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>Diagnóstico por foto</span>
              </a>
            </motion.div>

            {/* Real Google Maps Proof Strip */}
            <motion.div
              className="mt-10 grid grid-cols-3 border border-border bg-card/90 divide-x divide-border rounded-sm"
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.22,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <div className="p-3.5 sm:p-4">
                <div className="flex items-center gap-1.5 font-display text-2xl font-bold text-foreground tabular-nums sm:text-3xl">
                  <span>5,0</span>
                  <Star
                    className="h-4 w-4 fill-primary text-primary sm:h-5 sm:w-5"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-1 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  Nota no Google
                </p>
              </div>

              <div className="p-3.5 sm:p-4">
                <div className="font-display text-2xl font-bold text-foreground tabular-nums sm:text-3xl">
                  <NumberTicker
                    from={0}
                    target={BUSINESS.reviewCount}
                    transition={{ duration: 0.75, ease: "easeOut" }}
                  />
                  <span className="text-primary">× 5★</span>
                </div>
                <p className="mt-1 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  Avaliações reais
                </p>
              </div>

              <div className="p-3.5 sm:p-4">
                <div className="font-display text-2xl font-bold text-foreground tabular-nums sm:text-3xl">
                  <NumberTicker
                    from={0}
                    target={24}
                    transition={{ duration: 0.65, ease: "easeOut" }}
                  />
                  <span className="text-primary">h</span>
                </div>
                <p className="mt-1 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  Plantão Seg–Dom
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Interactive "Quadro de Comando Vivo" */}
          <motion.div
            className="lg:col-span-6"
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.65,
              delay: 0.16,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <div className="overflow-hidden rounded-sm border border-border bg-card">
              {/* Schematic Header */}
              <div className="flex items-center justify-between border-b border-border bg-secondary/70 px-4 py-2.5">
                <div className="flex items-center gap-2 font-mono text-xs text-foreground">
                  <Zap className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  <span>QUADRO DE COMANDO VIVO</span>
                </div>
                <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground tabular-nums">
                  <span>
                    {activeCount}/3 CIRCUITOS ATIVOS
                  </span>
                  <span
                    className={`h-2 w-2 rounded-full transition-colors ${
                      activeCount > 0 ? "bg-primary" : "bg-muted-foreground/40"
                    }`}
                    aria-hidden="true"
                  />
                </div>
              </div>

              {/* Reactive Architectural Photo Viewport */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-background">
                <Image
                  src="/images/hero-lighting-wood.jpg"
                  alt="Forro amadeirado com spots pretos embutidos e iluminação quente em LED executada por Jackson Eletricista"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className={`object-cover transition-all duration-500 ${
                    circuits.c01
                      ? "brightness-105 contrast-[1.03] saturate-105"
                      : "brightness-[0.38] contrast-95 saturate-50"
                  }`}
                />

                {/* C02 Reactive Busbar Trace Overlay */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 600 450"
                  className={`pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-300 ${
                    circuits.c02 ? "opacity-90" : "opacity-15"
                  }`}
                  fill="none"
                >
                  <path
                    d="M 24 38 L 210 38 L 228 56 L 576 56"
                    stroke="#F59E0B"
                    strokeWidth="1.5"
                    strokeDasharray={circuits.c02 && !reducedMotion ? "6 6" : "none"}
                  >
                    {circuits.c02 && !reducedMotion && (
                      <animate
                        attributeName="stroke-dashoffset"
                        from="24"
                        to="0"
                        dur="1.4s"
                        repeatCount="indefinite"
                      />
                    )}
                  </path>
                </svg>

                {/* Status HUD Badges inside Frame */}
                <div className="pointer-events-none absolute inset-x-3 top-3 flex flex-wrap items-center justify-between gap-2">
                  <div
                    className={`inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1 font-mono text-xs backdrop-blur-md transition-all duration-300 ${
                      circuits.c02
                        ? "border-primary/60 bg-background/85 text-foreground"
                        : "border-border bg-background/80 text-muted-foreground"
                    }`}
                  >
                    <ShieldCheck
                      className={`h-3.5 w-3.5 ${
                        circuits.c02 ? "text-primary" : "text-muted-foreground"
                      }`}
                      aria-hidden="true"
                    />
                    <span>
                      {circuits.c02 ? "220V · DR / DPS ATIVO" : "BARRAMENTO EM ESPERA"}
                    </span>
                  </div>

                  <div
                    className={`inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1 font-mono text-xs backdrop-blur-md transition-all duration-300 ${
                      circuits.c03
                        ? "border-sky-400/50 bg-background/85 text-sky-200"
                        : "border-border bg-background/80 text-muted-foreground"
                    }`}
                  >
                    <Snowflake
                      className={`h-3.5 w-3.5 ${
                        circuits.c03 ? "text-sky-400" : "text-muted-foreground"
                      }`}
                      aria-hidden="true"
                    />
                    <span>
                      {circuits.c03
                        ? "CIRCUITO AR DEDICADO · OK"
                        : "CIRCUITO AR DESLIGADO"}
                    </span>
                  </div>
                </div>

                {/* C03 Cool Airflow Ribbon when AC circuit is active */}
                {circuits.c03 && (
                  <motion.div
                    aria-hidden="true"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0.2, 0.55, 0.2] }}
                    transition={
                      reducedMotion
                        ? { duration: 0 }
                        : { duration: 3.2, repeat: Infinity, ease: "easeInOut" }
                    }
                    className="pointer-events-none absolute right-0 top-12 h-24 w-48 bg-gradient-to-l from-sky-400/20 via-sky-300/5 to-transparent blur-xl"
                  />
                )}
              </div>

              {/* 3 Interactive DIN Circuit Breakers */}
              <div className="border-t border-border bg-card">
                <div className="grid grid-cols-1 divide-y divide-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                  {/* C01 */}
                  <button
                    type="button"
                    role="switch"
                    aria-checked={circuits.c01}
                    onClick={() => toggleCircuit("c01")}
                    className={`flex items-center justify-between px-4 py-3 text-left transition-colors cursor-pointer ${
                      circuits.c01
                        ? "bg-secondary text-foreground"
                        : "bg-background/60 text-muted-foreground hover:bg-secondary/40"
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 font-mono text-xs text-primary">
                        <Lightbulb className="h-3 w-3" aria-hidden="true" />
                        <span>C01 · 10A</span>
                      </div>
                      <div className="truncate text-xs font-semibold">
                        Spots &amp; LED
                      </div>
                    </div>
                    <span
                      aria-hidden="true"
                      className={`ml-2 flex h-6 w-10 shrink-0 items-center rounded-sm border p-0.5 transition-colors ${
                        circuits.c01
                          ? "justify-end border-red-500/70 bg-red-600/20"
                          : "justify-start border-border bg-background"
                      }`}
                    >
                      <span
                        className={`h-4 w-4 rounded-[2px] transition-colors ${
                          circuits.c01 ? "bg-red-500" : "bg-muted-foreground/50"
                        }`}
                      />
                    </span>
                  </button>

                  {/* C02 */}
                  <button
                    type="button"
                    role="switch"
                    aria-checked={circuits.c02}
                    onClick={() => toggleCircuit("c02")}
                    className={`flex items-center justify-between px-4 py-3 text-left transition-colors cursor-pointer ${
                      circuits.c02
                        ? "bg-secondary text-foreground"
                        : "bg-background/60 text-muted-foreground hover:bg-secondary/40"
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 font-mono text-xs text-primary">
                        <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                        <span>C02 · 40A</span>
                      </div>
                      <div className="truncate text-xs font-semibold">
                        Quadro DIN
                      </div>
                    </div>
                    <span
                      aria-hidden="true"
                      className={`ml-2 flex h-6 w-10 shrink-0 items-center rounded-sm border p-0.5 transition-colors ${
                        circuits.c02
                          ? "justify-end border-red-500/70 bg-red-600/20"
                          : "justify-start border-border bg-background"
                      }`}
                    >
                      <span
                        className={`h-4 w-4 rounded-[2px] transition-colors ${
                          circuits.c02 ? "bg-red-500" : "bg-muted-foreground/50"
                        }`}
                      />
                    </span>
                  </button>

                  {/* C03 */}
                  <button
                    type="button"
                    role="switch"
                    aria-checked={circuits.c03}
                    onClick={() => toggleCircuit("c03")}
                    className={`flex items-center justify-between px-4 py-3 text-left transition-colors cursor-pointer ${
                      circuits.c03
                        ? "bg-secondary text-foreground"
                        : "bg-background/60 text-muted-foreground hover:bg-secondary/40"
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 font-mono text-xs text-sky-400">
                        <Snowflake className="h-3 w-3" aria-hidden="true" />
                        <span>C03 · 20A</span>
                      </div>
                      <div className="truncate text-xs font-semibold">
                        Ar Split 220V
                      </div>
                    </div>
                    <span
                      aria-hidden="true"
                      className={`ml-2 flex h-6 w-10 shrink-0 items-center rounded-sm border p-0.5 transition-colors ${
                        circuits.c03
                          ? "justify-end border-red-500/70 bg-red-600/20"
                          : "justify-start border-border bg-background"
                      }`}
                    >
                      <span
                        className={`h-4 w-4 rounded-[2px] transition-colors ${
                          circuits.c03 ? "bg-red-500" : "bg-muted-foreground/50"
                        }`}
                      />
                    </span>
                  </button>
                </div>

                <p className="border-t border-border px-4 py-2.5 font-handwriting text-xs text-muted-foreground">
                  Acione os disjuntores acima para testar os circuitos da obra —
                  organização e identificação real em cada entrega.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
