# Mapa do site e rascunho dos textos

Etapa 2, para aprovação. Nenhum texto daqui está publicado.

Marcas usadas:

- **[aprovado]**: texto da Auditoria de Identidade, reproduzido sem alteração.
- **[marca]**: frase que já existe no Brand-Kit.
- **[rascunho]**: texto novo, precisa da sua aprovação.
- `[A DEFINIR: …]`: falta informação.

## Direção

**Trabalho do site:** explicar em poucos segundos o que a Meralto faz e levar quem se interessa a pedir uma proposta por e-mail.

**Ideia central:** o acesso percorre um caminho. A linha com nós da marca representa esse caminho em dois momentos: no hero, chegando aos círculos concêntricos, e na auditoria, ligando as etapas do trabalho. Fora deles, a tipografia conduz sozinha.

**Ritmo do Início:** escuro, claro, claro, escuro, claro, escuro. Cada seção tem composição própria, sem grade de cards.

## Estrutura

| Página | Endereço | Função |
| --- | --- | --- |
| Início | `/` | Posicionar e levar à auditoria |
| Auditoria de Identidade | `/servicos/auditoria-de-identidade` | Explicar o serviço e seus limites |
| Sobre | `/sobre` | Mostrar no que a empresa acredita |
| Contato | `/contato` | Receber o pedido de proposta |
| Política de privacidade | `/privacidade` | Informar o tratamento de dados |
| 404 | `/404.html` | Recolocar o visitante no caminho |

**Header:** logo (leva ao Início), Auditoria de Identidade, Sobre, Contato. O serviço aparece pelo nome. Quando houver um segundo, o item vira "Serviços", sem mudar o layout.

**Footer:** logo, slogan "Building a secure future." [marca], links das páginas, e-mail contato@meralto.com.br e a nota abaixo. Sem links para redes sociais, até você informar os endereços.

> Microsoft, Azure, Entra, Microsoft 365, Defender, Intune e Purview são marcas do grupo de empresas Microsoft. A Meralto é uma empresa independente. [rascunho]

---

## 1. Início

**Título da aba:** Meralto | Engenharia cloud e cibersegurança
**Descrição:** Empresa brasileira de engenharia cloud e cibersegurança para pequenas e médias organizações que usam a nuvem da Microsoft.

### 1.1 Abertura

Fundo Graphite. Título à esquerda em duas linhas, a segunda em Rose. A linha da marca sai da margem do texto, passa pelos nós e chega aos círculos, cortados pela borda direita.

> # Building a secure future. [marca]
>
> A Meralto é uma empresa brasileira de engenharia cloud e cibersegurança para pequenas e médias organizações que usam a nuvem da Microsoft. [rascunho]
>
> Botão: **Conhecer a auditoria** · Link: Pedir uma proposta

Frase definida pelo responsável. "secure future." vai em Rose, como na imagem Open Graph. O título recebe `lang="en"`, para que leitores de tela o pronunciem em inglês. Como o slogan não diz o que a empresa faz, o parágrafo em português vem logo abaixo, em tamanho de subtítulo.

### 1.2 Segurança por design

Fundo Soft White. Frase em escala grande, com o parágrafo deslocado para a direita.

> ## Confiança não se presume. Se constrói. [marca]
>
> Segurança precisa fazer parte da arquitetura, desde a primeira decisão. [marca]
> Quem pode entrar, com qual permissão e por quanto tempo são decisões de projeto. Quando ninguém as toma, a configuração padrão decide. [rascunho]

### 1.3 Microsoft Cloud

Fundo Soft White. Os seis nomes em coluna tipográfica grande, com o Entra ID em destaque e o texto ao lado.

> ## Nosso foco é a nuvem da Microsoft. [rascunho]
>
> Entra ID · Microsoft 365 · Azure · Defender · Intune · Purview
>
> O Entra ID é a entrada comum a todos eles: confirma quem é o usuário e aplica as regras de acesso. Por isso, nosso trabalho parte da identidade. [rascunho]

