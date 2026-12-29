// Cliente do servidor existente (Worker). Nenhum endpoint inventado:
// rotas conferidas em ~/workspace/scorp-test-api/worker/src/index.js
// Override só em localhost (prova local com proxy); fora daqui, sempre o Worker.
export const API = (() => {
  try {
    if (['localhost', '127.0.0.1'].includes(location.hostname)) {
      const o = localStorage.getItem('scorp_clean_api') || '';
      if (/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(o)) return o;
    }
  } catch {}
  return 'https://scorp-teste-api.oneseek2.workers.dev';
})();
let token = localStorage.getItem('scorp_clean_token') || '';
export const getToken = () => token;
export function setToken(t) {
  token = t || '';
  if (token) localStorage.setItem('scorp_clean_token', token);
  else localStorage.removeItem('scorp_clean_token');
}
export async function api(path, { method = 'GET', body, raw, headers = {} } = {}) {
  const h = { ...headers };
  if (token) h.Authorization = 'Bearer ' + token;
  let payload = raw;
  if (body !== undefined) { h['Content-Type'] = 'application/json'; payload = JSON.stringify(body); }
  const res = await fetch(API + path, { method, headers: h, body: payload });
  const text = await res.text();
  let data = {};
  try { data = text ? JSON.parse(text) : {}; } catch { data = {}; }
  if (!res.ok) throw new Error(data.error || ('Erro ' + res.status));
  return { data, headers: res.headers, status: res.status };
}
export const mediaUrl = (u) => {
  if (!u || typeof u !== 'string') return '';
  if (u.startsWith('/api/')) return API + u;
  if (u.startsWith('./assets/') || u.startsWith('assets/')) return ''; // asset do site antigo: sem fantasma
  return u;
};
export async function uploadFile(file) {
  const { data } = await api('/api/upload', {
    method: 'POST', raw: file, headers: { 'Content-Type': file.type || 'application/octet-stream' },
  });
  return API + data.url;
}
