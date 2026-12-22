# X — Investigação profunda para a Scørp

> Dossiê de pesquisa. **Não modifica código, não faz deploy.**
> Data da verificação: **2026-12-22** (America/Fortaleza).
> Regra deste documento: especulação não é fato. Cada afirmação relevante carrega nível de evidência.
> Não copiar código proprietário, marca, assets, textos de UI ou identidade visual do X. Recriar *funcionalidade* com implementação própria.

## Como ler — níveis de evidência

| Nível | Significado |
|---|---|
| **[OFICIAL]** | Documentação/repositório/blog do próprio X/Twitter/xAI, ou do projeto citado (Mastodon, Bluesky etc.) |
| **[PRIMÁRIA]** | Código público, licença no repo, changelog, paper dos autores |
| **[SECUNDÁRIA]** | Análise de terceiros que cita fonte oficial com data de checagem — útil, mas revalidar antes de gastar dinheiro/decidir |
| **[RECOMENDAÇÃO]** | Inferência de engenharia para a Scørp. Não é fato sobre o X. |
| **[NÃO VERIFICADO]** | Circulou, mas sem fonte primária localizada nesta rodada. Não usar como base. |

**Aviso de preços/limites da API:** valores mudaram várias vezes (2023→2026). Fontes secundárias checadas em out–dez/2026 divergem em detalhes (ex.: teto de leituras pay-per-use citado como 2M e como 3M/mês). A fonte autoritativa é o Developer Console / página de pricing oficial no momento da compra. Tratar números abaixo como ordem de grandeza datada, não cotação.

---

## 0. Resumo executivo

1. **O X abriu o algoritmo duas vezes.** Em 2023: `twitter/the-algorithm` + `twitter/the-algorithm-ml` (Scala/Java/Python, AGPL-3.0). Em 2026: `xai-org/x-algorithm` (Rust + Python/JAX, Apache-2.0), centrado no transformer **Phoenix**, no store em memória **Thunder** e no orquestrador **Home Mixer**. Nenhum dos dois é “o X inteiro”: sem dados de treino, sem pesos de produção completos, sem prompts de classificadores (Grox), sem build fechado reproduzível de ponta a ponta. [OFICIAL/PRIMÁRIA]
2. **O padrão que importa para a Scørp não é o modelo, é o pipeline:** fontes de candidatos (in-network + out-of-network) → hidratação → filtros (segurança/visibilidade) → scoring multi-objetivo → seleção/diversidade → blending. Isso é recriável em escala pequena com regras + score transparente, sem ML pesado. [RECOMENDAÇÃO]
3. **A API do X hoje é paga por uso** (pay-per-use desde fev/2026 para novos devs; Free/Basic/Pro legados fechados a novos). Post com URL custa ~13× um post sem URL nas tabelas citadas. Depender dela para o núcleo da Scørp é caro e frágil; usar, se um dia, só para importação/cross-post opcional com consentimento. [SECUNDÁRIA datada]
4. **Arquitetura histórica documentada** (fan-out híbrido, Redis para timelines, Manhattan, Earlybird/Lucene, Finagle, Heron, Snowflake) é de talks/blogs de engenharia antigos. Serve como repertório de padrões, **não** como descrição do X atual. [OFICIAL histórico / SECUNDÁRIA]
5. **Open-source social maduro existe e é a melhor escola:** Mastodon (Rails/Postgres/Redis/Sidekiq, AGPL-3.0), Misskey (TypeScript/NestJS/Fastify/Postgres/Redis/BullMQ, AGPL-3.0), Pleroma (Elixir/Phoenix, AGPL-3.0), Bluesky/AT Protocol (TypeScript, MIT/Apache-2.0, feeds customizáveis + moderação composável). Para a Scørp, o maior valor está em **padrões** (fan-out, filas, streaming, moderação, feed generators), não em fork inteiro — licença AGPL tem implicações fortes se copiar código. [OFICIAL/PRIMÁRIA]
6. **Roadmap recomendado:** fundações (identidade, grafo, posts, mídia, eventos) → feed cronológico sólido → busca/trends → notificações/tempo real → recomendação transparente v1 → moderação/comunidades → analytics. ML só depois de ter dados e retenção.

---

## 1. Código público do X/Twitter

### 1.1 Algoritmo de recomendação — geração 2023

| Item | Detalhe |
|---|---|
| Repos | `twitter/the-algorithm` — https://github.com/twitter/the-algorithm · `twitter/the-algorithm-ml` — https://github.com/twitter/the-algorithm-ml [OFICIAL] |
| Criação | 2023-03-27 (metadados GitHub citados em busca) [PRIMÁRIA] |
| Licença | **AGPL-3.0** nos dois [PRIMÁRIA] |
| Linguagens | Principalmente Scala/Java (serviços), Python (ML) [PRIMÁRIA] |
| Superfícies | For You Timeline e Recommended Notifications incluídas; arquitetura descrita como serviços/jobs que servem For You, Search, Explore, Notifications [OFICIAL — README] |
| Build | Bazel BUILD na maioria dos componentes, **sem** BUILD/WORKSPACE de topo; sem sistema completo de build/teste no repo [OFICIAL — README] |
| O que NÃO veio | Dados de treino e pesos do modelo — decisão explícita no post oficial de 2023-03-31 [OFICIAL via SECUNDÁRIA] |
| Manutenção | Último push citado: 2025-09-08 (“update for-you recommendations code”, commit de 2025-09-03); ritmo baixo/esporádico [SECUNDÁRIA] |

**Módulos nomeados no README/tabelas públicas** [OFICIAL/PRIMÁRIA]:

| Componente | Função descrita |
|---|---|
| `home-mixer` | Orquestra a montagem do feed For You (fontes, filtros, scoring, seleção) |
| `tweetypie` | Serviço central de leitura/escrita de posts |
| `simclusters_v2` / SimClusters | Detecção de comunidades + embeddings esparsos nessas comunidades |
| TwHIN (em `the-algorithm-ml`) | Embeddings densos de grafo de conhecimento para usuários e posts (paper arXiv:2202.05387 citado no README) |
| `real-graph` / interaction_graph | Prediz probabilidade de um usuário interagir com outro |
| `tweepcred` | PageRank de reputação do usuário |
| `light-ranker` (Earlybird) | Modelo leve de ranking no índice de busca |
| `heavy-ranker` (em `the-algorithm-ml`, projeto home/recap) | Rede neural de ranking de candidatos pós-sourcing |
| `visibilitylib` | Filtragem de visibilidade/segurança |
| `simclusters-ann` | Busca aproximada de vizinhos por SimClusters |

**Leitura para a Scørp** [RECOMENDAÇÃO]: estudar a *separação de estágios* e os sinais (reputação, grafo de interação, comunidades). Não importar código AGPL para produto fechado sem decisão jurídica consciente; reimplementar conceitos. Escala e stack (Scala/Bazel) não combinam com a Scørp atual.

### 1.2 Algoritmo de recomendação — geração 2026 (xAI)

| Item | Detalhe |
|---|---|
| Repo | `xai-org/x-algorithm` — https://github.com/xai-org/x-algorithm [OFICIAL] |
| Publicação | Primeiro commit citado em 2026-01-19/20; atualizações grandes citadas em 2026-05-15 e 2026-08-13 [SECUNDÁRIA] |
| Licença | **Apache-2.0** (mudança relevante vs. AGPL-3.0 de 2023) [SECUNDÁRIA] |
| Linguagens | Rust (pipeline/serving) + Python/JAX (modelo); zero Scala na árvore analisada [SECUNDÁRIA] |
| O que NÃO veio | Prompts dos classificadores Grox, algumas regras anti-gaming, checkpoint/pesos de produção do Phoenix; crates internos referenciados e ausentes → não compila fechado fora do monorepo interno [SECUNDÁRIA] |

**Componentes** [SECUNDÁRIA consistente entre análises do código público]:

| Componente | Lang. | Função |
|---|---|---|
| `home-mixer/` | Rust | Orquestrador do For You: hidratação da query, sourcing, hidratação de candidatos, filtros, scoring, seleção, pós-filtros, blending, side-effects; serviços gRPC citados (`ScoredPostsService`, `ForYouFeedService`) |
| `candidate-pipeline/` | Rust | Framework de composição: traits/estágios `Source`, `QueryHydrator`, `Hydrator`, `Filter`, `Scorer`, `Selector`, `SideEffect` |
| `thunder/` | Rust | Store em memória de posts recentes de contas seguidas (in-network), alimentado por Kafka, leitura sub-ms, já exclui vistos |
| `phoenix/` | Python/JAX (+ serving Rust) | Retrieval two-tower (embeddings usuário/post) + ranking transformer (derivado do Grok-1) com *candidate isolation*; prediz probabilidade de ~26 ações do viewer por candidato |
| `grox/` | Python | Entendimento de conteúdo: spam, segurança, embeddings multimodais, sumarização; pipeline Kafka em tempo real |
| `simclusters/` | — | Candidatos out-of-network por comunidades |
| `vm-ranker` | — | Re-ranking/diversidade (DPP citado) |
| Pesos de blending | `home-mixer/params/param.rs` | Pesos que combinam as probabilidades preditas num score final |

**Fluxo por request** [SECUNDÁRIA]: fontes em paralelo (Thunder in-network; Phoenix retrieval + SimClusters + populares out-of-network) → hidratação → filtros → PhoenixScorer → score ponderado → seleção com diversidade → blending (incl. anúncios/prompts em produção).

**Leitura para a Scørp** [RECOMENDAÇÃO]: o desenho `candidate-pipeline` (estágios tipados) é o artefato mais reutilizável *como conceito* — dá para ter o mesmo contrato em TypeScript com scorers de regra. Phoenix/transformer é desproporcional para poucos usuários: sem volume de interações, modelo aprende ruído. Thunder ensina: feed de quem segue pode ser cache em memória/Redis de IDs recentes, barato.

### 1.3 Community Notes (moderação crowdsourced)

| Item | Detalhe |
|---|---|
| Repo | `twitter/communitynotes` — https://github.com/twitter/communitynotes [OFICIAL] |
| Licença | Apache-2.0 [PRIMÁRIA — listagem da org] |
| Linguagem | Python [PRIMÁRIA] |
| Manutenção | Atualizado em 2026-12-18 na listagem da org [PRIMÁRIA] |
| Algoritmo | Fatoração de matriz (bridging): `r̂ = μ + i_u (leniência do avaliador) + i_n (utilidade da nota) + f_u·f_n (ponto de vista)`. Nota exibe quando o intercepto `i_n` passa do limiar (default citado 0,40 no código aberto). Só sobe nota bem avaliada por quem tende a discordar. [PRIMÁRIA/SECUNDÁRIA] |
| Dados | Dataset público de notas/avaliações desde 2021 citado em papers [PRIMÁRIA] |

**Leitura para a Scørp** [RECOMENDAÇÃO]: é o módulo de moderação mais transplantável conceitualmente em escala pequena — “contexto da comunidade” com bridging evita guerra de maioria simples. Exige massa crítica de avaliadores; antes disso, fila de moderação humana + regras transparentes rende mais. Não copiar marca/nome.

### 1.4 Bibliotecas e ferramentas oficiais (org `twitter`)

Listagem oficial: https://github.com/twitter e https://github.com/orgs/twitter/repositories [OFICIAL]. Destaques:

| Repo | O que é | Lang./Licença | Manutenção citada | Uso na Scørp |
|---|---|---|---|---|
| `finagle` | RPC tolerante a falhas, agnóstico de protocolo (retries, timeouts, load shedding) | Scala / Apache-2.0 | Push em 2026-12-14 citado | Conceito: timeout/retry/circuit-breaker padronizados entre serviços. Não adotar JVM por isso. |
| `finatra` | Framework de serviços Scala sobre TwitterServer+Finagle | Scala / Apache-2.0 | Produção no X citado no README | Referência histórica |
| `twitter-server` | Template de serviço (métricas, admin, lifecycle) | Scala / Apache-2.0 | Atualizado 2026-02-13 citado | Conceito: todo serviço nasce com health/metrics/logs |
| `util` | Utilidades reutilizáveis | Scala / Apache-2.0 | Ativo na listagem | — |
| `algebird` | Álgebra abstrata p/ agregações (contadores aproximados etc.) | Scala / Apache-2.0 | Atualizado 2025-11-21 citado | Conceito: agregação aproximada p/ trends/contadores |
| `scrooge` | Parser/gerador Thrift | Scala / Apache-2.0 | Listagem oficial | Contratos tipados (equivalente moderno: Protobuf/OpenAPI) |
| `twitter-text` | Tokenização/parsing de texto (entidades, URLs, menções) | Multi / Apache-2.0 citado | Listagem oficial | **Alto valor conceitual:** parsing de entidades consistente cliente/servidor, contagem ponderada |
| `twemoji` + `twemoji-parser` | Emojis + parser de entidades emoji | HTML/Scala / MIT (código; conferir licença dos assets separadamente) | Listagem oficial | Só com atenção a licença de assets e sem identidade do X |
| `twitter-korean-text`, `twitter-cldr-rb` | NLP coreano; dados CLDR p/ Ruby | Apache-2.0 citado | `twitter-cldr-rb` atualizado 2025-12-18 citado | i18n como referência |
| `opensource-website` | Site de open source | SCSS / Apache-2.0 | Atualizado 2026-04-13 citado | — |
| `scala_school2` | Material de ensino Scala | Apache-2.0 | Atualizado 2021-10-08 citado | Arquivado na prática (sem manutenção recente) |

### 1.5 Arquivados / históricos

| Repo | O que era | Estado |
|---|---|---|
| `twitter-archive/snowflake` | Gerador de IDs únicos em escala (timestamp embutido, ordenável) | Arquivado; último push citado 2020-07-22, sem licença clara na listagem [SECUNDÁRIA]. **Não copiar código**; o conceito (ID ordenável por tempo) é padrão de mercado (ex.: UUIDv7/ULID). |
| Heron (stream processing, sucessor do Storm) | Processamento de streams em tempo real | Doado à Apache (Apache Heron) — projeto Apache, não mais “do X” [conhecimento público; revalidar estado atual antes de adotar] |
| Mesos/Aurora, Scalding, FlockDB, Manhattan, Earlybird, Pelikan | Infra interna histórica | **Não são open-source utilizável**; citados em talks/blogs. Não inventar detalhes atuais. |

### 1.6 Oficial × comunidade — como distinguir

- **Oficial:** orgs `twitter` e `xai-org` no GitHub; domínios `docs.x.com`, `opensource.x.com` (citado na página da org). [OFICIAL]
- **Comunidade:** skills/guias de terceiros sobre o algoritmo, clones, “twitter clones”, bibliotecas cliente não oficiais. Podem ser ótimos para estudar, mas **não** provam comportamento de produção nem têm licença/garantia do X. Exemplos vistos nesta pesquisa são análises, não fontes primárias.
- Regra: afirmação sobre produção do X só com repo oficial, doc oficial, blog de engenharia ou paper dos autores. O resto é hipótese rotulada.

---

## 2. Arquitetura documentada publicamente

> Separar três eras: **(A)** talks/blogs históricos (2010s), **(B)** código aberto 2023, **(C)** código aberto 2026. Misturar as eras gera arquitetura fictícia.

### 2.1 Domínios de produto (o que existe, pela superfície pública/API)

Usuários/contas, autenticação, perfis, follows (grafo), posts, replies (threads/conversas), reposts, quotes, likes, bookmarks, listas, comunidades, Spaces (áudio ao vivo), DMs/chat, mídia (foto/vídeo/GIF), busca, trends/explore, notificações, recomendação (For You), moderação/visibilidade, analytics de conta, tempo real (streaming/webhooks na API). Existência provada pela API v2 e pelo produto público [OFICIAL]; implementação interna de cada um, em geral, **não** é pública.

### 2.2 Padrões históricos documentados [OFICIAL histórico via SECUNDÁRIA]