### 1.4 Auditoria de Identidade

Fundo Graphite. É a seção de maior peso depois da abertura. A pergunta ocupa a largura, e as cinco áreas ficam em lista de linhas.

> ## Quem consegue entrar no seu Microsoft 365, e com quais permissões? [aprovado]
>
> Avaliamos a configuração do Microsoft Entra ID e mostramos o que precisa ser corrigido primeiro. [aprovado]
>
> Autenticação · Contas administrativas · Políticas de acesso · Aplicações · Convidados e contas sem uso [aprovado]
>
> Relatório em até 5 dias úteis após a liberação do acesso. [aprovado]
>
> Botão: **Ver a Auditoria de Identidade**

### 1.5 Como trabalhamos

Fundo Soft White. Título fixo à esquerda e lista de linhas à direita, sem numeração, porque não há ordem.

> ## Como trabalhamos
>
> **Somente leitura.** Você autoriza o acesso e o escopo é definido antes de começar. Não alteramos nada no ambiente. [rascunho]
>
> **Evidência.** Cada conclusão se apoia no que foi encontrado no ambiente. [rascunho]
>
> **Documentação oficial.** As recomendações partem do que a Microsoft publica e mantém. [rascunho]
>
> **Aprovação humana.** Nenhuma entrega sai sem a revisão e a aprovação de uma pessoa. [rascunho]

### 1.6 Contato

Fundo Graphite, ligado ao footer. O e-mail aparece em tamanho grande e é o próprio link.

> ## Peça uma proposta. [rascunho]
>
> Conte quantos usuários a organização tem e se o ambiente é somente em nuvem. O valor depende do número de usuários e vai na proposta. [rascunho]
>
> contato@meralto.com.br

---

## 2. Auditoria de Identidade

**Título da aba:** Auditoria de Identidade no Microsoft Entra ID | Meralto
**Descrição:** Avaliação somente leitura do Microsoft Entra ID. Relatório com achados, evidências e recomendações por prioridade em até 5 dias úteis.

Todo o texto abaixo é o aprovado. Nenhuma frase foi alterada. Títulos novos estão marcados.

### 2.1 Abertura

Fundo Graphite.

> # Auditoria de Identidade
>
> Quem consegue entrar no seu Microsoft 365, e com quais permissões?
>
> Avaliamos a configuração do Microsoft Entra ID e mostramos o que precisa ser corrigido primeiro.
>
> Botão: **Pedir uma proposta**

### 2.2 O que avaliamos

Fundo Soft White. Lista de linhas em duas colunas: o tema à esquerda, em tamanho grande, e a explicação à direita.

> ## O que avaliamos
>
> **Autenticação:** como os usuários comprovam quem são e se ainda há métodos frágeis em uso.
>
> **Contas administrativas:** quem tem privilégio elevado, como essas contas são protegidas e se há acesso de emergência.
>
> **Políticas de acesso:** se as regras alcançam todos ou deixam exceções sem justificativa.
>
> **Aplicações:** quem pode registrar aplicativos e autorizar o acesso deles aos dados da empresa.
>
> **Convidados e contas sem uso:** o que pessoas de fora enxergam e quais contas já deveriam estar desativadas.

### 2.3 Como funciona

Fundo Soft White. A linha da marca liga quatro nós: Autorização, Coleta, Análise e Relatório [rascunho]. No celular, a linha fica vertical.

> ## Como funciona
>
> Você autoriza um acesso somente de leitura. Coletamos as configurações, analisamos e entregamos um relatório com achados, evidências e recomendações por prioridade. Não alteramos nada no ambiente.

### 2.4 O que você recebe

Painel Graphite. Entregáveis à esquerda e prazo à direita, em escala grande.

> ## O que você recebe
>
> Relatório em PDF, com resumo executivo, achados com evidências, recomendações por prioridade e o que já está em conformidade, mais uma reunião de apresentação.
>
> **Prazo:** relatório em até 5 dias úteis após a liberação do acesso.

