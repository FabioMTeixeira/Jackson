import type { Metadata } from "next";
import { Barlow_Condensed, IBM_Plex_Mono, Inter } from "next/font/google";
import localFont from "next/font/local";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll";
import "./globals.css";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

const petricorCaligrafia = localFont({
  src: "../../public/fonts/PetricorCaligrafia.woff2",
  variable: "--font-caligrafia",
  weight: "100 600",
  display: "swap",
});

const petricor = localFont({
  src: "../../public/fonts/Petricor.woff2",
  variable: "--font-handwriting",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Jackson Eletricista Residencial e Ar Condicionado | Atendimento 24h em Jacareí - SP",
  description:
    "Eletricista residencial e instalação de ar-condicionado em Jacareí - SP com atendimento 24 horas. Quadros DIN, iluminação arquitetônica, disjuntores dedicados e inspeções dentro das normas. Nota 5,0 ★ no Google.",
  keywords: [
    "eletricista residencial Jacareí",
    "eletricista 24 horas Jacareí",
    "instalação de ar condicionado Jacareí",
    "quadro de disjuntores Jacareí",
    "Jackson eletricista Jardim Primavera",
  ],
  openGraph: {
    title: "Jackson Eletricista Residencial e Ar Condicionado · 24h em Jacareí",
    description:
      "Serviço elétrico dentro das normas, iluminação residencial e ar-condicionado com circuito dedicado. 5,0 ★ (24 avaliações) e resposta em até 1 hora.",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`dark ${barlowCondensed.variable} ${inter.variable} ${ibmPlexMono.variable} ${petricorCaligrafia.variable} ${petricor.variable}`}
    >
      <body className="min-h-screen bg-background text-foreground font-sans antialiased">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
