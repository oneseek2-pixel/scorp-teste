// Bate-papo (grupos/canais), Space, Comunidades, Ads 4 passos.
// Tudo contra endpoints reais do Worker; nada simulado.
import { icon, seal, loadingLogo } from './icons.js';
import { mediaUrl } from './api.js';
import { S, userById, spaceLive, spaceEnded, spaceRole } from './store.js';
import { esc, fmt, timeAgo, avatar, nameHtml, postHtml, userRow, richText } from './ui.js';
import { backBar, followBtn, adHtml } from './views.js';
import { videoPlayerHtml, audioPlayerHtml } from './player.js';

export const roomAvatar = (r, cls = '') => {
  if (r.verified === 'gold') cls = (cls + ' avatar-gold').trim();
  return mediaUrl(r.photoUrl)
    ? `<img class="avatar ${cls}" src="${esc(mediaUrl(r.photoUrl))}" alt="">`
    : `<span class="avatar-fallback ${cls}">${esc((r.name || '?').charAt(0))}</span>`;
};
export const roomSeal = (r) => r.verified === 'gold' ? seal('gold', 18, 'Empresa verificada')
  : r.verified === 'white' ? seal('white', 18, 'Político verificado')
  : r.verified ? seal('purple', 18, 'Premium verificado') : '';

export function roomRow(r) {
  return `<a class="conv-row" href="#/sala/${esc(r.id)}">${roomAvatar(r)}
    <div class="grow"><b>${esc(r.name)}${roomSeal(r)}</b>
    <span class="muted"> · ${r.kind === 'channel' ? 'Canal' : 'Grupo'} · ${fmt(r.memberCount)} membros</span>
    <div class="last">${esc(r.lastMessage?.text || r.description || (r.handle ? '@' + r.handle : ''))}</div></div>
    ${r.joined ? '' : '<span class="muted small">Ver</span>'}</a>`;
}

export function createRoomView(params) {
  const kind = params.get('tipo') === 'canal' ? 'channel' : 'group';
  return `<div class="col no-bar">${backBar(kind === 'channel' ? 'Novo canal' : 'Novo grupo')}
    <form id="room-form" data-kind="${kind}">
      <div class="segmented" style="margin:16px 16px 4px">
        <a class="seg-link ${kind === 'group' ? 'active' : ''}" href="#/mensagens/criar-sala?tipo=grupo">Grupo</a>
        <a class="seg-link ${kind === 'channel' ? 'active' : ''}" href="#/mensagens/criar-sala?tipo=canal">Canal</a>
      </div>
      <div class="field"><label for="room-name">Nome</label>
        <input id="room-name" maxlength="80" placeholder="${kind === 'channel' ? 'Nome do canal' : 'Nome do grupo'}"></div>
      <div class="field"><label for="room-handle">@ público (opcional)</label>
        <input id="room-handle" maxlength="32" autocapitalize="none" placeholder="meu_grupo"></div>
      <div class="field"><label for="room-desc">Descrição</label>
        <textarea id="room-desc" maxlength="280" placeholder="Sobre o que é?"></textarea></div>
      <div class="field"><label>Quem pode ver</label>
        <div class="segmented" id="room-vis">
          <button type="button" class="active" data-vis="public">Público</button>
          <button type="button" data-vis="private">Privado (convite)</button>
        </div></div>
      <p class="legal">${kind === 'channel'
        ? 'Num canal, só você e admins publicam; membros leem e reagem.'
        : 'Num grupo, todos os membros conversam. Grupo e canal vivem no Bate-papo, nunca no feed.'}</p>
      <div class="form-error" id="room-error"></div>
      <div class="page-pad" style="padding-top:0">
        <button class="btn btn-primary btn-block" type="submit">Criar ${kind === 'channel' ? 'canal' : 'grupo'}</button></div>
    </form></div>`;
}