Sugestão, sem alterar o texto: "o que já está em conformidade" pode ser lido como conformidade legal. Uma opção é "o que já segue as recomendações". Só mudo com o seu OK.

### 2.5 IA com um consultor responsável

Fundo Soft White. Texto corrido, em medida de leitura.

> ## IA com um consultor responsável
>
> Usamos IA de fronteira para coletar e analisar as configurações com rapidez e consistência. Cada conclusão se apoia em evidências do ambiente. Um consultor conduz a auditoria, valida o que depende do contexto do negócio e aprova o relatório final.

### 2.6 Base e limites

Fundo Soft White. Os dois blocos lado a lado, com o mesmo peso visual.

> ## Base e limites
>
> Recomendações oficiais da Microsoft e princípios de Zero Trust. A auditoria não constitui certificação. A correção pode ser contratada à parte.
>
> ## Para quem é [rascunho, só o título]
>
> Para ambientes somente em nuvem, com um tenant. Ambientes híbridos ficam fora deste serviço.

### 2.7 Contato

Repete a seção 1.6, com o assunto do e-mail já preenchido: "Proposta: Auditoria de Identidade".

---

## 3. Sobre

**Título da aba:** Sobre a Meralto
**Descrição:** Propósito, missão, visão e princípios da Meralto, empresa brasileira de engenharia cloud e cibersegurança.

### 3.1 Propósito

Fundo Graphite.

> # Construir um futuro digital mais seguro. [rascunho, para formalizar]
>
> Usamos tecnologia, engenharia e inteligência para proteger organizações. [rascunho, para formalizar]

### 3.2 Missão e visão

Fundo Soft White, em dois blocos de larguras diferentes.

> ## Missão
>
> Ajudar organizações a construir, proteger, administrar e evoluir seus ambientes tecnológicos por meio de serviços especializados, soluções de engenharia e tecnologias inovadoras. [rascunho, para formalizar]
>
> ## Visão
>
> Ser reconhecida pela excelência técnica em engenharia cloud e cibersegurança. [rascunho, para formalizar]

O Brand-Kit traz outra versão de missão e visão, também como proposta. Usei a do briefing, que é a mais recente.

### 3.3 Princípios

Fundo Soft White, em lista de linhas. Os nomes vêm do briefing. As explicações são rascunho e podem sair, se você preferir só os nomes.

> ## Princípios
>
> **Segurança por design.** Segurança faz parte da arquitetura, desde a primeira decisão.
>
> **Privacidade.** O acesso se limita ao que o escopo autoriza.
>
> **Excelência técnica.** Recomendações apoiadas em documentação oficial.
>
> **Transparência.** Escopo e limites ditos antes de o trabalho começar.
>
> **Responsabilidade.** Uma pessoa revisa e aprova cada entrega.
>
> **Decisões baseadas em evidências.** O que não foi demonstrado não entra na conclusão.
>
> **Simplicidade operacional.** Recomendações em ordem de prioridade, para saber por onde começar.
>
> **Evolução contínua.** Ambientes mudam, e a segurança acompanha.

### 3.4 Contato

Repete a seção 1.6.

A página não tem seção sobre o fundador nem foto, por decisão do responsável.

---

## 4. Contato

**Título da aba:** Contato | Meralto
**Descrição:** Peça uma proposta para a Auditoria de Identidade por e-mail.

Fundo Graphite, em uma tela só.

> # Peça uma proposta por e-mail. [rascunho]
>
> contato@meralto.com.br
>
> Para adiantar a proposta, conte: [rascunho]
>
> - quantos usuários a organização tem no Microsoft 365;
> - se o ambiente é somente em nuvem ou híbrido;
> - quem deve participar da conversa.
>
> Não envie senhas nem dados de acesso por e-mail. [rascunho]

---

## 5. Política de privacidade

**Título da aba:** Política de privacidade | Meralto
**Descrição:** Como o site da Meralto trata dados pessoais, conforme a LGPD.

