// Carregamento (Italo 31/12): nada de logo S pulsando no meio.
// Cada pagina nasce no formato dela em shimmer skeleton suave:
// feed = posts, perfil = banner/avatar/linhas/posts, Explorar =
// busca/assuntos, Curtos = video/botoes, e assim por diante.
import { icon, logo } from './icons.js?v=20261231paginacao5000';

const rep = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
const line = (w = '100%', cls = '') =>
  `<span class="sk sk-line ${cls}" style="width:${w}"></span>`;
const circle = (size = 40, cls = '') =>
  `<span class="sk sk-circle ${cls}" style="width:${size}px;height:${size}px"></span>`;
const pill = (w = 86, h = 34) =>
  `<span class="sk sk-pill" style="width:${w}px;height:${h}px"></span>`;
const actions = () => `<div class="sk-actions" aria-hidden="true">${rep(5, () =>
  `<span class="sk-action">${circle(20)}${line('18px')}</span>`)}</div>`;

// Post no formato do feed: avatar esquerda, nome/@/tempo, texto,
// midia sem borda lateral (video 1.22:1 / imagem 4:5) e acoes.
export const postSkeleton = (media = 'video') => `<article class="sk-post" aria-hidden="true">
  ${circle(40)}
  <div class="sk-post-main">
    <div class="sk-post-head">${line('34%', 'sk-line--name')}${line('22%')}<span class="sk-dots">${circle(5)}${circle(5)}${circle(5)}</span></div>
    ${line('92%')}${line(media ? '68%' : '54%')}
    ${media ? `<div class="sk sk-media sk-media--${media}"></div>` : ''}
    ${actions()}
  </div>
</article>`;
export const feedSkeleton = () => `<div class="sk-list" role="status" aria-label="Carregando publicações">
  ${postSkeleton('video')}${postSkeleton('')}${postSkeleton('image')}${postSkeleton('video')}
</div>`;

// Linha generica avatar + duas linhas (notificacoes, conversas,
// seguidores, comunidades, quem seguir).
export const rowsSkeleton = (n = 6, label = 'Carregando') =>
  `<div class="sk-rows" role="status" aria-label="${label}">${rep(n, i => `<div class="sk-row" aria-hidden="true">
    ${circle(44)}<div class="sk-row-main">${line(i % 2 ? '46%' : '58%', 'sk-line--name')}${line(i % 3 ? '78%' : '62%')}</div>
    ${line('34px', 'sk-line--when')}</div>`)}</div>`;
export const conversationsSkeleton = () => rowsSkeleton(7, 'Carregando conversas');

// Linhas de menu/configuracoes/premium: icone + titulo/subtitulo + chevron.
export const settingsSkeleton = (n = 7, label = 'Carregando') =>
  `<div class="sk-settings" role="status" aria-label="${label}">${rep(n, i => `<div class="sk-setting" aria-hidden="true">
    ${circle(24, 'sk-circle--soft')}<div class="sk-row-main">${line(i % 2 ? '44%' : '56%', 'sk-line--name')}${line(i % 3 ? '72%' : '58%')}</div>
    ${circle(18, 'sk-circle--soft')}</div>`)}</div>`;

const backHead = (title) => `<header class="topbar"><div class="topbar-row">
  <button class="icon-btn" data-action="back" aria-label="Voltar">${icon('back', 20)}</button>
  <span class="page-title">${title}</span><span class="spacer"></span></div></header>`;
const tabs = (labels, active = 0) => `<nav class="tabs" aria-hidden="true">${labels.map((l, i) =>
  `<span class="tab ${i === active ? 'active' : ''}">${l}</span>`).join('')}</nav>`;

