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
