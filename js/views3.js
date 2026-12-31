// Bate-papo (grupos/canais), Space, Comunidades, Ads 4 passos.
// Tudo contra endpoints reais do Worker; nada simulado.
import { icon, seal } from './icons.js?v=20261231buscacarrossel';
import { mediaUrl } from './api.js?v=20261231buscacarrossel';
import { S, userById, postById, spaceLive, spaceEnded, spaceRole } from './store.js?v=20261231buscacarrossel';
import { esc, fmt, timeAgo, avatar, nameHtml, postHtml, userRow, richText, voiceHtml, chatThemeStyle, chatThemeName, sealKind, mediaHtml, postDisplayText, chatMediaHtml, msgPreview, chatDayPill } from './ui.js?v=20261231buscacarrossel';
import { backBar, followBtn, adHtml } from './views.js?v=20261231buscacarrossel';
import { videoPlayerHtml, audioPlayerHtml } from './player.js?v=20261231buscacarrossel';
import { chatSkeleton } from './skeleton.js?v=20261231buscacarrossel';

export const memberLabel = (n) => `${fmt(n || 0)} ${Number(n) === 1 ? 'membro' : 'membros'}`;
export const roomAvatar = (r, cls = '') => {
  if (r.verified === 'gold') cls = (cls + ' avatar-gold').trim();
  return mediaUrl(r.photoUrl)
    ? `<img class="avatar ${cls}" src="${esc(mediaUrl(r.photoUrl))}" alt="">`
    : `<span class="avatar-fallback ${cls}">${esc((r.name || '?').charAt(0))}</span>`;
};
export const roomSeal = (r) => r.verified === 'gold' ? seal('gold', 18, 'Empresa verificada')
  : r.verified === 'white' ? seal('white', 18, 'Político verificado')
  : r.verified ? seal('blue', 18, 'Premium verificado') : '';

export function roomRow(r) {
  const when = timeAgo(r.lastMessage?.at || r.lastMessage?.createdAt || r.updatedAt);
  const kindLabel = r.kind === 'channel' ? 'Canal' : 'Grupo';
  return `<div class="conv-row" data-name="${esc((r.name + ' ' + (r.handle || '')).toLowerCase())}">
    <a class="conv-main" href="#/sala/${esc(r.id)}">${roomAvatar(r)}
    <div class="grow"><div class="conv-top"><span class="conv-name">${esc(r.name)}${roomSeal(r)}</span>
      <span class="conv-when num">${when === 'agora' ? 'Agora' : when}</span></div>
    <div class="last" data-typing-slot="${esc(r.id)}">${esc(msgPreview(r.lastMessage) || r.description || `${kindLabel} · ${memberLabel(r.memberCount)}`)}</div></div>
    ${r.joined ? '' : '<span class="muted small">Ver</span>'}</a>
    <button type="button" class="conv-dots" data-action="room-more" data-room="${esc(r.id)}"
      aria-label="Mais opções" aria-haspopup="menu">${icon('dots', 20)}</button></div>`;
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
  inner += chatMediaHtml(m);
  if (m.attachment) inner += m.kind === 'video'
    ? videoPlayerHtml(mediaUrl(m.attachment.url))
    : m.kind === 'audio'
      ? voiceHtml(mediaUrl(m.attachment.url), m.attachment.durationSec)
      : `<a class="attach" href="${esc(mediaUrl(m.attachment.url))}" target="_blank" rel="noopener">${icon('article', 18)} ${esc(m.attachment.name || 'arquivo')}</a>`;
  if (m.poll) {
    const total = Math.max(1, m.poll.totalVotes || 0);
    inner += `<div class="poll-msg"><b>${esc(m.poll.question)}</b>${m.poll.options.map(o =>
      `<button class="poll-opt-row ${m.poll.myVotes?.includes(o.id) ? 'mine' : ''}" data-action="room-vote" data-room="${esc(room.id)}" data-msg="${esc(m.id)}" data-opt="${esc(o.id)}">
        <span>${esc(o.text)}</span><span>${m.poll.totalVotes ? Math.round(o.votes / total * 100) + '%' : ''}</span></button>`).join('')}
      <div class="muted small">${fmt(m.poll.totalVotes || 0)} votos${m.poll.closed ? ' · encerrada' : ''}</div></div>`;
  }
  if (m.text) inner += `<div>${richText(m.text)}</div>`;
  // Vídeo: foto 28 à esquerda, nome de quem mandou miúdo ACIMA da
  // bolha de vidro (fora dela), bolha bem redonda translúcida.
  return `<div class="room-msg ${mine ? 'me' : ''}" data-msg="${esc(m.id)}">
    ${mine ? '' : `<a href="#/perfil/${esc(m.authorHandle || '')}">${avatar({ name: m.authorName, username: m.authorHandle, avatar: m.authorAvatar })}</a>`}
    <div class="dm-stack">
      ${mine ? '' : `<div class="room-author">${esc(m.authorNickname || m.authorName || '')}
        ${m.authorRole && m.authorRole !== 'member' ? `<span class="role-tag">${{ owner: 'dono', admin: 'admin', moderator: 'moderador' }[m.authorRole] || ''}</span>` : ''}</div>`}
    <div class="bubble ${mine ? 'me' : ''}">
      ${inner}
      ${reactions ? `<div class="react-row">${reactions}</div>` : ''}
    </div></div>
    <button type="button" class="msg-dots" data-action="room-msg-menu" data-room="${esc(room.id)}" data-msg="${esc(m.id)}" data-name="${esc(m.authorName || '')}" aria-label="Mais opções da mensagem" aria-haspopup="menu">${icon('dots', 18)}</button>
    </div>`;
}

