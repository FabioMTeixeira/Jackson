"use client";

import { useState } from "react";
import { Menu, MessageCircle, Phone, X } from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/lib/business-data";

const NAV_LINKS = [
  { label: "Serviços", href: "#servicos" },
  { label: "Processo", href: "#processo" },
  { label: "Avaliações", href: "#avaliacoes" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const whatsappHref = buildWhatsAppUrl(
    "Olá Jackson! Vi seu site e gostaria de solicitar um atendimento elétrico / ar-condicionado em Jacareí."
  );

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Lockup */}
        <a
          href="#"
          className="group flex items-center gap-3 cursor-pointer"
          aria-label="Jackson Eletricista Residencial e Ar Condicionado - Início"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-sm border border-primary/50 bg-card transition-colors group-hover:border-primary">
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5 text-primary"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-xl font-bold tracking-tight uppercase text-foreground">
              Jackson
            </span>
            <span className="font-mono text-xs tracking-wider uppercase text-muted-foreground">
              Elétrica &amp; Ar-Condicionado
            </span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary cursor-pointer"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Status + CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <div className="flex items-center gap-2 rounded-sm border border-border bg-card px-3 py-1.5 font-mono text-xs text-foreground">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            <span className="tabular-nums">24H · JACAREÍ</span>
          </div>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-sm bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-accent cursor-pointer"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span className="tabular-nums">{BUSINESS.phoneDisplay}</span>
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-border bg-card text-foreground md:hidden cursor-pointer"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-border bg-card px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Menu mobile">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-sm px-3 py-2 text-base font-medium text-foreground transition-colors hover:bg-secondary cursor-pointer"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 grid grid-cols-1 gap-2 border-t border-border pt-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-sm bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground cursor-pointer"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp 24h · {BUSINESS.phoneDisplay}
              </a>
              <a
                href={BUSINESS.telHref}
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground cursor-pointer"
              >
                <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
                Ligar agora
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
