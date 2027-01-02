---
name: Meralto
description: Editorial técnico premium. Autoridade, precisão e sobriedade.
colors:
  rose: "#FF2056"
  graphite: "#202020"
  soft-white: "#FAF7F5"
  rose-texto: "#AD0D36"
  painel: "#292929"
  texto-secundario-escuro: "#B8B4B5"
  linha-clara: "rgba(32,32,32,.16)"
  linha-escura: "rgba(250,247,245,.20)"
typography:
  display:
    fontFamily: "Inter, Arial, sans-serif"
    fontWeight: 700
    lineHeight: 1.04
  subtitle:
    fontFamily: "Inter, Arial, sans-serif"
    fontWeight: 500
    lineHeight: 1.38
  body:
    fontFamily: "Inter, Arial, sans-serif"
    fontWeight: 400
    lineHeight: 1.45
rounded:
  md: "12px"
spacing:
  base: "8px"
  safe-area: "72px"
---

# Design System: Meralto

> Origem: Brand-Kit, commit `b0acbd6`. Arquivos: `01_Meralto_Brand_System_V2.1.md`, `04_Referencias_Layout.md`, `Meralto_Brand_Guidelines_V2.1.html`, `design-tokens.css` e `editorial-layout.css`.
> As seções abaixo registram o que o Brand-Kit define. O que foi derivado para o site está separado em **Aplicação no site**.
> Os valores usados no código ficam em `src/styles/global.css`. O arquivo `.impeccable/design.json` entra na revisão final, com as páginas prontas.

## Overview

**Direção: "Editorial técnico premium".**

A marca comunica autoridade, precisão e sobriedade. A tipografia conduz a leitura, e o contraste de escala faz o trabalho que outros sistemas entregam a ornamentos. Cada peça tem uma ideia central.

O Rose é acento, não preenchimento. As superfícies são sólidas, os traços são finos e a assimetria aparece quando ajuda a leitura.

O estilo "Premium 3D Editorial" do Brand-Kit vale para o Instagram. Não se aplica ao site.

**Características:**

- Tipografia à esquerda, com títulos grandes em poucas linhas.
- Áreas amplas de respiro.
- Alternância entre Graphite e Soft White.
- Linhas, nós e círculos apenas quando apoiam a mensagem.

## Colors

Três cores principais e três tons funcionais. Não existem outras.

### Primary