function roomMsgHtml(m, room) {
  const mine = m.authorId === S.me?.id;
  const reactions = Object.entries(m.reactions || {}).filter(([, v]) => v.count)
    .map(([e, v]) => `<button class="react-chip ${v.mine ? 'mine' : ''}" data-action="room-react" data-room="${esc(room.id)}" data-msg="${esc(m.id)}" data-emoji="${esc(e)}">${e} ${v.count}</button>`).join('');
  let inner = '';
  if (m.replyTo) inner += `<div class="quote" style="margin:0 0 6px"><b>${esc(m.replyTo.authorName || '')}</b><div class="muted">${esc(m.replyTo.text || '')}</div></div>`;
  if (m.imageUrl) inner += /\.(mp4|webm|mov|m4v)(\?|$)/i.test(m.imageUrl)
    ? videoPlayerHtml(mediaUrl(m.imageUrl))
    : `<img class="chat-img" src="${esc(mediaUrl(m.imageUrl))}" alt="">`;
  if (m.attachment) inner += m.kind === 'video'
    ? videoPlayerHtml(mediaUrl(m.attachment.url))
    : m.kind === 'audio'
      ? audioPlayerHtml(mediaUrl(m.attachment.url))
      : `<a class="attach" href="${esc(mediaUrl(m.attachment.url))}" target="_blank" rel="noopener">${icon('article', 18)} ${esc(m.attachment.name || 'arquivo')}</a>`;
  if (m.poll) {
    const total = Math.max(1, m.poll.totalVotes || 0);
    inner += `<div class="poll-msg"><b>${esc(m.poll.question)}</b>${m.poll.options.map(o =>
      `<button class="poll-opt-row ${m.poll.myVotes?.includes(o.id) ? 'mine' : ''}" data-action="room-vote" data-room="${esc(room.id)}" data-msg="${esc(m.id)}" data-opt="${esc(o.id)}">
        <span>${esc(o.text)}</span><span>${m.poll.totalVotes ? Math.round(o.votes / total * 100) + '%' : ''}</span></button>`).join('')}
      <div class="muted small">${fmt(m.poll.totalVotes || 0)} votos${m.poll.closed ? ' · encerrada' : ''}</div></div>`;
  }
  if (m.text) inner += `<div>${richText(m.text)}</div>`;
  return `<div class="room-msg ${mine ? 'me' : ''}" data-msg="${esc(m.id)}">
    ${mine ? '' : `<a href="#/perfil/${esc(m.authorHandle || '')}">${avatar({ name: m.authorName, username: m.authorHandle, avatar: m.authorAvatar })}</a>`}
    <div class="bubble ${mine ? 'me' : ''}">
      ${mine ? '' : `<div class="room-author"><b>${esc(m.authorNickname || m.authorName || '')}</b>
        ${m.authorRole && m.authorRole !== 'member' ? `<span class="role-tag">${{ owner: 'dono', admin: 'admin', moderator: 'moderador' }[m.authorRole] || ''}</span>` : ''}</div>`}
      ${inner}
      <div class="msg-meta"><span class="num">${timeAgo(m.at)}</span>
        <button data-action="room-react-menu" data-room="${esc(room.id)}" data-msg="${esc(m.id)}" aria-label="Reagir">＋</button>
        <button data-action="room-reply" data-msg="${esc(m.id)}" data-name="${esc(m.authorName || '')}" aria-label="Responder">${icon('comment', 14)}</button>
        ${mine || ['owner', 'admin', 'moderator'].includes(room.role)
          ? `<button data-action="room-msg-delete" data-room="${esc(room.id)}" data-msg="${esc(m.id)}" aria-label="Apagar">${icon('trash', 14)}</button>` : ''}
        ${['owner', 'admin'].includes(room.role)
          ? `<button data-action="room-pin" data-room="${esc(room.id)}" data-msg="${esc(m.id)}" aria-label="Fixar">${icon('pin2', 14)}</button>` : ''}
      </div>
      ${reactions ? `<div class="react-row">${reactions}</div>` : ''}
    </div></div>`;
}

