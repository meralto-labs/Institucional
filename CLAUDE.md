# Site institucional da Meralto

Trabalhe em português do Brasil: textos, commits, PRs e respostas.

Leia antes de começar:

- `PRODUCT.md`: fatos da empresa, público e escopo.
- `DESIGN.md`: marca, cores, contraste e tipografia.
- `docs/mapa-do-site.md`: páginas, seções, textos e pendências.
- Brand-Kit, clonado em `../Brand-Kit`: fonte da verdade da marca.

## Informação pública

Trate tudo neste repositório como público: arquivos, mensagens de commit, branches e descrições de PR. Não registre aqui informação interna da empresa, do método de trabalho ou de pessoas.

## Conteúdo

- Use só os fatos de `PRODUCT.md`. Não invente clientes, cases, depoimentos, parcerias, certificações, prêmios, números ou estatísticas.
- O único serviço é a Auditoria de Identidade. Não cite outro serviço ou produto, nem como "em breve".
- O foco é Microsoft Cloud. Não apresente outras nuvens como serviço.
- Não publique preços. A chamada é pedir uma proposta por e-mail.
- Use o texto aprovado da auditoria sem mudar o sentido. Mostre no PR qualquer frase alterada.
- Não descreva o método da auditoria além do texto aprovado. Não cite frameworks, benchmarks, ferramentas ou critérios que não estejam nele.
- "Baseada nas recomendações oficiais da Microsoft" é permitido. Não sugira parceria, certificação ou endosso.
- Não prometa ambiente seguro, conformidade legal ou certificação.
- O site não tem seção sobre o fundador. Não publique informações sobre ele sem um texto fornecido e aprovado por ele.
- IA aparece como apoio, com um consultor responsável pela condução e pela aprovação. Nunca como autora da auditoria nem como título do site.
- Sem sensacionalismo, medo ou alarmismo.
- Onde faltar informação, escreva `[A DEFINIR: o que falta]` e liste na descrição do PR. Nenhum marcador pode chegar ao lançamento.

## Marca

- Não crie cores nem fontes. Rose (#FF2056) só em texto grande, traços e detalhes. Para texto pequeno em fundo claro, use #AD0D36.
- Use só os SVGs oficiais do logo, sem alteração.
- Copie apenas os assets usados. Registre arquivo de origem e commit do Brand-Kit em `docs/marca.md`.

## Técnica

- Astro estático, TypeScript, Tailwind e shadcn/ui. React só nas partes interativas. Se algo parecer incompatível com Astro, pare e explique antes de trocar a stack.
- shadcn/ui sempre adaptado aos tokens da marca, nunca com o visual padrão.
- Nenhuma requisição a terceiros em tempo de execução: sem CDN, fontes externas, analytics, pixels ou embeds. Inter vem de pacote npm.
- Content-Security-Policy por meta tag, sem scripts inline desnecessários. `npm audit` sem falhas altas.
- WCAG 2.2 AA, teclado completo, foco visível e `lang="pt-BR"`.
- De 360 px a 1920 px. O conteúdo aparece sem JavaScript.
- Lighthouse no celular com 95 ou mais nas quatro categorias.
- Título, descrição, Open Graph e URL canônica (`https://meralto.com.br`) em cada página.
- Animação só com GSAP, discreta. Sem scroll-jacking ou parallax pesado. Respeite `prefers-reduced-motion` com `gsap.matchMedia`.

## Código

- `npm run dev`, `npm run build` (inclui a checagem de tipos), `npm run preview`, `npm run lint` e `npm run format`.
- A CSP só existe no build: confira scripts e estilos com `build` e `preview`, não com `dev`.
- `src/data/site.ts`: navegação, e-mail e slogan. `src/layouts/Base.astro`: metadados, header e footer de toda página.
- `src/styles/global.css`: tokens da marca. As cores padrão do Tailwind foram removidas de propósito.
- Cada página vira um `.html`, servido sem barra final.
- `overrides` no `package.json` corrige falhas em dependências do Astro. Remova quando o Astro atualizar o `svgo`.

## Fluxo de trabalho

- Uma etapa por branch e um PR por etapa. A descrição traz o que mudou, prints em 390 px e 1440 px e os `[A DEFINIR]`.
- Espere a aprovação do responsável antes de cada merge, feito por squash.
- `/impeccable critique` em cada seção pronta.
- `/unslop` por página na revisão final: mostre o diagnóstico e a direção e espere o OK antes de editar.
- Não ative o GitHub Pages, não mude a visibilidade do repositório e não mexa no domínio. O responsável faz isso no lançamento.

Etapas:

1. Leitura
2. Fundamentos
3. Base técnica
4. Páginas, uma por vez, começando pelo Início
5. Movimento
6. Revisão
7. Publicação preparada

Pronto significa: build sem erros, nenhum `[A DEFINIR]`, Lighthouse 95 ou mais, sem requisições externas e todos os textos aprovados.