| Padrão | Descrição pública | Era |
|---|---|---|
| Fan-out híbrido | Post de usuário comum é empurrado (fan-out on write) para as timelines em cache dos seguidores; conta com muitos seguidores é puxada na leitura (fan-out on read) e mesclada | Talks 2010s |
| Timeline em Redis | Lista de IDs (cap citado ~800) em cluster Redis replicado; leitura = 1 lookup + hidratação | Talks 2010s |
| Manhattan | KV distribuído multi-tenant interno p/ posts, DMs, contas; consistência configurável por workload | Blog de engenharia |
| Earlybird | Índice de busca em memória baseado em Lucene, ingestão em tempo real; Blender montava resultados/discovery | Blog/talks |
| Finagle + JVM | Serviços Scala/Java com RPC padronizado (retry/timeout/load shedding) após sair do Rails monolítico | Blog/OSS |
| Snowflake | IDs 64-bit ordenáveis por tempo | OSS arquivado |
| Heron/Kafka/Kestrel | Stream processing e filas de eventos (fan-out, indexação, analytics) | Blog/OSS |
| FlockDB | Grafo de follows (histórico) | Talks |
| Cache em camadas | CDN p/ mídia/estáticos; memcached/Redis p/ objetos e timelines | Talks |

**O que não afirmar:** que Manhattan/Earlybird/Redis nesses papéis descrevem o X de 2026; números de escala de talks antigas; topologia atual de bancos/filas. Sem doc pública atual, é [NÃO VERIFICADO].

### 2.3 Pipeline de recomendação documentado (2023 e 2026)

Ver §1.1–1.2. Síntese estável nas duas gerações [PRIMÁRIA/SECUNDÁRIA]:

```
Fontes de candidatos ─┬─ in-network (quem segue)
                      ├─ out-of-network (embeddings/comunidades/populares)
                      └─ outras superfícies (busca, explore, notificações)
        → Hidratação (autor, mídia, contadores, estado do viewer)
        → Filtros (bloqueios, mutes, visibilidade, segurança, já vistos, duplicados)
        → Scoring (multi-objetivo: like, reply, repost, clique, dwell, follow, report…)
        → Seleção/diversidade (não repetir autor/tema em sequência)
        → Blending (orgânico + anúncios + prompts) → entrega + side-effects (marcar visto)
```

### 2.4 Moderação/visibilidade documentada

- `visibilitylib` (2023) e filtros no Home Mixer/Grox (2026): conteúdo pode existir mas ser filtrado/rebaixado por segurança, spam, bloqueios e preferências. [PRIMÁRIA/SECUNDÁRIA]
- Community Notes: camada de contexto crowdsourced com bridging (§1.3). [OFICIAL]
- Regras de produto (spam, manipulação, automação) são públicas como política; limiares internos não são. Não inventar limiar.

### 2.5 Tempo real documentado

- Para desenvolvedores: Filtered Stream (conexão persistente), webhooks, X Activity API (§4). [OFICIAL via SECUNDÁRIA datada]
- Interno: Kafka aparece como barramento nos pipelines abertos 2026 (Thunder/Grox alimentados por Kafka). [SECUNDÁRIA]
- Transporte cliente (WebSocket/polling/push) do app do X: sem doc pública suficiente nesta rodada → [NÃO VERIFICADO]. Para a Scørp, decidir por necessidade própria (§5).


---

## 3. Dados públicos — matriz de compatibilidade

> Só método oficial. Nada de scraping, nada de dado privado, nada de contornar login/limite. “Público no app” ≠ “livre para coletar em massa”: termos do desenvolvedor e política de automação governam.

| Dado | Campos típicos (API v2) | Método oficial | Permissão/Auth | Restrições | Preço citado* | Retenção/termos |
|---|---|---|---|---|---|---|
| Posts públicos | id, texto, autor, criado_em, métricas públicas, entidades, mídia, conversa, referências (reply/quote/repost) | Lookup, busca recente, busca completa (tier alto), filtered stream | Bearer (app) ou OAuth2 usuário | Rate limit por endpoint; busca completa/stream amplo historicamente em tiers altos/Enterprise | Leitura ~US$0,005/post retornado | Guardar só o necessário; apagar/sincronizar deleções conforme termos; não revender dado bruto |
| Usuários públicos | id, username, nome, bio, foto, métricas públicas, criado_em, localização declarada, URL | Lookup por id/username | Bearer ou OAuth2 | Limites baixos em lookup citados (ex.: 500/dia app em uma tabela secundária) | ~US$0,010/usuário | Idem; dado pessoal sob LGPD se tratar |
| Grafo público | seguidores/seguindo (ids) | Endpoints de followers/following | Bearer/OAuth2 | Paginação + limite; custo por conta retornada | ~US$0,010/conta | Não montar dossiê de terceiros |
| Engajamento público | quem curtiu/repostou/quotou (quando exposto), contadores | Endpoints de liking/retweeted/quote | Bearer/OAuth2 | Nem tudo é exposto; bookmarks/likes do próprio usuário exigem contexto do dono | Por recurso | Bookmarks são privados do dono: só com consentimento dele |
| Trends | nome, volume quando ≥ limiar, localização (WOEID) | Trends por localização; evento `trends.new` (XAA) | Bearer | Limite citado 75/15min app | ~US$0,010/request; evento ~US$0,005 | Snapshot é perecível; não apresentar como tempo real garantido |
| Mídia pública | URLs/variantes, dimensões, alt text quando presente | Via post/media fields | Bearer/OAuth2 | Direitos do autor continuam dele; hotlink/download em massa pode violar termos | Incluído na leitura do post | Não republicar mídia de terceiro como se fosse da Scørp |
| Listas/Spaces públicos | metadados, membros quando públicos | Endpoints de lists/spaces | Bearer/OAuth2 | Spaces ao vivo ≠ gravação livre | Por recurso | Consentimento para gravar/transcrever |
| DMs/chat | conteúdo privado | Endpoints de DM + eventos | **OAuth2 do usuário com scopes dm.read/dm.write + permissão do app** | Só da conta que consentiu; nunca de terceiros | Eventos citados ~US$0,010 | Dado privado: minimização, criptografia em repouso, exclusão a pedido |
| Eventos de conta | post.create/delete, mention, reply, quote, repost, like, follow, mute/block, profile.update.*, dm.*, spaces.*, trends.new, news.new | X Activity API (webhook/stream) ou Filtered Stream | Assinatura por user id/evento; consentimento conforme tipo | Tetos de assinaturas por tier citados; dedup de cobrança 24h citado | ~US$0,005–0,010/evento entregue | Processar e descartar; idempotência obrigatória |

\* Preços de tabelas secundárias que citam a página oficial de pricing checada em out–dez/2026. Revalidar em https://docs.x.com/x-api/getting-started/pricing e no console antes de qualquer decisão. [SECUNDÁRIA datada]

**Implicação Scørp** [RECOMENDAÇÃO]: importar conteúdo do X em massa para “encher” a Scørp é caro, juridicamente sensível (direitos autorais/termos) e estrategicamente ruim (conteúdo sem comunidade). Uso legítimo e pequeno: cross-post do próprio usuário com consentimento, verificação de conta, leitura pontual para suporte — sempre com orçamento e kill-switch.

---

## 4. API v2, OAuth, streaming/webhooks

### 4.1 Estado geral [SECUNDÁRIA datada, base oficial citada]

- Base: `https://api.x.com/2/` (alias histórico `api.twitter.com/2`). Docs: https://docs.x.com/x-api/introduction (citado nas fontes).
- Modelo comercial: **pay-per-use** como padrão self-serve desde 2026-02-06; créditos pré-pagos no Developer Console; Enterprise sob contrato. Free/Basic (US$200/mês)/Pro (US$5.000/mês) descritos como legados/fechados a novos; Enterprise citado na faixa US$42k+/mês por terceiros — **não é preço oficial publicado**, tratar como rumor de mercado.
- Teto pay-per-use de leituras de posts citado como 2M ou 3M/ciclo conforme a fonte — divergência registrada; confirmar no console.
- “Owned Reads” ~US$0,001/recurso desde 2026-04-20 para ler dados da própria conta (bookmarks, likes, followers etc.), segundo changelog citado.

### 4.2 Autenticação

| Método | Uso | Observações |
|---|---|---|
| App-only Bearer Token | Leitura pública (busca, lookup, trends) | Não posta, não age como usuário |
| **OAuth 2.0 Authorization Code + PKCE** | Agir pelo usuário com scopes finos | **Caminho recomendado**; access token ~2h; `offline.access` p/ refresh token (uso único/rotação citada) |
| OAuth 1.0a | Legado, ainda suportado | Fontes citam aposentadoria em curso e troca de tokens 1.0a→2.0; endpoints novos podem ser só OAuth2. Não começar projeto novo nele. |