export function roomView(id) {
  const d = S.roomCache[id];
  if (!S.me) return `<div class="col">${backBar('Bate-papo')}<div class="empty"><h2>Entre para conversar</h2>
    <p style="margin-top:18px"><a class="btn btn-primary" href="#/entrar">Entrar</a></p></div></div>`;
  if (!d) return `<div class="col">${backBar('Bate-papo')}${loadingLogo(44)}</div>`;
  if (d.error) return `<div class="col">${backBar('Bate-papo')}<div class="empty"><h2>Não encontrado</h2><p>${esc(d.error)}</p></div></div>`;
  const r = d.room;
  const canPost = r.joined && (r.kind === 'group' || ['owner', 'admin'].includes(r.role));
  return `<div class="col has-reply-bar">
    <header class="topbar"><div class="topbar-row">
      <button class="icon-btn" data-action="back" aria-label="Voltar">${icon('back', 20)}</button>
      ${roomAvatar(r, 'avatar-sm')}
      <button class="grow-left" data-action="room-info" data-room="${esc(r.id)}">
        <span class="page-title room-head-title">${esc(r.name)}${roomSeal(r)}</span>
        <span class="sub-line room-head-sub">${r.kind === 'channel' ? 'Canal' : 'Grupo'} · ${fmt(r.memberCount)} membros${r.handle ? ' · @' + esc(r.handle) : ''}</span>
      </button><span class="spacer"></span>
      ${r.joined ? `<button class="icon-btn" data-action="call-start" data-room="room:${esc(r.id)}" data-title="${esc(r.name)}" aria-label="Reunião">${icon('video', 21)}</button>` : ''}
    </div></header>
    ${r.pinnedMessage ? `<div class="pinned">${icon('pin2', 16)}<div><b>Mensagem fixada</b><div class="muted">${esc(r.pinnedMessage.text || '')}</div></div>
      ${['owner', 'admin'].includes(r.role) ? `<button class="icon-btn" data-action="room-unpin" data-room="${esc(r.id)}" aria-label="Desfixar">${icon('x', 16)}</button>` : ''}</div>` : ''}
    <div class="chat room-chat" id="room-chat">
      ${d.messages?.length ? d.messages.map(m => roomMsgHtml(m, r)).join('')
        : `<div class="empty"><h2>${esc(r.name)}</h2><p>${esc(r.description || 'Sem mensagens ainda.')}</p></div>`}
    </div>
    ${!r.joined
      ? `<div class="join-bar"><button class="btn btn-primary btn-block" data-action="room-join" data-room="${esc(r.id)}">
          Entrar ${r.kind === 'channel' ? 'no canal' : 'no grupo'}</button></div>`
      : canPost
        ? `<form class="reply-bar" id="room-form-msg" data-room="${esc(r.id)}">
            <div id="room-reply-chip" hidden></div>
            <label class="icon-btn" aria-label="Enviar foto" style="cursor:pointer">${icon('image', 20)}
              <input type="file" id="room-file" accept="image/*,video/*,audio/*" hidden></label>
            <button type="button" class="icon-btn" id="room-poll-btn" aria-label="Enquete">${icon('poll', 20)}</button>
            <input id="room-input" placeholder="Mensagem" autocomplete="off" maxlength="2000">
            <button class="btn btn-primary btn-sm" type="submit" aria-label="Enviar">${icon('send', 16)}</button>
          </form>`
        : `<div class="join-bar muted center">Só o dono e admins publicam neste canal. Você pode reagir às mensagens.</div>`}
  </div>`;
}

