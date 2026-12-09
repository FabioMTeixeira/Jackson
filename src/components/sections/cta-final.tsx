import { ExternalLink, MessageCircle, Phone } from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/lib/business-data";

export function CtaFinal() {
  const whatsappHref = buildWhatsAppUrl(
    "Olá Jackson! Gostaria de solicitar um orçamento ou atendimento em Jacareí."
  );

  return (
    <section className="border-b border-border bg-secondary/40 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 rounded-sm border border-primary/40 bg-card p-8 sm:p-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-4xl font-extrabold tracking-tight uppercase text-foreground sm:text-5xl">
              Precisa de eletricista ou ar-condicionado agora?
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Atendimento 24 horas em Jacareí com resposta média em 0–1h,
              ferramentas adequadas e orçamento claro.
            </p>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-5">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-sm bg-primary px-6 py-4 text-sm font-bold tracking-wide uppercase text-primary-foreground transition-colors hover:bg-accent cursor-pointer"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Chamar no WhatsApp · {BUSINESS.phoneDisplay}</span>
            </a>

            <div className="grid grid-cols-2 gap-3">
              <a
                href={BUSINESS.telHref}
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-border bg-background px-4 py-3 text-xs font-semibold uppercase tracking-wider text-foreground transition-colors hover:border-primary cursor-pointer"
              >
                <Phone className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                <span>Ligar 24h</span>
              </a>
              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-border bg-background px-4 py-3 text-xs font-semibold uppercase tracking-wider text-foreground transition-colors hover:border-primary cursor-pointer"
              >
                <span>Google Maps</span>
                <ExternalLink
                  className="h-3.5 w-3.5 text-primary"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