Scopes citados: `tweet.read`, `tweet.write`, `tweet.moderate.write`, `users.read`, `follows.read`, `follows.write`, `like.read/write`, `bookmark.read/write`, `list.read/write`, `block.read/write`, `mute.read/write`, `dm.read`, `dm.write`, `media.write`, `offline.access`. Pedir o mínimo; usuário vê os scopes no consentimento. DM exige também permissão do app no portal, não só scope.

### 4.3 Endpoints (famílias)

Posts (criar/apagar/lookup/busca/contagens), usuários, follows, likes, bookmarks, blocks/mutes, listas, DMs, mídia (upload simples/chunked), Spaces, trends/locações, stream filtrado + regras, webhooks, Activity API (assinaturas/stream), Articles (draft/publish citado em changelog). Criar post: `POST /2/tweets`; mídia de post citada: até 4 fotos ou 1 GIF ou 1 vídeo por post.

### 4.4 Rate limits (exemplos citados; janela típica 15 min)

| Endpoint | Por usuário | Por app |
|---|---|---|
| `POST /2/tweets` | 100/15min | 10.000/24h |
| `GET /2/tweets` (lookup) | 5.000/15min | 3.500/15min |
| `GET /2/tweets/search/recent` | 300/15min | 450/15min |
| `POST /2/media/upload` | 500/15min | 50.000/24h |
| Trends por localização | — | 75/15min |

Headers `x-rate-limit-limit/remaining/reset` em toda resposta; HTTP 429 ao exceder. Limites por usuário contam com token de usuário; por app, com Bearer. [SECUNDÁRIA datada]

### 4.5 Streaming e webhooks

| Produto | Entrega | Assinatura | Estado citado |
|---|---|---|---|
| Filtered Stream | Conexão HTTP persistente `GET /2/tweets/search/stream`, keep-alive ~20s, latência p99 ~4–5s citada | Até 1.000 regras de até 1.024 chars (pay-per-use citado), 1 conexão/app | Ativo; entrega via webhook das regras = Enterprise citado |
| X Activity API (XAA) | Webhook ou stream `GET /2/activity/stream`, latência sub-segundo alegada | `POST /2/activity/subscriptions` por evento+user id (ou keyword p/ trends/news); tetos citados 1.500 self-serve, 75k Enterprise, 150k Partner | Beta aberto citado em changelog; eventos expandindo (posts, social, DM/chat, perfil, Spaces, trends.new, news.new) |
| Account Activity API (AAA) | Webhook | Contas que optam | **Depreciada; fim de vida citado 2027-03-31**; migrar p/ XAA |
| Webhooks (infra comum) | `POST /2/webhooks`, CRC via GET `crc_token` → HMAC com secret, assinatura HMAC no header de cada entrega, resposta em até 10s, HTTPS sem porta | — | Replay consolidado em `POST /2/webhooks/replay` citado |

### 4.6 Depreciado/restrito/pago — resumo

- API v1.1: legada, endpoints migrados/desligados ao longo dos anos; não construir sobre ela.
- Busca completa (arquivo), firehose, compliance feeds: historicamente tiers altos/Enterprise.
- Sem tier gratuito relevante para novo dev nas fontes 2026 (voucher único citado para quem era Free legado).
- Automação em massa, follow/unfollow em massa, spam e scraping violam políticas e derrubam app/conta.

**Implicação Scørp** [RECOMENDAÇÃO]: desenhar a Scørp **sem** dependência da API do X. Se integrar um dia, isolar num módulo `x-bridge` opcional, com orçamento por usuário, cache, backoff por headers e desligamento sem quebrar o produto.

---

## 5. Recriar as features na Scørp com backend próprio

Princípio: mesma *função* para o usuário, implementação e identidade próprias, escala honesta (centenas→milhares de usuários antes de milhões). Stack-alvo sugerida [RECOMENDAÇÃO], coerente com web/RN já existentes: TypeScript no backend (Node), PostgreSQL como fonte da verdade, Redis para cache/filas/pub-sub, object storage + CDN para mídia, busca em Postgres FTS → Meilisearch/OpenSearch quando doer, WebSocket/SSE para tempo real, workers para fan-out/mídia/notificações.

| Feature | Como recriar sem API do X | Cuidados |
|---|---|---|
| Feed “Seguindo” | Fan-out on read com índices bons no início; evoluir p/ fan-out on write em Redis (sorted sets de IDs) só com volume; híbrido p/ contas grandes | Cronológico de verdade como opção; paginação por cursor, nunca offset profundo |
| Feed “Seu feed” (recomendado) | Pipeline de candidatos (§2.3) com scorers de regra transparentes: recência, afinidade (interações), qualidade do autor, diversidade, penalidades (report, mute, repetição). Explicar “por que este post” | Sem ML até ter dados; hold-to-dislike e personalização transparente já são diferenciais da Scørp — ligar o sinal negativo ao score |
| Recomendação de contas | Grafo: amigos de amigos, co-seguidores, temas; PageRank leve offline quando houver grafo | Anti-spam: conta nova não se recomenda em massa |
| Trends | Janela deslizante de hashtags/termos com decaimento, normalização por baseline, filtro anti-spam/bot, por idioma/região quando houver volume | Trend sem volume vira ruído: limiar mínimo + curadoria inicial |
| Perfis/follows | Tabelas relacionais + contadores denormalizados com reconciliação; follow com aprovação p/ conta privada | Bloqueio/mute aplicados em toda leitura (feed, busca, notificação, DM) |
| Engajamento | Likes/reposts/quotes/bookmarks idempotentes (unique por usuário+post), contadores transacionais ou via eventos com reconciliação | Anti-duplo-clique; desfazer rápido; métricas ocultáveis (já é regra da Scørp) |
| Busca | FTS com tokenização PT-BR, entidades (hashtag/menção), ranking leve (recência+engajamento+autor), busca de pessoas separada | Não indexar privado/bloqueado; typo tolerance depois |
| Notificações | Eventos internos → agregação (“X e mais 3 curtiram”) → inbox + push; preferências por tipo | Não notificar spam; agrupar; respeitar mute/block |
| Mídia (só vídeos curtos na Scørp) | Upload direto p/ object storage com URL assinada, transcode assíncrono (ffmpeg) p/ variantes, poster, Range/streaming, moderação de mídia | Custo de banda é o teto real (lição Vercel): CDN, compressão, limites claros antes do upload |
| Descoberta/Explore | Mistura curada + trends + posts em alta por tema; cold-start com interesses declarados | Não copiar layout/marca; identidade Scørp |
| Analytics do criador | Eventos próprios agregados (views, engajamento, seguidores) com janelas e privacidade | View counting honesto e barato (amostragem/Redis HyperLogLog quando crescer) |
| Tempo real | SSE/WebSocket por usuário (notificações, DM, contadores ao vivo onde importa); presença só se houver uso | Reconexão com backoff, heartbeat, fallback polling |
| Comunidades | Grupo com regras, membros, moderação própria, feed interno; entrada por convite/aprovação opcional | Moderação distribuída exige ferramentas desde o dia 1 |
| DM/chat | Conversas 1:1/grupo, recibos, mídia, bloqueio; E2EE é projeto à parte (não prometer sem implementar) | Abuso em DM é vetor nº1: limites p/ conta nova, denúncia fácil |
| Spaces/live | Áudio/vídeo ao vivo via SFU (ex.: LiveKit/mediasoup) — projeto próprio, custo de banda alto | Só com demanda provada; gravação com consentimento |
| Moderação | Fila de denúncias, ações graduadas (rótulo, reduzir alcance, remover, suspender), apelação, registro de auditoria, rate limits, detecção de spam por regras | Transparência: usuário sabe o que aconteceu e pode apelar |
| Verificação/selos | Selo roxo de humano real (manual no início, como já definido) + selos Premium por token | Não imitar selo do X; critério publicado |
| API própria | REST/JSON versionada + OAuth2 p/ terceiros quando houver demanda; webhooks assinados | Nascer com rate limit, scopes e termos |


---

## 6. Alternativas open-source [OFICIAL/PRIMÁRIA, verificado 2026-12-22]