function feedPage() {
  return `<div class="col">
    <header class="topbar"><div class="topbar-row topbar-row--feed">
      <span class="sk-top-avatar">${circle(32)}</span>
      <span class="logo" aria-label="Scorp">${logo(32)}</span>
      ${pill(72, 32)}
    </div>${tabs(['Para você', 'Seguindo'])}</header>
    ${feedSkeleton()}
  </div>`;
}
function explorePage() {
  return `<div class="col">
    <header class="topbar"><div class="searchbar" aria-hidden="true">${icon('search', 18)}<span class="sk-search-line">${line('34%')}</span></div>
    ${tabs(['Explorar', 'Assuntos'])}</header>
    <div class="sk-explore" role="status" aria-label="Carregando Explorar">
      <div class="sk sk-ad" aria-hidden="true"></div>
      ${line('46%', 'sk-line--title')}
      ${rep(5, i => `<div class="sk-trend" aria-hidden="true">${line('30%')}${line(i % 2 ? '52%' : '64%', 'sk-line--name')}${line('24%')}</div>`)}
      ${line('36%', 'sk-line--title')}
      ${postSkeleton('video')}
    </div>
  </div>`;
}
function profilePage() {
  return `<div class="col">
    <div class="sk-profile-banner" aria-hidden="true">
      <button class="banner-btn" data-action="back" aria-label="Voltar">${icon('back', 19)}</button>
      <span class="sk-banner-lines">${line('120px', 'sk-line--on-media')}${line('64px', 'sk-line--on-media')}</span>
      <span class="banner-btn" aria-hidden="true">${icon('search', 19)}</span>
    </div>
    <div class="sk-profile" role="status" aria-label="Carregando perfil">
      <div class="sk-profile-top">${circle(72, 'sk-profile-avatar')}<span class="sk-profile-btns">${pill(96)}${pill(96)}</span></div>
      ${line('42%', 'sk-line--title')}${line('28%')}${line('86%')}${line('64%')}
      <div class="sk-counters">${line('110px')}${line('120px')}</div>
    </div>
    ${tabs(['Posts', 'Respostas', 'Reposts', 'Assinaturas', 'Mídia'])}
    ${postSkeleton('video')}${postSkeleton('')}
  </div>`;
}
function postPage() {
  return `<div class="col">${backHead('Post')}
    <div class="sk-detail" role="status" aria-label="Carregando publicação">
      <div class="sk-detail-head">${circle(44)}<div class="sk-row-main">${line('38%', 'sk-line--name')}${line('26%')}</div>${pill(84)}</div>
      ${line('94%', 'sk-line--big')}${line('72%', 'sk-line--big')}
      <div class="sk sk-media sk-media--detail" aria-hidden="true"></div>
      ${line('46%')}${actions()}
    </div>
    ${line('30%', 'sk-line--title sk-detail-title')}
    ${postSkeleton('')}${postSkeleton('')}
  </div>`;
}
function shortsPage() {
  return `<div class="sk-shorts" role="status" aria-label="Carregando vídeos curtos">
    <div class="sk-short-top" aria-hidden="true">${circle(38, 'sk-circle--media')}<span class="spacer"></span>${circle(38, 'sk-circle--media')}</div>
    <div class="sk-short-info" aria-hidden="true">
      <div class="sk-short-who">${circle(38)}${line('128px', 'sk-line--on-media')}${pill(82, 32)}</div>
      ${line('78%', 'sk-line--on-media')}${line('52%', 'sk-line--on-media')}
    </div>
    <div class="sk-short-actions" aria-hidden="true">${rep(5, () =>
      `<span class="sk-short-action">${circle(24, 'sk-circle--media')}${line('22px', 'sk-line--on-media')}</span>`)}</div>
    <div class="sk-short-progress" aria-hidden="true"><span></span></div>
  </div>`;
}
function notificationsPage() {
  return `<div class="col">${backHead('Notificações')}${tabs(['Todas', 'Menções'])}
    ${rowsSkeleton(7, 'Carregando notificações')}</div>`;
}
function messagesPage() {
  return `<div class="col">
    <header class="topbar chat-topbar"><div class="topbar-row chat-head">
      <span aria-hidden="true">${circle(32)}</span><span class="page-title">Bate-papo</span>${pill(64, 30)}
    </div></header>
    <div class="searchbar" aria-hidden="true">${icon('search', 18)}<span class="sk-search-line">${line('30%')}</span></div>
    ${conversationsSkeleton()}
  </div>`;
}
export const chatSkeleton = () => `<div class="sk-chat" role="status" aria-label="Carregando conversa">
  ${rep(6, i => `<div class="sk-chat-row ${i % 2 ? 'me' : ''}" aria-hidden="true">
    ${i % 2 ? '' : circle(32)}<span class="sk sk-bubble" style="width:${[58, 42, 70, 48, 64, 38][i]}%"></span></div>`)}
</div>`;
function chatPage() {
  return `<div class="col">${backHead('Bate-papo')}${chatSkeleton()}
    <div class="sk-composer" aria-hidden="true">${circle(38)}<span class="sk sk-composer-pill"></span>${circle(38)}</div></div>`;
}
function premiumPage() {
  return `<div class="col">${backHead('Premium')}
    <div class="sk-premium" role="status" aria-label="Carregando Premium">
      <div class="sk-premium-head">${circle(40)}${line('150px', 'sk-line--title')}</div>
      ${line('92%')}${line('70%')}
      <div class="sk sk-card" aria-hidden="true">
        <div class="sk-segmented">${rep(4, () => pill(64, 32))}</div>
        ${rep(5, i => `<div class="sk-benefit">${circle(20)}${line(i % 2 ? '62%' : '76%')}</div>`)}
      </div>
      <div class="sk-price-row"><span class="sk sk-price"></span><span class="sk sk-price"></span></div>
      ${pill(0, 44).replace('width:0px', 'width:100%')}
    </div></div>`;
}
function settingsPage(title = 'Configurações') {
  return `<div class="col">${backHead(title)}${settingsSkeleton(8, 'Carregando ' + title)}</div>`;
}
function composerPage() {
  return `<div class="col no-bar">
    <header class="topbar"><div class="topbar-row">
      <button class="icon-btn" data-action="back" aria-label="Fechar">${icon('x', 20)}</button>
      <span class="spacer"></span>${pill(92, 30)}</div></header>
    <div class="sk-composer-page" role="status" aria-label="Carregando editor">
      ${circle(44)}<div class="sk-row-main">${line('72%', 'sk-line--big')}${line('48%', 'sk-line--big')}</div>
    </div>
    <div class="sk-composer-tools" aria-hidden="true">${rep(5, () => circle(26))}<span class="spacer"></span>${pill(104, 38)}</div>
  </div>`;
}
function spacesPage() {
  return `<div class="col">${backHead('Sala')}${tabs(['Ao vivo', 'Encerrados'])}
    <div class="sk-spaces" role="status" aria-label="Carregando salas">${rep(3, () =>
      `<div class="sk sk-space-card" aria-hidden="true">${line('34%')}${line('78%', 'sk-line--title')}
       <div class="sk-space-foot">${circle(28)}${line('34%')}${pill(92, 32)}</div></div>`)}</div></div>`;
}
function spacePage() {
  return `<div class="col">${backHead('Sala')}
    <div class="sk-space" role="status" aria-label="Carregando sala">
      ${line('42%')}${line('76%', 'sk-line--title')}
      <div class="sk-space-grid">${rep(8, () => `<span class="sk-space-person">${circle(64)}${line('70%')}${line('48%')}</span>`)}</div>
      <div class="sk-space-bottom">${rep(4, () => circle(52))}${pill(96, 48)}</div>
    </div></div>`;
}
function genericPage(title) {
  return `<div class="col">${backHead(title)}${settingsSkeleton(6, 'Carregando ' + title)}
    ${postSkeleton('')}</div>`;
}