export function roomInfoHtml(d) {
  const r = d.room;
  const roleLabel = { owner: 'dono', admin: 'admin', moderator: 'moderador', member: 'membro' };
  return `<div class="room-info-head">${roomAvatar(r, 'avatar-lg')}
    <h2>${esc(r.name)}${roomSeal(r)}</h2>
    <div class="muted">${r.kind === 'channel' ? 'Canal' : 'Grupo'} ${r.visibility === 'private' ? 'privado' : 'público'} · ${fmt(r.memberCount)} membros</div>
    ${r.description ? `<p>${esc(r.description)}</p>` : ''}</div>
    ${r.ownerId === S.me?.id ? `<button class="sheet-item" data-action="room-invite" data-room="${esc(r.id)}">${icon('link', 20)}
      ${r.inviteCode ? 'Copiar link de convite' : 'Criar link de convite'}</button>` : ''}
    <h3 class="sheet-sub">Membros</h3>
    ${(d.members || []).map(m => `<div class="user-row">${avatar({ name: m.name, username: m.handle, avatar: m.avatarUrl })}
      <div class="grow"><b>${esc(m.nickname || m.name || '')}</b><div class="muted">@${esc(m.handle || '')} · ${roleLabel[m.role] || m.role}</div></div>
      ${r.ownerId === S.me?.id && m.id !== S.me.id
        ? `<button class="btn btn-outline btn-sm" data-action="room-role" data-room="${esc(r.id)}" data-user="${esc(m.id)}" data-role="${esc(m.role)}">Cargo</button>` : ''}
      </div>`).join('') || '<p class="muted" style="padding:0 16px">Entre para ver os membros.</p>'}
    ${r.joined && r.ownerId !== S.me?.id
      ? `<button class="sheet-item danger" data-action="room-leave" data-room="${esc(r.id)}">${icon('logout', 20)} Sair ${r.kind === 'channel' ? 'do canal' : 'do grupo'}</button>` : ''}
    ${r.ownerId === S.me?.id
      ? `<button class="sheet-item danger" data-action="room-delete" data-room="${esc(r.id)}">${icon('trash', 20)} Apagar ${r.kind === 'channel' ? 'canal' : 'grupo'}</button>` : ''}`;
}

/* ---------------- Space ---------------- */
const partUser = (p) => userById(p.userId || p.id) ||
  { id: p.userId || p.id, name: p.name || p.authorName || 'Scorp', username: p.username || p.handle || p.authorHandle || 's', avatar: p.avatar };
