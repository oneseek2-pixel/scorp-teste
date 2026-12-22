# Referências do X aplicadas à Scørp (2026-12-21)

Observações feitas no X logado do dono, aplicadas no site de teste
(`referencia-x.js`) mantendo a identidade Scørp: cinza/preto/branco,
sem azul de destaque, modais cinza opaco, sistema visual harmônico.
Produção Vercel pausada, intocada.

## Observado no X
- Base: margem 16, avatar 40 circular, respiro 12, mídia cantos 16 com
  borda fina, ações outline 18–20 com contador cinza, nome negrito
  15–17, corpo 15, metadados 14–15 cinza, títulos 20 negrito.
- Home: topbar avatar/logo/+, faixa de Spaces rolável, pílula
  "Mostrar N posts", post sem caixa, mídia na largura da coluna,
  ações responder/repost/curtir/salvar/compartilhar.
- Barra inferior flutuante em pílula translúcida, 5 ícones, ativo
  preenchido com halo oval, FAB 56; rolar recolhe.
- Menus flutuantes cinza-escuro cantos 16, linhas 48 ícone+texto.
- Post aberto: texto maior, data/visualizações cinza, resposta com
  botão desabilitado sem texto, thread com linha vertical.
- Compor tela cheia, ferramentas, audiência com radio.
- Drawer 72%, perfil no topo, itens ícone 24 + texto negrito 20,
  linhas 56.
- Perfil: capa com voltar/··· translúcidos, avatar sobreposto,
  editar em pílula, abas com sublinhado grosso, mídia em grade.
- Busca em pílula cinza, abas, assuntos categoria cinza + termo negrito.
- Notificações: ícone de tipo à esquerda, não lido destacado,
  miniatura à direita.
- Vídeo/imagem fullscreen: fechar/··· sobre a mídia, ações na base.
- Space preview: sheet inferior, selo AO VIVO, ouvir/solicitar.
- Configurações: modal grande arredondado, busca em pílula, categorias.
- Estados: spinner cinza, skeleton pulsante, autoplay mudo no feed.

## Implementado nesta camada
- Base tipográfica e de post nos valores acima; mídia cantos 16.
- Barra inferior do celular em pílula flutuante translúcida com blur,
  halo oval no ativo, FAB 56, recolhe ao rolar para baixo (encolhe
  até só home) e volta ao subir/parar.
- Menus flutuantes cantos 16, linhas 48; modais 24, título 20.
- Post aberto com texto 17, metadados cinza, thread com linha vertical.
- Compor: texto 19, ferramentas 40 circulares, audiência linhas 48.
- Drawer 72%, itens 56 com ícone 24 e texto negrito 19–20.
- Perfil: botões translúcidos sobre a capa, editar em pílula.
- Busca em pílula, assuntos com hierarquia; notificações com ícone
  à esquerda e ponto de não lido neutro.
- Lightbox preto com botões translúcidos; Space com sheet arredondado
  e selo AO VIVO vermelho dessaturado.
- Spinner/skeleton disponíveis; autoplay mudo de vídeo visível no feed.

## Limites honestos
- O bundle original é fechado: a camada ajusta apresentação e
  comportamento leve, não reescreve páginas. Pílula "Mostrar N posts",
  zoom interativo e grade de mídia do perfil dependem do bundle.
- Barra recolhendo e autoplay só se provam de verdade no aparelho.

## Segunda leva (2026-12-22, navegação profunda no X)

Observado: Space preview em sheet cantos 24 com grade de participantes,
selo REC, CTA largo e ouvir anonimamente; Space por dentro em tela
cheia com minimizar/sair, barra solicitação/convidados/reagir/corte/
respostas, diálogos de boas-vindas em sequência, convidados por
seções, miniplayer em pílula flutuante com onda, card do Space no
post com botão Escutando, ordenar respostas com menu ancorado; DM com
busca em pílula, chip de filtro com menu, nova mensagem com próxima
desabilitada e criar grupo, estado vazio; Listas fixadas/suas vazias,
criar lista com capa, campos com contador e switch de privada;
Comunidades com chips de categoria, capa, chip, membros/online,
ingressar, abas em alta/recentes/sobre com regras e moderadores;
Premium com segmentado de planos, benefícios e cards de preço;
Artigos com rascunhos, editor capa/título/corpo, excluir em vermelho,
confirmação e toast em pílula; História salvos/curtidas com diálogo
explicativo; menus ancorados, skeleton pulsante, toast translúcido.

Implementado em `referencia-x2.js` sobre as classes reais do bundle:
sheet e card do Space, miniplayer em pílula translúcida acima da
barra com onda animada, DM (busca/filtro/conversas/bolhas/compor/
reações), Listas (seções/linhas/criar/switch/detalhe), Comunidades
(grade/card/hero/sobre/regras/moderadores), Premium (segmentado em
pílula e seções), Artigos (editor/badge/confirmação com botões
empilhados e perigo dessaturado), História (pastas em pílula, busca,
estado vazio), menus ancorados com entrada suave, reply sheet com
handle, skeleton em linhas e toast em pílula (`__SCORP_TOAST__`).
Reduce Motion respeitado.

