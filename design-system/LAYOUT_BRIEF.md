# Layout Brief · Jackson Eletricista Residencial e Ar Condicionado

> **Contrato da Esteira:** Este documento foi gerado na **Etapa 01 (`layout-variations`)** e é **soberano** sobre defaults genéricos.
> Na **Etapa 02 (`ui-ux-pro-max`)**, leia este arquivo antes de rodar `search.py` e garanta que `MASTER.md` preserve exatamente a paleta, tema, caligrafia (`Petricor`), tipografia, geometria, arquitetura do Hero, componentes `Fancy`, shaders `Paper`, cadência `Lenis`, blocos do miolo e layout de comentários definidos abaixo.

---

## 1. Diagnóstico, Posicionamento & Anti-Repetição

- **Empresa:** `Jackson eletricista residencial e Ar condicionado`
- **Cidade / Região:** Jardim Primavera, Jacareí - SP (`R. dos Amarílis, 262 - Jardim Primavera, Jacareí - SP, 12306-390` · Plus Code `P28X+HP`)
- **Contato & Horários Reais:** `(12) 99788-9091` · `https://wa.me/5512997889091` · **Atendimento 24 horas** (segunda a domingo, 24h)
- **Reputação Real no Google:** `5,0 ★` com **24 avaliações** (24 cinco estrelas, 0 abaixo de cinco) · Tópicos destacados pelos clientes: `preço (8)`, `honesto (2)`, `disjuntor (2)`, `educado (2)`, `Tempo de resposta: 0–1 h`, `Avaliação de preço: Ótimo preço`
- **Posicionamento escolhido:** **Obsidiana Arquitetônica & Filamento Âmbar · Quadro de Comando Vivo 24h** (`pal-obsidian-amber` + `geo-sharp` + `type-condensed-graphic`)
- **Por que esta direção combina com o cliente:** As fotos reais de Jackson no Google Maps mostram projetos residenciais de iluminação quente em forro de madeira com spots pretos embutidos, sanca de LED indireta, arandelas externas ao entardecer, interruptor touch preto com LED e um quadro de disjuntores DIN branco impecavelmente montado com legenda de circuitos. Além disso, suas avaliações destacam atendimento **24 horas**, resposta em **0–1h**, avaliação prévia por foto, execução seguindo normas industriais e instalação conjunta de ar-condicionado e disjuntor dedicado. A estética escura em **Obsidiana Quente (`#0C0B0A`) + Âmbar Filamento (`#F59E0B`)** combinada com um **Quadro de Comando Vivo** interativo na Home traduz exatamente essa precisão elétrica e arquitetônica.
- **Anti-repetição (workspace — 6 projetos irmãos auditados):**
  - **`gr3-climatizacao`:** `hero-editorial-panoramic` + `header-topbar`, claro `pal-paper-sage` (`#FAF8F3`), `Outfit` + `DM Sans`, `PaperTexture` + `FlutedGlass`, `vertical-cut-reveal` + `stacking-cards`, `reviews-featured-grid`.
  - **`lo-ar-condicionado`:** `hero-dark-contrast` + `header-floating-pill`, escuro `#080D16` + `#22D3EE`, `Syne` + `DM Sans`, `GodRays` + `ImageDithering`, `text-rotate` + `media-between-text`, `reviews-editorial-slider`.
  - **`litoservice-climatizacao`:** `hero-bento` + `header-minimal`, claro `pal-terracotta-warm` (`#F5F2EB`), `Instrument Serif` + `Figtree`, `geo-soft`, `GrainGradient` + `Water`, `text-highlighter` + `parallax-floating` + `elastic-line`, `reviews-masonry`.
  - **`wesley-ar-condicionado`:** `hero-media-between-text` + `header-minimal`, claro `pal-mineral-ice` (`#F3F6FA`), `Space Grotesk` + `Plus Jakarta Sans` + `JetBrains Mono`, `geo-brutal-clean` (`0rem`), `DotOrbit`, `scramble-in` + `box-carousel`, `reviews-svg-marquee`.
  - **`prado-refrigeracao-climatizacao`:** `hero-fullbleed-overlay` + `header-topbar`, escuro `pal-forest-night` (`#0A1A17` + `#34D399`), `Bricolage Grotesque` + `Manrope`, `geo-pill`, `MeshGradient`, `letter-3d-swap` + `float`/`circling-elements`, `reviews-featured-grid`.
  - **`ms-ar-condicionados`:** `hero-split` + `header-floating-pill`, claro `pal-brand-custom` (`#F6F7F9` + `#102554`), `Sora` + `DM Sans`, `geo-sharp`, `Waves`, `vertical-cut-reveal` + `stacking-cards`, `reviews-editorial-slider`.
  - **Diferenciação 100% exclusiva do `jackson-eletricista-ar-condicionado`:**
    - **Hero & Header:** `hero-dark-contrast` com **Quadro de Comando Vivo** interativo na Home (3 disjuntores DIN clicáveis que acendem/desligam iluminação, barramento elétrico e circuito de ar-condicionado em tempo real) + `header-minimal` com indicador ao vivo `24H · JACAREÍ`.
    - **Tema & Paleta:** `pal-obsidian-amber` — Obsidiana Quente `#0C0B0A`, Grafite `#161412`, Marfim Filamento `#F7F3EC`, Âmbar Filamento `#F59E0B` e Ouro LED `#FBBF24` (nunca combinada nos 6 projetos irmãos).
    - **Tipografia & Caligrafia:** `Barlow Condensed` (headings arquitetônicos) + `Inter` (corpo limpo) + `IBM Plex Mono` (IDs de circuito `C01–C03`, `NBR 5410`, `24H`, `0–1h`, `5,0 ★`) + `PetricorCaligrafia` exclusivamente na assinatura de Jackson + `Petricor` em notas de legenda.
    - **Geometria & Lenis:** `geo-sharp` (`--radius: 0.25rem`, bordas finas `1px solid #2C2721`) + `lenis-cinematic-heavy` (`lerp: 0.065`, `wheelMultiplier: 0.9`).
    - **Shaders & Cinética:** `SmokeRing` (`@paper-design/shaders-react`) no fundo do Hero + `letter-swap-forward-anim` no destaque do H1/CTA + `basic-number-ticker` nas métricas reais (`5,0`, `24`, `24h`) + `scroll-and-swap-text` no manifesto do processo.

