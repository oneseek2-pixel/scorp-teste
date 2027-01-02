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
/* Multi-conta neste aparelho (Italo 31/12): sessões salvas localmente
   para trocar/adicionar sem sair da atual. Token nunca vai p/ tela. */
const ACC_KEY='scorp_clean_accounts';
export function savedAccounts(){try{const v=JSON.parse(localStorage.getItem(ACC_KEY)||'[]');return Array.isArray(v)?v.filter(a=>a&&a.token&&a.user?.id):[]}catch{return[]}}
function writeAccounts(v){try{localStorage.setItem(ACC_KEY,JSON.stringify(v.slice(0,8)))}catch{}}
export function rememberAccount(user,tok=token){if(!user?.id||!tok)return;const snap={id:user.id,name:user.name||'',username:user.username||'',avatar:user.avatar||user.avatarUrl||'',verified:user.verified||'none',premiumTier:user.premiumTier||'',sticker:user.sticker||null};
 const rest=savedAccounts().filter(a=>a.user.id!==user.id);writeAccounts([{token:tok,user:snap},...rest]);}
export function forgetAccount(userId){writeAccounts(savedAccounts().filter(a=>a.user.id!==userId));}
export async function api(path, { method = 'GET', body, raw, headers = {} } = {}) {
  const h = { ...headers };
  if (token) h.Authorization = 'Bearer ' + token;
  let payload = raw;
  if (body !== undefined) { h['Content-Type'] = 'application/json'; payload = JSON.stringify(body); }
  let res;
  try { res = await fetch(API + path, { method, headers: h, body: payload }); }
  catch { throw new Error('Sem conexão com a Scorp. Confira a internet e tente de novo.'); }
  const text = await res.text();
  let data = {};
  try { data = text ? JSON.parse(text) : {}; } catch { data = {}; }
  if (!res.ok) throw new Error(data.error || ('Erro ' + res.status));
  return { data, headers: res.headers, status: res.status };
}
export const mediaUrl = (u) => {
  if (!u || typeof u !== 'string') return '';
  // Separação 01/01: mídia pesada sai do SERVIDOR DE MÍDIA
  // (/media), nunca da API de posts/contas.
  // Mídia distribuída (02/01, ordem Ítalo): hash estável do arquivo
  // reparte vídeos/posters entre servidores de mídia. Hoje 2 no ar
  // (scorpx + scorp-teste, mesma function); scorp-media-2..5 prontos
  // em ~/workspace/scorp-media-worker p/ entrar na lista ao deployar.
  // Mesmo vídeo cai sempre no mesmo servidor (cache quente).
  const MEDIA_SHARDS = ['https://scorpx.pages.dev', 'https://scorp-teste.pages.dev'];
  const shardFor = (key) => { let h = 0; for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0; return MEDIA_SHARDS[h % MEDIA_SHARDS.length]; };
  const mediaBase = 'https://scorpx.pages.dev';
  const up = u.match(/^\/api\/uploads\/([A-Za-z0-9._-]+)$/);
  if (up) return mediaBase + '/media/uploads/' + up[1];
  if (u.startsWith('/api/')) return API + u;
  if (u.startsWith('./assets/') || u.startsWith('assets/')) return ''; // asset do site antigo: sem fantasma
  // Vídeo/poster de release do GitHub sai pelo proxy da Scorp
  // (functions/media): GitHub manda octet-stream+attachment e o
  // Safari/iPhone não toca; proxy devolve video/mp4 inline+Range.
  const gh = u.match(/^https:\/\/github\.com\/oneseek2-pixel\/scorp-rn\/releases\/download\/([A-Za-z0-9._-]+)\/([A-Za-z0-9._-]+)$/);
  if (gh) {
    return shardFor(gh[2]) + '/media/' + gh[1] + '/' + gh[2] +
      (/\.(mp4|m4v)$/i.test(gh[2]) ? '?v=hq1' : ''); // hq1: reencode sem pixelado, mesmo asset/post
  }
  return u;
};
// Imagem grande do celular (HEIC/JPEG de vários MB) é reduzida no
// aparelho antes de subir: máx. 1600px, JPEG 0.82. GIF fica como está.
async function shrinkImage(file) {
  if (!file.type.startsWith('image/') || file.type === 'image/gif') return file;
  if (file.size < 400_000 && file.type === 'image/jpeg') return file;
  try {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
    if (scale === 1 && file.size < 900_000 && file.type === 'image/jpeg') return file;
    const c = document.createElement('canvas');
    c.width = Math.round(bmp.width * scale); c.height = Math.round(bmp.height * scale);
    c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
    const blob = await new Promise(r => c.toBlob(r, 'image/jpeg', 0.82));
    return blob && blob.size < file.size
      ? new File([blob], 'foto.jpg', { type: 'image/jpeg' }) : file;
  } catch { return file; }
}
export async function uploadFile(file) {
  const send = await shrinkImage(file);
  let lastErr;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const { data } = await api('/api/upload', {
        method: 'POST', raw: send, headers: { 'Content-Type': send.type || 'application/octet-stream' },
      });
      return API + data.url;
    } catch (e) {
      lastErr = e;
      if (!/Sem conexão/.test(e.message) || attempt === 1) throw e;
      await new Promise(r => setTimeout(r, 900));
    }
  }
  throw lastErr;
}

// Poster real do video (frame) + dimensoes, p/ preview do
// link /p/<id> nao ficar em branco no Telegram/WhatsApp.
export function captureVideoPoster(file) {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(file);
    const v = document.createElement('video');
    v.muted = true; v.playsInline = true; v.preload = 'metadata';
    const done = (r) => { URL.revokeObjectURL(url); resolve(r); };
    v.onerror = () => done(null);
    v.onloadedmetadata = () => {
      v.currentTime = Math.min(Math.max((v.duration || 2) * 0.15, 0.5), 5);
    };
    v.onseeked = () => {
      try {
        const scale = Math.min(1, 720 / (v.videoWidth || 720));
        const c = document.createElement('canvas');
        c.width = Math.round((v.videoWidth || 720) * scale);
        c.height = Math.round((v.videoHeight || 1280) * scale);
        c.getContext('2d').drawImage(v, 0, 0, c.width, c.height);
        c.toBlob((b) => done(b ? { file: new File([b],
          'poster.jpg', { type: 'image/jpeg' }),
          width: v.videoWidth, height: v.videoHeight } : null),
          'image/jpeg', 0.82);
      } catch { done(null); }
    };
    v.src = url;
  });
}
