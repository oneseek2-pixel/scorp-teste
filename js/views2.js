// Premium, Empresas/Ads, Configurações, Auth, Mensagens, Notificações.
// Sem monetização de criador, sem Oscix, sem demo: só Premium/Empresas/Ads.
import { icon } from './icons.js';
import { S, userById, userByHandle } from './store.js';
import { mediaUrl } from './api.js';
import { esc, fmt, timeAgo, avatar, nameHtml, postHtml, userRow } from './ui.js';
import { backBar, followBtn, adHtml } from './views.js';

/* ---------------- Premium ---------------- */
export function premiumView() {
  const isPremium = S.me?.premiumTier === 'premium';
  // Só o que o servidor realmente entrega hoje (premiumTier/verificação).
  const benefits = [
    'Selo de verificação no perfil e nos posts',
    'Figurinha ao lado do nome',
    'Arco personalizado na foto de perfil',
    '30 dias por código, renovável com outro código',
  ];
  return `<div class="col">
    ${backBar('Premium')}
    <div class="page-pad" style="padding-bottom:0">
      <div class="big-title">Premium</div>
      <p class="muted" style="margin:0">Verificação e recursos extras na Scorp.
      ${isPremium ? 'Sua conta já é Premium.' : 'Ative com um código — a cobrança ainda não está aberta.'}</p>
    </div>
    <div class="card">
      <div class="segmented" role="tablist">
        <button class="active" data-action="premium-plan" data-plan="mensal">Mensal</button>
        <button data-action="premium-plan" data-plan="anual">Anual</button>
      </div>
      <div style="margin-top:12px">${benefits.map(b =>
        `<div class="benefit">${icon('check', 19)}<span>${esc(b)}</span></div>`).join('')}</div>
    </div>
    <div class="price-row">
      <button class="price-card selected" data-action="premium-plan" data-plan="mensal">
        <div class="price">30 dias</div><div class="per">com código de ativação</div></button>
      <button class="price-card" data-action="premium-plan" data-plan="anual">
        <div class="price">Anual</div><div class="per">em breve</div></button>
    </div>
    ${S.me ? `<form id="redeem-form">
      <div class="field"><label for="redeem-code">Código Premium</label>
      <input id="redeem-code" autocomplete="off" autocapitalize="characters" placeholder="Cole seu código"></div>
      <div class="form-error" id="redeem-error"></div>
      <div class="page-pad" style="padding-top:0"><button class="btn btn-primary btn-block" type="submit">
        ${isPremium ? 'Renovar com código' : 'Obter Premium'}</button></div>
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
      <div class="big-title">Anuncie na Scorp</div>
      <p class="muted" style="margin:0">Seu anúncio aparece na Pesquisa, abaixo das abas
      Explorar/Assuntos, com o selo amarelo de anúncio. ${esc(creditText)}</p>
    </div>
    ${S.ads?.ads?.[0] ? `<h2 class="section-title">Como aparece</h2>${adHtml(S.ads.ads[0])}` : ''}
    ${S.me ? `<h2 class="section-title">Novo anúncio</h2>
    <form id="ad-form">
      <div class="field"><label for="ad-title">Título</label>
        <input id="ad-title" maxlength="80" placeholder="Nome do produto ou campanha"></div>
      <div class="field"><label for="ad-text">Texto</label>
        <textarea id="ad-text" maxlength="280" placeholder="Uma frase que chama para clicar"></textarea></div>
      <div class="field"><label for="ad-advertiser">Anunciante</label>
        <input id="ad-advertiser" maxlength="60" placeholder="${esc(S.me.name || S.me.username)}"></div>
      <div class="field"><label for="ad-url">Link de destino (https)</label>
        <input id="ad-url" type="url" placeholder="https://…"></div>
      <div class="field"><label for="ad-image">Imagem (link https ou enviar arquivo)</label>
        <input id="ad-image" type="url" placeholder="https://…">
        <input type="file" id="ad-file" accept="image/*" style="margin-top:10px;border:0;padding:0"></div>
      <div class="form-error" id="ad-error"></div>
      <div class="page-pad" style="padding-top:0">
        <button class="btn btn-primary btn-block" type="submit">Publicar anúncio</button></div>
    </form>
    ${mine.length ? `<h2 class="section-title">Seus anúncios</h2>` + mine.map(ad => `
      ${adHtml(ad)}
      <div class="page-pad" style="padding-top:6px">
        <button class="btn btn-outline btn-sm" data-action="ad-delete" data-ad="${esc(ad.id)}">${icon('trash', 16)} Excluir anúncio</button>
      </div>`).join('') : ''}`
    : `<div class="page-pad"><a class="btn btn-primary btn-block" href="#/entrar">Entrar para anunciar</a></div>`}
  </div>`;
}

/* ---------------- Configurações (página) ---------------- */
export function settingsView() {
  const me = S.me;
  const themeRow = (id, label, ic) => `
    <button class="settings-item" data-action="theme" data-theme="${id}">${icon(ic, 21)}
      <span class="grow">${label}</span>
      ${S.theme === id ? icon('check', 19) : ''}</button>`;
  return `<div class="col">
    ${backBar('Configurações')}
    ${me ? `<a class="settings-item" href="#/perfil/${esc(me.username)}">${avatar(me)}
      <span class="grow"><b>${nameHtml(me)}</b><span class="sub">@${esc(me.username)}${me.email ? ' · ' + esc(me.email) : ''}</span></span>
      <span class="chev">${icon('chevR', 18)}</span></a>
    <a class="settings-item" href="#/editar-perfil">${icon('user', 21)}
      <span class="grow">Editar perfil</span><span class="chev">${icon('chevR', 18)}</span></a>` : ''}
    <h2 class="section-title">Aparência</h2>
    ${themeRow('preto', 'Preto', 'moon')}
    ${themeRow('branco', 'Branco', 'sun')}
    <h2 class="section-title">Conta</h2>
    <a class="settings-item" href="#/premium">${icon('crown', 21)}
      <span class="grow">Premium<span class="sub">${me?.premiumTier === 'premium' ? 'Ativo nesta conta' : 'Verificação e recursos extras'}</span></span>
      <span class="chev">${icon('chevR', 18)}</span></a>
    <a class="settings-item" href="#/empresas">${icon('megaphone', 21)}
      <span class="grow">Empresas e anúncios</span><span class="chev">${icon('chevR', 18)}</span></a>
    <a class="settings-item" href="#/salvos">${icon('bookmark', 21)}
      <span class="grow">Itens salvos</span><span class="chev">${icon('chevR', 18)}</span></a>
    ${me ? `<h2 class="section-title">Segurança</h2>
    <form id="password-form">
      <div class="field"><label for="pw-current">Senha atual</label>
        <input id="pw-current" type="password" autocomplete="current-password"></div>
      <div class="field"><label for="pw-new">Nova senha</label>
        <input id="pw-new" type="password" autocomplete="new-password"></div>
      <div class="form-error" id="pw-error"></div>
      <div class="page-pad" style="padding-top:0">
        <button class="btn btn-outline" type="submit">Trocar senha</button></div>
    </form>
    <button class="settings-item" data-action="logout" style="color:var(--danger)">${icon('logout', 21)}
      <span class="grow">Sair de @${esc(me.username)}</span></button>`
    : `<div class="page-pad"><a class="btn btn-primary btn-block" href="#/entrar">Entrar</a></div>`}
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
    <div class="edit-media">
      ${mediaUrl(me.banner)?`<img class="edit-banner" id="edit-banner-img" src="${esc(mediaUrl(me.banner))}" alt="">`:'<div class="edit-banner" id="edit-banner-img"></div>'}
      <label class="cam-btn cam-banner" aria-label="Trocar banner">${icon('camera',18)}<input type="file" id="edit-banner" accept="image/*" hidden></label>
      <div class="edit-avatar-wrap">${mediaUrl(me.avatar)?`<img class="edit-avatar" id="edit-avatar-img" src="${esc(mediaUrl(me.avatar))}" alt="">`:`<span class="avatar-fallback edit-avatar" id="edit-avatar-img">${esc((me.name||'?').charAt(0))}</span>`}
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
      <div class="form-error" id="edit-error"></div>
    </form>
  </div>`;
}

/* ---------------- Auth ---------------- */
export function authView(params) {
  const mode = params.get('modo') === 'criar' ? 'criar' : 'entrar';
  return `<div class="col no-bar"><div class="auth">
    <div class="logo-big">Scorp</div>
    <h1>${mode === 'criar' ? 'Criar sua conta' : 'Entrar na Scorp'}</h1>
    <p class="sub">Para maiores de 18 anos.</p>
    <div class="segmented" style="margin:18px 16px 4px">
      <button class="${mode === 'entrar' ? 'active' : ''}" data-action="auth-mode" data-mode="entrar">Entrar</button>
      <button class="${mode === 'criar' ? 'active' : ''}" data-action="auth-mode" data-mode="criar">Criar conta</button>
    </div>
    ${mode === 'entrar' ? `<form id="login-form">
      <div class="field"><label for="login-id">Usuário ou e-mail</label>
        <input id="login-id" autocomplete="username" autocapitalize="none"></div>
      <div class="field"><label for="login-pw">Senha</label>
        <input id="login-pw" type="password" autocomplete="current-password"></div>
      <div class="form-error" id="auth-error"></div>
      <div class="page-pad" style="padding-top:0"><button class="btn btn-primary btn-block" type="submit">Entrar</button></div>
    </form>` : `<form id="register-form">
      <div class="field"><label for="reg-name">Nome</label>
        <input id="reg-name" maxlength="80" autocomplete="name"></div>
      <div class="field"><label for="reg-username">Usuário (@)</label>
        <input id="reg-username" maxlength="30" autocapitalize="none" autocomplete="username">
        <div class="hint" id="reg-username-hint"></div></div>
      <div class="field"><label for="reg-email">E-mail</label>
        <input id="reg-email" type="email" autocomplete="email"></div>
      <div class="field"><label for="reg-birth">Data de nascimento</label>
        <input id="reg-birth" type="date"></div>
      <div class="field"><label for="reg-pw">Senha</label>
        <input id="reg-pw" type="password" autocomplete="new-password"></div>
      <div class="form-error" id="auth-error"></div>
      <div class="page-pad" style="padding-top:0"><button class="btn btn-primary btn-block" type="submit">Criar conta</button></div>
    </form>`}
    <div class="center"><a class="muted small" href="#/">Voltar para o feed</a></div>
  </div></div>`;
}

/* ---------------- Notificações ---------------- */
export function notificationsView() {
  const list = [...S.notifications].sort((a, b) =>
    Date.parse(b.createdAt || 0) - Date.parse(a.createdAt || 0));
  return `<div class="col">
    ${backBar('Notificações')}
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

/* ---------------- Mensagens ---------------- */
const convOther = (c) => userById((c.participantIds || []).find(id => id !== S.me?.id));
export function messagesView() {
  const list = [...S.conversations].sort((a, b) => {
    const last = (c) => Date.parse(c.messages?.[c.messages.length - 1]?.createdAt || c.createdAt || 0);
    return last(b) - last(a);
  });
  return `<div class="col">
    ${backBar('Mensagens', `<a class="icon-btn" href="#/mensagens/nova" aria-label="Nova mensagem">${icon('compose', 20)}</a>`)}
    ${!S.me ? `<div class="empty"><h2>Entre para conversar</h2><p>Suas mensagens aparecem aqui.</p><p style="margin-top:18px"><a class="btn btn-primary" href="#/entrar">Entrar</a></p></div>`
      : list.length ? list.map(c => {
        const other = convOther(c);
        const lastMsg = c.messages?.[c.messages.length - 1];
        if (!other) return '';
        return `<a class="conv-row" href="#/mensagens/${esc(c.id)}">${avatar(other)}
          <div class="grow"><b>${nameHtml(other)}</b> <span class="muted">@${esc(other.username)} · ${timeAgo(lastMsg?.createdAt)}</span>
          <div class="last">${esc(lastMsg?.text || lastMsg?.content || '')}</div></div></a>`;
      }).join('')
      : `<div class="empty"><h2>Sem conversas</h2><p>Comece uma conversa pelo perfil de alguém ou no botão acima.</p></div>`}
  </div>`;
}
export function newMessageView() {
  const users = S.users.filter(u => !S.me || u.id !== S.me.id);
  return `<div class="col">${backBar('Nova mensagem')}
    ${users.length ? users.map(u =>
      `<a class="conv-row" href="#/mensagens/nova/${esc(u.username)}">${avatar(u)}
       <div class="grow"><b>${nameHtml(u)}</b><div class="muted">@${esc(u.username)}</div></div></a>`).join('')
      : `<div class="empty"><h2>Ninguém por aqui ainda</h2></div>`}
  </div>`;
}
export function chatView(convId, handle) {
  let conv = S.conversations.find(c => c.id === convId);
  let other = conv ? convOther(conv) : handle ? userByHandle(handle) : null;
  if (!other) return `<div class="col">${backBar('Mensagem')}
    <div class="empty"><h2>Conversa não encontrada</h2></div></div>`;
  const msgs = conv?.messages || [];
  return `<div class="col has-reply-bar">
    ${backBar(other.name || other.username,
      `<a class="icon-btn" href="#/perfil/${esc(other.username)}" aria-label="Perfil">${icon('user', 20)}</a>`)}
    <div class="chat">
      ${msgs.length ? msgs.map(m => {
        const mine = (m.senderId || m.authorId) === S.me?.id;
        return `<div class="bubble ${mine ? 'me' : ''}">${esc(m.text || m.content || '')}</div>`;
      }).join('') : `<div class="empty"><h2>@${esc(other.username)}</h2><p>Envie a primeira mensagem.</p></div>`}
    </div>
    <form class="reply-bar" id="chat-form" data-conv="${esc(conv?.id || '')}" data-other="${esc(other.id)}">
      <input id="chat-input" placeholder="Mensagem" autocomplete="off" maxlength="1000">
      <button class="btn btn-primary btn-sm" type="submit" aria-label="Enviar">${icon('send', 16)}</button>
    </form>
  </div>`;
}

/* ---------------- Itens salvos ---------------- */
export function savedView() {
  const list = S.posts.filter(p => p.bookmarkedByMe);
  return `<div class="col">${backBar('Itens salvos')}
    ${list.length ? list.map(p => postHtml(p)).join('')
      : `<div class="empty"><h2>Nada salvo</h2><p>Use Compartilhar → Salvar em um post.</p></div>`}
  </div>`;
}
export { followBtn };