---

## 2. Alavanca 1 · Hero, Header & Cadência `Lenis`

- **Formato do Hero:** `hero-dark-contrast` (com Quadro de Comando Vivo interativo à direita)
- **Header:** `header-minimal` (barra fixa minimalista escura com emblema geométrico `J`, indicador `24H · JACAREÍ`, 3 links âncora e CTA WhatsApp `(12) 99788-9091`)
- **Cadência de Scroll (`darkroomengineering/lenis`):** `lenis-cinematic-heavy`
  - **Parâmetros `ReactLenis`:** `lerp: 0.065, wheelMultiplier: 0.9, smoothWheel: true` (desativado automaticamente quando `prefers-reduced-motion: reduce`)
- **Composição acima da dobra:**
  - Fundo WebGL `SmokeRing` (`@paper-design/shaders-react`) sutil sobre `#0C0B0A` com anéis em `#F59E0B` / `#92400E` em baixa opacidade + scrim escuro garantindo contraste ≥ 14:1.
  - Linhas de barramento SVG em cobre/âmbar se energizando na entrada da página (`pathLength: 0 → 1`).
  - **Esquerda (6 cols):** Eyebrow mono (`JARDIM PRIMAVERA · JACAREÍ - SP · 24 HORAS`), H1 em `Barlow Condensed` com `LetterSwapForward` no destaque, subtítulo objetivo sobre elétrica residencial, iluminação arquitetônica, quadros DIN e ar-condicionado com circuito dedicado, dois CTAs (`Chamar no WhatsApp · 24h` + `Diagnóstico por foto`) e barra de métricas reais com `basic-number-ticker` (`5,0 ★ · 24 avaliações`, `0–1h · resposta`, `24h · seg a dom`).
  - **Direita (6 cols):** **Quadro de Comando Vivo** — foto real de forro amadeirado com iluminação quente (`hero-lighting-wood.png`, `aspect-[4/3]`) sobreposta por camadas reativas (feixes de luz quente, pulso de barramento `220V · DR / DPS` e fluxo de ar do circuito dedicado) controladas por **3 disjuntores DIN interativos** (`C01 Iluminação LED`, `C02 Quadro DIN`, `C03 Ar-Condicionado`).

---

## 3. Alavanca 2 · Caligrafia (`Petricor`), Tipografia, Tema & Geometria

- **Combo Tipográfico & Caligráfico:** `type-condensed-graphic`
  - **Heading Font:** `Barlow Condensed` (`600`, `700`, `800`)
  - **Body Font:** `Inter` (`400`, `500`, `600`, `700`)
  - **Mono Font:** `IBM Plex Mono` (`400`, `500`, `600`)
  - **Papel da Família `Petricor` (`marioluciofjr/petricor`):**
    - `PetricorCaligrafia` (`wght 400–600`, `font-feature-settings: "calt" 1, "kern" 1`) exclusivamente na assinatura de compromisso de Jackson.
    - `Petricor` (`wght 300–600`) em notas curtas de legenda e instrução do quadro interativo.
- **Geometria:** `geo-sharp`
  - **`--radius`:** `0.25rem` (`rounded-sm`)
  - **Bordas e Sombras:** Bordas arquitetônicas `1px solid #2C2721`, sem sombras pesadas ou gradientes genéricos.
- **Tema & Paleta (`pal-obsidian-amber`):**
  - **Tema base:** Escuro Obsidiana Arquitetônica & Filamento Âmbar
  - **Primary:** `#F59E0B` (Âmbar Filamento — On Primary: `#140E04`, contraste AAA > 9.5:1)
  - **Background:** `#0C0B0A` (Obsidiana Quente)
  - **Surface / Card:** `#161412` (Grafite Fosco; Secondary/Muted: `#211D19`)
  - **Foreground / Text:** `#F7F3EC` (Marfim Filamento, contraste > 16:1)
  - **Accent / CTA:** `#FBBF24` (Ouro LED — On Accent: `#140E04`)
  - **Border / Muted Foreground:** `#2C2721` / `#B5AA9A`

