// Premium, Empresas/Ads, Configurações, Auth, Mensagens, Notificações.
// Sem monetização de criador, sem Oscix, sem demo: só Premium/Empresas/Ads.
import { icon, logo, seal } from './icons.js?v=20261231boasvindas';
import { S, userById, userByHandle, lists, listById, receiveCategoryContent, navStyle, bannerDisabledFor } from './store.js?v=20261231boasvindas';
import { mediaUrl } from './api.js?v=20261231boasvindas';
import { esc, fmt, timeAgo, richText, avatar, nameHtml, sealKind, postHtml, userRow, folders, dmBackgroundStyle, voiceHtml, chatMediaHtml, msgPreview, chatDayPill } from './ui.js?v=20261231boasvindas';
import { backBar, followBtn, adHtml } from './views.js?v=20261231boasvindas';
import { roomRow } from './views3.js?v=20261231boasvindas';
import { conversationsSkeleton } from './skeleton.js?v=20261231boasvindas';

/* ---------------- Premium ---------------- */
export function premiumView() {
  const isPremium = S.me?.premiumTier === 'premium';
  // Só o que o servidor realmente entrega hoje (premiumTier/verificação).
  const benefits = [
    'Selo azul de verificação no perfil e nos posts',
    'Posts de até 1000 caracteres',
    'Sem anúncio na Pesquisa',
    'Respostas Premium primeiro nos comentários',
    'Figurinha ao lado do nome',
    'Arco personalizado na foto de perfil',
    'Convite mútuo: você e a outra pessoa ganham 30 dias de graça',
    '30 dias por código, renovável com outro código ou convite novo',
  ];
  return `<div class="col">
    ${backBar('Premium')}
    <div class="page-pad" style="padding-bottom:0">
      <div class="premium-head">${seal('blue', 30, 'Premium')}<div class="big-title">Premium</div></div>
      <p class="muted" style="margin:0">Verificação e recursos extras na Scorp.
      ${isPremium ? 'Sua conta já é Premium.' : 'Ganhe de graça convidando: um ativa o código do outro e os dois ganham 30 dias.'}</p>
    </div>
    <div class="card">
      <div class="segmented" role="tablist">
        <button data-action="premium-plan" data-plan="basico">Básico</button>
        <button class="active" data-action="premium-plan" data-plan="premium">Premium</button>
        <button data-action="premium-plan" data-plan="premium-plus">Premium+</button>
        <button data-action="premium-plan" data-plan="empresas">Empresas</button>
      </div>
      <div class="muted small" id="premium-plan-note" style="margin-top:10px">Premium: selo de verificação e recursos extras.</div>
      <div style="margin-top:12px">${benefits.map(b =>
        `<div class="benefit">${icon('check', 19)}<span>${esc(b)}</span></div>`).join('')}</div>
    </div>
    <div class="price-row">
      <button class="price-card selected" data-action="premium-period" data-period="mensal">
        <div class="price">Mensal</div><div class="per">30 dias com código de ativação</div></button>
      <button class="price-card" data-action="premium-period" data-period="anual">
        <div class="price">Anual</div><div class="per">em breve — sem cobrança hoje</div></button>
    </div>
    ${S.me ? `<div class="card invite-card">
      <div class="benefit">${icon('gift', 19)}<span><b>Convidar e ganhar Premium de graça</b><br>
      <span class="muted">Seu código tem 6 dígitos. Você ativa o código de outra pessoa, ela ativa o seu — os perfis aparecem e os dois ganham 30 dias.</span></span></div>
      <button class="btn btn-primary btn-block" data-action="invite-open">${icon('gift', 18)} Convidar</button>
    </div>
    <form id="redeem-form">
      <div class="field"><label for="redeem-code">Código Premium</label>
      <input id="redeem-code" autocomplete="off" autocapitalize="characters" placeholder="Cole seu código"></div>
      <div class="form-error" id="redeem-error"></div>
      <div class="page-pad" style="padding-top:0"><button class="btn btn-primary btn-block" type="submit">
        ${isPremium ? 'Renovar com código' : 'Seja premium'}</button></div>
    </form>`
    : `<div class="page-pad"><a class="btn btn-primary btn-block" href="#/entrar">Entrar para obter</a></div>`}
    <p class="legal">O código vale 30 dias a partir da ativação e só pode ser usado uma vez.
    Nenhuma cobrança é feita nesta página.</p>
    <div class="page-pad" style="padding-top:0">
      <a class="settings-item" href="#/empresas" style="padding:8px 0">${icon('briefcase', 21)}
        <span class="grow"><b>Empresas e anúncios</b><span class="sub">Anuncie na pesquisa da Scorp</span></span>
        <span class="chev">${icon('chevR', 18)}</span></a>
    </div>
  </div>`;
}

/* ---------------- Empresas / Ads ---------------- */
export function empresasView() {
  const credit = S.ads?.credit;
  const mine = S.ads?.mine || [];
  const creditText = !S.me ? 'Entre para anunciar.'
    : credit?.infinite ? 'Crédito ilimitado nesta conta.'
    : credit ? `Você tem ${credit.balance} crédito(s) de anúncio.`
    : 'Carregando crédito…';
  return `<div class="col">
    ${backBar('Empresas')}
    <div class="page-pad" style="padding-bottom:0">
      <div class="big-title">Campanhas</div>
      <p class="muted" style="margin:0">Seu anúncio aparece na Pesquisa, abaixo das abas
      Explorar/Assuntos, com o selo amarelo de anúncio. ${esc(creditText)}</p>
    </div>
    <div class="metric-row">
      <div class="metric"><span>Crédito</span><b>${credit?.infinite ? 'Ilimitado' : credit ? credit.balance : '…'}</b></div>
      <div class="metric"><span>Seus anúncios</span><b>${mine.length}</b></div>
      <div class="metric"><span>Onde aparece</span><b>Pesquisa</b></div>
    </div>
    ${S.me ? `<div class="page-pad" style="padding-top:0">
      <a class="btn btn-primary btn-block" href="#/empresas/criar?passo=1">Criar campanha</a></div>`
    : `<div class="page-pad"><a class="btn btn-primary btn-block" href="#/entrar">Entrar para anunciar</a></div>`}
    <h2 class="section-title">Premium para empresas</h2>
    <div class="page-pad" style="padding-top:0">
      <p class="muted" style="margin:0 0 10px">${seal('gold', 15, 'Empresas')}
      Selo dourado de empresa, perfil oficial e anúncio na Pesquisa
      ${S.me?.premiumTier === 'premium'
        ? '— sua conta já é Premium.'
        : '— ative o Premium sem sair daqui.'}</p>
      <a class="btn btn-outline" href="#/premium">${S.me?.premiumTier === 'premium' ? 'Ver meu Premium' : 'Seja Premium'}</a>
      <a class="btn btn-outline" href="#/perfil/empresas">Ver @empresas</a>
    </div>
    ${S.ads?.ads?.[0] ? `<h2 class="section-title">Como aparece na Pesquisa</h2>${adHtml(S.ads.ads[0])}` : ''}
    ${mine.length ? `<h2 class="section-title">Seus anúncios</h2>` + mine.map(ad => `
      ${adHtml(ad)}
      <div class="page-pad" style="padding-top:6px">
        <button class="btn btn-outline btn-sm" data-action="ad-delete" data-ad="${esc(ad.id)}">${icon('trash', 16)} Excluir anúncio</button>
      </div>`).join('') : S.me ? `<div class="empty"><h2>Sem campanhas ainda</h2><p>Crie a primeira em 4 passos.</p></div>` : ''}
  </div>`;
}