export function roomView(id) {
  const d = S.roomCache[id];
  if (!S.me) return `<div class="col">${backBar('Bate-papo')}<div class="empty"><h2>Entre para conversar</h2>
    <p style="margin-top:18px"><a class="btn btn-primary" href="#/entrar">Entrar</a></p></div></div>`;
  if (!d) return `<div class="col">${backBar('Bate-papo')}${chatSkeleton()}</div>`;
  if (d.error) return `<div class="col">${backBar('Bate-papo')}<div class="empty"><h2>Não encontrado</h2><p>${esc(d.error)}</p></div></div>`;
  const r = d.room;
  const canPost = r.joined && (r.kind === 'group' || ['owner', 'admin'].includes(r.role));
  const bgStyle = chatThemeStyle(r.theme);
  // Mesmo topo do vídeo (grupo): voltar em círculo de vidro, foto+
  // nome no centro em pílula de vidro (toque = detalhes/membros),
  // fixada em pílula de vidro flutuante, fundo atrás de tudo.
  return `<div class="col has-reply-bar dm-col${bgStyle ? ' has-bg' : ''}"${bgStyle ? ` style="${esc(bgStyle)}"` : ''}>
    <header class="dm-top">
      <button type="button" class="dm-back" data-action="back" aria-label="Voltar">${icon('chevR', 22)}</button>
      <button type="button" class="dm-who" data-action="room-info" data-room="${esc(r.id)}"
        aria-label="Detalhes de ${esc(r.name)}">
        ${roomAvatar(r)}<span class="dm-who-name">${esc(r.name)}${roomSeal(r)}</span></button>
      <button type="button" class="dm-dots" data-action="room-more" data-room="${esc(r.id)}"
        aria-label="Mais opções" aria-haspopup="menu">${icon('dots', 20)}</button>
    </header>
    ${(() => { const pins = r.pinnedMessages?.length ? r.pinnedMessages
        : r.pinnedMessage ? [r.pinnedMessage] : [];
      if (!pins.length) return '';
      const last = pins[pins.length - 1];
      return `<div class="pinned">
        <button type="button" class="grow-left" data-action="room-pinned-list" data-room="${esc(r.id)}">
          <b>Mensagem fixada${pins.length > 1 ? ` n.º ${pins.length}` : ''}</b>
          <span class="sub-line">${esc(last.authorName || '')}: ${esc(last.text || msgPreview(last))}</span></button>
        <button class="icon-btn" data-action="room-pinned-list" data-room="${esc(r.id)}" aria-label="Ver mensagens fixadas">${icon('list', 20)}</button></div>`; })()}
    <div class="chat room-chat" id="room-chat">
      ${d.messages?.length ? d.messages.map((m, i) =>
          chatDayPill(d.messages[i - 1]?.at, m.at) + roomMsgHtml(m, r)).join('')
        : `<div class="empty"><h2>${esc(r.name)}</h2><p>${esc(r.description || 'Sem mensagens ainda.')}</p></div>`}
    </div>
    ${!r.joined
      ? `<div class="join-bar"><button class="btn btn-primary btn-block" data-action="room-join" data-room="${esc(r.id)}">
          Entrar ${r.kind === 'channel' ? 'no canal' : 'no grupo'}</button></div>`
      : canPost
        ? `<form class="reply-bar chat-composer" id="room-form-msg" data-room="${esc(r.id)}" data-title="${esc(r.name)}">
            <div id="room-reply-chip" hidden></div>
            <button type="button" class="icon-btn composer-plus" data-action="composer-plus" data-kind="room"
              aria-label="Reunião, emoji, GIF ou carregar arquivo" aria-haspopup="menu" aria-expanded="false">${icon('plus', 22)}</button>
            <input type="file" id="room-file" accept="image/*,video/*,audio/*" hidden>
            <button type="button" id="room-poll-btn" hidden aria-hidden="true" tabindex="-1"></button>
            <div class="chat-pill">
              <input id="room-input" placeholder="Mensagem" autocomplete="off" maxlength="2000">
              <button type="button" class="icon-btn chat-mic" data-action="voice-record" data-room="${esc(r.id)}" aria-label="Gravar mensagem de voz">${icon('mic', 20)}</button>
              <button class="chat-send" type="submit" aria-label="Enviar">${icon('arrowUp', 19)}</button>
            </div>
          </form>`
        : `<div class="join-bar muted center">Só o dono e admins publicam neste canal. Você pode reagir às mensagens.</div>`}
  </div>`;
}