| Projeto | Repo oficial | Licença | Stack | Arquitetura | Banco | API/tempo real | Filas/cache |
|---|---|---|---|---|---|---|---|
| Mastodon | github.com/mastodon/mastodon | AGPL-3.0 | Rails + React + Node (streaming) | ActivityPub federado | PostgreSQL | REST+OAuth2, SSE/WebSocket | Redis+Sidekiq |
| Misskey | github.com/misskey-dev/misskey | AGPL-3.0 | Node/TypeScript + Vue | ActivityPub federado | PostgreSQL | HTTP POST/JSON, WebSocket canais | Redis+BullMQ |
| Akkoma/Pleroma | akkoma.dev/AkkomaGang/akkoma · git.pleroma.social/pleroma/pleroma | AGPL-3.0 | Elixir/Phoenix | ActivityPub federado | PostgreSQL | API compatível Mastodon + extensões | Oban (fila no Postgres) |
| Bluesky/AT Protocol | github.com/bluesky-social/atproto · social-app | MIT/Apache-2.0; cliente MIT (assets excluídos) | TypeScript; cliente React Native | PDS + Relay + AppView | Varia; dataplane de produção não é OSS | XRPC/HTTP, firehose WebSocket | Indexação no AppView/Relay |
| GoToSocial | codeberg.org/superseriousbusiness/gotosocial | AGPL-3.0 | Go (beta) | ActivityPub backend-first | SQLite ou PostgreSQL | API compatível Mastodon | Sem Redis obrigatório |
| Lemmy | github.com/LemmyNet/lemmy | AGPL-3.0 | Rust/Actix + Inferno/TS | Fórum/comunidades ActivityPub | PostgreSQL | HTTP /api/v3 | pict-rs p/ mídia |
| Pixelfed | github.com/pixelfed/pixelfed | AGPL-3.0 | PHP/Laravel + Vue | Foto/vídeo ActivityPub | MySQL/MariaDB (Postgres "best effort") | REST compatível Mastodon | Redis+Horizon |
| Nostr | github.com/nostr-protocol/nostr | Domínio público (protocolo) | Protocolo multi-linguagem | Clientes+relays, identidade por chave | Depende do relay | WebSocket, eventos assinados | Depende da implementação |
| Fedify (componente) | github.com/fedify-dev/fedify | MIT | TypeScript Node/Bun/Deno | Framework p/ servidor ActivityPub | Escolha da app | ActivityPub/WebFinger/assinaturas | Escolha da app |

**Licença é o ponto decisivo:** AGPL-3.0 não proíbe uso comercial, mas a
seção 13 exige oferecer o código-fonte da versão modificada a quem interage
remotamente pela rede (opensource.org/license/agpl-3-0). Fork de
Mastodon/Misskey/Akkoma/GoToSocial/Lemmy/Pixelfed como base **fechada** da
Scørp não fecha. Reuso direto compatível com produto fechado: AT Protocol
(MIT/Apache-2.0), cliente Bluesky RN (MIT, trocar assets), Fedify (MIT),
protocolo Nostr (domínio público; conferir cada biblioteca), pacotes isolados
permissivos (ex.: `mfm.js` MIT). Dos AGPL: aprender desenho, não copiar código.

**Aprendizado por projeto:** Mastodon = API/OAuth/streaming/moderação e
workers; Misskey = stack mais próxima (Node/TS+Postgres+Redis), reações,
canais WebSocket, Drive; Akkoma = fila transacional no próprio Postgres e
policies de moderação; Bluesky = schemas tipados (Lexicon), feeds
customizados, moderação componível, padrões React Native — mas AT completo é
redesenho (PDS+Relay+AppView), não um módulo; GoToSocial = operação enxuta
(~250–350 MiB RAM), visibilidade granular; Lemmy = comunidades, ranking,
logs públicos de moderação; Pixelfed = pipeline de mídia; Nostr = eventos
assinados/ponte opcional, com recuperação de conta como problema aberto.

**Recomendação:** manter backend próprio Node+Postgres; federação, se um dia
for diferencial, via camada ActivityPub isolada com Fedify (MIT) — depois da
Scørp centralizada estável, com orçamento de moderação/anti-spam/mídia remota.

---

## 7. Comparação técnica — X × referência pública × estratégia Scørp

| Funcionalidade X | Referência pública | Código disponível | Tecnologia necessária | Estratégia Scørp | Classe |
|---|---|---|---|---|---|
| For You (ranking) | x-algorithm 2026; the-algorithm 2023 | Apache-2.0 (2026) / AGPL (2023) | Pipeline de candidatos + scorer | Recriar forma: fontes→filtros→score Σ peso×P(ação) heurístico→diversidade; pesos transparentes | Recriar |
| Feed Seguindo | Thunder; fanout histórico | Apache-2.0 (Thunder) | Índice/cache de IDs recentes | Fanout-on-read SQL → cache Redis se doer | Recriar |
| Busca tempo real | Earlybird/Lucene (README no repo 2023) | Descrito, não reutilizável direto | Índice invertido | Postgres FTS → Meilisearch/OpenSearch | Recriar |
| Trends | FAQ oficial (regra de produto); Storm/Heron histórico | Sem fórmula pública | Stream/janelas deslizantes | Janela deslizante + baseline + diversidade de autores | Recriar |
| Grafo follows | FlockDB histórico; Real Graph/TweepCred abertos | AGPL (2023) | Listas de adjacência | Tabela `follows` indexada nos dois sentidos | Recriar |
| IDs ordenáveis | Snowflake | Arquivado, sem licença clara | — | UUIDv7/ULID | Recriar (padrão) |
| Moderação/visibilidade | visibilitylib; visibility-filtering 2026; Community Notes | Apache-2.0 (Notes) | Labels + regras por superfície | ALLOW/NOTICE/INTERSTITIAL/DROP próprios; fila humana; bridging depois | Adaptar desenho |
| Notificações recomendadas | pushservice (2023) | AGPL | Light/heavy ranker | Transacional primeiro; recomendada separada e opt-in | Recriar |
| DM | Manhattan histórico; XChat E2EE (docs/resumos 2025) | chat-xdk MIT (cripto) | Conversas/mensagens; E2EE auditado | DM comum bem modelada; E2EE só com protocolo auditado | Recriar |
| Mídia | Blobstore/ImageBird/VideoBird (talk 2016) | Sem código | Object storage + workers + CDN | `media_id` desacoplado, variantes assíncronas, limites de custo | Recriar |
| Emoji consistente | Twemoji | MIT + CC-BY gráficos | Assets PNG/SVG | Adotar com atribuição | **Reutilizar** |
| Parser de post | twitter-text + testes | Apache-2.0 | Tokenização | Adotar régua/testes | **Reutilizar/adaptar** |
| Integração com X | XDK/xurl/samples | MIT/Apache-2.0 | OAuth2 PKCE | Módulo opcional isolado, com orçamento | Integrar via API oficial |
| Federação | Mastodon/Misskey/AT/Nostr | AGPL / MIT-Apache / domínio público | ActivityPub ou AT | Fedify MIT isolado, fase tardia | Adaptar |
| Streaming interno | Kafka (Thunder/Grox); Heron arquivado | Apache-2.0 | Barramento de eventos | Outbox + fila Postgres/Redis Streams antes de Kafka | Recriar pequeno |
| RPC/cache gigante | Finagle/Pelikan/twemproxy | Apache-2.0 | JVM/C | Não adotar; timeouts/retries como padrão | Não adotar |

---

## 8. Plano de implementação — módulos independentes

Estado de partida verificado: estado em blob JSON no servidor de teste,
sem tabelas relacionais. **A fundação é sair do blob para Postgres**
(Supabase já criado) sem mudar o visual nem quebrar site/APK/iOS: API
compatível por fora, modelo relacional por dentro, migração com dupla
escrita/leitura conferida e rollback.

### Módulo 0 — Fundação de dados e eventos (primeiro, bloqueia o resto)
- Schema: `users`, `profiles`, `sessions`, `credentials`, `follows`,
  `posts` (reply_to/quote_of/repost_of), `likes`, `bookmarks`, `reposts`,
  `media`, `notifications`, `conversations`, `messages`, `reports`,
  `labels`, `outbox_events`, `impressions` (log desde o dia 1).
- IDs UUIDv7; índices compostos por autor/tempo, conversa, hashtag/menção.
- Outbox transacional: toda ação emite evento versionado e idempotente.
- Segurança: hash forte de senha, sessão revogável, rate limit, TOTP depois.
- Testes: migração blob→tabelas com conferência de contagens; idempotência.