export function spaceCard(sp) {
  const host = userById(sp.hostId);
  const live = spaceLive(sp);
  const count = (sp.participants || []).length || sp.listenerCount || 0;
  return `<a class="space-card" href="#/space/${esc(sp.id)}">
    <div class="space-live-row">${live ? '<span class="live-badge">AO VIVO</span>' : `<span class="muted small">${spaceEnded(sp) ? 'Encerrado' : 'Agendado'}</span>`}
      <span class="muted small">${icon('users', 14)} ${fmt(count)} ouvindo</span></div>
    <div class="space-title">${esc(sp.title || sp.name || 'Space')}</div>
    <div class="muted">${host ? avatar(host, 'avatar-xs') + ' ' + esc(host.name) + ' · anfitrião' : 'Anfitrião'}</div></a>`;
}
export function spacesView(params) {
  const aba = params.get('aba') || 'ao-vivo';
  const live = S.spaces.filter(spaceLive);
  const ended = S.spaces.filter(spaceEnded);
  const list = aba === 'encerrados' ? ended : live;
  return `<div class="col">${backBar('Spaces', S.me
      ? `<a class="btn btn-primary btn-sm" href="#/spaces/criar">Criar Space</a>` : '')}
    <nav class="tabs">
      <a class="tab ${aba === 'ao-vivo' ? 'active' : ''}" href="#/spaces">Ao vivo</a>
      <a class="tab ${aba === 'encerrados' ? 'active' : ''}" href="#/spaces?aba=encerrados">Encerrados</a>
    </nav>
    ${list.length ? list.map(spaceCard).join('')
      : `<div class="empty"><h2>${aba === 'encerrados' ? 'Nenhum Space encerrado' : 'Nenhum Space ao vivo'}</h2>
         <p>${aba === 'encerrados' ? 'Spaces que já aconteceram aparecem aqui.' : 'Crie um Space e converse por áudio com quem chegar.'}</p>
         ${S.me && aba !== 'encerrados' ? '<p style="margin-top:18px"><a class="btn btn-primary" href="#/spaces/criar">Criar Space</a></p>' : ''}</div>`}
  </div>`;
}
export function createSpaceView() {
  return `<div class="col no-bar">${backBar('Criar Space')}
    <form id="space-form">
      <div class="field"><label for="space-title">Título</label>
        <input id="space-title" maxlength="120" placeholder="Sobre o que vocês vão falar?"></div>
      <div class="field"><label>Quem pode entrar</label>
        <div class="segmented" id="space-vis">
          <button type="button" class="active" data-vis="public">Público</button>
          <button type="button" data-vis="private">Privado</button>
        </div></div>
      <p class="legal">O Space começa ao vivo na hora, com seu microfone. Você pode encerrar quando quiser.</p>
      <div class="form-error" id="space-error"></div>
      <div class="page-pad" style="padding-top:0">
        <button class="btn btn-primary btn-block" type="submit">Começar Space</button></div>
    </form></div>`;
}
export function spaceView(id) {
  const sp = S.spaces.find(x => x.id === id);
  if (!sp) return `<div class="col">${backBar('Space')}<div class="empty"><h2>Space não encontrado</h2>
    <p>Ele pode ter sido encerrado e apagado.</p></div></div>`;
  const live = spaceLive(sp);
  const role = spaceRole(sp, S.me?.id);
  const canSpeak = ['host', 'cohost', 'speaker'].includes(role);
  const parts = sp.participants || [];
  const speakers = parts.filter(p => ['host', 'cohost', 'speaker'].includes(p.role) || (p.userId || p.id) === sp.hostId);
  const listeners = parts.filter(p => !speakers.includes(p));
  const hostInParts = speakers.some(p => (p.userId || p.id) === sp.hostId);
  const person = (p, r) => {
    const u = partUser(p);
    return `<div class="space-person"><a href="#/perfil/${esc(u.username)}">${avatar(u, 'avatar-lg')}</a>
      <div class="space-person-name">${esc(u.name)}${p.handRaised ? ' ✋' : ''}</div>
      <div class="muted small">${{ host: 'Anfitrião', cohost: 'Coanfitrião', speaker: 'Falando', listener: 'Ouvindo' }[r] || r}</div>
      ${role === 'host' && r === 'listener'
        ? `<button class="btn btn-outline btn-sm" data-action="space-promote" data-space="${esc(sp.id)}" data-user="${esc(u.id)}">Convidar a falar</button>` : ''}
      ${role === 'host' && r === 'speaker'
        ? `<button class="btn btn-outline btn-sm" data-action="space-demote" data-space="${esc(sp.id)}" data-user="${esc(u.id)}">Voltar a ouvinte</button>` : ''}
    </div>`;
  };
  const chat = sp.chatMessages || [];
  return `<div class="col has-reply-bar">${backBar('Space')}
    <div class="page-pad" style="padding-bottom:0">
      ${live ? '<span class="live-badge">AO VIVO</span>' : '<span class="muted small">Encerrado</span>'}
      <div class="big-title">${esc(sp.title || 'Space')}</div>
      <div class="muted">${fmt(parts.length)} participando</div>
    </div>
    <h2 class="section-title">Falando</h2>
    <div class="space-grid">
      ${hostInParts ? '' : person({ userId: sp.hostId }, 'host')}
      ${speakers.map(p => person(p, (p.userId || p.id) === sp.hostId ? 'host' : p.role)).join('')}
    </div>
    ${listeners.length ? `<h2 class="section-title">Ouvindo</h2><div class="space-grid">${listeners.map(p => person(p, 'listener')).join('')}</div>` : ''}
    <div class="page-pad space-controls">
      ${!S.me ? '<a class="btn btn-primary btn-block" href="#/entrar">Entrar para participar</a>'
        : !live ? '<p class="muted center">Este Space já encerrou.</p>'
        : !role ? `<button class="btn btn-primary btn-block" data-action="space-join" data-space="${esc(sp.id)}">Entrar como ouvinte</button>`
        : `<button class="btn ${canSpeak ? 'btn-primary' : 'btn-outline'}" id="space-mic" data-space="${esc(sp.id)}">
             ${icon(canSpeak ? 'mic' : 'micOff', 19)} ${canSpeak ? 'Microfone' : 'Só ouvindo'}</button>
           ${role === 'listener' ? `<button class="btn btn-outline" data-action="space-hand" data-space="${esc(sp.id)}">${icon('hand', 19)} Pedir palavra</button>` : ''}
           ${role === 'host'
             ? `<button class="btn btn-danger" data-action="space-end" data-space="${esc(sp.id)}">Encerrar</button>`
             : `<button class="btn btn-outline" data-action="space-leave" data-space="${esc(sp.id)}">Sair</button>`}`}
    </div>
    <h2 class="section-title">Chat do Space</h2>
    <div class="chat" id="space-chat">
      ${chat.length ? chat.map(m => `<div class="bubble ${(m.userId || m.authorId) === S.me?.id ? 'me' : ''}">
        <b>${esc(m.authorName || '')}</b><div>${esc(m.text || m.content || '')}</div></div>`).join('')
        : '<p class="muted" style="padding:0 16px">Sem mensagens no chat ainda.</p>'}
    </div>
    ${live && canSpeak ? `<form class="reply-bar" id="space-chat-form" data-space="${esc(sp.id)}">
        <input id="space-chat-input" placeholder="Mensagem no chat" autocomplete="off" maxlength="500">
        <button class="btn btn-primary btn-sm" type="submit" aria-label="Enviar">${icon('send', 16)}</button></form>`
      : live && role ? '<div class="join-bar muted center">Só quem está falando posta no chat.</div>' : ''}
  </div>`;
}