Fundo Soft White, em medida de leitura. Rascunho para sua revisão. Recomendo que um advogado confira antes do lançamento.

> # Política de privacidade [rascunho]
>
> Última atualização: `[A DEFINIR: data do lançamento]`
>
> ## Resumo
>
> Este site não usa cookies nem rastreadores próprios e não tem formulários. Só recebemos seus dados se você nos escrever.
>
> ## Quem é responsável
>
> `[A DEFINIR: razão social e CNPJ]`, responsável pelo site meralto.com.br, é a controladora dos dados tratados conforme esta política.
>
> ## Quando você visita o site
>
> O site é hospedado no GitHub Pages. Segundo a documentação do GitHub, o endereço IP de quem visita é registrado e armazenado por motivos de segurança, mesmo que a pessoa não tenha entrado em uma conta do GitHub. Saiba mais na documentação do GitHub Pages e na declaração de privacidade do GitHub.
>
> ## Quando você nos escreve
>
> Recebemos seu endereço de e-mail e o que você incluir na mensagem. Usamos esses dados para responder e, se você pedir, preparar uma proposta.
>
> As bases legais são os procedimentos preliminares a um contrato, feitos a seu pedido (LGPD, art. 7º, V), e o legítimo interesse em responder às demais mensagens (LGPD, art. 7º, IX).
>
> As mensagens ficam em `[A DEFINIR: provedor de e-mail]` por `[A DEFINIR: prazo de guarda]`. Não vendemos seus dados.
>
> ## Seus direitos
>
> Conforme o art. 18 da LGPD, você pode pedir:
>
> - confirmação de que tratamos seus dados e acesso a eles;
> - correção de dados incompletos, inexatos ou desatualizados;
> - anonimização, bloqueio ou eliminação de dados desnecessários, excessivos ou tratados em desacordo com a lei;
> - portabilidade;
> - informação sobre com quem compartilhamos seus dados;
> - eliminação dos dados tratados com consentimento, informação sobre a possibilidade de não consentir e revogação do consentimento, quando ele for a base usada.
>
> Você também pode apresentar uma petição à Autoridade Nacional de Proteção de Dados (ANPD).
>
> ## Canal de privacidade
>
> contato@meralto.com.br
>
> ## Mudanças nesta política
>
> Se esta política mudar, a nova versão será publicada nesta página, com a data de atualização.

Pontos para sua revisão:

- A Resolução CD/ANPD nº 2/2022 dispensa agentes de pequeno porte de indicar encarregado (art. 11), desde que ofereçam um canal de comunicação. O rascunho supõe que a Meralto se enquadra. Confirme.
- O GitHub e o provedor de e-mail podem tratar dados fora do Brasil. Definido o provedor, a política precisa dizer isso.

Fontes consultadas em 31/12/2026: [GitHub Pages, coleta de dados](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages), [LGPD](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm) e [Resolução CD/ANPD nº 2/2022](https://www.gov.br/anpd/pt-br/acesso-a-informacao/institucional/atos-normativos/regulamentacoes_anpd/resolucao-cd-anpd-no-2-de-27-de-janeiro-de-2022).

---

## 6. Página 404

**Título da aba:** Página não encontrada | Meralto

Fundo Graphite.

> # Esta página não existe. [rascunho]
>
> O endereço pode ter mudado ou sido digitado com erro. [rascunho]
>
> Links: Início · Auditoria de Identidade · Contato

---

## Pendências

| Marcador | Onde aparece |
| --- | --- |
| `[A DEFINIR: razão social e CNPJ]` | Privacidade |
| `[A DEFINIR: provedor de e-mail]` | Privacidade |
| `[A DEFINIR: prazo de guarda]` | Privacidade |
| `[A DEFINIR: data do lançamento]` | Privacidade |

Para aprovar: propósito, missão, visão, explicações dos princípios, nota de marcas no footer e todos os trechos com [rascunho].