### Módulo 1 — Feed Seguindo + engajamento
- Fanout-on-read com cursor; likes/reposts/quotes/bookmarks idempotentes;
  contadores com reconciliação; bloqueio/mute aplicados em toda leitura.
- Contrato: `GET /api/feed/following?cursor=`, ações POST idempotentes.
- Performance: p95 < 300ms com índices; cache só com métrica de dor.

### Módulo 2 — Busca e trends
- Postgres FTS PT-BR (posts, pessoas, hashtags), índice separado do
  transacional alimentado pela outbox; público × protegido separados.
- Trends: janela deslizante, velocidade vs. baseline, diversidade de
  autores, limiar mínimo, curadoria inicial.

### Módulo 3 — Notificações e tempo real
- Inbox agregada + preferências + push; SSE/WebSocket para DM/notificação;
  heartbeat, backoff, fallback polling. Fila no Postgres ou Redis/BullMQ.

### Módulo 4 — Mídia (só vídeos curtos)
- Upload direto a object storage (URL assinada), `media_id` separado,
  worker de poster/variantes/transcode, CDN, Range, limites de
  tamanho/duração/custo exibidos **antes** do upload (lição Vercel).

### Módulo 5 — Recomendação transparente v1 ("Seu feed")
- Pipeline: candidatos (seguindo + populares recentes + descoberta por
  tema) → filtros (bloqueio/mute/visto/>48h/duplicado) → score
  Σ peso×sinal com pesos **publicados no produto** (conversa e
  compartilhamento > curtida; negativo forte de hold-to-dislike) →
  diversidade de autor (decay) → desconto out-of-network → new-author
  boost (meta 20 Brunos) → "por que este post".
- Sem ML até haver log de impressões e volume; personalização ajustável.

### Módulo 6 — Moderação e visibilidade
- Denúncias, labels, ações por superfície (feed/busca/perfil/DM),
  auditoria, apelação, transparência de alcance, anti-spam por regras,
  selo roxo de humano real e Premium por tokens como regra de servidor.
- Community Notes em miniatura só com avaliadores diversos.

### Módulo 7 — Comunidades, DM completa, analytics do criador
- Comunidades com regras/moderação própria; DM 1:1/grupo com bloqueio e
  denúncia fácil; analytics com eventos próprios e privacidade.

### Módulo 8 — Opcionais tardios (só com demanda provada)
- Spaces/live via SFU (LiveKit/mediasoup) — custo de banda alto.
- Ponte X oficial (cross-post/importação consentida) isolada, com
  orçamento e kill-switch; federação ActivityPub via Fedify isolado;
  ponte Nostr opt-in para posts públicos.

**Ordem e critério:** 0→1→2→3→4→5→6→7→8. Cada módulo só entra com testes
(unitário, integração contra servidor real, regressão site/APK/iOS, prova
no celular) e rollback. Nenhum módulo muda o design original sem pedido.

---

## 9. Adendos verificados nesta rodada (2026-12-22)

- **Pesos do For You 2026 lidos no código oficial** (`vm-ranker/params.rs`,
  sync 2026-12-17): ver §1.2/§7. São probabilidades previstas, não
  contagens; "1 denúncia cancela N curtidas" é leitura errada declarada
  pelo próprio X.
- **API pay-per-use** [SECUNDÁRIA datada dez/2026; reconfirmar no console]:
  leitura de post US$0,005; usuário/seguido US$0,010; criar post US$0,015
  e **com URL US$0,200**; expansions (autor/mídia) passaram a ser cobradas
  por objeto em 22/11/2026 segundo fontes recentes (post+autor ≈US$0,015);
  deduplicação em janela UTC de 24h; teto self-serve relatado de 3M
  leituras de posts/ciclo (outra fonte cita 2M — divergência registrada).
- **Curtir/seguir/citar via API**: removidos do self-serve em abr/2026,
  restritos ao Enterprise [SECUNDÁRIA]. Reply programática só quando a
  conta foi convocada (mencionada/citada). Spaces na API: só leitura, sem
  criar/controlar nem lista de ouvintes.
- **Termos:** sem proibição geral localizada de "replicar funcionalidades",
  mas exibição com atribuição, redistribuição limitada (IDs até 1,5M/30d;
  hidratado até 50 mil/dia/destinatário), exclusão sincronizada em 24h,
  apagar tudo em 10 dias úteis ao encerrar acesso, sem treinar IA com o
  conteúdo (exceto Grok), sem benchmarking competitivo, sem scraping.
  Espelhar feed do X dentro da Scørp é caro e juridicamente sensível.
- **Arquitetura histórica nomeada:** Gizmoduck (usuários), Tweetypie
  (posts), FlockDB/Gizzard (grafo), Manhattan/Blobstore, Earlybird
  (realtime/protected/archive, ingestão Kafka), Redis+Twemproxy
  (timelines ~800 IDs), Storm→Heron, Kestrel→DistributedLog/EventBus→Kafka
  (migração 2018–2021), Mesos/Aurora, Zipkin, Pelikan. **TAO é da Meta**,
  não do Twitter. Atual interno completo (auth, follows, contadores,
  trends, Spaces/live, regiões/custos) **não é público** — não afirmar.
- **XChat/E2EE:** resumos 2025–2026 citando docs do X descrevem chaves por
  usuário/conversa, PIN de 4 dígitos, metadados não criptografados, sem
  forward secrecy, com críticas públicas de pesquisadores. Para a Scørp:
  DM comum primeiro; E2EE só com protocolo auditado, nunca caseiro.
- **Lacunas de leitura:** `blog.x.com` e `docs.x.com` não abriram direto
  nesta sessão; usou-se o repo oficial `xdevplatform/docs` e fontes
  secundárias datadas marcadas como tal. Reconfirmar preços/limites na
  página oficial e no Developer Console antes de gastar.

## 10. Fontes principais (verificadas em 2026-12-22)

- github.com/twitter/the-algorithm · github.com/twitter/the-algorithm-ml
- github.com/xai-org/x-algorithm (README; vm-ranker/params.rs)
- github.com/twitter/communitynotes · twitter/twemoji · twitter/twitter-text
- github.com/orgs/twitter/repositories · orgs/xai-org · orgs/xdevplatform
- github.com/apache/incubator-heron (arquivado)
- raw.githubusercontent.com/twitter/the-algorithm/main/src/java/com/twitter/search/README.md (Earlybird)
- github.com/twitter/the-algorithm/blob/main/visibilitylib/README.md
- docs.x.com/x-api/introduction · docs.x.com/x-api/getting-started/pricing
- github.com/xdevplatform/docs (metrics.mdx, developer-guidelines.mdx, restricted-use-cases.mdx)
- github.com/mastodon/mastodon · docs.joinmastodon.org/methods/streaming
- misskey-hub.net/en/docs/about-misskey · github.com/misskey-dev/misskey
- akkoma.dev/AkkomaGang/akkoma · git.pleroma.social/pleroma/pleroma
- github.com/bluesky-social/atproto · social-app · atproto.com/guides/overview
- docs.gotosocial.org · github.com/LemmyNet/lemmy · github.com/pixelfed/pixelfed
- github.com/nostr-protocol/nostr · github.com/fedify-dev/fedify
- opensource.org/license/agpl-3-0

---

## 6. Open-source social — Mastodon, Misskey, Pleroma, Bluesky/AT Protocol

