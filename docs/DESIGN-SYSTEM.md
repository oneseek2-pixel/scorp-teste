# Design System da Scørp (2026-12-22)

Camada final: `design-system.js`, sobre as camadas aprovadas (topbar
neblina, modal novo, skeleton acoplado, linha fininha só no
feed/comentários). Especificação do Italo, 15 itens em todo o site.

## Tokens
- Espaçamento: 4 / 8 / 12 / 16 / 24 / 32 / 48 (`--ds-4` … `--ds-48`)
- Raios: 6 / 10 / 14 / 20 (`--ds-r6` … `--ds-r20`); pílulas aprovadas
  (seguir, abas Seu feed/Seguindo, modal novo) mantêm o formato.
- Tipografia: uma família do sistema; título principal 24/800,
  título de seção 17/700, texto 15/1.5, legenda/metadados 13/1.45,
  micro 12.
- Botões: principal 48px raio 14, secundário 44px raio 14, seguir 36px.
- Cores: tokens por tema (preto/cinza/branco), secundário com
  contraste suficiente, perigo dessaturado, sem azul de destaque.
- Movimento: 160/240ms, curva única, feedback ao tocar, Reduce Motion.
- Camadas: nav 900, FAB 910, sheet 1000, modal 1100, toast 1200;
  áreas seguras (safe-area) na barra inferior, FAB e campo da DM.

## Os 15 itens
1. Espaçamento global na escala; margens laterais 16 (celular) /
   24 (tablet+) iguais entre páginas.
2. Hierarquia: título > seção > texto > legenda; secundário recuado.
3. Alinhamento: linhas ícone+texto centradas, ícones em caixa fixa.
4. Sem caixa dentro de caixa: cards sem borda/sombra, divisórias fora
   (linha fininha só no feed/comentários, como aprovado).
5. Tipografia única com escala e line-height confortável.
6. Responsivo testado 414 / 768 / 1280, sem overflow horizontal.
7. Ícones: tamanhos 24 nav, 22 menus, 20 ações, stroke 1.8.
8. Modais: largura máxima 560, altura com scroll interno, padding
   24/16, raio 20, fundo com blur.
9. Cores com tokens nos três temas.
10. Flutuantes com safe-area e z-index padronizado, sem cobrir conteúdo.
11. Animações discretas, feedback imediato, skeleton existente mantido.
12. Densidade por componente (linhas 64–72, inputs 48, chips 32).
13. Estados: loading/skeleton, empty com respiro 48, error, disabled,
    hover (só onde há hover), focus-visible.
14. Consistência entre páginas pelo mesmo sistema.
15. Acabamento: raios na escala, sombras suaves, scrollbar fina,
    texto sem corte, imagens lazy/async sem salto de layout.

## Auditoria
11 rotas a 414px logado + home/configurações/busca em tablet e
desktop: overflow 0, zero imagem quebrada, zero erro de console novo.
Capturas `ds-*.png` em `~/workspace/scorp-temp-host/audit-tmp/`.