---

## 4. Alavanca 3 · Motor Cinético (`Fancy`) & Miolo da Página

- **Tipografia Cinética (`danielpetho/fancy`):** `letter-swap-forward-anim` (Hero highlight/CTA) + `basic-number-ticker` (métricas reais) + `scroll-and-swap-text` (manifesto do processo).
- **Complemento `magic-ui` na Etapa 04:** Nenhum.
- **Componentes de miolo selecionados:**
  - Grade 2×2 de Especialidades com spotlight reativo ao cursor (`#servicos` — *Quadros DIN & Disjuntores*, *Iluminação Arquitetônica & Externa*, *Ar-Condicionado + Circuito Dedicado*, *Inspeção, Fiação & Emergência 24h* com diagrama elétrico SVG animado).
  - Manifesto & Linha do Tempo Energizada (`#processo` — `scroll-and-swap-text` + barramento SVG `01 → 04` animado no scroll + citação real e assinatura `PetricorCaligrafia`).
  - Diagnóstico Rápido por Foto/WhatsApp (`#diagnostico` — seletor de serviço, urgência 24h e bairro de Jacareí montando mensagem para `(12) 99788-9091`).
  - `reviews-masonry` (`#avaliacoes` — 8 avaliações reais completas do Google Maps + respostas do proprietário).
  - `faq-coverage` (`#duvidas` — endereço completo em Jardim Primavera, atendimento 24h e 5 dúvidas objetivas).
- **Ordem exata das seções:**
  1. `Header` (`header-minimal`)
  2. `Hero` (`hero-dark-contrast` + `SmokeRing` + Quadro de Comando Vivo)
  3. `Serviços & Especialidades` (`#servicos` — grade 2×2 com spotlight)
  4. `Processo & Padrão Técnico` (`#processo` — `scroll-and-swap-text` + barramento `01 → 04` + assinatura `PetricorCaligrafia`)
  5. `Diagnóstico Rápido WhatsApp` (`#diagnostico` — `(12) 99788-9091`)
  6. `Avaliações Reais 5,0 ★` (`#avaliacoes` — `reviews-masonry` com 8 depoimentos reais)
  7. `Área de Atendimento & Dúvidas` (`#duvidas` — `faq-coverage`)
  8. `CTA Final` (`cta-split-map` — endereço, 24h, WhatsApp, ligação e Google Maps)
  9. `Footer`

---

## 5. Alavanca 4 · Fundos, Estilo das Imagens (`Paper Shaders`) & Comentários

- **Shader de Fundo (`@paper-design/shaders-react` — máx. 1):** `SmokeRing`
  - **Onde aplicar & cores:** Apenas no fundo do Hero sobre `#0C0B0A` com anéis sutis em `#F59E0B` e `#78350F`, scrim escuro garantindo contraste ≥ 14:1 e `speed={0}` quando `prefers-reduced-motion: reduce`.
- **Estilo das Imagens (`@paper-design/shaders-react` + Enquadramento):** `img-clean-arch`
  - **Aplicação:** Máxima nitidez fotográfica via `next/image` com cantos precisos (`rounded-sm`), borda `1px solid #2C2721` e revelação limpa (mantendo apenas 1 canvas WebGL na página).
  - **Assunto das fotos:** Forro amadeirado com spots pretos e LED quente (`hero-lighting-wood.png`), quadro de disjuntores DIN branco com legenda (`breaker-panel-din.png`), split inverter com interruptor touch preto (`ac-dedicated-install.png`) e varanda externa com arandelas quentes ao entardecer (`exterior-warm-lighting.png`).
  - **Origem das imagens:** Assets locais otimizados em `public/images/` baseados exclusivamente nos cenários reais observados na galeria do Google Maps da empresa.
- **Layout dos Comentários:** `reviews-masonry` (3 colunas assimétricas com 8 avaliações reais verificadas do Google Maps: Tácilla de Sousa Quaresma, Elvis Anton Ribeiro, Alexandre Francisco Reis Silva, Cintia Bianchini, Humberto Pupio, Jeremias Moura Costa, Luciano Rodrigo e construart Preto).

---

## 6. Instrução para a Etapa 02 (`ui-ux-pro-max`)

```bash
python .agents/skills/ui-ux-pro-max/scripts/search.py "home services residential electrician architectural lighting air conditioning dark obsidian amber animated" --design-system --persist -p "Jackson Eletricista Residencial e Ar Condicionado" --output-dir "jackson-eletricista-ar-condicionado"
```

- Após gerar o `MASTER.md`, valide e **sobrescreva** no `MASTER.md` as seções de **Color Palette**, **Typography** (mantendo `Barlow Condensed` + `Inter` + `IBM Plex Mono` + `PetricorCaligrafia` + `Petricor`) e **Section Order** caso o script retorne cores/fontes genéricas divergentes deste `LAYOUT_BRIEF.md`.