| Projeto | Licença | Stack/arquitetura | API | Reutilizável p/ Scørp | Prós | Contras |
|---|---|---|---|---|---|---|
| **Mastodon** | AGPL-3.0 | Rails (Puma) + Node streaming + Sidekiq + PostgreSQL + Redis (feeds em sorted sets, filas, cache, pub/sub) + Elasticsearch opcional + S3/local p/ mídia; ActivityPub | REST OAuth2 + Streaming (WS/SSE), ecossistema grande de clientes | Padrões: fan-out on write, serviço de distribuição, idempotência, moderação de instância, API bem desenhada | Mais maduro/testado em escala federada; docs boas | Ruby fora da stack Scørp; AGPL forte; federação traz custo de moderação/abuso; busca fraca sem ES |
| **Misskey** | AGPL-3.0 | TypeScript/Node, NestJS + Fastify, PostgreSQL (TypeORM), Redis (cache/pub-sub/BullMQ/timelines), Meilisearch opcional, Vue 3; ActivityPub; monorepo pnpm | JSON API ampla + WebSocket streaming; SDK `misskey-js` | **Stack mais próxima da Scørp**; filas BullMQ, canais/timelines, reações, Drive de mídia | TS de ponta a ponta; rico em features sociais | AGPL forte; código grande/complexo; decisões de produto próprias (reações etc.) nem sempre combinam |
| **Pleroma** | AGPL-3.0 | Elixir/Phoenix (BEAM), PostgreSQL; ActivityPub; leve p/ rodar | API compatível estilo Mastodon (parcial) + própria | Eficiência, tempo real nativo do BEAM como referência | Leve, rápido, bom p/ instância pequena | Elixir fora da stack; comunidade menor; AGPL |
| **Bluesky / AT Protocol** | MIT (app/cliente) · dual MIT/Apache-2.0 (protocolo) citados | PDS (dados do usuário, repo assinado/MST, DID), Relay/firehose, AppView (indexação/views), Feed Generators, Labelers/Ozone; TypeScript; XRPC + Lexicon | XRPC definido por schemas Lexicon; feeds customizáveis via `getFeedSkeleton` (só URIs, AppView hidrata) | **Conceitos de maior valor:** feed como serviço plugável, moderação composável (labelers empilháveis), separação dados/curadoria/moderação | Licenças permissivas; inovação em escolha algorítmica e moderação | Protocolo inteiro é excesso p/ Scørp hoje; identidade portável/DID adiciona complexidade; rede ainda concentrada no AppView oficial |

Fontes: comparativos e docs dos projetos citados nas referências; licenças/stack conferidos em listagens públicas [OFICIAL/PRIMÁRIA/SECUNDÁRIA].

**ActivityPub** (Mastodon/Misskey/Pleroma): recomendação W3C (2018), JSON-LD/ActivityStreams, client-to-server + server-to-server. Federar é decisão de produto (alcance × moderação/abuso/spam), não requisito técnico. [OFICIAL — W3C via SECUNDÁRIA]

**Recomendação** [RECOMENDAÇÃO]:
1. Não fazer fork de nenhum deles como base da Scørp (identidade, stack, licença e dívida de federação).
2. Roubar *padrões* com reimplementação: fan-out+Redis (Mastodon), filas/modularidade TS (Misskey), feed generators + labelers (Bluesky), leveza operacional (Pleroma).
3. Se um dia federar: começar por leitura/bridge controlado ou ActivityPub somente-leitura, com moderação pronta antes.
4. Qualquer cópia literal de código AGPL obriga abrir o derivado sob AGPL — decisão consciente do Italo, nunca acidente.

---

## 7. Comparação — funcionalidade X × referência × estratégia Scørp

| Funcionalidade X | Referência pública | Código público | Tecnologia (documentada) | Estratégia Scørp |
|---|---|---|---|---|
| For You | README the-algorithm; análises x-algorithm | the-algorithm (AGPL), x-algorithm (Apache) | Pipeline de candidatos + Phoenix transformer + Home Mixer Rust | Pipeline próprio com regras transparentes; ML só com dados |
| Seguindo cronológico | Produto/API | Thunder (in-network) como conceito | Store em memória/Redis de IDs recentes | SQL indexado → Redis quando doer; cronológico puro garantido |
| Posts/replies/quotes/reposts | API v2 | tweetypie citado (2023) | Serviço central de posts | Modelo único `posts` com referências tipadas |
| Likes/bookmarks | API v2 (bookmarks OAuth2) | — | Contadores + relações | Idempotente, contador reconciliável |
| Follows/grafo | API v2 | real-graph, tweepcred | Grafo + reputação PageRank | Tabelas + sinais simples de afinidade/reputação |
| Busca | API v2 search | light-ranker/Earlybird citados | Lucene em memória (histórico) | Postgres FTS → Meilisearch/OpenSearch |
| Trends/Explore | API trends + XAA trends.new | — | Agregação em janela (não detalhado) | Janela deslizante + baseline + anti-spam |
| Notificações | Recommended Notifications no repo 2023 | the-algorithm (parcial) | Ranking de notificações | Eventos + agregação + preferências; sem ranking opaco no início |
| DM/chat | API v2 DM + eventos XAA | — | Não documentado | Próprio, com anti-abuso; E2EE só como projeto explícito |
| Mídia/vídeo | API media upload | — | CDN + transcode (genérico) | Object storage + ffmpeg + CDN; só vídeos curtos |
| Moderação/visibilidade | visibilitylib; Grox | the-algorithm/x-algorithm parcial | Filtros + classificadores | Regras + fila humana + ações graduadas + apelação |
| Community Notes | Guia + repo | communitynotes (Apache) | Fatoração de matriz/bridging | Conceito futuro “contexto da comunidade”, após massa crítica |
| Comunidades/Listas | API lists; produto | — | Não documentado | Grupos com moderação própria; listas como feed salvo |
| Spaces/live | API spaces + eventos | — | Não documentado | SFU próprio só com demanda; custo vigiado |
| Analytics | API métricas | — | Não documentado | Eventos próprios agregados, privacidade primeiro |
| Tempo real p/ devs | Filtered Stream, XAA, webhooks | — | Kafka interno citado (2026) | SSE/WS interno; webhooks assinados p/ terceiros depois |
| Verificação | Produto | — | Não documentado | Selo roxo humano real + Premium por token, critério próprio |
| API p/ terceiros | docs.x.com | — | REST v2 + OAuth2 PKCE | API própria versionada quando houver demanda |

---

## 8. Roadmap em módulos (fundações primeiro)

> Ordem importa: cada módulo entrega valor sozinho e destrava o próximo. Sem pular para ML/live antes de feed/busca/moderação sólidos. Critérios de pronto incluem teste no celular, temas e prova por botão (regra vigente da Scørp).

### M0 — Fundações de plataforma
- **Especificação:** monorepo TS, ambientes (dev/teste/prod) separados, feature flags, observabilidade (logs estruturados, métricas, tracing, alertas), backups testados, limites de custo/banda com alerta **antes** de estourar.
- **Schema:** convenções (IDs ordenáveis tipo UUIDv7, `created_at/updated_at`, soft-delete onde fizer sentido), migrations versionadas.
- **Backend:** API HTTP tipada (OpenAPI), erros padronizados, rate limit, idempotency keys em escritas.
- **Segurança:** headers, CORS restrito, secrets fora do código, dependências auditadas.
- **Testes:** CI com unit + integração + smoke; rollback ensaiado.

### M1 — Identidade e contas
- **Spec:** cadastro/login, sessão segura (cookie httpOnly ou token curto + refresh rotativo), recuperação, 2FA opcional, conta privada, bloqueio/mute.
- **Schema:** `users`, `credentials`/`sessions`, `blocks`, `mutes`, `user_settings`.
- **Contratos:** auth endpoints + erros sem vazar existência de conta.
- **Segurança:** hash forte de senha (argon2/bcrypt), rate limit de login, anti-enumeração, LGPD (exportar/apagar conta).
- **Testes:** fluxo completo celular+PC, sessão expirada, conta privada invisível p/ não seguidor.

### M2 — Grafo social e perfis
- **Schema:** `profiles`, `follows` (unique, estado pendente/aceito), contadores denormalizados + job de reconciliação.
- **Backend:** seguir/deixar, aprovar seguidor, listas de seguidores/seguindo paginadas por cursor.
- **Frontend:** perfil igual ao site de teste como régua, página por página.
- **Performance:** índices compostos; nunca N+1 em lista.

### M3 — Posts e engajamento
- **Spec:** post, reply (thread), quote, repost, like, bookmark, hold-to-dislike (sinal privado de personalização), denúncia, apagar/editar com histórico se houver edição.
- **Schema:** `posts` (autor, texto, entidades JSONB, referência tipada, conversa_id, visibilidade), `likes`, `reposts`, `bookmarks`, `dislikes` (privado), `reports`.
- **Backend:** parsing de entidades único (menção/hashtag/URL) compartilhado cliente/servidor; contadores transacionais.
- **Segurança:** anti-spam (limite por conta nova, links), sanitização, permissões em toda leitura.
- **Testes:** idempotência (duplo toque), thread profunda, post de bloqueado não vaza.

