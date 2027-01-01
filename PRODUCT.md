# Product

<!-- impeccable:product-schema 1 -->

> Fonte: briefing do responsável pela Meralto (31/12/2026) e Brand-Kit no commit `b0acbd6`.
> Itens marcados com **(rascunho)** aguardam aprovação. Itens com `[A DEFINIR: …]` aguardam informação.

## Platform

web

## Stack

Definida pelo responsável: Astro com saída estática, TypeScript, Tailwind e shadcn/ui, com React só nas partes interativas. Animação com GSAP pelo pacote npm. Hospedagem no GitHub Pages, com workflow de disparo manual.

## Users

**Principal:** quem responde pela tecnologia ou pela gestão de uma pequena ou média organização no Brasil que usa Microsoft 365. Chega ao site para entender o que a Meralto faz, se o serviço se aplica ao seu ambiente e como pedir uma proposta.

O briefing define o público como pequenas e médias organizações no Brasil. O papel da pessoa que visita o site é uma inferência deste documento **(rascunho)**.

## Product Purpose

Site institucional da Meralto, empresa brasileira de cloud engineering & cybersecurity. Apresenta a empresa e o único serviço disponível, a Auditoria de Identidade, e leva o visitante a pedir uma proposta por e-mail.

Sucesso: o visitante entende em poucos segundos o que a Meralto faz, encontra o escopo e os limites da auditoria sem precisar perguntar e sabe como entrar em contato.

- **Propósito (rascunho):** construir um futuro digital mais seguro, usando tecnologia, engenharia e inteligência para proteger organizações.
- **Missão (rascunho):** ajudar organizações a construir, proteger, administrar e evoluir seus ambientes tecnológicos por meio de serviços especializados, soluções de engenharia e tecnologias inovadoras.
- **Visão (rascunho):** ser reconhecida pela excelência técnica em engenharia cloud e cibersegurança.

## Positioning

Avaliação em modo somente leitura, com escopo autorizado, em que cada conclusão se apoia em evidência do ambiente e um consultor responsável aprova o relatório final.

## Operating Context

- Foco no ecossistema Microsoft Cloud: Azure, Entra ID, Microsoft 365, Defender, Intune e Purview.
- A contratação começa por e-mail. O valor depende do número de usuários e consta na proposta, não no site.
- A Auditoria de Identidade atende ambientes somente em nuvem, com um tenant. Ambientes híbridos ficam fora.
- Entrega: relatório em PDF e reunião de apresentação, em até 5 dias úteis após a liberação do acesso.

## Capabilities and Constraints

- Páginas desta fase: Início, Auditoria de Identidade (`/servicos/auditoria-de-identidade`), Sobre, Contato, Política de privacidade e 404.
- A estrutura precisa aceitar novas páginas em `/servicos/` sem refazer o layout.
- Fora desta fase: outros serviços, preços, blog, área de clientes, formulários, chat, analytics, vídeos externos e mapas.
- Nenhuma requisição a terceiros em tempo de execução. Sem cookies ou rastreadores próprios.
- O conteúdo aparece sem JavaScript. Responsivo de 360 px a 1920 px.
- Lighthouse no celular com 95 ou mais nas quatro categorias.
- Idioma: português do Brasil. URL canônica: `https://meralto.com.br`.

Em aberto:

- `[A DEFINIR: razão social e CNPJ]`
- `[A DEFINIR: provedor de e-mail]`
- `[A DEFINIR: prazo de guarda]`
- `[A DEFINIR: data do lançamento]`

Definido em 01/01/2027:

- Frase principal do hero: "Building a secure future."
- E-mail de contato: contato@meralto.com.br
- O site não tem seção nem foto do fundador.
- Sem links para redes sociais, até os endereços serem informados.

## Brand Commitments

- Nome: Meralto. Slogan: "Building a secure future."
- Frases da marca: "Confiança não se presume. Se constrói." e "Engenharia cloud. Segurança por design."
- Tom técnico, claro e objetivo, sem alarmismo.
- Logo apenas nos SVGs oficiais do Brand-Kit. Regras visuais em `DESIGN.md`.
- IA aparece como apoio à auditoria, sempre com um consultor responsável pela condução e pela aprovação.

## Evidence on Hand

- Texto aprovado da Auditoria de Identidade, reproduzido em `docs/mapa-do-site.md`.
- Identidade visual no Brand-Kit.
- Não há clientes, cases, depoimentos, parcerias, certificações, prêmios nem números a divulgar. Não criar nenhum deles.

## Product Principles

1. **Só o que é verdade hoje.** O site mostra o serviço disponível e nada além dele.
2. **Limites à vista.** O que a auditoria não cobre aparece com a mesma clareza do que ela cobre.
3. **Evidência antes de adjetivo.** Uma afirmação que não pode ser demonstrada sai do texto.
4. **Coletar o mínimo.** O site pratica a privacidade que a empresa defende.

Princípios da empresa: segurança por design, privacidade, excelência técnica, transparência, responsabilidade, decisões baseadas em evidências, simplicidade operacional e evolução contínua.

## Accessibility & Inclusion

WCAG 2.2 AA: navegação completa por teclado, foco visível, contraste conferido, `lang="pt-BR"` e respeito a `prefers-reduced-motion`.
