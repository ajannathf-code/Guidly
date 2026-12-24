const LANGS = { English:'en-US', Hindi:'hi-IN', Tamil:'ta-IN', Spanish:'es-ES', French:'fr-FR', Arabic:'ar-SA', Portuguese:'pt-BR' };
const pick = { lang: 'en-US', voice: 'female', speed: 'normal' };
function mark(container, value, key) {
  container.querySelectorAll('button').forEach(b => b.classList.toggle('on', (b.dataset.v || b.dataset.l) === value));
  pick[key] = value;
}
const langBox = document.getElementById('lang');
for (const [name, code] of Object.entries(LANGS)) {
  const b = document.createElement('button'); b.textContent = name; b.dataset.l = code;
  b.onclick = () => mark(langBox, code, 'lang'); langBox.append(b);
}
const guess = Object.values(LANGS).find(c => c.startsWith(navigator.language.slice(0, 2)));
mark(langBox, guess || 'en-US', 'lang');
document.getElementById('voice').querySelectorAll('button').forEach(b => b.onclick = () => mark(document.getElementById('voice'), b.dataset.v, 'voice'));
document.getElementById('speed').querySelectorAll('button').forEach(b => b.onclick = () => mark(document.getElementById('speed'), b.dataset.v, 'speed'));
mark(document.getElementById('voice'), 'female', 'voice');
mark(document.getElementById('speed'), 'normal', 'speed');
document.getElementById('save').onclick = async () => {
  await chrome.storage.local.set({ lang: pick.lang, voice: pick.voice, speed: pick.speed, welcomed: true });
  window.close();
};
