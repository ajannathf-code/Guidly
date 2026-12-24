(() => {
  if (window.__guidly) return; window.__guidly = true;
  const LANGS = { English:'en-US', Hindi:'hi-IN', Tamil:'ta-IN', Spanish:'es-ES', French:'fr-FR', Arabic:'ar-SA', Portuguese:'pt-BR' };
  const I18N = {
    'en-US': { help:'Help me', hello:'Hello!', title:'What would you like to do?', ph:'Try saying: pay my electricity bill', speak:'Tap to speak', show:'Show me', read:'Read this page', stop:'Stop', progress:'Your progress', step:'Step', repeat:'Repeat step', privacy:'We never see or store your passwords or payment details.', listening:'Listening...', needGoal:'Please tell me what you need.', finished:'That looks finished. Tell me if you need anything else.', noHear:'I could not hear you. Please try again.', noMic:'Voice input is not available in this browser. Please type instead.', noVoice:'No voice is available for this language, so I will show the words on screen.', noText:'I cannot find any text to read on this page.', reading:'Reading the page...', readFail:'I could not read this page. Please try again.', warnHead:'Be careful. This site may be unsafe.', warnNote:'This checks for warning signs only. It is not a full security scan.', voice:'Voice', speedLbl:'Speed', female:'Female', male:'Male', slow:'Slow', normal:'Normal', fast:'Fast', close:'Close' },
    'hi-IN': { help:'मेरी मदद करें', hello:'नमस्ते!', title:'आप क्या करना चाहेंगे?', ph:'बोलिए: मेरा बिजली का बिल भरना है', speak:'बोलने के लिए दबाएँ', show:'दिखाइए', read:'यह पेज पढ़कर सुनाएँ', stop:'रुकिए', progress:'आपकी प्रगति', step:'चरण', repeat:'फिर से बताइए', privacy:'हम आपके पासवर्ड या भुगतान की जानकारी न देखते हैं न सहेजते हैं।', listening:'सुन रहा हूँ...', needGoal:'कृपया बताइए आपको क्या करना है।', finished:'लगता है काम पूरा हो गया। कुछ और चाहिए तो बताइए।', noHear:'मैं सुन नहीं पाया। कृपया फिर से कोशिश कीजिए।', noMic:'इस ब्राउज़र में बोलकर बताना उपलब्ध नहीं है। कृपया लिखिए।', noVoice:'इस भाषा की आवाज़ उपलब्ध नहीं है, इसलिए मैं शब्द स्क्रीन पर दिखाऊंगा।', noText:'इस पेज पर पढ़ने लायक कोई लिखावट नहीं मिली।', reading:'पेज पढ़ रहा हूँ...', readFail:'मैं यह पेज नहीं पढ़ पाया। कृपया फिर से कोशिश कीजिए।', warnHead:'सावधान रहें। यह साइट असुरक्षित हो सकती है।', warnNote:'यह केवल चेतावनी के संकेत जाँचता है। यह पूरी सुरक्षा जाँच नहीं है।', voice:'आवाज़', speedLbl:'गति', female:'महिला', male:'पुरुष', slow:'धीरे', normal:'सामान्य', fast:'तेज़', close:'बंद करें' },
    'ta-IN': { help:'எனக்கு உதவுங்கள்', hello:'வணக்கம்!', title:'நீங்கள் என்ன செய்ய விரும்புகிறீர்கள்?', ph:'சொல்லுங்கள்: என் மின்சார கட்டணத்தை செலுத்த வேண்டும்', speak:'பேச தட்டுங்கள்', show:'காட்டு', read:'இந்தப் பக்கத்தை வாசி', stop:'நிறுத்து', progress:'உங்கள் முன்னேற்றம்', step:'படி', repeat:'மீண்டும் சொல்', privacy:'உங்கள் கடவுச்சொற்கள் அல்லது கட்டண விவரங்களை நாங்கள் பார்ப்பதும் இல்லை, சேமிப்பதும் இல்லை.', listening:'கேட்கிறேன்...', needGoal:'உங்களுக்கு என்ன வேண்டும் என்று சொல்லுங்கள்.', finished:'வேலை முடிந்தது போல் தெரிகிறது. வேறு ஏதாவது தேவையானால் சொல்லுங்கள்.', noHear:'எனக்கு கேட்கவில்லை. மீண்டும் முயற்சி செய்யுங்கள்.', noMic:'இந்த உலாவியில் குரல் உள்ளீடு இல்லை. தயவுசெய்து தட்டச்சு செய்யுங்கள்.', noVoice:'இந்த மொழிக்கான குரல் கிடைக்கவில்லை, அதனால் வார்த்தைகளை திரையில் காட்டுகிறேன்.', noText:'இந்தப் பக்கத்தில் வாசிக்க எந்த உரையும் கிடைக்கவில்லை.', reading:'பக்கத்தை வாசிக்கிறேன்...', readFail:'இந்தப் பக்கத்தை வாசிக்க முடியவில்லை. மீண்டும் முயற்சி செய்யுங்கள்.', warnHead:'கவனம். இந்த தளம் பாதுகாப்பற்றதாக இருக்கலாம்.', warnNote:'இது எச்சரிக்கை அறிகுறிகளை மட்டுமே சரிபார்க்கிறது. இது முழு பாதுகாப்பு சோதனை அல்ல.', voice:'குரல்', speedLbl:'வேகம்', female:'பெண்', male:'ஆண்', slow:'மெதுவாக', normal:'சாதாரணம்', fast:'வேகமாக', close:'மூடு' },
    'es-ES': { help:'Ayúdame', hello:'¡Hola!', title:'¿Qué le gustaría hacer?', ph:'Diga: pagar mi factura de luz', speak:'Toque para hablar', show:'Muéstrame', read:'Leer esta página', stop:'Parar', progress:'Su progreso', step:'Paso', repeat:'Repetir paso', privacy:'Nunca vemos ni guardamos sus contraseñas ni datos de pago.', listening:'Escuchando...', needGoal:'Por favor, dígame qué necesita.', finished:'Parece que ya terminó. Dígame si necesita algo más.', noHear:'No pude oírle. Inténtelo de nuevo.', noMic:'La voz no está disponible en este navegador. Por favor, escriba.', noVoice:'No hay voz disponible para este idioma, así que mostraré las palabras en pantalla.', noText:'No encuentro texto para leer en esta página.', reading:'Leyendo la página...', readFail:'No pude leer esta página. Inténtelo de nuevo.', warnHead:'Tenga cuidado. Este sitio podría no ser seguro.', warnNote:'Esto solo revisa señales de alerta. No es un análisis de seguridad completo.', voice:'Voz', speedLbl:'Velocidad', female:'Mujer', male:'Hombre', slow:'Lenta', normal:'Normal', fast:'Rápida', close:'Cerrar' },
    'fr-FR': { help:'Aidez-moi', hello:'Bonjour !', title:'Que souhaitez-vous faire ?', ph:"Dites : payer ma facture d'électricité", speak:'Touchez pour parler', show:'Montrez-moi', read:'Lire cette page', stop:'Arrêter', progress:'Votre progression', step:'Étape', repeat:"Répéter l'étape", privacy:'Nous ne voyons ni ne stockons jamais vos mots de passe ni vos données de paiement.', listening:"J'écoute...", needGoal:'Dites-moi ce dont vous avez besoin.', finished:"On dirait que c'est terminé. Dites-moi si vous avez besoin d'autre chose.", noHear:"Je n'ai pas entendu. Veuillez réessayer.", noMic:"La saisie vocale n'est pas disponible dans ce navigateur. Veuillez écrire.", noVoice:"Aucune voix n'est disponible pour cette langue, j'afficherai les mots à l'écran.", noText:'Je ne trouve aucun texte à lire sur cette page.', reading:'Lecture de la page...', readFail:"Je n'ai pas pu lire cette page. Veuillez réessayer.", warnHead:'Attention. Ce site pourrait ne pas être sûr.', warnNote:"Ceci vérifie seulement des signes d'alerte. Ce n'est pas une analyse de sécurité complète.", voice:'Voix', speedLbl:'Vitesse', female:'Femme', male:'Homme', slow:'Lente', normal:'Normale', fast:'Rapide', close:'Fermer' },
    'ar-SA': { help:'ساعدني', hello:'مرحبًا!', title:'ماذا تريد أن تفعل؟', ph:'قل: دفع فاتورة الكهرباء', speak:'اضغط للتحدث', show:'أرني', read:'اقرأ هذه الصفحة', stop:'إيقاف', progress:'تقدمك', step:'الخطوة', repeat:'أعد الخطوة', privacy:'لا نرى كلمات المرور أو بيانات الدفع ولا نخزنها أبدًا.', listening:'أستمع...', needGoal:'من فضلك أخبرني بما تحتاج.', finished:'يبدو أن الأمر انتهى. أخبرني إذا احتجت شيئًا آخر.', noHear:'لم أسمعك. حاول مرة أخرى.', noMic:'الإدخال الصوتي غير متاح في هذا المتصفح. من فضلك اكتب.', noVoice:'لا يوجد صوت متاح لهذه اللغة، لذلك سأعرض الكلمات على الشاشة.', noText:'لا أجد أي نص لقراءته في هذه الصفحة.', reading:'أقرأ الصفحة...', readFail:'لم أتمكن من قراءة هذه الصفحة. حاول مرة أخرى.', warnHead:'انتبه. قد لا يكون هذا الموقع آمنًا.', warnNote:'هذا يفحص علامات التحذير فقط. وليس فحصًا أمنيًا كاملًا.', voice:'الصوت', speedLbl:'السرعة', female:'أنثى', male:'ذكر', slow:'بطيئة', normal:'عادية', fast:'سريعة', close:'إغلاق' },
    'pt-BR': { help:'Ajude-me', hello:'Olá!', title:'O que gostaria de fazer?', ph:'Diga: pagar minha conta de luz', speak:'Toque para falar', show:'Mostre-me', read:'Ler esta página', stop:'Parar', progress:'Seu progresso', step:'Passo', repeat:'Repetir passo', privacy:'Nunca vemos nem guardamos suas senhas ou dados de pagamento.', listening:'Ouvindo...', needGoal:'Por favor, diga o que precisa.', finished:'Parece que terminou. Diga se precisar de mais alguma coisa.', noHear:'Não consegui ouvir. Tente de novo.', noMic:'A entrada por voz não está disponível neste navegador. Por favor, escreva.', noVoice:'Não há voz disponível para este idioma, então mostrarei as palavras na tela.', noText:'Não encontrei texto para ler nesta página.', reading:'Lendo a página...', readFail:'Não consegui ler esta página. Tente de novo.', warnHead:'Cuidado. Este site pode não ser seguro.', warnNote:'Isto verifica apenas sinais de alerta. Não é uma análise de segurança completa.', voice:'Voz', speedLbl:'Velocidade', female:'Feminina', male:'Masculina', slow:'Lenta', normal:'Normal', fast:'Rápida', close:'Fechar' }
  };
  const SKIP = 'input[type=password],input[autocomplete^="cc-"],input[name*="card" i],input[name*="cvv" i],input[type=hidden]';
  const BRANDS = ['paypal','amazon','google','apple','microsoft','netflix','paytm','phonepe','gpay','sbi','hdfc','icici','axis','npci','irctc','flipkart','facebook','whatsapp'];
  const SHORT = ['bit.ly','tinyurl.com','t.co','goo.gl','is.gd','cutt.ly','rb.gy','ow.ly'];

  // Warning signs only. Plain-language reasons, shown as a warning, never as a guarantee either way.
  function checkUrl(href) {
    const reasons = []; let u;
    try { u = new URL(href); } catch (e) { return reasons; }
    if (u.protocol === 'http:') reasons.push('This page is not secure. Real banks and government sites use https.');
    const host = u.hostname;
    if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host)) reasons.push('This address is a number, not a name. Real banks and government sites use names.');
    if (host.includes('xn--')) reasons.push('This address uses strange characters that can disguise a name.');
    if ((host.match(/-/g) || []).length >= 3) reasons.push('The address has many dashes, a common sign of a fake site.');
    if (host.split('.').length >= 5) reasons.push('The address has too many parts before its main name.');
    if (SHORT.includes(host)) reasons.push('This is a short link. You cannot see where it really goes.');
    const parts = host.split('.');
    const root = (parts.length >= 3 && ['co','com','org','net','gov','ac'].includes(parts[parts.length - 2])) ? parts.slice(-3).join('.') : parts.slice(-2).join('.');
    if (BRANDS.some(b => host.includes(b) && !root.startsWith(b + '.'))) reasons.push('This address uses a well-known name, but it is not the real site. This is a common trick.');
    return reasons;
  }

  const ac = new (window.AudioContext || window.webkitAudioContext)();
  let speakId = 0, src = null, lastSay = '', steps = [], stepNo = 0, busy = false, target = null, running = false, goal = '', els = [];
  const doneSet = new WeakSet();
  const host = document.createElement('div');
  document.documentElement.appendChild(host);
  const root = host.attachShadow({ mode: 'open' });
  root.innerHTML = `
  <style>
    :host{all:initial}*{box-sizing:border-box;font-family:"Atkinson Hyperlegible",system-ui,sans-serif}
    #app{--z:1;--bg:#fff;--ink:#1B1B3A;--brand:#6C4DF6;--on:#fff;--soft:#EFEBFF;--line:#D9D2FF}
    #app[data-theme=soft]{--bg:#FFF6E0;--soft:#FBE9B7;--line:#F0D58A}
    #app[data-theme=contrast]{--bg:#000;--ink:#fff;--brand:#FFD60A;--on:#000;--soft:#1c1c1c;--line:#fff}
    button{font-size:19px;font-weight:700;border-radius:14px;padding:13px 16px;border:0;cursor:pointer;color:inherit;background:none}
    button:focus-visible,input:focus-visible,select:focus-visible{outline:4px solid var(--brand);outline-offset:2px}
    .fab{position:fixed;right:24px;bottom:24px;z-index:2147483646;background:var(--brand);color:var(--on);border-radius:999px;padding:16px 30px;font-size:22px;box-shadow:0 8px 24px rgba(60,30,160,.4);zoom:var(--z)}
    .panel{position:fixed;right:24px;bottom:24px;width:380px;max-height:calc(100vh - 48px);overflow:auto;z-index:2147483646;background:var(--bg);color:var(--ink);border:2px solid var(--line);border-radius:26px;padding:20px;box-shadow:0 16px 48px rgba(40,20,120,.4);display:none;zoom:var(--z)}
    .panel.open{display:block}
    .top{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px}
    .logo{font-size:28px;font-weight:700;color:var(--brand)} .tools button{padding:6px 10px;font-size:17px;border:2px solid var(--line);margin-left:6px}
    h2{margin:6px 0 0;font-size:26px} p{margin:2px 0 12px;font-size:18px}
    .inrow{display:flex;gap:10px;align-items:center;margin-bottom:10px}
    input,select{font-size:18px;padding:12px;border:2px solid var(--line);border-radius:14px;background:var(--bg);color:var(--ink);width:100%}
    .mic{flex:none;width:68px;height:68px;border-radius:50%;background:var(--brand);color:var(--on);display:grid;place-items:center;padding:0}
    .sels{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-bottom:10px}
    .sels label{font-size:14px;display:block} .sels select{font-size:16px;padding:8px}
    .row{display:flex;gap:10px;margin-top:10px} .go{flex:1;background:var(--brand);color:var(--on)} .stop{border:2px solid var(--line)}
    .themes{display:flex;gap:8px;margin-top:10px} .themes button{width:44px;height:44px;border-radius:12px;border:3px solid var(--line);padding:0}
    #status{margin:12px 0 0;font-size:18px;min-height:24px}
    #prog{margin-top:14px;display:none} #prog b{font-size:19px}
    ol{list-style:none;margin:8px 0;padding:0} li{display:flex;gap:10px;align-items:center;padding:9px 10px;border-radius:12px;font-size:18px}
    li.cur{background:var(--soft);font-weight:700} li i{flex:none;width:28px;height:28px;border-radius:50%;background:var(--brand);color:var(--on);display:grid;place-items:center;font-style:normal;font-size:16px}
    .rep{width:100%;background:var(--soft)} .priv{margin-top:14px;padding:12px;border-radius:14px;background:var(--soft);font-size:16px}
    .warn{position:fixed;top:12px;left:50%;transform:translateX(-50%);width:min(620px,92vw);z-index:2147483647;background:#B3261E;color:#fff;border-radius:18px;padding:16px 20px;box-shadow:0 10px 30px rgba(0,0,0,.35);display:none}
    .warn strong{font-size:22px;display:block;margin-bottom:6px} .warn ul{margin:0 0 8px;padding-left:20px;font-size:17px} .warn small{font-size:15px;opacity:.9;display:block}
    .warn button{background:#fff;color:#B3261E;padding:8px 14px;font-size:16px;margin-top:8px}
    .spot{position:fixed;z-index:2147483645;pointer-events:none;border-radius:14px;display:none;box-shadow:0 0 0 9999px rgba(27,27,58,.6),0 0 0 5px var(--brand),0 0 24px 8px var(--brand)}
    .bubble{position:fixed;z-index:2147483646;width:330px;background:var(--brand);color:var(--on);border-radius:18px;padding:14px 18px;display:none;zoom:var(--z);box-shadow:0 8px 24px rgba(0,0,0,.3)}
    .bubble small{display:block;font-size:16px;opacity:.9} .bubble div{font-size:22px;font-weight:700;line-height:1.3}
    @media (prefers-reduced-motion:no-preference){.spot{animation:pulse 1.6s ease-in-out infinite}@keyframes pulse{50%{box-shadow:0 0 0 9999px rgba(27,27,58,.6),0 0 0 10px var(--brand),0 0 36px 14px var(--brand)}}}
  </style>
  <div id="warn" class="warn" role="alert"><strong id="wh"></strong><ul id="wl"></ul><small id="wn"></small><button id="wc"></button></div>
  <div id="app" data-theme="light">
    <button class="fab" id="fab"></button>
    <div class="panel" id="panel" role="dialog" aria-label="Guidly">
      <div class="top"><span class="logo">guidly</span><span class="tools"><button id="sm" aria-label="Smaller text">A-</button><button id="md" aria-label="Normal text">A</button><button id="lg" aria-label="Bigger text">A+</button></span></div>
      <h2 id="hello"></h2><p id="t"></p>
      <div class="inrow"><input id="goal"><button class="mic" id="mic" aria-label="Speak"><svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor"><path d="M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V21h2v-3.1A7 7 0 0 0 19 11h-2z"/></svg></button></div>
      <div class="sels">
        <div><label id="ll" for="lang"></label><select id="lang"></select></div>
        <div><label id="vl" for="voice"></label><select id="voice"></select></div>
        <div><label id="sl" for="speed"></label><select id="speed"></select></div>
      </div>
      <div class="row"><button class="go" id="go"></button><button class="stop" id="stop"></button></div>
      <button class="rep" id="read" style="margin-top:10px"></button>
      <div class="themes"><button id="th-light" aria-label="Light theme" style="background:#fff"></button><button id="th-soft" aria-label="Soft theme" style="background:#FFF6E0"></button><button id="th-contrast" aria-label="High contrast theme" style="background:#000"></button></div>
      <div id="status" aria-live="polite"></div>
      <div id="prog"><b id="pt"></b><ol id="steps"></ol><button class="rep" id="rep"></button></div>
      <div class="priv" id="priv"></div>
    </div>
    <div class="spot" id="spot"></div>
    <div class="bubble" id="bubble"><small id="bs"></small><div id="bt"></div></div>
  </div>`;
  const $ = id => root.getElementById(id), app = $('app');
  for (const [name, code] of Object.entries(LANGS)) $('lang').add(new Option(name, code));
  const T = k => (I18N[$('lang').value] || I18N['en-US'])[k] || I18N['en-US'][k];
  const fill = (sel, pairs, value) => { sel.innerHTML = ''; pairs.forEach(([v, t]) => sel.add(new Option(t, v))); sel.value = value; };
  const save = () => chrome.storage.local.set({ lang: $('lang').value, voice: $('voice').value, speed: $('speed').value, theme: app.dataset.theme, z: app.style.getPropertyValue('--z') });
  const applyLang = () => {
    $('fab').textContent = T('help'); $('hello').textContent = T('hello'); $('t').textContent = T('title'); $('goal').placeholder = T('ph');
    $('go').textContent = T('show'); $('read').textContent = T('read'); $('stop').textContent = T('stop'); $('pt').textContent = T('progress'); $('rep').textContent = T('repeat'); $('priv').textContent = T('privacy');
    $('ll').textContent = 'Language'; $('vl').textContent = T('voice'); $('sl').textContent = T('speedLbl');
    fill($('voice'), [['female', T('female')], ['male', T('male')]], $('voice').value || 'female');
    fill($('speed'), [['slow', T('slow')], ['normal', T('normal')], ['fast', T('fast')]], $('speed').value || 'normal');
    $('wh').textContent = T('warnHead'); $('wn').textContent = T('warnNote'); $('wc').textContent = T('close');
    $('panel').dir = $('lang').value.startsWith('ar') ? 'rtl' : 'ltr'; renderSteps();
  };
  $('lang').onchange = () => { applyLang(); save(); };
  $('voice').onchange = save; $('speed').onchange = save;
  [['sm', 0.85], ['md', 1], ['lg', 1.25]].forEach(([id, z]) => $(id).onclick = () => { app.style.setProperty('--z', z); save(); });
  ['light', 'soft', 'contrast'].forEach(t => $('th-' + t).onclick = () => { app.dataset.theme = t; save(); });
  $('wc').onclick = () => $('warn').style.display = 'none';
  $('lang').value = Object.values(LANGS).find(c => c.startsWith(navigator.language.slice(0, 2))) || 'en-US';
  applyLang();
  chrome.storage.local.get(['lang', 'voice', 'speed', 'theme', 'z']).then(s => {
    if (s.lang) $('lang').value = s.lang; if (s.voice) $('voice').value = s.voice; if (s.speed) $('speed').value = s.speed;
    if (s.z) app.style.setProperty('--z', s.z); if (s.theme) app.dataset.theme = s.theme; applyLang();
  });
  $('fab').onclick = () => { ac.resume(); $('fab').style.display = 'none'; $('panel').classList.add('open'); $('goal').focus(); };

  // Warning banner for the current page
  const warnings = checkUrl(location.href);
  if (warnings.length) {
    $('wl').innerHTML = ''; warnings.forEach(r => { const li = document.createElement('li'); li.textContent = r; $('wl').append(li); });
    $('warn').style.display = 'block';
  }

  // Voice
  const stopAudio = () => { speechSynthesis.cancel(); if (src) { try { src.stop(); } catch (e) {} src = null; } };
  async function speak(text) {
    const id = ++speakId; lastSay = text; $('status').textContent = text; $('bt').textContent = text; stopAudio();
    let r = null;
    try { r = await chrome.runtime.sendMessage({ type: 'tts', payload: { text, lang: $('lang').value, voice: $('voice').value, speed: $('speed').value } }); } catch (e) {}
    if (id !== speakId) return;
    if (r && r.b64) {
      try {
        const bytes = Uint8Array.from(atob(r.b64), c => c.charCodeAt(0));
        const buf = await ac.decodeAudioData(bytes.buffer.slice(0)); await ac.resume();
        if (id !== speakId) return;
        stopAudio(); src = ac.createBufferSource(); src.buffer = buf; src.connect(ac.destination); src.start(); return;
      } catch (e) {}
    }
    const code = $('lang').value.slice(0, 2);
    if (!speechSynthesis.getVoices().some(v => v.lang.startsWith(code))) { $('status').textContent = text + '  (' + T('noVoice') + ')'; return; }
    const u = new SpeechSynthesisUtterance(text); u.lang = $('lang').value; u.rate = { slow: 0.75, normal: 0.9, fast: 1.15 }[$('speed').value] || 0.9; speechSynthesis.speak(u);
  }

  // Steps
  const clear = () => { $('spot').style.display = 'none'; $('bubble').style.display = 'none'; target = null; };
  function renderSteps() {
    $('prog').style.display = steps.length ? 'block' : 'none';
    $('steps').innerHTML = '';
    steps.forEach((s, i) => { const li = document.createElement('li'); li.className = s.done ? '' : 'cur'; const n = document.createElement('i'); n.textContent = s.done ? '✓' : i + 1; li.append(n, s.label); $('steps').append(li); });
    $('bs').textContent = steps.length ? T('step') + ' ' + steps.length : '';
  }
  function labelOf(el) {
    const GENERIC = /^(your answer|answer|type here|enter text|text|value|input)$/i;
    const clean = t => (t || '').replace(/\s+/g, ' ').replace(/\s*\*\s*$/, '').trim().slice(0, 60);
    const ph = clean(el.placeholder);
    const byId = el.getAttribute('aria-labelledby') && document.getElementById(el.getAttribute('aria-labelledby'));
    const lbl = el.id && document.querySelector(`label[for="${CSS.escape(el.id)}"]`);
    const direct = clean(el.getAttribute('aria-label') || (byId && byId.innerText) || (lbl && lbl.innerText) || (el.closest('label') && el.closest('label').innerText));
    if (direct && !GENERIC.test(direct)) return direct;
    // Forms that use plain divs (such as Google Forms): read the question text just above the box
    // Walk up only while the container holds this one box, so we never read a neighbouring question
    let node = el.parentElement;
    for (let i = 0; i < 8 && node; i++, node = node.parentElement) {
      if (node.querySelectorAll('input:not([type=hidden]),textarea,select').length > 1) break;
      const lines = (node.innerText || '').split('\n').map(clean).filter(x => x && x !== ph && !GENERIC.test(x) && x.length <= 80);
      if (lines.length) return lines[0];
    }
    return ph || clean(el.innerText) || clean(el.value) || clean(el.title) || '';
  }
  function questionOf(el) {
    const GENERIC = /^(your answer|answer|type here|enter text|text|value|input)$/i;
    const clean = t => (t || '').replace(/\s+/g, ' ').replace(/\s*\*\s*$/, '').trim().slice(0, 120);
    let node = el.parentElement;
    for (let i = 0; i < 8 && node; i++, node = node.parentElement) {
      const opts = [...node.querySelectorAll('[role=radio],[role=checkbox],[role=option],input[type=radio],input[type=checkbox]')]
        .map(o => clean(o.getAttribute('aria-label') || o.innerText || o.value));
      const lines = (node.innerText || '').split('\n').map(clean)
        .filter(x => x && !GENERIC.test(x) && !opts.includes(x) && !/required question/i.test(x));
      if (lines.length) return lines[0];
    }
    return '';
  }
  const CHOICE = '[role=radio],[role=checkbox],[role=option],input[type=radio],input[type=checkbox]';
  // True when this option belongs to a question that already has an answer, so the guide moves on
  function questionAnswered(el) {
    if (!el.matches(CHOICE)) return false;
    let g = el; for (let k = 0; k < 5 && g.parentElement; k++) g = g.parentElement;
    return !!g.querySelector('[role=radio][aria-checked=true],[role=option][aria-selected=true],[role=checkbox][aria-checked=true],input[type=radio]:checked,input[type=checkbox]:checked');
  }
  function collect() {
    els = [...document.querySelectorAll('a[href],button,input:not([type=hidden]),select,textarea,[role=button],[role=radio],[role=checkbox],[role=option],[role=listbox],[role=combobox],[role=switch],[role=menuitemradio],[role=menuitemcheckbox]')]
      .filter(el => !host.contains(el) && !doneSet.has(el) && !questionAnswered(el) && !el.matches(SKIP) && el.getBoundingClientRect().width > 0 && labelOf(el)).slice(0, 60);
    return els.map((el, id) => {
      const r = el.getBoundingClientRect(), tag = el.tagName.toLowerCase();
      const isField = /^(input|select|textarea)$/.test(tag) && !['submit','button','radio','checkbox'].includes(el.type);
      const lbl = el.closest('label'), prev = el.previousElementSibling;
      const hint = (isField ? ((lbl && lbl.innerText) || (prev && prev.innerText) || '') : questionOf(el)).replace(/\s+/g, ' ').trim().slice(0, 160);
      return { id, label: labelOf(el), kind: isField ? 'type' : 'tap', filled: !!el.value, area: Math.round(r.width * r.height),
        input_type: el.type || tag, placeholder: el.placeholder || '', required: !!el.required,
        max_length: el.maxLength > 0 ? el.maxLength : 0, hint, options: tag === 'select' ? [...el.options].slice(0, 8).map(o => o.text.trim()) : [] };
    });
  }
  function place() {
    if (!target) return;
    const r = target.getBoundingClientRect(), s = $('spot'), b = $('bubble');
    Object.assign(s.style, { display: 'block', left: r.left - 8 + 'px', top: r.top - 8 + 'px', width: r.width + 16 + 'px', height: r.height + 16 + 'px' });
    b.style.display = 'block'; b.style.left = Math.max(12, Math.min(r.left, innerWidth - 360)) + 'px';
    b.style.top = (r.bottom + 120 > innerHeight ? r.top - b.offsetHeight - 24 : r.bottom + 22) + 'px';
    requestAnimationFrame(place);
  }
  async function step() {
    if (!running || busy || target) return;
    busy = true;
    try {
      const my = ++stepNo;
      // Only labels and flags go to the server. Typed values, passwords and card fields never do.
      const payload = { goal, lang: $('lang').value, url: location.origin + location.pathname, elements: collect(), context: pageText() };
      const res = await chrome.runtime.sendMessage({ type: 'nextStep', payload });
      if (my !== stepNo || !running) return;
      if (!res) { clear(); speak(T('finished')); running = false; return; }
      target = els[res.id]; if (!target) return;
      steps.push({ label: labelOf(target), done: false }); renderSteps();
      target.scrollIntoView({ block: 'center', behavior: 'smooth' });
      speak(res.say); setTimeout(place, 350);
      const t = target, evt = /^(input|select|textarea)$/i.test(t.tagName) ? 'change' : 'click';
      // For choices, the person picks any option in the same question, not only the one we pointed at
      const isChoice = t.matches('[role=radio],[role=checkbox],[role=option],input[type=radio],input[type=checkbox]');
      let groupRoot = t; for (let k = 0; k < 5 && groupRoot.parentElement; k++) groupRoot = groupRoot.parentElement;
      const onChoice = e => {
        if (my !== stepNo || !groupRoot.contains(e.target)) return;
        if (!e.target.closest('[role=radio],[role=checkbox],[role=option],input[type=radio],input[type=checkbox]')) return;
        document.removeEventListener('click', onChoice, true);
        doneSet.add(t); steps[steps.length - 1].done = true; renderSteps(); clear(); setTimeout(step, 500);
      };
      if (isChoice) document.addEventListener('click', onChoice, true);
      t.addEventListener(evt, () => { if (my !== stepNo) return; doneSet.add(t); steps[steps.length - 1].done = true; renderSteps(); clear(); setTimeout(step, 500); }, { once: true });
    } finally { busy = false; }
  }
  $('go').onclick = () => { goal = $('goal').value.trim(); ac.resume(); if (!goal) return speak(T('needGoal')); running = true; steps = []; stepNo++; busy = false; clear(); step(); };

  // Read the page aloud (visible text only; no form values)
  function pageText() {
    const c = document.body.cloneNode(true);
    c.querySelectorAll('script,style,noscript,input,textarea,select,button').forEach(n => n.remove());
    return c.innerText.replace(/\s+/g, ' ').trim().slice(0, 4000);
  }
  $('read').onclick = async () => {
    ac.resume();
    const text = pageText(); if (!text) return speak(T('noText'));
    $('status').textContent = T('reading');
    let res = null;
    try { res = await chrome.runtime.sendMessage({ type: 'read', payload: { text, lang: $('lang').value, url: location.origin + location.pathname } }); } catch (e) {}
    speak(res && res.say ? res.say : T('readFail'));
  };
  $('rep').onclick = () => lastSay && speak(lastSay);
  $('stop').onclick = () => { running = false; stepNo++; clear(); stopAudio(); $('panel').classList.remove('open'); $('fab').style.display = ''; };
  $('mic').onclick = () => {
    ac.resume();
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return speak(T('noMic'));
    const rec = new SR(); rec.lang = $('lang').value; $('status').textContent = T('listening');
    rec.onresult = e => { $('goal').value = e.results[0][0].transcript; $('go').click(); };
    rec.onerror = () => speak(T('noHear'));
    rec.start();
  };
})();