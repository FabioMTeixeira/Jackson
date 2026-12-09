"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import ScrollAndSwapText from "@/components/fancy/text/scroll-and-swap-text";
import { BUSINESS, PROCESS_STEPS } from "@/lib/business-data";

export function ProcessManifesto() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 60%"],
  });
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <section
      id="processo"
      ref={containerRef}
      className="border-b border-border bg-card/40 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2 className="font-display text-4xl font-extrabold tracking-tight uppercase text-foreground sm:text-5xl lg:text-6xl">
            <ScrollAndSwapText
              containerRef={containerRef}
              offset={["0 0.85", "0 0.35"]}
              className="inline-block text-primary"
            >
              Padrão industrial
            </ScrollAndSwapText>{" "}
            <span className="text-foreground">na sua residência</span>
          </h2>

          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            Atendimento transparente do primeiro contato por foto até o teste
            final de cada circuito.
          </p>
        </div>

        {/* Energized Horizontal Busbar Progress Line (Desktop) */}
        <div
          aria-hidden="true"
          className="relative mt-10 hidden h-px w-full bg-border lg:block"
        >
          <motion.div
            className="h-full origin-left bg-primary"
            style={{ scaleX }}
          />
        </div>

        {/* 4 Steps */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((item) => (
            <div
              key={item.step}
              className="flex flex-col justify-between rounded-sm border border-border bg-card p-6"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-primary tabular-nums">{item.step}</span>
                  <span className="rounded-sm border border-border bg-secondary px-2 py-0.5 text-xs text-muted-foreground">
                    {item.tag}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold uppercase text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Authentic Founder Commitment Quote + PetricorCaligrafia Signature */}
        <div className="mt-10 rounded-sm border border-border bg-background p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <blockquote className="max-w-[62ch] text-base leading-relaxed text-foreground sm:text-lg">
              &ldquo;{BUSINESS.ownerQuote}&rdquo;
            </blockquote>
            <div className="shrink-0 text-left md:text-right">
              <div className="font-caligrafia text-3xl text-primary sm:text-4xl">
                Jackson
              </div>
              <div className="mt-1 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                Eletricista Residencial &amp; Ar-Condicionado
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
