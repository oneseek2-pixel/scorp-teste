/* Remodelacao OpenUI fatia 7 (27/12 22:14 + reforco 22:26):
   CADASTRO/LOGIN + EXPLORAR + AMIGOS + OSCIX.
   Referencia consultada: github.com/21ar/open-ui (AI.md +
   guides/; sem licenca declarada — nada copiado de tela, asset,
   marca, texto ou codigo; padroes recriados com identidade
   Scorp e tokens --ou-* da fatia 1).
   O que inspirou o que:
   - AI.md Estado/Layout/Acessibilidade: uma tarefa por pagina
     no cadastro, ancora persistente (progresso + voltar sempre
     no mesmo lugar), rotulo forte/campo so com linha, erro
     junto do campo, alvo 44/52, foco visivel, reduced-motion.
   - Guias sociais (ancora unica, acao primaria independente do
     decorativo): boas-vindas logo grande + botoes embaixo;
     Explorar busca em pilula e aba ativa com indicador;
     Amigos vazio limpo; Oscix fundo opaco liso, topo fixo e
     composer em pilula com enviar circular.
   Regras do dono mantidas: cadastro 6 paginas minimalistas
   sem Google/Apple, 18+ tambem no servidor, Explorar sem
   Curtos e sem botao Video, Amigos vazio so "Sem posts",
   Oscix sem botao na barra, fundo opaco sem estrelas,
   DuckDuckGo fora, 3 temas, ativo azul. */
