// Ícones de traço (estilo Lucide, desenhados à mão — sem marca alheia).
const P = {
  home: '<path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22v-8h6v8"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  play: '<rect x="3" y="4" width="18" height="16" rx="4"/><path d="m10 9 5 3-5 3z"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  compose: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  feather: '<path d="M20.2 3.8a6 6 0 0 0-8.5 0L5 10.5V19h8.5l6.7-6.7a6 6 0 0 0 0-8.5Z"/><path d="m16 8-9.5 9.5"/><path d="M17.5 15H9"/>',
  comment: '<path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5c-1.5 0-3-.4-4.2-1.1L3 20l1.1-5.3A8.5 8.5 0 1 1 21 11.5Z"/>',
  repost: '<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
  heart: '<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3.4 1-4.5 2.5C10.9 4 9.3 3 7.5 3A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/>',
  share: '<path d="M12 3v13"/><path d="m7 8 5-5 5 5"/><path d="M5 15v4a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4"/>',
  bookmark: '<path d="M6 3h12v18l-6-4-6 4Z"/>',
  dots: '<circle cx="5" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1.6" fill="currentColor" stroke="none"/>',
  back: '<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  chevR: '<path d="m9 6 6 6-6 6"/>',
  chevD: '<path d="m6 9 6 6 6-6"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.5-3.5 3.2-5.5 6.5-5.5s6 2 6.5 5.5"/><path d="M16 5a3.5 3.5 0 0 1 0 6.6M18.5 14.9c1.7.8 2.8 2.4 3 5.1"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.9 2.9l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.2a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.9-2.9l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.2a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.9-2.9l.1.1a1.7 1.7 0 0 0 1.9.3h0a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.2a1.7 1.7 0 0 0 1 1.5h0a1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.9 2.9l-.1.1a1.7 1.7 0 0 0-.3 1.9v0a1.7 1.7 0 0 0 1.5 1h.2a2 2 0 1 1 0 4h-.2a1.7 1.7 0 0 0-1.5 1Z"/>',
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  megaphone: '<path d="m3 11 18-6v14L3 13v-2Z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="m21 16-4.5-4.5L6 22"/>',
  camera: '<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z"/><circle cx="12" cy="13" r="3.5"/>',
  link: '<path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
  pin: '<path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z"/><circle cx="12" cy="10" r="2.6"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-13"/>',
  flag: '<path d="M5 21V4"/><path d="M5 4h13l-2.5 4L18 12H5"/>',
  eyeOff: '<path d="M3 3l18 18"/><path d="M10.6 5.1A9.8 9.8 0 0 1 12 5c7 0 10 7 10 7a17 17 0 0 1-3.2 3.9M6.6 6.9A16.6 16.6 0 0 0 2 12s3 7 10 7c1.5 0 2.9-.3 4.1-.8"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
  logout: '<path d="M9 21H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3"/><path d="m16 17 5-5-5-5M21 12H9"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/>',
  shield: '<path d="M12 3l8 3v6c0 4.5-3.2 7.7-8 9-4.8-1.3-8-4.5-8-9V6Z"/><path d="m9 12 2 2 4-4"/>',
  send: '<path d="m22 2-11 11"/><path d="M22 2 15 22l-4-9-9-4Z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  zap: '<path d="M13 2 4 14h6l-1 8 9-12h-6Z"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
  poll: '<path d="M5 20V10M12 20V4M19 20v-8"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  micOff: '<path d="M9 5a3 3 0 0 1 6 0v6M9 11a3 3 0 0 0 5.5 1.7M5 11a7 7 0 0 0 11.5 5.3M12 18v3M3 3l18 18"/>',
  video: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',
  videoOff: '<path d="M10.6 6H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-1.5M16 10l5-3v7M3 3l18 18"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/>',
  radio: '<circle cx="12" cy="12" r="2"/><path d="M7.5 7.5a6.4 6.4 0 0 0 0 9M16.5 7.5a6.4 6.4 0 0 1 0 9M4.6 4.6a10.5 10.5 0 0 0 0 14.8M19.4 4.6a10.5 10.5 0 0 1 0 14.8"/>',
  article: '<path d="M6 3h9l5 5v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z"/><path d="M14 3v6h6M9 13h6M9 17h6"/>',
  hand: '<path d="M8 12V6a1.5 1.5 0 0 1 3 0v5V4.5a1.5 1.5 0 0 1 3 0V11V5a1.5 1.5 0 0 1 3 0v7c0 5-2.5 9-7 9S4.5 17.5 3 13l-1-3.5A1.6 1.6 0 0 1 5 8l3 3"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/>',
  ban: '<circle cx="12" cy="12" r="9"/><path d="m6 6 12 12"/>',
  volumeX: '<path d="M11 5 6 9H3v6h3l5 4ZM16 9l6 6M22 9l-6 6"/>',
  pin2: '<path d="M9 4h6l-1 7 3 3H7l3-3ZM12 14v7"/>',
  smile: '<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0M9 9.5h.01M15 9.5h.01"/>',
  pause: '<path d="M9 5v14M15 5v14"/>',
  playFill: '<path fill="currentColor" stroke="none" d="M8 5.5v13l11-6.5Z"/>',
  pauseFill: '<rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" stroke="none"/><rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" stroke="none"/>',
  volume: '<path d="M11 5 6 9H3v6h3l5 4ZM15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9.4 9.4 0 0 1 0 13"/>',
  shrink: '<path d="M8 3v5H3M16 3v5h5M8 21v-5H3M16 21v-5h5"/>',
  pip: '<rect x="3" y="5" width="18" height="14" rx="2"/><rect x="12" y="12" width="6" height="4" rx="1" fill="currentColor" stroke="none"/>',
  expand: '<path d="M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5"/>',
  arrowUp: '<path d="M12 19V5M5 12l7-7 7 7"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  'at-sign': '<circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13"/><path d="M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>',
  captions: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10.5 10.2a2.4 2.4 0 1 0 0 3.6M17.5 10.2a2.4 2.4 0 1 0 0 3.6"/>',
  gauge: '<path d="m12 14 4-4"/><path d="M4 15a8 8 0 1 1 16 0"/><path d="M4 19h16"/>',
  gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8H7.5a2.5 2.5 0 1 1 2.5-2.5c0 1.4 2 2.5 2 2.5Zm0 0h4.5A2.5 2.5 0 1 0 14 5.5C14 6.9 12 8 12 8Z"/>',
  userPlus: '<circle cx="10" cy="8" r="3.5"/><path d="M3.5 20c.5-3.5 3.2-5.5 6.5-5.5 1.2 0 2.3.3 3.3.8M18 14v6M15 17h6"/>',
  archive: '<rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9M10 13h4"/>',
  doc: '<path d="M6 3h9l5 5v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z"/><path d="M14 3v6h6"/>',
  bellOff: '<path d="M6 8a6 6 0 0 1 10.3-4.2M18 8c0 7 3 9 3 9H5.5M10.3 21a1.9 1.9 0 0 0 3.4 0M3 3l18 18"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  palette: '<circle cx="12" cy="12" r="9"/><circle cx="8" cy="10" r="1" fill="currentColor" stroke="none"/><circle cx="12" cy="7.5" r="1" fill="currentColor" stroke="none"/><circle cx="16" cy="10" r="1" fill="currentColor" stroke="none"/><path d="M12 21c4 0 3-3 6-3"/>',
  quote: '<path d="M8 7H5a2 2 0 0 0-2 2v6h6v-6H6c0-1 .8-2 2-2Z"/><path d="M20 7h-3a2 2 0 0 0-2 2v6h6v-6h-3c0-1 .8-2 2-2Z"/>',
};
// Logo Scorp: S diagonal enviado pelo Ítalo (vermelho original vira branco;
// no tema Branco, preto pra enxergar — cor via CSS .logo-mark).
// ALINHADA (Ítalo, 2026-12-29): caixa QUADRADA 512x512, respiro igual nos
// quatro lados e centro óptico compensado (a massa do desenho pende ~3
// unidades p/ direita; translate/scale abaixo centram o desenho, não só a
// caixa). width=height=size em todo lugar: alinha com avatar/botão/texto.
export const LOGO_PATH = 'M475 1 L468 0 L165 264 L160 264 L155 260 L153 256 L155 224 L159 212 L166 201 L197 172 L206 168 L228 163 L253 149 L336 74 L337 70 L335 66 L320 55 L304 47 L279 39 L252 36 L210 39 L173 48 L135 65 L107 85 L82 109 L68 127 L53 152 L46 168 L38 194 L33 230 L33 253 L40 303 L40 356 L35 385 L25 419 L0 474 L0 480 L2 483 L10 484 L173 338 L306 221 L313 221 L317 224 L319 228 L319 240 L316 270 L305 291 L276 318 L263 324 L246 327 L236 331 L216 344 L148 407 L148 416 L154 422 L172 433 L207 446 L240 450 L265 449 L300 443 L328 433 L355 419 L371 408 L388 393 L414 363 L422 350 L434 326 L444 295 L449 259 L449 232 L447 208 L439 161 L439 138 L447 88 L463 41 L477 11 L477 4 Z';
export const LOGO_TRANSFORM = 'translate(25 24) scale(0.96)';
export const logo = (size = 32, cls = '') =>
  `<svg class="logo-mark ${cls}" width="${size}" height="${size}" viewBox="0 0 512 512" role="img" aria-label="Scorp"><g transform="${LOGO_TRANSFORM}"><path fill="currentColor" d="${LOGO_PATH}"/></g></svg>`;