/* ---------------- Configurações (página + subpáginas) ---------------- */
export function settingsView(page = '') {
  const me = S.me;
  if (page === 'conta') return `<div class="col">${backBar('Conta')}
    ${me ? `<div class="settings-item">${avatar(me)}<span class="grow"><b>${nameHtml(me)}</b>
      <span class="sub">@${esc(me.username)}${me.email ? ' · ' + esc(me.email) : ''}</span></span></div>
    <form id="username-form"><div class="field"><label for="set-username">Usuário (@)</label>
      <input id="set-username" maxlength="30" autocapitalize="none" value="${esc(me.username)}"></div>
      <div class="form-error" id="username-error"></div>
      <div class="page-pad" style="padding-top:0"><button class="btn btn-outline" type="submit">Trocar @</button></div></form>
    <h2 class="section-title">Senha</h2>
    <form id="password-form">
      <div class="field"><label for="pw-current">Senha atual</label><input id="pw-current" type="password" autocomplete="current-password"></div>
      <div class="field"><label for="pw-new">Nova senha</label><input id="pw-new" type="password" autocomplete="new-password"></div>
      <div class="form-error" id="pw-error"></div>
      <div class="page-pad" style="padding-top:0"><button class="btn btn-outline" type="submit">Trocar senha</button></div>
    </form>
    <button class="settings-item" data-action="logout" style="color:var(--danger)">${icon('logout', 21)}
      <span class="grow">Sair de @${esc(me.username)}</span></button>`
    : `<div class="empty"><h2>Entre primeiro</h2><p style="margin-top:18px"><a class="btn btn-primary" href="#/entrar">Entrar</a></p></div>`}
  </div>`;
  if (page === 'aparencia') {
    const themeRow = (id, label, ic) => `<button class="settings-item" data-action="theme" data-theme="${id}">${icon(ic, 21)}
      <span class="grow">${label}</span>${S.theme === id ? icon('check', 19) : ''}</button>`;
    const navRow = (id, label, sub) => `<button class="settings-item" data-action="nav-style" data-nav="${id}">${icon('list', 21)}
      <span class="grow">${label}<span class="sub">${sub}</span></span>${navStyle() === id ? icon('check', 19) : ''}</button>`;
    return `<div class="col">${backBar('Aparência')}
      <p class="legal" style="padding-top:14px">A Scorp tem só dois temas: Preto e Branco.</p>
      ${themeRow('preto', 'Preto', 'moon')}${themeRow('branco', 'Branco', 'sun')}
      <h2 class="section-title">Barra de navegação</h2>
      ${navRow('novo', 'Novo', 'Pílula flutuante de vidro (atual)')}
      ${navRow('classico', 'Clássico', 'Barra compacta estilo topbar, ícones menores')}
      <p class="legal">A barra fica salva neste aparelho.</p></div>`;
  }
  if (page === 'privacidade') {
    const listOf = (ids, action, label) => (ids || []).length
      ? ids.map(id => { const u = userById(id); return u
          ? `<div class="user-row">${avatar(u)}<div class="grow"><b>${nameHtml(u)}</b><div class="muted">@${esc(u.username)}</div></div>
             <button class="btn btn-outline btn-sm" data-action="${action}" data-user="${esc(u.id)}">${label}</button></div>` : ''; }).join('')
      : '<p class="muted" style="padding:0 16px">Ninguém aqui.</p>';
    return `<div class="col">${backBar('Privacidade e segurança')}
      ${me ? `<h2 class="section-title">Silenciados</h2>${listOf(S.mutedUserIds, 'mute-user', 'Desilenciar')}
      <h2 class="section-title">Bloqueados</h2>${listOf(S.blockedUserIds, 'block-user', 'Desbloquear')}
      <h2 class="section-title">Amigos próximos</h2>
      <p class="legal">Quem está aqui pode ver seus posts só para amigos próximos.</p>
      ${S.users.filter(u => u.id !== me.id).slice(0, 30).map(u => `<div class="user-row">${avatar(u)}
        <div class="grow"><b>${nameHtml(u)}</b><div class="muted">@${esc(u.username)}</div></div>
        <button class="toggle ${(S.closeFriendIds || []).includes(u.id) ? 'on' : ''}" data-action="close-friend" data-user="${esc(u.id)}" aria-label="Amigo próximo"></button></div>`).join('')}`
      : '<div class="empty"><h2>Entre primeiro</h2></div>'}
    </div>`;
  }
  if (page === 'notificacoes') {
    const prefs = S.userPreferences || {};
    const row = (key, label, sub) => `<div class="settings-item">${icon('bell', 21)}
      <span class="grow">${label}<span class="sub">${sub}</span></span>
      <button class="toggle ${prefs[key] === false ? '' : 'on'}" data-action="notif-pref" data-key="${key}" aria-label="${label}"></button></div>`;
    return `<div class="col">${backBar('Notificações')}
      ${row('notifLikes', 'Curtidas', 'Quando curtirem seus posts')}
      ${row('notifReplies', 'Respostas e menções', 'Quando responderem ou mencionarem você')}
      ${row('notifFollows', 'Novos seguidores', 'Quando alguém seguir você')}
      ${row('notifMessages', 'Mensagens', 'Novas mensagens no Bate-papo')}
      <p class="legal">As preferências ficam salvas na sua conta.</p></div>`;
  }
  const item = (href, ic, label, sub = '') => `<a class="settings-item" href="${href}">${ic === 'seal' ? seal('white', 18, 'Premium') : icon(ic, 21)}
    <span class="grow">${label}${sub ? `<span class="sub">${sub}</span>` : ''}</span>
    <span class="chev">${icon('chevR', 18)}</span></a>`;
  return `<div class="col">${backBar('Configurações')}
    ${me ? `<a class="settings-item" href="#/perfil/${esc(me.username)}">${avatar(me)}
      <span class="grow"><b>${nameHtml(me)}</b><span class="sub">@${esc(me.username)}${me.email ? ' · ' + esc(me.email) : ''}</span></span>
      <span class="chev">${icon('chevR', 18)}</span></a>` : ''}
    ${item('#/editar-perfil', 'user', 'Editar perfil')}
    ${item('#/configuracoes/conta', 'lock', 'Conta', 'Usuário, senha e sair')}
    ${item('#/configuracoes/privacidade', 'shield', 'Privacidade e segurança', 'Silenciados, bloqueados, amigos próximos')}
    ${item('#/configuracoes/notificacoes', 'bell', 'Notificações')}
    ${item('#/configuracoes/aparencia', 'moon', 'Aparência',
      (S.theme === 'preto' ? 'Preto' : 'Branco') + ' · Barra ' + (navStyle() === 'classico' ? 'Clássico' : 'Novo'))}
    <div class="settings-item">${icon('globe', 21)}
      <span class="grow">Conteúdos de categorias no feed
        <span class="sub">Países e temas entre os posts de pessoas</span></span>
      <button type="button" class="toggle ${receiveCategoryContent() ? 'on' : ''}"
        data-action="category-pref" role="switch" aria-checked="${receiveCategoryContent()}"
        aria-label="Receber conteúdos de categorias no feed"></button></div>
    ${item('#/premium', 'seal', 'Premium', me?.premiumTier === 'premium' ? 'Ativo nesta conta' : 'Seja premium: selo de verificação e recursos extras')}
    ${item('#/empresas', 'megaphone', 'Empresas e anúncios')}
    ${item('#/salvos', 'bookmark', 'Itens salvos')}
    ${item('#/spaces', 'mic', 'Sala')}
    ${item('#/comunidades', 'users', 'Comunidades')}
    ${!me ? `<div class="page-pad"><a class="btn btn-primary btn-block" href="#/entrar">Entrar</a></div>` : ''}
    <p class="legal">Scorp — só Preto e Branco. Seus dados ficam no servidor da Scorp;
    esta página não guarda posts no aparelho.</p>
  </div>`;
}