### M4 — Mídia (foto e vídeo curto)
- **Spec:** upload direto com URL assinada, validação tipo/tamanho **antes**, transcode assíncrono, poster, variantes, alt text, remoção.
- **Schema:** `media` (dono, estado, variantes, dimensões, duração).
- **Backend:** worker ffmpeg, fila com retry, CDN, Range p/ vídeo.
- **Performance/custo:** compressão agressiva, teto de banda com alerta, apagar órfãos.
- **Segurança:** varredura básica, moderação de mídia, EXIF removido.

### M5 — Feed “Seguindo” + tempo real básico
- **Spec:** cronológico por cursor; novos posts sem recarregar (SSE/WS ou polling leve); estado de lido.
- **Backend:** fan-out on read indexado → medir; só então Redis sorted sets (fan-out on write híbrido).
- **Testes:** latência p95, paginação estável com posts novos entrando, celular fraco.

### M6 — Busca, hashtags e trends
- **Spec:** busca pessoas/posts/hashtags, página de hashtag, trends com limiar e anti-spam.
- **Backend:** Postgres FTS (PT-BR) → Meilisearch quando necessário; agregação de trends em janela com decaimento.
- **Segurança:** privado/bloqueado fora do índice; consulta abusiva limitada.

### M7 — Notificações e descoberta
- **Spec:** inbox agregada, push (web/mobile), preferências, “quem seguir”, Explore inicial curado+em alta.
- **Schema:** `notifications`, `push_subscriptions`, eventos internos (`domain_events`/outbox).
- **Backend:** outbox transacional → workers → agregação; nunca notificar a si mesmo/spam.

### M8 — Recomendação transparente v1 (“Seu feed”)
- **Spec:** pipeline de candidatos com estágios tipados (fontes, filtros, scorers, seleção/diversidade), pesos configuráveis, “por que este post”, controles do usuário (temas, dislike, só cronológico).
- **Schema:** `user_interests`, `post_signals` agregados, `feed_impressions` amostrado.
- **Backend:** scorers de regra explicáveis; log de decisão p/ depurar; experimento A/B simples.
- **Testes:** sem bolha de um autor só; sinal negativo funciona; frio (usuário novo) digno.
- **ML:** só com volume e métrica de retenção; começar por embeddings de texto prontos, não treinar transformer.

### M9 — Moderação e confiança
- **Spec:** denúncias, fila com prioridade, ações graduadas, apelação, selo roxo humano real, anti-bot (desafio progressivo, limites), transparência mínima.
- **Schema:** `moderation_cases`, `moderation_actions` (auditoria imutável), `appeals`, `labels` (rótulos empilháveis estilo Bluesky, internos).
- **Segurança:** trilha de auditoria, menor privilégio, dado pessoal minimizado.

### M10 — DM, comunidades, listas
- **Spec:** DM 1:1/grupo com anti-abuso, comunidades com regras/moderação própria, listas como feeds salvos.
- **Schema:** `conversations`, `messages`, `communities`, `community_members`, `lists`, `list_members`.
- **Tempo real:** WS com presença opcional, recibos, reconexão.

### M11 — Analytics de criador e API pública
- **Spec:** painel do criador (views/engajamento/seguidores), API versionada + OAuth2 + webhooks assinados p/ terceiros.
- **Segurança:** scopes mínimos, rate limit por app, termos claros, kill-switch.

### M12 — Ao vivo (só com demanda provada)
- **Spec:** áudio/vídeo ao vivo via SFU, chat da live, moderação ao vivo, custo por minuto visível antes de ligar.
- **Risco:** banda/moderação em tempo real; não antecipar sem audiência.

### Dependências entre módulos
`M0 → M1 → M2 → M3 → M4 → M5 → M6/M7 (paralelo) → M8 → M9 (contínuo desde M3) → M10 → M11 → M12`
Moderação mínima (denúncia + remover + suspender) entra já em M3, não espera M9.

---

## 9. Riscos e decisões que são do Italo

1. **Licença:** copiar código AGPL (the-algorithm 2023, Mastodon, Misskey, Pleroma) contamina o produto com obrigação de abrir código. Apache/MIT (x-algorithm 2026, communitynotes, Bluesky) é permissivo, mas ainda exige atribuição e não concede marca.
2. **Marca/identidade:** nome, logo, selos, textos e layout do X não são reutilizáveis. Funcionalidade genérica (feed, like, follow) é recriável.
3. **Custo de banda/mídia:** é o teto que já mordeu (Vercel). Todo módulo com vídeo/live nasce com orçamento e alerta.
4. **Federação (ActivityPub/AT):** alcance potencial × spam/moderação. Decisão de produto, não de engenharia.
5. **API do X:** só integração opcional e orçada; núcleo nunca depende dela.
6. **Dados de terceiros:** importar post/mídia de quem não consentiu cria risco jurídico e comunidade vazia.

---

## 10. Fontes principais

### Oficiais / primárias
- `twitter/the-algorithm` — https://github.com/twitter/the-algorithm (AGPL-3.0; README de arquitetura)
- `twitter/the-algorithm-ml` — https://github.com/twitter/the-algorithm-ml (AGPL-3.0; heavy-ranker, TwHIN)
- `xai-org/x-algorithm` — https://github.com/xai-org/x-algorithm (Apache-2.0 citado; Phoenix/Thunder/Home Mixer)
- `twitter/communitynotes` — https://github.com/twitter/communitynotes (Apache-2.0; bridging)
- Org oficial — https://github.com/twitter · https://github.com/orgs/twitter/repositories (finagle, finatra, twitter-server, algebird, scrooge, twitter-text, twemoji etc.)
- `twitter/finagle` — https://github.com/twitter/finagle (Apache-2.0)
- Pricing oficial (revalidar) — https://docs.x.com/x-api/getting-started/pricing
- Community Notes, guia “under the hood” — https://communitynotes.x.com/guide/en/under-the-hood/ranking-notes#note-status (citado em paper)

### Secundárias datadas usadas (checagens out–dez/2026 citadas nas próprias páginas)
- Análises do x-algorithm 2026: https://www.thedeepfeed.ai/posts/2026-05-16-x-algorithm-phoenix-release/ · https://pyshine.com/X-Algorithm-For-You-Feed-xAI/ · https://nisalrenuja.github.io/research/x-algorithm · https://kris.biradar.me/blog/x-algorithm-the-code-that-affects-your-thoughts
- the-algorithm 2023 × 2026: https://blog.recurpost.com/x-open-algorithm-two-years-later/ · https://docs.tweetfactory.sh/twitter-algorithm-github/
- API/preços/limites: https://www.tryadeli.com/blog/x-api-guide · https://ampost.io/blog/x-api-pricing · https://postproxy.dev/blog/x-api-pricing-2026/ · https://kalen.si/blog/twitter-api · https://xanguard.tech/blog/what-is-x-api/
- Webhooks/XAA/AAA: https://weirapp.io/blog/x-activity-api · https://weirapp.io/blog/twitter-webhook-api
- Arquitetura histórica: https://www.designgurus.io/answers/detail/what-is-the-software-architecture-of-twitter · https://zaylegend.com/knowledge-base/courses/system-design/case-twitter/
- Mastodon: https://softwaremill.com/the-architecture-of-mastodon/ · https://pyshine.com/mastodon/
- Misskey: https://deepwiki.com/misskey-dev/misskey/4-backend · https://deepwiki.com/misskey-dev/misskey
- Bluesky/AT: https://vectree.io/c/at-protocol · https://ggprompts.com/architecture/bluesky/index.html
- Comparativos/licenças: https://en.wikipedia.org/wiki/Comparison_of_software_and_protocols_for_federated_social_networking · https://en.wikipedia.org/wiki/Comparison_of_microblogging_and_similar_services
- Community Notes (papers): https://arxiv.org/html/2601.14002 · https://arxiv.org/pdf/2604.11224

### Limitações desta rodada
- Preços/limites/tiers da API e datas de depreciação vêm de secundárias datadas que citam docs oficiais; confirmar no console/docs antes de gastar.
- Arquitetura interna atual do X além dos repos abertos não é pública; este dossiê não a inventa.
- Versões exatas de Mastodon/Misskey/Bluesky mudam rápido; stack/licença são estáveis, número de versão não foi fixado de propósito.