export function roomInfoHtml(d) {
  const r = d.room;
  const roleLabel = { owner: 'Admin', admin: 'Admin', moderator: 'Moderador', member: '' };
  const members = d.members || [];
  const msgs = d.messages || [];
  const mediaCount = msgs.filter(m => m.imageUrl ||
    ['image', 'video'].includes(m.kind)).length;
  const linkCount = msgs.filter(m => /https?:\/\//.test(m.text || '')).length;
  const docCount = msgs.filter(m => m.kind === 'file').length;
  const disappearLabel = { 0: 'Desativado', 3600: '1 hora',
    86400: '1 dia', 604800: '7 dias' }[r.disappearingSec || 0] || 'Desativado';
  const canAdmin = ['owner', 'admin'].includes(r.role);
  const circle = (action, ic, label, extra = '') =>
    `<button type="button" class="info-circle" data-action="${action}" data-room="${esc(r.id)}" ${extra}>
      <span>${icon(ic, 21)}</span>${label}</button>`;
  const row = (ic, label, value, action, extra = '') =>
    `<button type="button" class="sheet-item" data-action="${action}" data-room="${esc(r.id)}" ${extra}>
      ${icon(ic, 20)} <span class="grow">${label}</span>
      ${value ? `<span class="muted">${esc(value)}</span>` : ''}${icon('chevR', 16)}</button>`;
  return `<div class="room-info-head">${roomAvatar(r, 'avatar-lg')}
    <h2>${esc(r.name)}${roomSeal(r)}</h2>
    <div class="muted"><span class="num">${memberLabel(r.memberCount)}</span> · ${r.kind === 'channel' ? 'Canal' : 'Grupo'} ${r.visibility === 'private' ? 'privado' : 'público'}${r.handle ? ' · @' + esc(r.handle) : ''}</div>
    ${r.description ? `<p>${esc(r.description)}</p>` : ''}</div>
    <div class="info-circles">
      ${circle('room-add-member-open', 'userPlus', 'Adicionar')}
      ${circle('room-archive', 'archive', 'Arquivo', 'data-tab="midia"')}
      ${circle('room-search-open', 'search', 'Buscar')}
      ${circle('room-more', 'dots', 'Mais')}
    </div>
    ${row('image', 'Mídia', mediaCount ? fmt(mediaCount) : '', 'room-archive', 'data-tab="midia"')}
    ${row('link', 'Links', linkCount ? fmt(linkCount) : '', 'room-archive', 'data-tab="links"')}
    ${row('doc', 'Documentos', docCount ? fmt(docCount) : '', 'room-archive', 'data-tab="docs"')}
    ${row('clock', 'Mensagens que desaparecem', disappearLabel, 'room-disappearing')}
    <div class="sheet-item" role="presentation">${icon('shield', 20)}
      <span class="grow">Bloquear capturas de tela<span class="sub">Na web não dá para bloquear print de verdade — por isso não oferecemos isso aqui.</span></span></div>
    <div class="sheet-item" role="presentation">${icon('bellOff', 20)}
      <span class="grow">Silenciar notificações</span>
      <button type="button" class="toggle ${r.mutedByMe ? 'on' : ''}" data-action="room-mute-toggle" data-room="${esc(r.id)}" aria-label="Silenciar notificações"></button></div>
    ${row('palette', 'Tema', chatThemeName(r.theme ? 'preset:' + r.theme : ''), 'room-theme-open')}
    <div class="sheet-item" role="presentation">${icon('link', 20)}
      <span class="grow">Link de convite do grupo</span>
      <span class="muted">${r.inviteEnabled ? 'Ativado' : 'Desativado'}</span>
      ${r.ownerId === S.me?.id
        ? `<button type="button" class="toggle ${r.inviteEnabled ? 'on' : ''}" data-action="room-invite-toggle" data-room="${esc(r.id)}" aria-label="Link de convite"></button>` : ''}
    </div>
    ${r.inviteEnabled && r.ownerId === S.me?.id
      ? `<button class="sheet-item" data-action="room-invite" data-room="${esc(r.id)}">${icon('link', 20)} Copiar link de convite</button>` : ''}
    <div class="info-members-head"><h3 class="sheet-sub">Membros</h3>
      ${members.length ? `<button type="button" class="sort-btn" data-action="room-members-all" data-room="${esc(r.id)}">Ver todos</button>` : ''}</div>
    <button class="sheet-item" data-action="room-add-member-open" data-room="${esc(r.id)}">
      ${icon('userPlus', 20)} Adicionar membro</button>
    ${members.slice(0, 8).map(m => `<div class="user-row">
      ${avatar({ name: m.name, username: m.handle, avatar: m.avatarUrl })}
      <div class="grow"><b>${esc(m.nickname || m.name || '')}</b>
      <div class="muted">@${esc(m.handle || '')}${m.nickname ? ' · ' + esc(m.name) : ''}</div></div>
      ${roleLabel[m.role] ? `<span class="role-tag">${roleLabel[m.role]}</span>` : ''}
      <button type="button" class="icon-btn" data-action="room-member-menu"
        data-room="${esc(r.id)}" data-user="${esc(m.id)}" data-handle="${esc(m.handle || '')}"
        data-name="${esc(m.name || '')}" data-role="${esc(m.role)}"
        data-nickname="${esc(m.nickname || '')}" aria-label="Opções do membro">${icon('dots', 18)}</button>
      </div>`).join('') || '<p class="muted" style="padding:0 16px">Entre para ver os membros.</p>'}
    ${r.joined && r.ownerId !== S.me?.id
      ? `<button class="sheet-item danger" data-action="room-leave" data-room="${esc(r.id)}">${icon('logout', 20)} Sair ${r.kind === 'channel' ? 'do canal' : 'do grupo'}</button>` : ''}
    ${r.ownerId === S.me?.id
      ? `<button class="sheet-item danger" data-action="room-delete" data-room="${esc(r.id)}">${icon('trash', 20)} Apagar ${r.kind === 'channel' ? 'canal' : 'grupo'}</button>` : ''}`;
}

/* ---------------- Space ---------------- */
const partUser = (p) => userById(p.userId || p.id) ||
  { id: p.userId || p.id, name: p.name || p.authorName || 'Scorp', username: p.username || p.handle || p.authorHandle || 's', avatar: p.avatar };
export const spaceCount = (sp) =>
  (sp.participants || []).length + (sp.anonymousCount || 0);
export function spaceCard(sp) {
  const host = userById(sp.hostId);
  const live = spaceLive(sp);
  const others = Math.max(0, spaceCount(sp) - 1);
  return `<button type="button" class="space-post-card space-post-card--list"
      data-action="space-preview" data-space="${esc(sp.id)}">
    <span class="space-post-live">${icon('radio', 15)} ${live
      ? `Ao vivo · <span class="num">${fmt(spaceCount(sp))}</span> ouvindo`
      : spaceEnded(sp) ? 'Space encerrado' : 'Space agendado'}</span>
    <span class="space-post-title">${esc(sp.title || sp.name || 'Space')}</span>
    <span class="space-post-foot">
      ${host ? `${avatar(host, 'avatar-20')}<span class="space-post-host"><b>${esc(host.name)}</b> <span class="muted">Host</span></span>` : ''}
      ${others ? `<span class="muted">e <span class="num">${fmt(others)}</span> outro${others > 1 ? 's' : ''}</span>` : ''}
      <span class="space-post-cta">${live ? 'Ouça ao vivo' : 'Ver Space'}</span>
    </span></button>`;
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
      <div class="field"><label for="space-rules">Regras do Space (opcional)</label>
        <textarea id="space-rules" maxlength="500" placeholder="Ex.: um fala de cada vez, sem xingar ninguém."></textarea></div>
      <div class="field"><label>Quem pode entrar</label>
        <div class="segmented" id="space-vis">
          <button type="button" class="active" data-vis="public">Público</button>
          <button type="button" data-vis="private">Privado</button>
        </div></div>
      <p class="legal">O Space começa ao vivo na hora, com seu microfone. Até 10 oradores além de você. Você pode encerrar quando quiser.</p>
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
  const mePart = parts.find(p => (p.userId || p.id) === S.me?.id);
  const anonymous = !!mePart?.anonymous;
  const roleOf = (p) => (p.userId || p.id) === sp.hostId ? 'host' : (p.role || 'listener');
  const visible = parts.filter(p => !p.anonymous || (p.userId || p.id) === S.me?.id);
  const speakers = visible.filter(p => ['host', 'cohost', 'speaker'].includes(roleOf(p)));
  const listeners = visible.filter(p => !speakers.includes(p));
  const hostInParts = speakers.some(p => (p.userId || p.id) === sp.hostId);
  const gridPeople = [
    ...(hostInParts ? [] : [{ userId: sp.hostId, role: 'host' }]),
    ...speakers, ...listeners.slice(0, Math.max(0, 12 - speakers.length - (hostInParts ? 0 : 1))),
  ];
  const hiddenCount = Math.max(0, spaceCount(sp) - gridPeople.length);
  const person = (p) => {
    const u = partUser(p);
    const r = roleOf(p);
    const speaking = ['host', 'cohost', 'speaker'].includes(r);
    return `<div class="space-person">
      <a href="#/perfil/${esc(u.username)}" class="space-person-av">${avatar(u, 'avatar-space')}
        <span class="space-mic-badge">${icon(speaking && !p.muted ? 'mic' : 'micOff', 12)}</span></a>
      <div class="space-person-name">${esc(u.name)}${sealKind(u) ? seal(sealKind(u), 14) : ''}${p.handRaised ? ' ✋' : ''}</div>
      <div class="muted small">${{ host: 'Host', cohost: 'Coanfitrião', speaker: 'Orador', listener: 'Ouvinte' }[r] || r}${p.anonymous ? ' · anônimo' : ''}</div>
      ${role === 'host' && r === 'listener'
        ? `<button class="btn btn-outline btn-sm" data-action="space-promote" data-space="${esc(sp.id)}" data-user="${esc(u.id)}">Convidar a falar</button>` : ''}
      ${role === 'host' && r === 'speaker'
        ? `<button class="btn btn-outline btn-sm" data-action="space-demote" data-space="${esc(sp.id)}" data-user="${esc(u.id)}">Voltar a ouvinte</button>` : ''}
    </div>`;
  };
  const chat = sp.chatMessages || [];
  const shared = (sp.sharedPosts || []).map(x => {
    const post = postById(x.postId);
    if (!post) return '';
    const author = userById(post.authorId);
    const sharer = userById(x.userId);
    const media = (post.media || []).find(m => m && mediaUrl(m.url));
    return `<a class="space-shared-card" href="#/post/${esc(post.id)}">
      <span class="muted small">Compartilhado por ${esc(sharer?.name || 'alguém')}</span>
      <span class="space-shared-head">${author ? avatar(author, 'avatar-20') : ''}
        <b>${esc(author?.name || 'Scorp')}</b> <span class="muted">@${esc(author?.username || '')}</span></span>
      ${postDisplayText(post) ? `<span class="space-shared-text">${esc(postDisplayText(post).slice(0, 140))}</span>` : ''}
      ${media ? (media.type === 'video'
        ? `<span class="space-shared-media"><video src="${esc(mediaUrl(media.url))}" muted playsinline preload="none"></video><span class="thumb-play">${icon('playFill', 14)}</span></span>`
        : `<img class="space-shared-media" src="${esc(mediaUrl(media.url))}" alt="" loading="lazy">`) : ''}
    </a>`;
  }).join('');
  const reactions = sp.reactions || [];
  const myReaction = reactions.some(x => x.userId === S.me?.id);
  const captionsOn = localStorage.getItem('scorp_clean_space_captions') === '1';
  const lastCaption = captionsOn ? (sp.captions || []).slice(-1)[0] : null;
  return `<div class="col space-full">
    <header class="topbar"><div class="topbar-row">
      <button class="icon-btn" data-action="space-minimize" data-space="${esc(sp.id)}" aria-label="Descer e usar o site ouvindo a Sala">${icon('chevD', 24)}</button>
      <button class="icon-btn" data-action="space-share" data-space="${esc(sp.id)}" aria-label="Compartilhar Space">${icon('share', 20)}</button>
      <button class="icon-btn" data-action="space-menu" data-space="${esc(sp.id)}" aria-label="Mais opções do Space">${icon('dots', 20)}</button>
      <span class="spacer"></span>
      ${live && role
        ? role === 'host'
          ? `<button type="button" class="space-exit" data-action="space-end" data-space="${esc(sp.id)}">Encerrar</button>`
          : `<button type="button" class="space-exit" data-action="space-leave" data-space="${esc(sp.id)}">Sair</button>`
        : `<a class="space-exit" href="#/spaces">Sair</a>`}
    </div></header>
    <div class="space-head">
      <div class="space-live-small">${live
        ? `AO VIVO · <span class="num">${fmt(spaceCount(sp))}</span> ouvindo`
        : 'ENCERRADO'}</div>
      <h1 class="space-big-title">${esc(sp.title || 'Space')}</h1>
    </div>
    <div class="space-grid4">${gridPeople.map(person).join('')}</div>
    ${hiddenCount ? `<button type="button" class="space-more" data-action="space-listeners" data-space="${esc(sp.id)}">
      mais <span class="num">${fmt(hiddenCount)}</span> ouvinte${hiddenCount > 1 ? 's' : ''} ${icon('chevR', 16)}</button>` : ''}
    ${shared ? `<h2 class="section-title">Posts compartilhados</h2>
      <div class="space-shared-row">${shared}</div>` : ''}
    ${lastCaption ? `<div class="space-caption">${avatar({ name: lastCaption.authorName, username: lastCaption.authorHandle }, 'avatar-20')}
      <b>${esc(lastCaption.authorName || '')}</b><span>${esc(lastCaption.text || '')}</span></div>` : ''}
    ${anonymous && live ? '<div class="anon-strip">Você está ouvindo anonimamente</div>' : ''}
    ${!live ? '<p class="muted center" style="padding:18px">Este Space já encerrou.</p>'
      : !S.me ? `<div class="page-pad"><a class="btn btn-primary btn-block" href="#/entrar">Entrar para ouvir</a></div>`
      : !role ? `<div class="page-pad space-join-actions">
          <button class="btn btn-primary btn-block" data-action="space-join" data-space="${esc(sp.id)}">Comece a ouvir</button>
          <button type="button" class="space-anon-link" data-action="space-join-anon" data-space="${esc(sp.id)}">Ouvir anonimamente</button>
        </div>`
      : `<div class="space-bottom">
          <button type="button" class="space-bottom-btn" id="space-mic" data-space="${esc(sp.id)}"
            data-action="${canSpeak ? '' : 'space-hand'}" aria-label="${canSpeak ? 'Microfone' : 'Solicitar a palavra'}">
            <span class="space-bottom-circle">${icon(canSpeak ? 'mic' : 'micOff', 22)}</span>
            <span>${canSpeak ? 'Microfone' : mePart?.handRaised ? 'Solicitado' : 'Solicitação'}</span></button>
          <button type="button" class="space-bottom-btn" data-action="space-invite-open" data-space="${esc(sp.id)}" aria-label="Convidar pessoas">
            <span class="space-bottom-circle">${icon('userPlus', 22)}</span><span>Convidar</span></button>
          <button type="button" class="space-bottom-btn" data-action="space-share-post-open" data-space="${esc(sp.id)}" aria-label="Compartilhar post no Space">
            <span class="space-bottom-circle">${icon('share', 22)}</span><span>Post</span></button>
          <button type="button" class="space-bottom-btn ${myReaction ? 'reacted' : ''}" data-action="space-react" data-space="${esc(sp.id)}" aria-label="Reagir com coração">
            <span class="space-bottom-circle">${icon('heart', 22)}</span>
            <span>${reactions.length ? `<span class="num">${fmt(reactions.length)}</span>` : 'Reagir'}</span></button>
          <button type="button" class="space-chat-pill" data-action="space-chat-open" data-space="${esc(sp.id)}" aria-label="Posts e chat da Sala">
            ${icon('comment', 19)}<span class="num">${fmt(chat.length + (sp.sharedPosts || []).length)}</span></button>
        </div>`}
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
      <div class="muted small">${memberLabel(commMembers(c).length || c.membersCount || 0)}${c.isPrivate || c.visibility === 'private' ? ' · privada' : ''}</div></div></a>`).join('')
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
      <p class="muted">${memberLabel(members.length || c.membersCount || 0)}</p>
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