- **Meralto Rose** (#FF2056): símbolo, ênfase em títulos grandes, traços e pontos de destaque.

### Neutral

- **Graphite** (#202020): texto principal e fundos escuros.
- **Soft White** (#FAF7F5): fundos claros e texto sobre fundo escuro.

### Tons funcionais

- **Rose para texto** (#AD0D36): texto pequeno de destaque sobre fundo claro.
- **Painel** (#292929): superfície sobre Graphite.
- **Texto secundário** (#B8B4B5): apenas sobre fundo escuro.
- **Linhas**: Graphite a 16% sobre claro e Soft White a 20% sobre escuro. São transparências das cores da marca.

### Contraste medido (WCAG 2.2)

| Combinação | Razão | Uso permitido |
| --- | --- | --- |
| Graphite sobre Soft White | 15,28 | Qualquer texto |
| #AD0D36 sobre Soft White | 6,82 | Qualquer texto |
| #B8B4B5 sobre Graphite | 7,94 | Qualquer texto |
| #B8B4B5 sobre Painel | 7,09 | Qualquer texto |
| Rose sobre Graphite | 4,34 | Texto grande, traços e ícones |
| Rose sobre Painel | 3,87 | Texto grande, traços e ícones |
| Rose sobre Soft White | 3,52 | Texto grande, traços e ícones |
| #AD0D36 sobre Graphite | 2,24 | Nenhum |
| #B8B4B5 sobre Soft White | 1,92 | Nenhum |

Texto grande: a partir de 24 px, ou de 18,66 px em negrito.

**Regra do Rose grande.** Rose só vira texto em tamanho grande, sobre qualquer fundo. As peças do Brand-Kit usam Rose em rótulos pequenos sobre Graphite, combinação que fica em 4,34 e não atinge os 4,5 exigidos pelo nível AA.

## Typography

**Fonte:** Inter, com Arial e sans-serif como alternativas. Regular e Medium no texto, Semibold e Bold nos títulos.

### Hierarchy

Escalas do Brand-Kit para peças de 1080 × 1350 px. Servem de proporção para o site, não de valor final.

- **Título** (64 a 88 px, entrelinha 1,04): impacto, em poucas linhas.
- **Subtítulo** (28 a 36 px, entrelinha 1,38): contexto imediato.
- **Texto de apoio** (22 a 28 px): legibilidade.
- **Metadados** (17 a 20 px): somente o essencial.

Títulos usam espacejamento negativo, de -0,045em a -0,06em nas peças.

## Layout

- Grid flexível de 12 colunas conceituais, com ritmo em múltiplos de 8 px.
- Margem de segurança de 72 px na peça de referência.
- Header, conteúdo e footer no fluxo normal, com Grid ou Flex.
- Colunas com `minmax(0, 1fr)`. Nunca usar `overflow: hidden` para esconder erro de composição.
- Header e footer separados do conteúdo por uma linha fina.

## Elevation & Depth

Superfícies sólidas, sem sombra. A profundidade vem da troca entre Graphite, Painel e Soft White.

## Shapes

Raio de 12 px em painéis e diagramas. Traços de 1 a 2 px. Círculos completos em nós e no motivo.

## Components

O Brand-Kit define elementos de composição, não componentes de interface.

### Motivo da marca

Linha fina Rose que passa por nós e chega a círculos concêntricos. Geometria original, em `viewBox="0 0 800 290"`:

- Círculos em `(580, 145)`, com raios 35, 70, 100 e 130. Opacidade 1, 1, .75 e .5.
- Eixos: `M0 145H800M580 0V290`, com opacidade .5.
- Percurso: `M100 145L230 65H430L580 145`, com traço de 2.
- Nós: `(100, 145)`, `(230, 65)` e `(430, 65)` com raio 5. `(580, 145)` com raio 7.

### Lista em linhas

Itens separados por linha fina, com título em destaque e descrição abaixo.

### Diagrama em etapas

Nós circulares ligados por um traço Rose de 1 px.

### Painel

Superfície Graphite sobre fundo claro, com raio de 12 px e itens separados por linha.

### Logotipo

- Variante horizontal clara em fundo claro e escura em fundo escuro.
- Mínimos: símbolo com 24 px e logo horizontal com 140 px.
- Área livre de pelo menos 1/4 da altura do símbolo.
- O Brand-Kit registra que os contornos do SVG ainda dependem de conferência final.

## Do's and Don'ts

### Do:

- **Do** usar uma ideia central por seção.
- **Do** alinhar a tipografia à esquerda.
- **Do** usar os SVGs oficiais do logo, sem alteração.
- **Do** usar #AD0D36 para texto pequeno de destaque sobre fundo claro.

### Don't:

- **Don't** criar cores ou fontes novas.
- **Don't** usar Rose em texto pequeno.
- **Don't** redesenhar, recolorir, rotacionar, distorcer ou substituir o logo por texto.
- **Don't** usar estética hacker, neon, efeitos metálicos, gradientes roxos ou brilhos.
- **Don't** usar mockups genéricos, excesso de cards ou linhas decorativas.

## Aplicação no site

Decisões derivadas das regras acima, aprovadas em 02/01/2027. Nenhuma acrescenta cor ou fonte.

### Tamanhos de texto

| Nome | Tamanho | Peso | Uso |
| --- | --- | --- | --- |
| `text-display` | 44 a 96 px | Bold | Título da página |
| `text-titulo` | 32 a 64 px | Bold | Título de seção |
| `text-destaque` | 24 a 36 px | Semibold | Itens de lista em destaque |
| `text-subtitulo` | 20 a 26 px | Regular | Texto de abertura |
| `text-corpo` | 18 px | Regular | Texto corrido |
| `text-apoio` | 16 px | Regular ou Medium | Navegação, botões e apoio |
| `text-meta` | 15 px | Regular | Notas do footer |

### Regras de interface

- **Temas:** `data-tema="claro"` ou `data-tema="escuro"` em cada seção troca fundo, texto, linhas, botões e links juntos.
- **Passagem do ponteiro:** o botão principal fica #AD0D36 com texto Soft White, nos dois fundos. Links de navegação ganham um traço Rose, que também marca a página atual.
- **Botões:** 52 px de altura e raio de 8 px. No header, 44 px.
- **Linhas:** sempre alinhadas à margem do conteúdo.

- **Botão principal:** Graphite com texto Soft White em fundo claro, e Soft White com texto Graphite em fundo escuro. Um botão Rose não atinge 4,5 com nenhuma das duas cores de texto.
- **Links em texto:** #AD0D36 em fundo claro e Soft White em fundo escuro, sempre sublinhados.
- **Foco do teclado:** contorno Rose, que supera o mínimo de 3,0 sobre os três fundos.
- **Texto secundário em fundo claro:** Graphite a 76%, como no Brand-Kit.
- **Rótulos em maiúsculas acima dos títulos:** existem nas peças sociais, mas ficam fora do site. O título já cumpre essa função.
- **Numeração 01, 02, 03:** apenas quando a ordem importa, como nas etapas da auditoria.
- **Motivo da marca:** aparece em dois lugares, no hero do Início e nas etapas da auditoria.