// Rota -> skeleton no formato da pagina (antes do /api/state chegar).
export function skeletonView(head, arg, arg2) {
  switch (head) {
    case undefined: return feedPage();
    case 'explorar': case 'pesquisa': return explorePage();
    case 'mundo': return genericPage('No mundo');
    case 'perfil': return (arg2 === 'seguidores' || arg2 === 'seguindo')
      ? `<div class="col">${backHead('Perfil')}${tabs(['Seguidores', 'Seguindo'], arg2 === 'seguindo' ? 1 : 0)}${rowsSkeleton(7, 'Carregando pessoas')}</div>`
      : profilePage();
    case 'post': return postPage();
    case 'curtos': case 'foto': return shortsPage();
    case 'notificacoes': return notificationsPage();
    case 'mensagens': return arg ? chatPage() : messagesPage();
    case 'sala': return chatPage();
    case 'premium': return premiumPage();
    case 'configuracoes': return settingsPage();
    case 'editar-perfil': return settingsPage('Editar perfil');
    case 'empresas': return arg === 'criar' ? settingsPage('Criar campanha') : premiumPage();
    case 'postar': return composerPage();
    case 'spaces': return spacesPage();
    case 'space': return spacePage();
    case 'comunidades': return `<div class="col">${backHead('Comunidades')}${rowsSkeleton(6, 'Carregando comunidades')}</div>`;
    case 'comunidade': return profilePage();
    case 'entrar': return settingsPage('Entrar');
    case 'downloads': return settingsPage('Baixar o app');
    case 'salvos': return `<div class="col">${backHead('Itens salvos')}${feedSkeleton()}</div>`;
    case 'artigos': return genericPage('Artigos');
    case 'historia': return genericPage('História');
    case 'listas': case 'lista': return genericPage('Listas');
    default: return feedPage();
  }
}