/* ---------------- Comunidades ---------------- */
const commMembers = (c) => c.memberIds || (Array.isArray(c.members)
  ? c.members.map(m => typeof m === 'string' ? m : (m.userId || m.id)) : []);
export function communitiesView() {
  return `<div class="col">${backBar('Comunidades', S.me
      ? '<a class="btn btn-primary btn-sm" href="#/comunidades/criar">Criar</a>' : '')}
    ${S.communities.length ? S.communities.map(c => `<a class="conv-row" href="#/comunidade/${esc(c.id)}">
      <span class="avatar-fallback">${esc((c.name || '?').charAt(0))}</span>
      <div class="grow"><b>${esc(c.name || 'Comunidade')}</b>
      <div class="last">${esc(c.description || '')}</div>
      <div class="muted small">${fmt(commMembers(c).length || c.membersCount || 0)} membros${c.isPrivate || c.visibility === 'private' ? ' · privada' : ''}</div></div></a>`).join('')
      : `<div class="empty"><h2>Sem comunidades ainda</h2><p>Crie a primeira e junte quem gosta do mesmo assunto.</p>
         ${S.me ? '<p style="margin-top:18px"><a class="btn btn-primary" href="#/comunidades/criar">Criar comunidade</a></p>' : ''}</div>`}
  </div>`;
}
export function createCommunityView() {
  return `<div class="col no-bar">${backBar('Criar comunidade')}
    <form id="community-form">
      <div class="field"><label for="comm-name">Nome</label><input id="comm-name" maxlength="80"></div>
      <div class="field"><label for="comm-desc">Descrição</label><textarea id="comm-desc" maxlength="280"></textarea></div>
      <div class="field"><label>Quem pode ver</label>
        <div class="segmented" id="comm-vis">
          <button type="button" class="active" data-vis="public">Pública</button>
          <button type="button" data-vis="private">Privada</button>
        </div></div>
      <div class="form-error" id="comm-error"></div>
      <div class="page-pad" style="padding-top:0"><button class="btn btn-primary btn-block" type="submit">Criar comunidade</button></div>
    </form></div>`;
}
export function communityView(id) {
  const c = S.communities.find(x => x.id === id);
  if (!c) return `<div class="col">${backBar('Comunidade')}<div class="empty"><h2>Comunidade não encontrada</h2></div></div>`;
  const members = commMembers(c);
  const mine = S.me && (members.includes(S.me.id) || c.ownerId === S.me.id);
  const posts = S.posts.filter(p => p.communityId === c.id && !p.replyToId);
  return `<div class="col">${backBar('Comunidade')}
    <div class="page-pad" style="padding-bottom:0">
      <div class="big-title">${esc(c.name || 'Comunidade')}</div>
      ${c.description ? `<p class="muted" style="margin:0">${esc(c.description)}</p>` : ''}
      <p class="muted">${fmt(members.length || c.membersCount || 0)} membros</p>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        ${S.me && !mine ? `<button class="btn btn-primary" data-action="community-join" data-community="${esc(c.id)}">Participar</button>` : ''}
        ${mine ? `<a class="btn btn-primary" href="#/postar?comunidade=${esc(c.id)}">Postar na comunidade</a>
          ${c.ownerId !== S.me.id ? `<button class="btn btn-outline" data-action="community-leave" data-community="${esc(c.id)}">Sair</button>` : ''}` : ''}
        ${!S.me ? '<a class="btn btn-primary" href="#/entrar">Entrar</a>' : ''}
      </div></div>
    <h2 class="section-title">Membros</h2>
    ${members.slice(0, 20).map(uid => { const u = userById(uid); return u ? userRow(u, followBtn(u)) : ''; }).join('') || '<p class="muted" style="padding:0 16px">Sem membros visíveis.</p>'}
    <h2 class="section-title">Posts</h2>
    ${posts.length ? posts.map(p => postHtml(p)).join('')
      : '<div class="empty"><h2>Sem posts ainda</h2><p>O primeiro post da comunidade aparece aqui.</p></div>'}
  </div>`;
}