Limites: grade de participantes do Space, diálogos de boas-vindas,
segmentado de planos e editor de artigos dependem do bundle fechado
para existir como fluxo; a camada acerta apresentação onde as telas
já existem. Miniplayer e toast só se provam no aparelho.

## Terceira leva (2026-12-22, modais e fluxos internos do X)

Observado/pedido: Contas em sheet com conta atual, check, adicionar
conta e sair de todas em vermelho; Editar perfil em diálogo tela
cheia com salvar desabilitado, capa/avatar com câmera translúcida,
campos com rótulo e contador, prévia como não seguidor; Seguidores/
seguindo com abas, célula com chip "Segue você", bio em 2 linhas,
botão seguir/seguindo; Perfil alheio com ações circulares, mensagem/
seguindo lado a lado, menu do perfil, sobre esta conta com ícone e
duas linhas; Busca digitando com sugestões, limpar, configurações de
explorar e cards de placar; Enquete com opções em pílula, adicionar
opção, duração com sheet de calendário e diálogo de descarte; GIF
com busca e grade masonry 3 colunas, agendar com calendário; Vídeo
expandido com controles que somem após segundos e voltam ao tocar;
Configurações internas com categorias e chevron, privacidade,
conteúdo que você vê, silenciar e bloquear; DM nova UI com título,
filtro, sugeridos com botão, nova mensagem em sheet com alça, criar
grupo com seleção.

Implementado em `referencia-x3.js` sobre as classes reais do bundle:
contas (linhas 72, check circular neutro, sair dessaturado), editar
perfil (capa/avatar com câmera translúcida 44, campos 52 com rótulo/
contador, salvar desabilitado sem mudança), seguidores (abas 52,
célula 76, chip de categoria/segue-você, bio clamp 2 linhas, seguir
em pílula), perfil alheio (círculos 40 com borda, meta/sobre em
linhas, guard de bloqueado), busca (pílula com foco, limpar circular,
dropdown de sugestões cantos 16 linhas 56, filtros do explorar em
chips, assuntos com hierarquia), enquete (opções em pílula 48 com
contador, duração, resultados em pílula com barra, descarte em
diálogo cantos 24 com botões empilhados), GIF masonry 3 colunas,
agendar com campos de data/hora no padrão, vídeo expandido com
controles que somem após 2,5s tocando e voltam ao tocar (delegação
leve, sem observer pesado), configurações internas (seções com
título maiúsculo discreto, linhas com chevron disponíveis em
`.rx-settings-row`), DM nova UI (título/filtro em chips, nova
mensagem em sheet cantos 24 com alça, linhas de sugeridos/grupo,
banner de solicitação e bloqueado). Reduce Motion respeitado.

Limites: chip "Segue você", prévia como não seguidor, sheet de
calendário da duração, cards de placar e seleção de grupo dependem do
bundle fechado para existir como fluxo/dado; a camada acerta
apresentação e comportamento leve onde as telas já existem. Controles
do vídeo e sheets só se provam de verdade no aparelho.

## Rodada 4 (2026-12-22) — configurações uma a uma, DM conversa, ilustrações
- DM: caixa vazia com ilustração de balão outline, sugeridos com botão; conversa vazia com cabeçalho centralizado (avatar grande, nome em pílula, @, desde, contadores, Ver Perfil), chips de resposta rápida, campo em pílula com microfone, menu + de anexos em card arredondado (agendar/emoji/GIF/arquivo), painel de emoji.
- Configurações: modal grande cantos 24 sobre scrim, cabeçalho em faixa, busca em pílula, linhas ícone+título+descrição+chevron; subpáginas no mesmo modal com chevron de volta. Categorias: conta, segurança, privacidade, chat, explorar, notificações, espaços, esportes, acessibilidade, aparência, idiomas, uso de dados, recursos adicionais.
- Premium: fileira de ícones ilustrativos no topo, segmentado de planos, benefícios com tooltip, cards de preço.
- Atalhos: diálogo centralizado com tabela de teclas. Tradução: sheet com switch.
- Ilustrações: balão DM, cadeado, ícones Premium, logo Grok, cards de Space, estados vazios com ícone outline, skeleton/spinner.

Implementado em `referencia-x4.js` (ciclo de auditoria 2026-12-22):
configurações com linhas compactas e título sem quebrar; DM com busca
em pílula única, ilustração grande de estado vazio (também
notificações/comunidades/listas) e conversa com cabeçalho/cartão/campo
conferidos; Premium com fileira de ícones ilustrativos; tema fora do
menu lateral (só em Configurações) com Baixar o app e Sobre no lugar;
estrela ao lado de Editar perfil removida; chip "Ao Vivo" oculto em
Space encerrado; páginas próprias para #articles, #history, #live,
#about e #download (antes caíam na home); compor sem caixa de texto;
editar perfil sem borrão na capa. Shim: /api/trust/* vazio no teste e
blob: de outra origem não quebra imagem/vídeo.