// Carregamento: a própria logo mudando de cor (pulso), sem girar.
export const loadingLogo = (size = 44) =>
  `<div class="loading-logo" role="status" aria-label="Carregando">${logo(size, 'logo-pulse')}</div>`;
export const icon = (name, size = 24) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[name] || ''}</svg>`;
// Selo de verificação: medalha ondulada de 12 lobos, simétrica e centrada
// no viewBox (1.6..22.4 nos dois eixos). Cores: dourado=empresa,
// branco=político, azul=Premium (classes .gold/.white/.blue no CSS).
export const SEAL_PATH = 'M12 1.6C12.79 1.6 13.5 2.93 14.37 3.16C15.23 3.39 16.52 2.6 17.2 2.99C17.88 3.39 17.84 4.9 18.47 5.53C19.1 6.16 20.61 6.12 21.01 6.8C21.4 7.48 20.61 8.77 20.84 9.63C21.07 10.5 22.4 11.21 22.4 12C22.4 12.79 21.07 13.5 20.84 14.37C20.61 15.23 21.4 16.52 21.01 17.2C20.61 17.88 19.1 17.84 18.47 18.47C17.84 19.1 17.88 20.61 17.2 21.01C16.52 21.4 15.23 20.61 14.37 20.84C13.5 21.07 12.79 22.4 12 22.4C11.21 22.4 10.5 21.07 9.63 20.84C8.77 20.61 7.48 21.4 6.8 21.01C6.12 20.61 6.16 19.1 5.53 18.47C4.9 17.84 3.39 17.88 2.99 17.2C2.6 16.52 3.39 15.23 3.16 14.37C2.93 13.5 1.6 12.79 1.6 12C1.6 11.21 2.93 10.5 3.16 9.63C3.39 8.77 2.6 7.48 2.99 6.8C3.39 6.12 4.9 6.16 5.53 5.53C6.16 4.9 6.12 3.39 6.8 2.99C7.48 2.6 8.77 3.39 9.63 3.16C10.5 2.93 11.21 1.6 12 1.6Z';
// Cor DIRETO no desenho (nao depende de CSS/cache): azul Premium
// #1d9bf0, dourado empresa, branco politico. 'purple' antigo = azul.
const SEAL_FILL = { blue: '#1d9bf0', purple: '#1d9bf0', gold: '#d4a017', white: '#ffffff' };
export const seal = (cls = '', size = 18, label = 'verificado') => {
  const kind = cls === 'purple' ? 'blue' : cls;
  const fill = SEAL_FILL[cls] || 'currentColor';
  const check = kind === 'white' ? '#000' : '#fff';
  const stroke = kind === 'white' ? ' stroke="#9aa0a6" stroke-width="1"' : '';
  return `<svg class="seal ${kind}" width="${size}" height="${size}" viewBox="0 0 24 24" role="img" aria-label="${label}" style="color:${fill}"><path fill="${fill}"${stroke} d="${SEAL_PATH}"/><path d="m8.6 12.4 2.3 2.3 4.6-4.9" fill="none" stroke="${check}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
};