/* ---------------- Ads: campanha em 4 passos ---------------- */
export function adsWizardView(params) {
  const step = Math.min(4, Math.max(1, Number(params.get('passo')) || 1));
  const draft = (() => { try { return JSON.parse(sessionStorage.getItem('scorp_ad_draft') || '{}'); } catch { return {}; } })();
  const credit = S.ads?.credit;
  const head = `<header class="topbar"><div class="topbar-row">
      <a class="icon-btn" href="#/empresas" aria-label="Fechar">${icon('x', 20)}</a>
      <span class="spacer"></span><span class="muted small">Campanha · Passo ${step} de 4</span><span class="spacer"></span>
      <span style="width:36px"></span></div>
    <div class="steps-bar">${[1, 2, 3, 4].map(i => `<span class="${i <= step ? 'done' : ''}"></span>`).join('')}</div></header>`;
  const objectives = [
    ['cliques', 'zap', 'Cliques no link', 'Levar pessoas para seu site ou perfil'],
    ['alcance', 'eye', 'Alcance', 'Mostrar sua marca para mais gente na Pesquisa'],
    ['seguidores', 'users', 'Seguidores', 'Ganhar seguidores na Scorp'],
  ];
  let body = '';
  if (step === 1) body = `<div class="page-pad"><div class="big-title">Qual é o objetivo?</div>
      <p class="muted">Escolha o que você quer com este anúncio.</p></div>
    <div class="page-pad" style="padding-top:0;display:flex;flex-direction:column;gap:12px">
      ${objectives.map(([id, ic, t, d]) => `<button class="objective ${(draft.objective || 'cliques') === id ? 'selected' : ''}" data-action="ad-objective" data-objective="${id}">
        <span class="objective-icon">${icon(ic, 20)}</span><span class="grow-left"><b>${t}</b><span class="sub-line">${d}</span></span>
        ${(draft.objective || 'cliques') === id ? icon('check', 19) : ''}</button>`).join('')}
    </div>
    <div class="field"><label for="adw-name">Nome da campanha</label>
      <input id="adw-name" maxlength="80" value="${esc(draft.name || '')}" placeholder="Ex.: Lançamento de janeiro"></div>
    <div class="page-pad"><button class="btn btn-primary btn-block" data-action="ad-step" data-step="2">Próximo</button></div>`;
  else if (step === 2) body = `<div class="page-pad"><div class="big-title">Seu anúncio</div>
      <p class="muted">Ele aparece na Pesquisa, abaixo das abas, com o selo amarelo.</p></div>
    <div class="field"><label for="adw-title">Título</label><input id="adw-title" maxlength="80" value="${esc(draft.title || '')}"></div>
    <div class="field"><label for="adw-text">Texto</label><textarea id="adw-text" maxlength="280">${esc(draft.text || '')}</textarea></div>
    <div class="field"><label for="adw-advertiser">Anunciante</label><input id="adw-advertiser" maxlength="60" value="${esc(draft.advertiser || S.me?.name || '')}"></div>
    <div class="field"><label for="adw-url">Link de destino (https)</label><input id="adw-url" type="url" value="${esc(draft.url || '')}" placeholder="https://…"></div>
    <div class="field"><label for="adw-image">Imagem (link https ou enviar)</label>
      <input id="adw-image" type="url" value="${esc(draft.imageUrl || '')}" placeholder="https://…">
      <input type="file" id="adw-file" accept="image/*" style="margin-top:10px;border:0;padding:0"></div>
    <div class="page-pad" style="display:flex;gap:10px">
      <button class="btn btn-outline" data-action="ad-step" data-step="1">Voltar</button>
      <button class="btn btn-primary" style="flex:1" data-action="ad-step" data-step="3">Próximo</button></div>`;
  else if (step === 3) body = `<div class="page-pad"><div class="big-title">Orçamento e público</div>
      <p class="muted">${credit?.infinite ? 'Sua conta tem crédito ilimitado de anúncio.' : credit ? `Você tem ${credit.balance} crédito(s). Cada anúncio publicado usa 1 crédito.` : 'Carregando seu crédito…'}</p></div>
    <div class="card" style="margin-top:0"><b>Público</b>
      <p class="muted" style="margin:6px 0 0">Todo mundo que abrir a Pesquisa da Scorp. Segmentação por interesse ainda não está aberta — sem promessa falsa.</p></div>
    <div class="card"><b>Onde aparece</b>
      <p class="muted" style="margin:6px 0 0">Pesquisa, abaixo das abas Explorar/Assuntos, acima dos assuntos do momento.</p></div>
    <div class="page-pad" style="display:flex;gap:10px">
      <button class="btn btn-outline" data-action="ad-step" data-step="2">Voltar</button>
      <button class="btn btn-primary" style="flex:1" data-action="ad-step" data-step="4">Próximo</button></div>`;
  else body = `<div class="page-pad"><div class="big-title">Confira e publique</div>
      <p class="muted">É assim que seu anúncio aparece na Pesquisa.</p></div>
    ${adHtml({ title: draft.title || 'Título do anúncio', text: draft.text || '', advertiser: draft.advertiser || '',
      url: draft.url || '', imageUrl: draft.imageUrl || 'https://scorp-teste.pages.dev/assets/ads-clash-royale.jpg',
      label: 'Anúncio', cta: 'Saiba mais' })}
    <div class="form-error" id="adw-error"></div>
    <div class="page-pad" style="display:flex;gap:10px">
      <button class="btn btn-outline" data-action="ad-step" data-step="3">Voltar</button>
      <button class="btn btn-primary" style="flex:1" id="adw-publish">Publicar anúncio</button></div>
    <p class="legal">Publicar usa 1 crédito (conta com crédito ilimitado não desconta). Você pode excluir o anúncio quando quiser em Empresas.</p>`;
  return `<div class="col no-bar">${head}${body}</div>`;
}
