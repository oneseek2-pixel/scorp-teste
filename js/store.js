// Estado único em memória. Sem cache de posts/usuários em disco:
// reload busca /api/state de novo (zero fantasma de época antiga).
import { api, getToken, setToken } from './api.js';

export const S = {
  ready: false, error: '', me: null,
  users: [], posts: [], notifications: [], conversations: [],
  followEdges: {}, followingIds: [], trends: [], updatedAt: '',
  ads: null, // {ads, credit, mine}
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