/* ---------------- Editar perfil (página) ---------------- */
export function editProfileView() {
  const me = S.me;
  if (!me) return `<div class="col">${backBar('Editar perfil')}
    <div class="empty"><h2>Entre primeiro</h2></div></div>`;
  return `<div class="col no-bar">
    <header class="topbar"><div class="topbar-row">
      <button class="icon-btn" data-action="back" aria-label="Voltar">${icon('x', 20)}</button>
      <span class="page-title">Editar perfil</span><span class="spacer"></span>
      <button class="icon-btn" id="edit-preview-btn" aria-label="Prévia do perfil">${icon('eye',20)}</button>
      <button class="btn btn-primary btn-sm" id="edit-save">Salvar</button>
    </div></header>
    <div id="edit-preview" hidden></div>
    <div class="edit-media${bannerDisabledFor(me) ? ' edit-media--no-banner' : ''}">
      ${mediaUrl(me.banner)?`<img class="edit-banner" id="edit-banner-img" src="${esc(mediaUrl(me.banner))}" alt="">`:'<div class="edit-banner" id="edit-banner-img"></div>'}
      <label class="cam-btn cam-banner" aria-label="Trocar banner">${icon('camera',18)}<input type="file" id="edit-banner" accept="image/*" hidden></label>
      <div class="edit-avatar-wrap">${mediaUrl(me.avatar)?`<img class="edit-avatar${sealKind(me)==='gold'?' avatar-gold':''}" id="edit-avatar-img" src="${esc(mediaUrl(me.avatar))}" alt="">`:`<span class="avatar-fallback edit-avatar${sealKind(me)==='gold'?' avatar-gold':''}" id="edit-avatar-img">${esc((me.name||'?').charAt(0))}</span>`}
      <label class="cam-btn cam-avatar" aria-label="Trocar foto">${icon('camera',16)}<input type="file" id="edit-avatar" accept="image/*" hidden></label></div>
    </div>
    <form id="edit-form">
      <div class="field"><label for="edit-name">Nome</label>
        <input id="edit-name" maxlength="80" value="${esc(me.name || '')}"><div class="hint" data-count-for="edit-name"></div></div>
      <div class="field"><label for="edit-bio">Bio</label>
        <textarea id="edit-bio" maxlength="500">${esc(me.bio || '')}</textarea><div class="hint" data-count-for="edit-bio"></div></div>
      <div class="field"><label for="edit-location">Localização</label>
        <input id="edit-location" maxlength="120" value="${esc(me.location || '')}"></div>
      <div class="field"><label for="edit-website">Site</label>
        <input id="edit-website" maxlength="300" value="${esc(me.website || '')}" placeholder="https://…"></div>
      <div class="settings-item">${icon('image', 21)}
        <span class="grow">Desativar banner
          <span class="sub">Seu perfil aparece sem a faixa do topo</span></span>
        <button type="button" class="toggle ${bannerDisabledFor(me) ? 'on' : ''}" id="edit-banner-disabled"
          data-action="banner-disabled-toggle" role="switch" aria-checked="${bannerDisabledFor(me)}"
          aria-label="Desativar banner"></button></div>
      <div class="form-error" id="edit-error"></div>
    </form>
  </div>`;
}

