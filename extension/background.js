// Talks to the Guidly server (server/app.py). If the server is off, a simple built-in guide is used.
const DEFAULT_API = 'http://localhost:8000';
const SAY = {
  en: { type: l => `Type your ${l} in the box that is lit up.`, tap: l => `Tap "${l}". It is the lit up button.` },
  hi: { type: l => `चमकते हुए डिब्बे में अपना "${l}" लिखिए।`, tap: l => `चमकते हुए बटन "${l}" को दबाइए।` },
  ta: { type: l => `ஒளிரும் பெட்டியில் "${l}" என்பதை உள்ளிடுங்கள்.`, tap: l => `ஒளிரும் "${l}" பொத்தானைத் தட்டுங்கள்.` },
  es: { type: l => `Escriba su "${l}" en el cuadro iluminado.`, tap: l => `Pulse "${l}". Es el botón iluminado.` },
  fr: { type: l => `Saisissez votre "${l}" dans la case éclairée.`, tap: l => `Appuyez sur "${l}". C'est le bouton éclairé.` },
  ar: { type: l => `اكتب "${l}" في المربع المضيء.`, tap: l => `اضغط على "${l}". إنه الزر المضيء.` },
  pt: { type: l => `Digite seu "${l}" na caixa iluminada.`, tap: l => `Toque em "${l}". É o botão iluminado.` }
};
const ACTION = /^(pay|submit|continue|next|confirm|book|search|sign in|log in|login|send|apply|download)/i;
const score0 = el => Math.min(el.area || 0, 40000) / 100000;

function heuristic({ goal, elements, lang }) {
  const words = goal.toLowerCase().split(/\W+/).filter(w => w.length > 2);
  let best = null, bestScore = 0;
  for (const el of elements) {
    const label = el.label.toLowerCase();
    const hits = words.filter(w => label.includes(w)).length;
    const score = hits ? hits + score0(el) : 0;
    if (score > bestScore) { best = el; bestScore = score; }
  }
  if (!best) best = elements.find(e => e.kind === 'type' && !e.filled);
  if (!best) best = elements.find(e => e.kind === 'tap' && ACTION.test(e.label));
  if (!best) return null;
  const t = SAY[(lang || 'en').slice(0, 2)] || SAY.en;
  const say = best.kind === 'type' ? t.type(best.label) : t.tap(best.label);
  return { id: best.id, say };
}

async function api(path, body) {
  const { apiUrl = DEFAULT_API } = await chrome.storage.local.get('apiUrl');
  const r = await fetch(apiUrl + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  return r.ok ? r : null;
}

async function nextStep(payload) {
  try { const r = await api('/next-step', payload); if (r) return await r.json(); } catch (e) {}
  return heuristic(payload);
}

async function readPage(payload) {
  try { const r = await api('/read', payload); if (r) return await r.json(); } catch (e) {}
  return null;
}

async function tts(payload) {
  try {
    const r = await api('/tts', payload);
    if (!r) return null;
    const bytes = new Uint8Array(await r.arrayBuffer()); let bin = '';
    for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return { b64: btoa(bin) };
  } catch (e) { return null; }
}

chrome.runtime.onInstalled.addListener(d => {
  if (d.reason === 'install') chrome.windows.create({ url: chrome.runtime.getURL('welcome.html'), type: 'popup', width: 440, height: 720 });
});

chrome.runtime.onMessage.addListener((msg, _s, send) => {
  const run = { nextStep: () => nextStep(msg.payload), read: () => readPage(msg.payload), tts: () => tts(msg.payload) }[msg.type];
  if (!run) return false;
  run().then(send).catch(() => send(null));
  return true;
});