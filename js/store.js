// Estado único em memória. Sem cache de posts/usuários em disco:
// reload busca /api/state de novo (zero fantasma de época antiga).
import { api, getToken, setToken } from './api.js?v=20261230responsivo';

export const S = {
  ready: false, error: '', me: null,
  users: [], posts: [], notifications: [], conversations: [],
  spaces: [], communities: [], mutedUserIds: [], blockedUserIds: [],
  closeFriendIds: [], userPreferences: {}, rooms: null, roomCache: {},
  followEdges: {}, followingIds: [], trends: [], updatedAt: '',
  ads: null, newPosts: 0, newPostAuthors: [], // {ads, credit, mine}
  feedTab: localStorage.getItem('scorp_clean_feedtab') || 'para-voce',
  theme: localStorage.getItem('scorp_clean_theme') || 'preto',
};
export const userById = (id) => S.users.find(u => u.id === id) || null;
export const userByHandle = (h) =>
  S.users.find(u => (u.username || '').toLowerCase() === String(h || '').replace(/^@/, '').toLowerCase()) || null;
export const postById = (id) => S.posts.find(p => p.id === id) || null;
export const isFollowing = (id) => !!(S.me && (S.followEdges[S.me.id] || []).includes(id));
export const followersOf = (id) =>
  Object.entries(S.followEdges).filter(([, v]) => Array.isArray(v) && v.includes(id)).length;
export const followingOf = (id) => (S.followEdges[id] || []).length;

export function applyTheme() {
  document.documentElement.dataset.theme = S.theme === 'branco' ? 'branco' : 'preto';
}
export function setTheme(t) {
  S.theme = t === 'branco' ? 'branco' : 'preto';
  localStorage.setItem('scorp_clean_theme', S.theme);
  applyTheme();
}

export async function loadState() {
  const { data, headers } = await api('/api/state');
  S.users = Array.isArray(data.users) ? data.users : [];
  S.posts = (Array.isArray(data.posts) ? data.posts : [])
    .slice().sort((a, b) => Date.parse(b.createdAt || 0) - Date.parse(a.createdAt || 0));
  S.notifications = Array.isArray(data.notifications) ? data.notifications : [];
  S.conversations = Array.isArray(data.conversations) ? data.conversations : [];
  S.followEdges = data.followEdges || {};
  S.followingIds = data.followingIds || [];
  S.trends = Array.isArray(data.trends) ? data.trends : [];
  S.spaces = Array.isArray(data.spaces) ? data.spaces : [];
  S.communities = Array.isArray(data.communities) ? data.communities : [];
  S.mutedUserIds = data.mutedUserIds || [];
  S.blockedUserIds = data.blockedUserIds || [];
  S.closeFriendIds = data.closeFriendIds || [];
  S.userPreferences = data.userPreferences || {};
  S.updatedAt = headers.get('x-state-updated-at') || '';
  S.ready = true; S.error = '';
  if (data.currentUserId) {
    const meInState = userById(data.currentUserId);
    if (meInState && !S.me) S.me = meInState;
  }
}
export async function loadMe() {
  if (!getToken()) { S.me = null; return; }
  try {
    const { data } = await api('/api/auth/me');
    if (data.authenticated && data.user) S.me = data.user;
    else { S.me = null; setToken(''); }
  } catch { /* mantém sessão local; state decide */ }
}
export async function loadAds() {
  const { data } = await api('/api/ads?placement=search');
  S.ads = data;
  return data;
}
export async function refresh() { await loadMe(); await loadState(); }

export async function loadRooms() {
  const { data } = await api('/api/rooms');
  S.rooms = Array.isArray(data.rooms) ? data.rooms : [];
  return S.rooms;
}
export const spaceLive = (sp) => !!sp && (sp.status === 'live' || (sp.status === undefined && !sp.endedAt));
export const spaceEnded = (sp) => !!sp && (sp.status === 'ended' || !!sp.endedAt);
// Listas (frames: drawer/menu do perfil/vídeo): ficam neste aparelho,
// como as pastas de salvos — o servidor ainda não tem endpoint de listas.
export const lists = () => {
  try { const v = JSON.parse(localStorage.getItem('scorp_clean_lists') || '[]');
    return Array.isArray(v) ? v : []; } catch { return []; }
};
export const saveLists = (v) => localStorage.setItem('scorp_clean_lists', JSON.stringify(v));
export const listById = (id) => lists().find(l => l.id === id) || null;
// "Esse post não me interessa" (config do vídeo): oculta neste aparelho.
export const hiddenPostIds = () => {
  try { const v = JSON.parse(localStorage.getItem('scorp_clean_hidden_posts') || '[]');
    return Array.isArray(v) ? v : []; } catch { return []; }
};
export const setHiddenPost = (id, on) => {
  const cur = new Set(hiddenPostIds());
  if (on) cur.add(id); else cur.delete(id);
  localStorage.setItem('scorp_clean_hidden_posts', JSON.stringify([...cur].slice(-500)));
};
export function spaceRole(sp, uid) {
  if (!sp || !uid) return null;
  if (sp.hostId === uid) return 'host';
  const p = (sp.participants || []).find(x => x && (x.userId === uid || x.id === uid));
  if (p && ['host','cohost','speaker','listener'].includes(p.role)) return p.role;
  if ((sp.speakerIds || []).includes(uid)) return 'speaker';
  if ((sp.cohostIds || []).includes(uid)) return 'cohost';
  if (p || (sp.listenerIds || []).includes(uid)) return 'listener';
  return null;
}