/* ---------------- Auth (criar conta em 6 páginas) ---------------- */
export function authView(params) {
  const mode = params.get('modo') === 'criar' ? 'criar' : 'entrar';
  if (mode === 'entrar') return `<div class="col no-bar auth-shell"><div class="auth">
    <div class="logo-big"><img class="auth-logo-gif" src="./assets/logo-auth.gif" alt="Scorp" width="320" height="320"></div><h1>Entrar na Scorp</h1><p class="sub">Para maiores de 18 anos.</p>
    <form id="login-form">
      <div class="field"><label for="login-id">Usuário ou e-mail</label>
        <input id="login-id" autocomplete="username" autocapitalize="none"></div>
      <div class="field"><label for="login-pw">Senha</label>
        <input id="login-pw" type="password" autocomplete="current-password"></div>
      <div class="form-error" id="auth-error"></div>
      <div class="page-pad" style="padding-top:0"><button class="btn btn-primary btn-block" type="submit">Entrar</button></div>
    </form>
    <div class="center"><a class="muted small" href="#/entrar?modo=criar">Criar conta</a>
      <span class="muted small"> · </span><a class="muted small" href="#/">Voltar para o feed</a></div>
  </div></div>`;
  const step = Math.min(6, Math.max(1, Number(params.get('passo')) || 1));
  const titles = ['Como você se chama?', 'Seu e-mail', 'Sua data de nascimento',
    'Escolha seu @', 'Crie uma senha', 'Confira e crie sua conta'];
  // Conteúdos de categorias no feed: ligado por padrão no cadastro.
  let regCategory = true;
  try { regCategory = JSON.parse(sessionStorage.getItem('scorp_reg') || '{}')
    .receiveCategoryContent !== false; } catch {}
  const fields = [
    `<div class="field"><label for="reg-name">Nome</label><input id="reg-name" maxlength="80" autocomplete="name"></div>`,
    `<div class="field"><label for="reg-email">E-mail</label><input id="reg-email" type="email" autocomplete="email"></div>`,
    `<div class="field"><label for="reg-birth">Data de nascimento</label><input id="reg-birth" type="date">
       <div class="hint" style="text-align:left">Só maiores de 18 anos. Guardamos só o ano.</div></div>`,
    `<div class="field"><label for="reg-username">Usuário (@)</label>
       <input id="reg-username" maxlength="30" autocapitalize="none" autocomplete="username">
       <div class="hint" id="reg-username-hint" style="text-align:left"></div></div>`,
    `<div class="field"><label for="reg-pw">Senha</label><input id="reg-pw" type="password" autocomplete="new-password">
       <div class="hint" style="text-align:left">Pelo menos 6 caracteres.</div></div>`,
    `<div id="reg-review" class="card" style="margin:16px"></div>
     <div class="settings-item" style="padding-top:4px">${icon('globe', 21)}
       <span class="grow">Receber conteúdos de categorias no feed
         <span class="sub">Países e temas entre os posts de pessoas. Dá para mudar nas Configurações.</span></span>
       <button type="button" class="toggle ${regCategory ? 'on' : ''}" id="reg-category"
         data-action="reg-category-toggle" role="switch" aria-checked="${regCategory}"
         aria-label="Receber conteúdos de categorias no feed"></button></div>`,
  ];
  return `<div class="col no-bar auth-shell"><div class="auth">
    <div class="topbar-row" style="padding:0 16px">
      <a class="icon-btn" href="${step > 1 ? `#/entrar?modo=criar&passo=${step - 1}` : '#/entrar'}" aria-label="Voltar">${icon('back', 20)}</a>
      <span class="spacer"></span><span class="muted small">Passo ${step} de 6</span><span class="spacer"></span><span style="width:36px"></span>
    </div>
    <div class="steps-bar">${[1,2,3,4,5,6].map(i => `<span class="${i <= step ? 'done' : ''}"></span>`).join('')}</div>
    <div class="logo-big"><img class="auth-logo-gif" src="./assets/logo-auth.gif" alt="Scorp" width="320" height="320"></div>
    <h1>${titles[step - 1]}</h1>
    <form id="register-form" data-step="${step}">${fields[step - 1]}
      <div class="form-error" id="auth-error"></div>
      <div class="page-pad" style="padding-top:0">
        <button class="btn btn-primary btn-block" type="submit">${step === 6 ? 'Criar conta' : 'Próximo'}</button></div>
    </form>
    <div class="center"><a class="muted small" href="#/entrar">Já tenho conta</a></div>
  </div></div>`;
}

/* ---------------- Notificações ---------------- */
export function notificationsView(params = new URLSearchParams()) {
  const aba = params.get('aba') || 'todas';
  const isMention = (n) => /men|mention|respondeu|reply/i.test(String(n.type || '') + ' ' + (n.text || n.message || '')) ||
    (S.me && String(n.text || n.message || '').includes('@' + S.me.username));
  const list = [...S.notifications]
    .filter(n => aba !== 'mencoes' || isMention(n))
    .sort((a, b) => Date.parse(b.createdAt || 0) - Date.parse(a.createdAt || 0));
  return `<div class="col">
    ${backBar('Notificações')}
    <nav class="tabs">
      <a class="tab ${aba === 'todas' ? 'active' : ''}" href="#/notificacoes">Todas</a>
      <a class="tab ${aba === 'mencoes' ? 'active' : ''}" href="#/notificacoes?aba=mencoes">Menções</a>
    </nav>
    ${!S.me ? `<div class="empty"><h2>Entre para ver</h2><p>Suas notificações aparecem aqui.</p><p style="margin-top:18px"><a class="btn btn-primary" href="#/entrar">Entrar</a></p></div>`
      : list.length ? list.map(n => {
        const actor = userById(n.actorId || n.senderId || n.fromUserId);
        const text = n.text || n.message || n.body || 'interagiu com você';
        const href = n.postId ? `#/post/${esc(n.postId)}` : actor ? `#/perfil/${esc(actor.username)}` : '#/notificacoes';
        return `<a class="notif ${n.read ? '' : 'unread'}" href="${href}">
          ${actor ? avatar(actor) : `<span class="avatar-fallback" style="width:40px;height:40px">${icon('bell', 18)}</span>`}
          <div><b>${esc(actor?.name || 'Scorp')}</b> ${esc(text)}
          <div class="muted small">${timeAgo(n.createdAt)}</div></div></a>`;
      }).join('')
      : `<div class="empty"><h2>Nada por aqui</h2><p>Curtidas, respostas e novos seguidores aparecem aqui.</p></div>`}
  </div>`;
}

/* ---------------- Bate-papo: DM + grupos + canais ---------------- */
const convOther = (c) => userById((c.participantIds || []).find(id => id !== S.me?.id));
export function messagesView(params = new URLSearchParams()) {
  const aba = params.get('aba') || 'todas';
  const requests = S.conversations.filter(c => c.isRequest && c.requestForUserId === S.me?.id);
  const convs = S.conversations.filter(c => !(c.isRequest && c.requestForUserId === S.me?.id));
  const rooms = S.rooms || [];
  const groups = rooms.filter(r => r.kind === 'group');
  const channels = rooms.filter(r => r.kind === 'channel');
  const unreadOf = (c) => {
    const last = c.messages?.[c.messages.length - 1];
    return !!last && (last.senderId || last.authorId) !== S.me?.id &&
      (c.unreadCount > 0 || last.read === false);
  };
  const when = (iso) => { const t = timeAgo(iso);
    return t === 'agora' ? 'Agora' : t; };
  const convRow = (c) => {
    const other = convOther(c);
    const lastMsg = c.messages?.[c.messages.length - 1];
    if (!other) return '';
    // Três pontinhos na tela de mensagens: opções da conversa sem
    // abrir (Ítalo, 2026-12-30). Linha = link + botão, sem aninhar.
    return `<div class="conv-row" data-name="${esc((other.name + ' ' + other.username).toLowerCase())}">
      <a class="conv-main" href="#/mensagens/${esc(c.id)}">${avatar(other)}
      <div class="grow"><div class="conv-top"><span class="conv-name">${nameHtml(other)}</span>
        <span class="conv-when num">${when(lastMsg?.createdAt)}</span></div>
      <div class="last" data-typing-slot="${esc(c.id)}">${esc(msgPreview(lastMsg))}</div></div>
      ${unreadOf(c) ? '<span class="unread-dot" aria-label="Não lida"></span>' : ''}</a>
      <button type="button" class="conv-dots" data-action="dm-conv-menu"
        data-conv="${esc(c.id)}" data-user="${esc(other.id)}"
        aria-label="Mais opções da conversa" aria-haspopup="menu">${icon('dots', 20)}</button></div>`;
  };
  const skeleton = conversationsSkeleton();
  let body = '';
  if (!S.me) body = `<div class="empty"><h2>Entre para conversar</h2><p>Suas mensagens, grupos e canais aparecem aqui.</p>
    <p style="margin-top:18px"><a class="btn btn-primary" href="#/entrar">Entrar</a></p></div>`;
  else if (aba === 'grupos') body = (S.rooms === null ? skeleton : groups.length ? groups.map(roomRow).join('')
    : '<div class="empty"><h2>Sem grupos</h2><p>Crie um grupo ou entre num grupo público.</p></div>')
    + '<div class="page-pad"><a class="btn btn-primary btn-block" href="#/mensagens/criar-sala?tipo=grupo">Criar grupo</a></div>';
  else if (aba === 'canais') body = (S.rooms === null ? skeleton : channels.length ? channels.map(roomRow).join('')
    : '<div class="empty"><h2>Sem canais</h2><p>Crie um canal ou siga um canal público.</p></div>')
    + '<div class="page-pad"><a class="btn btn-primary btn-block" href="#/mensagens/criar-sala?tipo=canal">Criar canal</a></div>';
  else if (aba === 'nao-lidas') {
    const unread = convs.filter(unreadOf);
    body = unread.length ? unread.map(convRow).join('')
      : '<div class="empty"><h2>Tudo lido</h2><p>Nenhuma conversa não lida por aqui.</p></div>';
  }
  else if (aba === 'solicitacoes') body = requests.length ? requests.map(c => {
      const other = convOther(c);
      const lastMsg = c.messages?.[c.messages.length - 1];
      return other ? `<div class="conv-row">${avatar(other)}
        <div class="grow"><b>${nameHtml(other)}</b><div class="muted">@${esc(other.username)}</div>
        <div class="last">${esc(msgPreview(lastMsg))}</div></div>
        <button class="btn btn-primary btn-sm" data-action="dm-accept" data-conv="${esc(c.id)}">Aceitar</button>
        <button class="btn btn-outline btn-sm" data-action="dm-decline" data-conv="${esc(c.id)}">Recusar</button></div>` : '';
    }).join('') : '<div class="empty"><h2>Sem solicitações</h2><p>Mensagens de quem você não segue aparecem aqui.</p></div>';
  else {
    const items = [
      ...convs.map(c => ({ at: Date.parse(c.messages?.[c.messages.length - 1]?.createdAt || c.createdAt || 0), html: convRow(c) })),
      ...rooms.filter(r => r.joined).map(r => ({ at: Date.parse(r.updatedAt || 0), html: roomRow(r) })),
    ].sort((a, b) => b.at - a.at);
    body = (requests.length ? `<a class="conv-row" href="#/mensagens?aba=solicitacoes">
        <span class="avatar-fallback">${icon('mail', 19)}</span>
        <div class="grow"><b>Solicitações</b><div class="last">${requests.length} aguardando</div></div>${icon('chevR', 18)}</a>` : '')
      + (S.rooms === null ? skeleton : '')
      + (items.length ? items.map(i => i.html).join('')
        : S.rooms === null ? '' : '<div class="empty"><h2>Sem conversas</h2><p>Comece uma conversa, grupo ou canal no botão acima.</p></div>');
  }
  const filterLabel = { todas: 'Tudo', 'nao-lidas': 'Não lidas',
    grupos: 'Grupos', canais: 'Canais', solicitacoes: 'Solicitações' }[aba] || 'Tudo';
  // Vídeo do Ítalo frame a frame (f045): título centrado, círculo à
  // esquerda, Tudo▾ à direita, busca pílula "Buscar", linhas foto
  // 48/nome+selo/hora à direita/prévia (sem @ na lista).
  return `<div class="col">
    <header class="topbar chat-topbar"><div class="topbar-row chat-head">
      ${S.me ? `<a class="icon-btn" href="#/mensagens/nova" aria-label="Nova conversa">${icon('compose', 20)}</a>` : '<span></span>'}
      <span class="page-title">Bate-papo</span>
      ${S.me ? `<button type="button" class="chat-filter" data-action="msg-filter"
        aria-haspopup="menu">${filterLabel} ${icon('chevD', 15)}</button>` : '<span></span>'}
    </div></header>
    ${S.me ? `<div class="searchbar">${icon('search', 18)}
      <input id="chat-list-search" type="search" placeholder="Buscar" autocomplete="off"></div>` : ''}
    <div id="chat-list">${body}</div></div>`;
}
export function newMessageView() {
  const users = S.users.filter(u => !S.me || u.id !== S.me.id);
  return `<div class="col">${backBar('Nova conversa')}
    <div class="searchbar">${icon('search', 18)}<input id="dm-search" type="search" placeholder="Buscar pessoas" autocomplete="off"></div>
    <a class="conv-row" href="#/mensagens/criar-sala?tipo=grupo"><span class="avatar-fallback">${icon('users', 19)}</span>
      <div class="grow"><b>Novo grupo</b></div>${icon('chevR', 18)}</a>
    <a class="conv-row" href="#/mensagens/criar-sala?tipo=canal"><span class="avatar-fallback">${icon('megaphone', 19)}</span>
      <div class="grow"><b>Novo canal</b></div>${icon('chevR', 18)}</a>
    <div id="dm-people">${users.length ? users.map(u =>
      `<a class="conv-row" data-name="${esc((u.name + ' ' + u.username).toLowerCase())}" href="#/mensagens/nova/${esc(u.username)}">${avatar(u)}
       <div class="grow"><b>${nameHtml(u)}</b><div class="muted">@${esc(u.username)}</div></div></a>`).join('')
      : `<div class="empty"><h2>Ninguém por aqui ainda</h2></div>`}</div>
  </div>`;
}
export function chatView(convId, handle) {
  let conv = S.conversations.find(c => c.id === convId);
  let other = conv ? convOther(conv) : handle ? userByHandle(handle) : null;
  if (!other) return `<div class="col">${backBar('Mensagem')}
    <div class="empty"><h2>Conversa não encontrada</h2></div></div>`;
  const msgs = conv?.messages || [];
  const isRequest = conv?.isRequest && conv?.requestForUserId === S.me?.id;
  const bgStyle = conv ? dmBackgroundStyle(conv.id) : '';
  // Vídeo frame a frame: sem barra sólida — voltar em círculo de
  // vidro à esquerda, foto+nome no centro (nome em pílula de vidro
  // sob a foto, toque abre detalhes), fundo da conversa atrás de
  // tudo e mensagens passando por baixo do topo/composer.
  return `<div class="col has-reply-bar dm-col${bgStyle ? ' has-bg' : ''}"${bgStyle ? ` style="${esc(bgStyle)}"` : ''}>
    <header class="dm-top">
      <button type="button" class="dm-back" data-action="back" aria-label="Voltar">${icon('chevR', 22)}</button>
      <button type="button" class="dm-who" data-action="dm-info"
        data-user="${esc(other.id)}" data-conv="${esc(conv?.id || '')}"
        aria-label="Detalhes de ${esc(other.name || other.username)}">
        ${avatar(other)}<span class="dm-who-name">${nameHtml(other)}</span></button>
      <button type="button" class="dm-dots" data-action="dm-conv-menu"
        data-conv="${esc(conv?.id || '')}" data-user="${esc(other.id)}"
        aria-label="Mais opções da conversa" aria-haspopup="menu">${icon('dots', 20)}</button>
    </header>
    ${isRequest ? `<div class="pinned"><div class="grow"><b>Solicitação de mensagem</b>
      <div class="muted">Aceite para conversar com @${esc(other.username)}.</div></div>
      <button class="btn btn-primary btn-sm" data-action="dm-accept" data-conv="${esc(conv.id)}">Aceitar</button>
      <button class="btn btn-outline btn-sm" data-action="dm-decline" data-conv="${esc(conv.id)}">Recusar</button></div>` : ''}
    <div class="chat" data-conv="${esc(conv?.id || '')}">
      ${msgs.length ? msgs.map((m, i) => {
        const mine = (m.senderId || m.authorId) === S.me?.id;
        return chatDayPill(msgs[i - 1]?.createdAt, m.createdAt) +
        `<div class="dm-msg ${mine ? 'me' : ''}" data-msg="${esc(m.id || '')}">
          ${mine ? '' : avatar(other)}
          <div class="dm-stack"><div class="bubble ${mine ? 'me' : ''}">
          ${chatMediaHtml(m)}
          ${m.kind === 'audio' && m.attachment?.url
            ? voiceHtml(mediaUrl(m.attachment.url), m.attachment.durationSec)
            : m.text || m.content ? `<div>${richText(m.text || m.content)}</div>` : ''}
          </div></div>
          ${conv && m.id
            ? `<button type="button" class="msg-dots" data-action="dm-msg-menu" data-conv="${esc(conv.id)}" data-msg="${esc(m.id)}" aria-label="Mais opções da mensagem" aria-haspopup="menu">${icon('dots', 18)}</button>` : ''}
          </div>`;
      }).join('') : `<div class="empty"><h2>@${esc(other.username)}</h2><p>Envie a primeira mensagem.</p></div>`}
    </div>
    <div class="typing-line" data-typing-slot="${esc(conv?.id || '')}" hidden></div>
    <form class="reply-bar chat-composer" id="chat-form" data-conv="${esc(conv?.id || '')}" data-other="${esc(other.id)}" data-title="${esc(other.name || other.username)}">
      <button type="button" class="icon-btn composer-plus" data-action="composer-plus" data-kind="dm"
        aria-label="Reunião, emoji, GIF ou carregar foto" aria-haspopup="menu" aria-expanded="false">${icon('plus', 22)}</button>
      <input type="file" id="chat-file" accept="image/*" hidden>
      <div class="chat-pill">
        <input id="chat-input" placeholder="Mensagem" autocomplete="off" maxlength="1000">
        ${conv ? `<button type="button" class="icon-btn chat-mic" data-action="voice-record" data-conv="${esc(conv.id)}" data-other="${esc(other.id)}" aria-label="Gravar mensagem de voz">${icon('mic', 20)}</button>` : ''}
        <button class="chat-send" type="submit" aria-label="Enviar">${icon('arrowUp', 19)}</button>
      </div>
    </form>
  </div>`;
}

/* ---------------- Itens salvos ---------------- */
export function savedView(params = new URLSearchParams()) {
  const fs = folders();
  const pasta = params.get('pasta') || '';
  const ids = pasta ? new Set(fs[pasta] || []) : null;
  const list = S.posts.filter(p => p.bookmarkedByMe && (!ids || ids.has(p.id)));
  const chip = (label, href, on) => `<a class="folder-chip ${on ? 'on' : ''}" href="${href}">${esc(label)}</a>`;
  return `<div class="col">${backBar('Itens salvos')}
    <div class="folder-chips">${chip('Todos', '#/salvos', !pasta)}${Object.keys(fs).map(n =>
      chip(n, '#/salvos?pasta=' + encodeURIComponent(n), pasta === n)).join('')}</div>
    ${list.length ? list.map(p => postHtml(p)).join('')
      : `<div class="empty"><h2>${pasta ? 'Pasta vazia' : 'Nada salvo'}</h2><p>${pasta ? 'Salve um post e toque em Adicionar à pasta.' : 'Use Compartilhar → Salvar em um post.'}</p></div>`}
  </div>`;
}
/* ---------------- Artigos / História (drawer dos frames) ---------------- */
export function articlesView() {
  const list = S.posts.filter(p => !p.replyToId && String(p.content || '').length > 240);
  return `<div class="col">${backBar('Artigos')}
    ${list.length ? list.map(p => postHtml(p)).join('')
      : `<div class="empty"><h2>Sem artigos ainda</h2><p>Textos longos publicados na Scorp aparecem aqui.</p>
         <p style="margin-top:18px"><a class="btn btn-primary" href="#/postar?artigo=1">Escrever artigo</a></p></div>`}
  </div>`;
}
export function historyView() {
  let ids = []; try { ids = JSON.parse(localStorage.getItem('scorp_clean_history') || '[]'); } catch {}
  const list = ids.map(id => S.posts.find(p => p.id === id)).filter(Boolean);
  return `<div class="col">${backBar('História', list.length ? '<button class="drafts-btn" data-action="history-clear">Limpar</button>' : '')}
    ${list.length ? list.map(p => postHtml(p)).join('')
      : `<div class="empty"><h2>Nada por aqui</h2><p>Posts que você abrir aparecem nesta lista, só neste aparelho.</p></div>`}
  </div>`;
}
/* ---------------- Listas (drawer/menu dos frames; neste aparelho) ---------------- */
export function listsView() {
  const ls = lists();
  return `<div class="col">${backBar('Listas')}
    <p class="legal" style="padding-top:12px">Suas listas ficam neste aparelho.
    Adicione pessoas pelo menu do perfil ou do vídeo.</p>
    <form id="list-page-form">
      <div class="field"><label for="list-page-name">Nome da lista</label>
        <input id="list-page-name" maxlength="60" placeholder="Ex.: Criadores pequenos"></div>
      <div class="field"><label for="list-page-desc">Descrição (opcional)</label>
        <input id="list-page-desc" maxlength="160"></div>
      <div class="settings-item">${icon('lock', 21)}<span class="grow">Lista privada
        <span class="sub">Só você vê esta lista neste aparelho</span></span>
        <button type="button" class="toggle" id="list-page-private" aria-label="Lista privada"></button></div>
      <div class="page-pad" style="padding-top:4px">
        <button class="btn btn-primary btn-block" type="submit">Criar lista</button></div>
    </form>
    ${ls.length ? `<h2 class="section-title">Suas listas</h2>` + ls.map(l => `
      <a class="conv-row" href="#/lista/${esc(l.id)}">
        <span class="avatar-fallback">${icon('list', 19)}</span>
        <div class="grow"><b>${esc(l.name)}</b>${l.private ? ' <span class="muted small">· privada</span>' : ''}
        <div class="last">${esc(l.desc || '')}</div>
        <div class="muted small">${(l.memberIds || []).length} pessoa(s)</div></div>
        ${icon('chevR', 18)}</a>`).join('')
      : `<div class="empty"><h2>Sem listas ainda</h2><p>Crie uma lista para acompanhar só quem você escolher.</p></div>`}
  </div>`;
}
export function listView(id) {
  const l = listById(id);
  if (!l) return `<div class="col">${backBar('Lista')}
    <div class="empty"><h2>Lista não encontrada</h2><p>Ela pode ter sido excluída neste aparelho.</p></div></div>`;
  const members = (l.memberIds || []).map(userById).filter(Boolean);
  const memberIds = new Set(l.memberIds || []);
  const posts = S.posts.filter(p => !p.replyToId && memberIds.has(p.authorId));
  const others = S.users.filter(u => !S.me || u.id !== S.me.id);
  return `<div class="col">${backBar(l.name,
      `<button class="icon-btn" data-action="list-delete" data-list="${esc(l.id)}" aria-label="Excluir lista">${icon('trash', 19)}</button>`)}
    <div class="page-pad" style="padding-bottom:0">
      <div class="big-title">${esc(l.name)}</div>
      ${l.desc ? `<p class="muted" style="margin:0">${esc(l.desc)}</p>` : ''}
      <p class="muted">${members.length} pessoa(s)${l.private ? ' · privada' : ''} · neste aparelho</p>
    </div>
    <h2 class="section-title">Posts da lista</h2>
    ${posts.length ? posts.map(p => postHtml(p)).join('')
      : `<div class="empty"><h2>Nada por aqui</h2><p>Posts de quem está na lista aparecem aqui.</p></div>`}
    <h2 class="section-title">Pessoas</h2>
    ${others.length ? others.map(u => {
      const on = memberIds.has(u.id);
      return `<div class="user-row"><a href="#/perfil/${esc(u.username)}">${avatar(u)}</a>
        <div class="grow"><a href="#/perfil/${esc(u.username)}"><span class="bold">${nameHtml(u)}</span></a>
        <div class="muted">@${esc(u.username)}</div></div>
        <button class="btn ${on ? 'btn-outline' : 'btn-primary'} btn-sm"
          data-action="list-toggle-member" data-list="${esc(l.id)}" data-user="${esc(u.id)}" data-stay="1">
          ${on ? 'Remover' : 'Adicionar'}</button></div>`;
    }).join('') : '<p class="muted" style="padding:0 16px">Ninguém para adicionar ainda.</p>'}
  </div>`;
}
export { followBtn };

/* ---------------- Downloads (Baixar o app) ---------------- */
export function downloadsView() {
  return `<div class="col">
    ${backBar('Baixar o app')}
    <div class="page-pad">
      <div class="big-title">Baixar a Scorp</div>
      <p class="muted">Vídeos curtos, posts e salas ao vivo — no
      celular e no computador, sem loja de aplicativos.</p>
      <h2 class="section-title" style="padding-left:0">Android</h2>
      <p class="muted">Baixe o app nativo da Scorp (APK 1.1.1,
      cerca de 53 MB) e instale direto no aparelho. Se o Android
      pedir, permita instalar de fontes desconhecidas.</p>
      <p style="margin:12px 0"><a class="btn btn-primary" data-apk-download
        href="https://github.com/oneseek2-pixel/scorp-rn/releases/download/v1.1.1/SCORP-1.1.1.0.0.0.apk"
        download>Baixar APK 1.1.1</a></p>
      <p class="muted">Ou abra a Scorp no Chrome e toque em
      <b>Instalar app</b> no menu do navegador.</p>
      <h2 class="section-title" style="padding-left:0">iPhone</h2>
      <p class="muted">Abra a Scorp no Safari, toque em
      <b>Compartilhar</b> e depois em
      <b>Adicionar à Tela de Início</b>.</p>
      <h2 class="section-title" style="padding-left:0">Computador</h2>
      <p class="muted">No Chrome ou Edge, use o ícone de instalar
      na barra de endereço.</p>
      <p style="margin-top:18px"><a class="btn btn-primary" href="#/">Abrir a Scorp</a></p>
    </div>
  </div>`;
}

/* ---------------- Informações / LGPD (Italo 31/12) ---------------- */
const INFO_PAGES={
 privacidade:{title:'Política de Privacidade',intro:'Como a Scorp trata seus dados pessoais, conforme a LGPD (Lei nº 13.709/2018).',sections:[
  ['Quem trata seus dados','A Scorp é a controladora dos dados tratados para operar a rede social. Dúvidas e pedidos sobre privacidade podem ser enviados pelo perfil oficial de suporte dentro da Scorp ou pelas Configurações da sua conta.'],
  ['Dados que coletamos','Dados de cadastro (nome, @, e-mail, ano de nascimento e senha protegida), perfil (foto, banner e bio), conteúdo que você publica, mensagens e interações, dados técnicos do aparelho e registros de acesso e segurança. A Scorp é para maiores de 18 anos.'],
  ['Para que usamos','Criar e proteger sua conta, mostrar feed, Curtos, mensagens, Salas e notificações, personalizar recomendações, prevenir fraude e abuso, moderar conteúdo, cumprir obrigações legais e melhorar o serviço.'],
  ['Bases legais','Execução do serviço que você pede, cumprimento de obrigação legal, legítimo interesse em segurança e melhoria (com equilíbrio dos seus direitos) e consentimento quando ele for solicitado de forma específica.'],
  ['Compartilhamento','Não vendemos seus dados pessoais. Eles podem ser tratados por provedores de hospedagem, banco de dados, mídia e segurança apenas para operar a Scorp, e compartilhados com autoridades quando houver obrigação legal ou ordem válida. Conteúdo público pode ser visto por outras pessoas.'],
  ['Cookies e armazenamento local','Usamos armazenamento local para manter sua sessão, contas salvas neste aparelho, tema, som e preferências. Você pode apagar esses dados nas configurações do navegador; isso pode encerrar sessões salvas.'],
  ['Retenção e segurança','Mantemos os dados enquanto a conta existir e pelo prazo necessário para segurança, disputas e obrigações legais. Usamos controles de acesso e proteção de senha, mas nenhum sistema é totalmente livre de risco.'],
  ['Seus direitos na LGPD','Você pode pedir confirmação e acesso aos dados, correção, anonimização, bloqueio ou eliminação quando cabível, portabilidade, informação sobre compartilhamentos e revisão de decisões automatizadas, além de revogar consentimento. Também pode peticionar à ANPD.'],
  ['Exclusão da conta','Ao excluir a conta, removemos ou anonimizamos dados pessoais, ressalvados registros que a lei exija guardar e cópias de segurança por prazo limitado. Conteúdo já compartilhado por terceiros pode permanecer fora do nosso controle.'],
  ['Atualizações','Esta política pode mudar para refletir o serviço e a lei. Mudanças relevantes serão avisadas na Scorp. Última atualização: 31 de dezembro de 2026.']]},
 termos:{title:'Termos de Uso',intro:'Regras para usar a Scorp com segurança e respeito.',sections:[
  ['Conta','Você precisa ter 18 anos ou mais, fornecer informações verdadeiras e proteger sua senha. Você é responsável pelo uso da sua conta e pode adicionar mais de uma conta neste aparelho.'],
  ['Seu conteúdo','Você mantém seus direitos sobre o que publica e autoriza a Scorp a armazenar, exibir e distribuir esse conteúdo para operar o serviço. Não publique conteúdo ilegal, que viole direitos de terceiros ou exponha dados pessoais de outra pessoa sem autorização.'],
  ['Conduta','Não são permitidos assédio, ameaça, fraude, spam, impersonação, exploração de menores, incentivo a violência ou tentativa de invadir, sobrecarregar ou burlar a segurança da plataforma.'],
  ['Moderação','Podemos remover conteúdo, limitar recursos ou suspender contas que violem estes termos ou a lei, com registro do motivo quando possível e canal de suporte para contestação.'],
  ['Premium, empresas e anúncios','Recursos pagos ou por código seguem as condições mostradas na página de cada recurso. Anúncios devem ser identificados e o anunciante responde pelo conteúdo anunciado.'],
  ['Disponibilidade','Trabalhamos para manter a Scorp no ar, mas podem ocorrer manutenção, falhas e limites de capacidade. Não garantimos disponibilidade ininterrupta.'],
  ['Alterações','Estes termos podem ser atualizados. O uso contínuo após aviso de mudança relevante significa aceitação da nova versão. Última atualização: 31 de dezembro de 2026.']]},
 sobre:{title:'Sobre a Scorp',intro:'Vídeos curtos, posts, Salas ao vivo e pessoas reais.',sections:[
  ['O que é','A Scorp é uma rede social brasileira focada em vídeos curtos, posts, conversas e Salas ao vivo, com feed transparente e algoritmo que aprende com o que você assiste neste aparelho.'],
  ['Selos','Selo azul indica Premium verificado, dourado indica empresa ou conta oficial e branco indica político. Conta oficial de país ou tema aparece só com conteúdo e descrição no feed.'],
  ['Comunidade','A meta é reunir criadores pequenos postando conteúdo real todos os dias, sem bots fingindo pessoas reais.']]},
 ajuda:{title:'Ajuda',intro:'Respostas rápidas para usar a Scorp.',sections:[
  ['Adicionar outra conta','Abra o menu, toque no botão + no canto de cima e escolha entrar com outra conta ou criar uma nova. Toque numa conta salva para trocar sem digitar a senha de novo neste aparelho.'],
  ['Vídeo sem som','Toque no vídeo ou no ícone de volume. Se o navegador bloquear som automático, o primeiro toque libera o áudio dos próximos vídeos.'],
  ['Privacidade','Veja a Política de Privacidade e LGPD no rodapé do menu. Nas Configurações você controla tema, categorias do feed e sua conta.'],
  ['Problema ou denúncia','Use os três pontinhos do post, perfil ou mensagem para denunciar. Para suporte, procure o perfil oficial de suporte dentro da Scorp.']]},
 cookies:{title:'Cookies e armazenamento local',intro:'O que fica salvo neste aparelho.',sections:[
  ['Essenciais','Sessão da conta, contas salvas para troca rápida, tema Preto/Branco, som dos vídeos e preferências do feed. Sem isso, login e ajustes não se mantêm.'],
  ['Medição e recomendações','Sinais de vídeos assistidos e curtidos podem ficar neste aparelho para ordenar seu feed e Curtos.'],
  ['Como apagar','Limpe os dados do site no navegador. Isso encerra sessões salvas neste aparelho e volta preferências ao padrão.']]},
 regras:{title:'Regras da comunidade',intro:'Para a Scorp continuar boa para todo mundo.',sections:[
  ['Respeito','Debata ideias sem atacar pessoas. Assédio, ameaça, discurso de ódio e exposição de dados pessoais não são permitidos.'],
  ['Segurança','Nada de exploração de menores, fraude, golpe, spam ou conteúdo ilegal. Denuncie pelos três pontinhos.'],
  ['Conteúdo','Publique só o que você tem direito de publicar e identifique parceria paga quando houver.']]}
};
export function infoView(page='privacidade'){
 const d=INFO_PAGES[page]||INFO_PAGES.privacidade;
 return `<div class="col">${backBar(d.title)}<div class="info-page">
  <h1>${esc(d.title)}</h1><p class="info-intro">${esc(d.intro)}</p>
  ${d.sections.map(([h,t])=>`<section><h2>${esc(h)}</h2><p>${esc(t)}</p></section>`).join('')}
  <nav class="info-links" aria-label="Informações da Scorp">
   <a href="#/info/privacidade">Privacidade e LGPD</a><a href="#/info/termos">Termos</a>
   <a href="#/info/sobre">Sobre</a><a href="#/info/ajuda">Ajuda</a>
   <a href="#/info/cookies">Cookies</a><a href="#/info/regras">Regras</a></nav>
 </div></div>`;
}


/* ---------------- Criadores (Ítalo 31/12) ---------------- */
export function creatorsView() {
  return `<div class="col">${backBar('Criadores')}
    <div class="creators-page">
      <img class="creators-banner" src="./assets/creators-banner.jpg"
        alt="Ilustração de criadores na Scorp" loading="lazy">
      <div class="page-pad creators-body">
        <h1>Em breve, criadores serão recompensados</h1>
        <p class="creators-lead">Quem cria conteúdo real todos os dias vai
        poder ganhar com a própria audiência na Scorp.</p>
        <div class="creators-points">
          <section><h2>Poste e cresça</h2><p>Vídeos curtos, posts e Salas
          ao vivo chegam a quem gosta do seu nicho, sem depender só de
          quem já te segue.</p></section>
          <section><h2>Recompensa de verdade</h2><p>Estamos preparando as
          regras de recompensa para criadores. Quando abrir, os critérios,
          valores e prazos vão aparecer aqui, claros, antes de qualquer
          ativação.</p></section>
          <section><h2>Sem promessa vazia</h2><p>Por enquanto nada é cobrado
          e nenhum pagamento é prometido. Continue postando: seu histórico
          de conteúdo real é o que conta.</p></section>
        </div>
        <p class="muted small">Avisaremos nesta página e no perfil oficial
        quando as recompensas forem liberadas.</p>
        <a class="btn btn-primary creators-cta" href="#/postar">Criar conteúdo</a>
      </div>
    </div></div>`;
}

/* ---------------- Senha da DM (Ítalo 31/12) ----------------
   Entrar no Bate-papo sem senha da DM: pede para criar agora.
   Com senha: pede para desbloquear 1x por sessão do navegador.
   A senha nunca fica em texto: servidor guarda só salt+hash. */
export function dmLockView() {
  const has = S.me?.dmPasswordSet === true;
  return `<div class="col">${backBar('Bate-papo')}
    <div class="dm-lock" role="dialog" aria-modal="true"
      aria-label="${has ? 'Desbloquear mensagens' : 'Criar senha das mensagens'}">
      <img class="dm-lock-gif" src="./assets/dm-password.gif"
        alt="Ilustração de conversa no celular">
      <h1>${has ? 'Suas mensagens estão protegidas' : 'Crie uma senha para suas mensagens'}</h1>
      <p class="dm-lock-lead">${has
        ? 'Digite a senha da DM para abrir o Bate-papo nesta sessão.'
        : 'Uma senha só do Bate-papo, diferente da senha da conta se você quiser.'}</p>
      <ul class="dm-lock-points">
        <li>${icon('shield', 17)}<span>Ela protege suas conversas neste aparelho e nos próximos acessos.</span></li>
        <li>${icon('lock', 17)}<span>A Scorp guarda só a proteção da senha, nunca a senha escrita.</span></li>
        <li>${icon('mail', 17)}<span>Esqueceu? Dá para redefinir com a senha da sua conta.</span></li>
      </ul>
      <form id="dm-password-form" data-mode="${has ? 'unlock' : 'create'}">
        <label class="field"><span>${has ? 'Senha da DM' : 'Nova senha da DM'}</span>
          <input id="dm-pw" type="password" autocomplete="${has ? 'current-password' : 'new-password'}"
            minlength="6" maxlength="200" required placeholder="Pelo menos 6 caracteres"></label>
        ${has ? '' : `<label class="field"><span>Repita a senha</span>
          <input id="dm-pw2" type="password" autocomplete="new-password"
            minlength="6" maxlength="200" required placeholder="Repita para confirmar"></label>`}
        <p class="form-error" id="dm-pw-error" role="alert"></p>
        <button class="btn btn-primary btn-block dm-lock-btn" type="submit">
          ${has ? 'Desbloquear' : 'Criar senha e entrar'}</button>
      </form>
      ${has ? `<button type="button" class="dm-lock-forgot" data-action="dm-pw-forgot">
        Esqueci a senha da DM</button>
      <form id="dm-password-reset" hidden>
        <label class="field"><span>Senha da sua conta</span>
          <input id="dm-reset-account" type="password" autocomplete="current-password" required></label>
        <label class="field"><span>Nova senha da DM</span>
          <input id="dm-reset-new" type="password" autocomplete="new-password"
            minlength="6" maxlength="200" required></label>
        <p class="form-error" id="dm-reset-error" role="alert"></p>
        <button class="btn btn-outline btn-block dm-lock-btn" type="submit">Redefinir senha da DM</button>
      </form>` : ''}
    </div></div>`;
}