(function () {
  'use strict';
  if (window.__OPENUI_ENTRY__) return;
  window.__OPENUI_ENTRY__ = true;
  var N = ':not(#_):not(#_):not(#_):not(#_):not(#_):not(#_)' +
    ':not(#_):not(#_):not(#_):not(#_):not(#_):not(#_)';
  var H = 'html' + N + ' ';
  var css = document.createElement('style');
  css.id = 'openui-entry-css';
  css.textContent =
    /* ===== CADASTRO / LOGIN: pagina opaca no tema, campo so linha */
    H + '#scorp-cadastro{--cad-bg:var(--ou-bg)!important;' +
    '--cad-fg:var(--ou-text)!important;--cad-muted:var(--ou-muted)!important;' +
    '--cad-line:var(--ou-border)!important;--cad-line-focus:var(--ou-primary)!important;' +
    '--cad-accent:var(--ou-primary)!important;background:var(--ou-bg)!important;' +
    'color:var(--ou-text)!important}' +
    H + '#scorp-cadastro .cad-inner{padding-left:24px!important;' +
    'padding-right:24px!important}' +
    H + '#scorp-cadastro h1{font-size:28px!important;font-weight:800!important;' +
    'letter-spacing:-.02em!important;margin:22px 0 8px!important}' +
    H + '#scorp-cadastro .cad-welcome h1{font-size:36px!important}' +
    H + '#scorp-cadastro .cad-sub{color:var(--ou-muted)!important;' +
    'font-size:15px!important;line-height:var(--ou-leading)!important}' +
    H + '#scorp-cadastro .cad-field{margin-top:26px!important}' +
    H + '#scorp-cadastro label.cad-label{color:var(--ou-muted)!important;' +
    'font-size:13px!important;font-weight:600!important;margin-bottom:0!important}' +
    /* campo so com linha: desfaz a caixa preenchida da fatia 1 */
    H + '#scorp-cadastro .cad-inputrow{border-bottom:1.5px solid ' +
    'var(--ou-border)!important;gap:6px!important;align-items:flex-end!important}' +
    H + '#scorp-cadastro .cad-inputrow:focus-within{border-bottom-color:' +
    'var(--ou-primary)!important}' +
    H + '#scorp-cadastro .cad-inputrow.err{border-bottom-color:' +
    'var(--ou-danger)!important}' +
    H + '#scorp-cadastro input.cad-input{background:transparent!important;' +
    'border:none!important;border-radius:0!important;box-shadow:none!important;' +
    'color:var(--ou-text)!important;-webkit-text-fill-color:var(--ou-text)!important;' +
    'font-size:17px!important;min-height:48px!important;' +
    'padding:10px 0!important}' +
    H + '#scorp-cadastro input.cad-input::placeholder{' +
    'color:var(--ou-muted)!important;opacity:.7!important}' +
    H + '#scorp-cadastro .cad-at{color:var(--ou-muted)!important;' +
    'padding-bottom:13px!important}' +
    H + '#scorp-cadastro .cad-eye{color:var(--ou-primary)!important;' +
    'min-height:44px!important;padding:8px 2px 12px!important}' +
    H + '#scorp-cadastro .cad-hint{color:var(--ou-muted)!important;' +
    'font-size:13px!important}' +
    H + '#scorp-cadastro .cad-hint.err{color:var(--ou-danger)!important}' +
    H + '#scorp-cadastro .cad-btn{background:var(--ou-primary)!important;' +
    'color:#fff!important;-webkit-text-fill-color:var(--ou-on-primary)!important;' +
    'min-height:52px!important;border-radius:var(--ou-radius-pill)!important;' +
    'font-size:16px!important;font-weight:700!important;' +
    'transition:transform var(--ou-motion),background var(--ou-motion)!important}' +
    H + '#scorp-cadastro .cad-btn:active{transform:scale(.98)!important}' +
    H + '#scorp-cadastro .cad-btn:disabled{background:var(--ou-chip)!important;' +
    'color:var(--ou-muted)!important;-webkit-text-fill-color:var(--ou-muted)!important;' +
    'opacity:1!important}' +
    H + '#scorp-cadastro .cad-btn2{background:var(--ou-secondary)!important;' +
    'color:var(--ou-secondary-text)!important;' +
    '-webkit-text-fill-color:var(--ou-secondary-text)!important;' +
    'border:none!important}' +
    H + '#scorp-cadastro .cad-progress i{background:var(--ou-chip)!important;' +
    'opacity:1!important}' +
    H + '#scorp-cadastro .cad-progress i.on{background:var(--ou-primary)!important}' +
    H + '#scorp-cadastro .cad-row{border-bottom:1px solid var(--ou-border)!important;' +
    'padding:16px 0!important}' +
    H + '#scorp-cadastro .cad-row .k{color:var(--ou-muted)!important}' +
    H + '#scorp-cadastro .cad-edit{color:var(--ou-primary)!important;' +
    'min-height:44px!important}' +
    H + '#scorp-cadastro .cad-accept input{accent-color:var(--ou-primary)!important}' +
    H + '#scorp-cadastro .cad-iconbtn{width:44px!important;height:44px!important;' +
    'color:var(--ou-text)!important}' +
    H + '#scorp-cadastro :focus-visible{outline:none!important;' +
    'box-shadow:0 0 0 2px var(--ou-focus)!important;' +
    'border-radius:var(--ou-radius-sm)!important}' +

    /* ===== EXPLORAR: busca pilula, aba ativa azul, vazio limpo */
    H + '.x-search-input{background:var(--ou-input)!important;' +
    'color:var(--ou-text)!important;-webkit-text-fill-color:var(--ou-text)!important;' +
    'border:none!important;border-radius:var(--ou-radius-pill)!important;' +
    'min-height:44px!important;font-size:15px!important}' +
    H + '.x-search-input::placeholder{color:var(--ou-muted)!important}' +
    H + '.x-tab{color:var(--ou-muted)!important;font-size:15px!important;' +
    'min-height:48px!important;position:relative!important;' +
    'transition:color var(--ou-motion)!important}' +
    H + '.x-tab.active{color:var(--ou-text)!important;font-weight:700!important}' +
    H + '.x-tab.active::after{content:""!important;position:absolute!important;' +
    'left:16px!important;right:16px!important;bottom:0!important;height:3px!important;' +
    'border-radius:var(--ou-radius-pill)!important;' +
    'background:var(--ou-primary)!important}' +

    /* ===== AMIGOS: vazio so "Sem posts", centrado */
    H + '.fn-amigos-empty{display:flex!important;flex-direction:column!important;' +
    'align-items:center!important;justify-content:center!important;' +
    'text-align:center!important;padding:72px 24px!important;gap:0!important}' +
    H + '.fn-amigos-empty strong{font-size:20px!important;font-weight:700!important;' +
    'color:var(--ou-text)!important}' +
    H + '.fn-amigos-empty span{display:none!important}' +

    /* ===== OSCIX: fundo opaco liso, topo e composer em pilula */
    H + '#scorp-funcoes-page:has(.fn-oscix-wrap){background:var(--ou-bg)!important}' +
    H + '.fn-oscix-wrap{background:var(--ou-bg)!important;' +
    'color:var(--ou-text)!important}' +
    H + '.fn-oscix-top{padding:6px 2px 10px!important;gap:8px!important}' +
    H + '.fn-oscix-uso,' + H + '.fn-oscix-privado{color:var(--ou-muted)!important;' +
    'opacity:1!important;font-size:13.5px!important}' +
    H + '.fn-oscix-empty{font-size:26px!important;font-weight:800!important;' +
    'letter-spacing:-.02em!important;color:var(--ou-text)!important}' +
    H + '.fn-oscix-empty span{color:var(--ou-muted)!important;opacity:1!important;' +
    'font-size:15px!important;line-height:var(--ou-leading)!important}' +
    H + '.fn-oscix-msg{font-size:15.5px!important;line-height:1.55!important}' +
    H + '.fn-oscix-msg.me{background:var(--ou-chip)!important;' +
    'color:var(--ou-text)!important;border-radius:20px 20px 6px 20px!important}' +
    H + '.fn-oscix-box{background:var(--ou-surface)!important;' +
    'border:1px solid var(--ou-border)!important;' +
    'border-radius:24px!important;box-shadow:var(--ou-shadow-sm)!important;' +
    'padding:14px 16px 10px!important}' +
    H + '.fn-oscix-input{color:var(--ou-text)!important;' +
    '-webkit-text-fill-color:var(--ou-text)!important;font-size:16px!important}' +
    H + '.fn-oscix-input::placeholder{color:var(--ou-muted)!important}' +
    H + '.fn-oscix-plus{color:var(--ou-text)!important;width:44px!important;' +
    'height:44px!important}' +
    H + '.fn-oscix-model{color:var(--ou-text)!important;font-size:15px!important;' +
    'min-height:44px!important}' +
    H + '.fn-oscix-send{background:var(--ou-secondary)!important;' +
    'color:var(--ou-secondary-text)!important;width:44px!important;' +
    'height:44px!important;transition:transform var(--ou-motion)!important}' +
    H + '.fn-oscix-send:active{transform:scale(.94)!important}' +
    '@media (prefers-reduced-motion:reduce){' +
    H + '#scorp-cadastro .cad-btn,' + H + '.fn-oscix-send,' +
    H + '.x-tab{transition:none!important}}';
  document.head.appendChild(css);
})();
