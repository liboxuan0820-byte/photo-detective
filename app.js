/* Photo Detective — AI 照片侦探
 * No build step. No API keys in this file: the user's Gemini key lives only
 * in their browser's localStorage (key: 'pd_gemini_key').
 */
'use strict';

var GEMINI_MODEL = 'gemini-2.5-flash';
var GEMINI_URL = 'https://generativelanguage.googleapis.com/v1beta/models/' + GEMINI_MODEL + ':generateContent';
var MAX_EDGE = 1024;          // downscale longest edge to this before any API call
var KEY_STORAGE = 'pd_gemini_key';
var TODO = 'TODO_PARENT_TO_FILL';

var STRINGS = {
  en: {
    appTitle: 'Photo Detective',
    tagline: 'Upload a photo. AI reads the clues and tells you where — and when — it was taken.',
    uploadHeading: '1. Choose a photo',
    dropTitle: 'Drag & drop a photo here',
    dropSub: 'or',
    browseBtn: 'Browse files',
    uploadNote: 'Images only. Your photo is downscaled in your browser (max 1024px) before it is sent anywhere.',
    clearPhoto: 'Remove photo',
    samplesHeading: '2. Or try a sample photo',
    samplesSub: 'Sample photos come from Wikimedia Commons. Their results are instant demo results — no API key needed.',
    keyHeading: '3. Your Gemini API key (for your own photos)',
    keyNote: 'Live analysis uses Google Gemini (gemini-2.5-flash). The key is free and stays in your browser only.',
    keyLink: 'Get a free key at Google AI Studio',
    keyPlaceholder: 'Paste your Gemini API key',
    saveKey: 'Save key',
    clearKey: 'Forget key',
    keySaved: 'Key saved in this browser only. It never leaves your device except to call Google Gemini.',
    keyCleared: 'Key forgotten. No key is stored in this browser.',
    keyEmpty: 'Paste a key first.',
    keyPresent: 'A key is saved in this browser. You can analyze your own photos.',
    keyMissing: 'No key saved yet. Paste one above to analyze your own photos.',
    analyzeBtn: 'Analyze photo',
    analyzeHint: 'Upload a photo first, or pick a sample below to see a demo result.',
    analyzeDemoHint: 'Sample photos show an instant demo result — upload your own photo for a live AI analysis.',
    analyzing: 'Analyzing… this usually takes a few seconds.',
    analyzeNeedPhoto: 'Choose a photo first.',
    analyzeNeedKey: 'Paste your Gemini API key above first — it is free from Google AI Studio.',
    resultsHeading: 'The verdict',
    fCountry: 'Country',
    fCity: 'City / place',
    fTime: 'Time of day',
    fSeason: 'Season',
    fYear: 'Year (estimate)',
    fConfidence: 'Confidence',
    clueHeading: 'How the AI got there — clue by clue',
    mapHeading: 'On the map',
    mapNote: 'Pin placed by geocoding the inferred place name (OpenStreetMap / Nominatim). It marks the place name, not the exact camera position.',
    mapFailed: 'Could not place this on a map — the place name could not be geocoded.',
    limitsHeading: 'Limitations — read this first',
    limit1: 'The AI only works with what is visible. Generic indoor photos, plain skies, beaches or empty roads with no signs, text, vegetation or landmarks usually come back with low confidence — and the app says so instead of guessing.',
    limit2: 'Guesses can be wrong, especially between places that look alike (similar architecture, same language, same car models). Treat every result as a best guess, not a fact.',
    limit3: 'The year estimate is rough: it leans on car models, phone designs, fashion and image quality, and it can easily be off by several years.',
    limit4: 'No photo ever leaves your browser except the one you choose to analyze, which is sent to Google Gemini for that single analysis. Your API key is stored only in your browser\'s local storage and never in any file.',
    footer1: 'Built for AI OpenBuild on Devpost. Sample photos: Wikimedia Commons. Map: OpenStreetMap contributors, geocoding: Nominatim.',
    footer2: 'AI assistance is disclosed: this app was built with AI help, and its live analysis is done by Google Gemini.',
    errNotImage: 'That file is not an image. Please choose an image file (JPG, PNG, WebP…).',
    errRead: 'Could not read that file. Please try another photo.',
    errBadKey: 'Google rejected the API key. Check the key you pasted (it starts with "AIza") and save it again.',
    errQuota: 'The request was refused, probably because the free quota for this key is used up. Wait a while or make a new key in Google AI Studio.',
    errNetwork: 'Could not reach Google Gemini. Check your internet connection and try again.',
    errBadReply: 'Gemini replied, but the reply was not in the expected format. Please try again.',
    errGeneric: 'Something went wrong while analyzing. Please try again.',
    errSamples: 'Could not load the sample photos. Check your connection and reload the page.',
    pendingNotice: 'Demo analysis for this sample has not been filled in yet — the photo is shown, but there is no verdict to display.',
    demoNote: 'Demo result — from the built-in sample data, not a live AI call.',
    downscaled: 'Downscaled to',
    unknown: 'unknown'
  },
  zh: {
    appTitle: 'AI 照片侦探',
    tagline: '传一张照片，AI 从线索里推断它是在哪里、什么时候拍的。',
    uploadHeading: '1. 选一张照片',
    dropTitle: '把照片拖到这里',
    dropSub: '或者',
    browseBtn: '从文件里选',
    uploadNote: '仅支持图片。照片会在你的浏览器里先缩小（最长边 1024px），再发出去。',
    clearPhoto: '移除照片',
    samplesHeading: '2. 或者试试示例照片',
    samplesSub: '示例照片来自 Wikimedia Commons。它们的结果是内置的演示结果，不用 API 密钥。',
    keyHeading: '3. 你的 Gemini API 密钥（分析自己的照片时用）',
    keyNote: '实时分析用的是 Google Gemini（gemini-2.5-flash）。密钥免费，只存在你的浏览器里。',
    keyLink: '去 Google AI Studio 免费领一个密钥',
    keyPlaceholder: '粘贴你的 Gemini API 密钥',
    saveKey: '保存密钥',
    clearKey: '删除密钥',
    keySaved: '密钥已只保存在这个浏览器里。它只会在调用 Google Gemini 时发出去。',
    keyCleared: '密钥已删除，这个浏览器里不再保存任何密钥。',
    keyEmpty: '请先粘贴密钥。',
    keyPresent: '这个浏览器里已保存密钥，可以分析你自己的照片了。',
    keyMissing: '还没保存密钥。想分析自己的照片，请先在上面粘贴一个。',
    analyzeBtn: '分析照片',
    analyzeHint: '先上传一张照片，或点一张示例照片看演示结果。',
    analyzeDemoHint: '示例照片直接显示演示结果——想用 AI 实时分析，请上传你自己的照片。',
    analyzing: '正在分析…一般只要几秒钟。',
    analyzeNeedPhoto: '请先选一张照片。',
    analyzeNeedKey: '请先在上面粘贴你的 Gemini API 密钥——在 Google AI Studio 免费领。',
    resultsHeading: '结论',
    fCountry: '国家',
    fCity: '城市 / 地点',
    fTime: '一天中的时间',
    fSeason: '季节',
    fYear: '年份（估计）',
    fConfidence: '可信度',
    clueHeading: 'AI 是怎么推断出来的——一条线索一条线索',
    mapHeading: '在地图上',
    mapNote: '图钉是根据推断出的地名查出来的（OpenStreetMap / Nominatim），标的是地名，不是精确的拍摄位置。',
    mapFailed: '没法在地图上标出——查不到这个地名。',
    limitsHeading: '局限性——先看这个',
    limit1: 'AI 只能看照片里有的东西。普通的室内照片、空无一物的天空、海滩或空路，没有招牌、文字、植被或地标，通常只会得到低可信度——应用会直接这么说，而不是瞎猜。',
    limit2: '推断可能出错，尤其是在长得很像的地方之间（相似的建筑、同一种语言、同款车型）。请把每个结果都当作“最可能的猜测”，而不是事实。',
    limit3: '年份估计很粗：主要靠车型、手机款式、穿衣风格和画质来判断，很容易差好几年。',
    limit4: '照片永远不会离开你的浏览器，除非是你主动选择分析的那一张，它只会被发给 Google Gemini 做这一次分析。你的 API 密钥只存在浏览器的本地存储里，绝不会写进任何文件。',
    footer1: '为 Devpost 上的 AI OpenBuild 黑客松制作。示例照片：Wikimedia Commons。地图：OpenStreetMap 贡献者，地理编码：Nominatim。',
    footer2: 'AI 参与声明：这个应用是在 AI 协助下开发的，实时分析由 Google Gemini 完成。',
    errNotImage: '这个文件不是图片，请选一个图片文件（JPG、PNG、WebP……）。',
    errRead: '读不到这个文件，请换一张照片试试。',
    errBadKey: 'Google 拒绝了这个 API 密钥。请检查粘贴的密钥（以 AIza 开头），重新保存。',
    errQuota: '请求被拒绝，很可能是这个密钥的免费额度用完了。等一会儿，或去 Google AI Studio 换个新密钥。',
    errNetwork: '连不上 Google Gemini，请检查网络后重试。',
    errBadReply: 'Gemini 回复了，但格式不对。请重试。',
    errGeneric: '分析时出了点问题，请重试。',
    errSamples: '示例照片加载失败，请检查网络后刷新页面。',
    pendingNotice: '这张示例照片的演示分析还没填好——只展示照片，暂无结论。',
    demoNote: '演示结果——来自内置示例数据，不是实时 AI 调用。',
    downscaled: '已缩小到',
    unknown: '未知'
  }
};

var lang = 'en';
var samples = [];
var currentPhoto = null;   // { dataUrl, base64, mime, width, height, source: 'upload'|'sample', sampleId, credit }
var mapInstance = null;

function t(key) { return (STRINGS[lang] && STRINGS[lang][key]) || STRINGS.en[key] || key; }
function $(id) { return document.getElementById(id); }

function applyLang() {
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  document.querySelectorAll('[data-i18n]').forEach(function (el) {
    el.textContent = t(el.getAttribute('data-i18n'));
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
    el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph')));
  });
  $('langToggle').textContent = lang === 'en' ? '中文' : 'EN';
  updateKeyStatus();
  updateAnalyzeState();
}

function showError(msg) {
  var box = $('errorBox');
  box.textContent = msg;
  box.hidden = false;
}
function clearError() { $('errorBox').hidden = true; $('errorBox').textContent = ''; }

/* ---------- API key: localStorage only ---------- */
function getKey() {
  try { return (localStorage.getItem(KEY_STORAGE) || '').trim(); } catch (e) { return ''; }
}
function updateKeyStatus() {
  $('keyStatus').textContent = getKey() ? t('keyPresent') : t('keyMissing');
}

/* ---------- Samples ---------- */
function loadSamples() {
  return fetch('samples.json')
    .then(function (res) {
      if (!res.ok) throw new Error('samples fetch failed');
      return res.json();
    })
    .then(function (data) {
      samples = data.samples || [];
      renderSamples();
      maybeOpenDeepLink();
    })
    .catch(function () { showError(t('errSamples')); });
}

function renderSamples() {
  var row = $('sampleRow');
  row.innerHTML = '';
  samples.forEach(function (s) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'sample-card';
    btn.setAttribute('data-sample-id', s.id);
    var img = document.createElement('img');
    img.src = s.imageUrl;
    img.alt = s.place;
    img.loading = 'lazy';
    img.referrerPolicy = 'no-referrer';
    var label = document.createElement('span');
    label.textContent = s.place;
    btn.appendChild(img);
    btn.appendChild(label);
    btn.addEventListener('click', function () { selectSample(s); });
    row.appendChild(btn);
  });
}

/* Deep link: ?sample=<id> opens that sample's analysis on load (handy for
 * demo videos and direct links). Unknown ids are ignored. */
function maybeOpenDeepLink() {
  var id = null;
  try { id = new URLSearchParams(window.location.search).get('sample'); } catch (e) { /* no URL API */ }
  if (!id) return;
  var match = null;
  samples.forEach(function (s) { if (s.id === id) match = s; });
  if (match) selectSample(match);
}

function isTodoAnalysis(a) {
  if (!a) return true;
  return [a.country, a.city, a.time_of_day, a.season, a.year_estimate, a.confidence, a.summary]
    .some(function (v) { return v === TODO || v === undefined || v === null || v === ''; }) ||
    !Array.isArray(a.clues) || a.clues.length === 0 ||
    a.clues.some(function (c) { return !c || c.observation === TODO || c.inference === TODO; });
}

function selectSample(s) {
  clearError();
  document.querySelectorAll('.sample-card').forEach(function (el) {
    el.classList.toggle('selected', el.getAttribute('data-sample-id') === s.id);
  });
  currentPhoto = {
    dataUrl: s.imageUrl, base64: null, mime: 'image/jpeg',
    width: null, height: null, source: 'sample', sampleId: s.id, credit: s.source || ''
  };
  $('previewArea').hidden = true;
  updateAnalyzeState();
  if (isTodoAnalysis(s.analysis)) {
    showPendingDemo(s);
  } else {
    showResult(s.analysis, { demo: true, imageUrl: s.imageUrl, credit: s.source || '' });
  }
}

function showPendingDemo(s) {
  var sec = $('resultsSection');
  sec.hidden = false;
  $('demoBadge').hidden = false;
  $('pendingNotice').hidden = false;
  $('pendingNotice').textContent = t('pendingNotice');
  $('resultBody').hidden = true;
  sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ---------- Upload + downscale ---------- */
function handleFile(file) {
  clearError();
  if (!file || file.type.indexOf('image/') !== 0) { showError(t('errNotImage')); return; }
  var reader = new FileReader();
  reader.onload = function () {
    var img = new Image();
    img.onload = function () {
      var w = img.naturalWidth, h = img.naturalHeight;
      var scale = Math.min(1, MAX_EDGE / Math.max(w, h));
      var nw = Math.round(w * scale), nh = Math.round(h * scale);
      var canvas = document.createElement('canvas');
      canvas.width = nw; canvas.height = nh;
      canvas.getContext('2d').drawImage(img, 0, 0, nw, nh);
      var dataUrl = canvas.toDataURL('image/jpeg', 0.85);
      currentPhoto = {
        dataUrl: dataUrl,
        base64: dataUrl.split(',')[1],
        mime: 'image/jpeg',
        width: nw, height: nh, source: 'upload', sampleId: null, credit: ''
      };
      document.querySelectorAll('.sample-card').forEach(function (el) { el.classList.remove('selected'); });
      $('previewImg').src = dataUrl;
      $('previewMeta').textContent = file.name + ' — ' + w + '×' + h + ' → ' + t('downscaled') + ' ' + nw + '×' + nh;
      $('previewArea').hidden = false;
      $('resultsSection').hidden = true;
      updateAnalyzeState();
    };
    img.onerror = function () { showError(t('errRead')); };
    img.src = reader.result;
  };
  reader.onerror = function () { showError(t('errRead')); };
  reader.readAsDataURL(file);
}

function updateAnalyzeState() {
  var btn = $('analyzeBtn');
  var hint = $('analyzeHint');
  if (!currentPhoto) {
    btn.disabled = true;
    hint.textContent = t('analyzeHint');
  } else if (currentPhoto.source === 'sample') {
    btn.disabled = true; // samples use instant demo results, not the live call
    hint.textContent = t('analyzeDemoHint');
  } else {
    btn.disabled = false;
    hint.textContent = t('analyzeHint');
  }
}

/* ---------- Gemini live analysis ---------- */
function buildPrompt() {
  var language = lang === 'zh' ? 'Chinese' : 'English';
  return 'You are a photo detective. Look carefully at this photo and infer where and when it was taken, using only visible evidence: light and shadows, signs and text, language on signs, architecture, vegetation, vehicles and license plates, clothing, image quality and style.\n\n' +
    'Respond in ' + language + ' with STRICT JSON only, no markdown fences, no extra text:\n' +
    '{"country": "...", "city": "...", "time_of_day": "...", "season": "...", "year_estimate": "...", "confidence": 0, "clues": [{"observation": "...", "inference": "..."}], "summary": "..."}\n\n' +
    'Rules:\n' +
    '- confidence is an integer 0-100 reflecting how strong the visible evidence is.\n' +
    '- If a field cannot be determined from the photo, use "unknown".\n' +
    '- Do NOT invent a specific street address unless a sign in the photo actually shows it.\n' +
    '- Give 3-6 clues. Each clue states one concrete thing you can see (observation) and what it tells you (inference).\n' +
    '- If the photo is generic (indoor room, plain sky, empty beach or road with no geographic clues), say so in the summary and set confidence below 30.\n' +
    '- summary is 1-2 sentences.';
}

function analyzePhoto() {
  clearError();
  if (!currentPhoto) { showError(t('analyzeNeedPhoto')); return; }
  if (currentPhoto.source === 'sample') {
    // Samples are demo-only; this path should not normally happen.
    return;
  }
  var key = getKey();
  if (!key) { showError(t('analyzeNeedKey')); $('apiKeyInput').focus(); return; }
  if (!currentPhoto.base64) { showError(t('errRead')); return; }

  var btn = $('analyzeBtn');
  btn.disabled = true;
  btn.textContent = t('analyzing');

  fetch(GEMINI_URL + '?key=' + encodeURIComponent(key), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{
        parts: [
          { text: buildPrompt() },
          { inline_data: { mime_type: currentPhoto.mime, data: currentPhoto.base64 } }
        ]
      }],
      generationConfig: { temperature: 0.2, responseMimeType: 'application/json' }
    })
  })
    .then(function (res) {
      if (!res.ok) {
        var err = new Error('gemini http ' + res.status);
        err.status = res.status;
        throw err;
      }
      return res.json();
    })
    .then(function (data) {
      var text = data && data.candidates && data.candidates[0] &&
        data.candidates[0].content && data.candidates[0].content.parts &&
        data.candidates[0].content.parts[0] && data.candidates[0].content.parts[0].text;
      if (!text) throw new Error('empty reply');
      var clean = text.replace(/```json|```/g, '').trim();
      var analysis = JSON.parse(clean);
      if (!analysis || typeof analysis !== 'object' || !Array.isArray(analysis.clues)) {
        throw new Error('bad json');
      }
      showResult(analysis, { demo: false, imageUrl: currentPhoto.dataUrl, credit: '' });
    })
    .catch(function (err) {
      if (err && err.status === 400) showError(t('errBadKey'));
      else if (err && err.status === 429) showError(t('errQuota'));
      else if (err && err.message === 'Failed to fetch') showError(t('errNetwork'));
      else if (err && (err.message === 'empty reply' || err.message === 'bad json')) showError(t('errBadReply'));
      else if (err instanceof TypeError) showError(t('errNetwork'));
      else showError(t('errGeneric'));
    })
    .finally(function () {
      btn.disabled = false;
      btn.textContent = t('analyzeBtn');
      updateAnalyzeState();
    });
}

/* ---------- Results ---------- */
function showResult(analysis, opts) {
  var sec = $('resultsSection');
  sec.hidden = false;
  $('demoBadge').hidden = !opts.demo;
  $('pendingNotice').hidden = true;
  $('resultBody').hidden = false;
  $('resultImg').src = opts.imageUrl;
  $('resultCredit').textContent = opts.credit || '';
  $('rCountry').textContent = analysis.country || t('unknown');
  $('rCity').textContent = analysis.city || t('unknown');
  $('rTime').textContent = analysis.time_of_day || t('unknown');
  $('rSeason').textContent = analysis.season || t('unknown');
  $('rYear').textContent = analysis.year_estimate || t('unknown');
  var conf = Math.max(0, Math.min(100, parseInt(analysis.confidence, 10) || 0));
  $('rConfidenceNum').textContent = conf + '%';
  var bar = $('rConfidenceBar');
  bar.style.width = conf + '%';
  bar.className = 'confidence-fill ' + (conf < 40 ? 'low' : conf < 70 ? 'mid' : 'high');
  $('rSummary').textContent = analysis.summary || '';
  var list = $('clueList');
  list.innerHTML = '';
  (analysis.clues || []).forEach(function (c) {
    var li = document.createElement('li');
    var obs = document.createElement('p');
    obs.className = 'clue-obs';
    obs.textContent = c.observation || '';
    var inf = document.createElement('p');
    inf.className = 'clue-inf';
    inf.textContent = c.inference || '';
    li.appendChild(obs);
    li.appendChild(inf);
    list.appendChild(li);
  });
  sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
  placeOnMap(analysis.city, analysis.country);
}

/* ---------- Map (Leaflet + Nominatim, graceful failure) ---------- */
function placeOnMap(city, country) {
  var wrap = $('mapWrap');
  wrap.hidden = true;
  $('mapNote').textContent = '';
  if (typeof L === 'undefined') return; // Leaflet CDN failed: skip map silently
  var query = [city, country].filter(function (v) { return v && v !== t('unknown') && v.toLowerCase() !== 'unknown'; }).join(', ');
  if (!query) return;
  fetch('https://nominatim.openstreetmap.org/search?format=json&limit=1&q=' + encodeURIComponent(query), {
    headers: { 'Accept': 'application/json' }
  })
    .then(function (res) { if (!res.ok) throw new Error('nominatim'); return res.json(); })
    .then(function (results) {
      if (!results || !results.length) { $('mapNote').textContent = t('mapFailed'); wrap.hidden = false; return; }
      var lat = parseFloat(results[0].lat), lon = parseFloat(results[0].lon);
      if (isNaN(lat) || isNaN(lon)) { $('mapNote').textContent = t('mapFailed'); wrap.hidden = false; return; }
      wrap.hidden = false;
      if (mapInstance) { mapInstance.remove(); mapInstance = null; }
      mapInstance = L.map('map').setView([lat, lon], city && city !== t('unknown') ? 12 : 5);
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }).addTo(mapInstance);
      L.marker([lat, lon]).addTo(mapInstance).bindPopup(query).openPopup();
      $('mapNote').textContent = t('mapNote');
      setTimeout(function () { if (mapInstance) mapInstance.invalidateSize(); }, 100);
    })
    .catch(function () {
      $('mapNote').textContent = t('mapFailed');
      wrap.hidden = false;
    });
}

/* ---------- Wiring ---------- */
document.addEventListener('DOMContentLoaded', function () {
  applyLang();
  loadSamples();

  $('langToggle').addEventListener('click', function () {
    lang = lang === 'en' ? 'zh' : 'en';
    applyLang();
  });

  var dz = $('dropZone');
  dz.addEventListener('click', function (e) {
    if (e.target.tagName !== 'LABEL') $('fileInput').click();
  });
  dz.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); $('fileInput').click(); }
  });
  ['dragenter', 'dragover'].forEach(function (ev) {
    dz.addEventListener(ev, function (e) { e.preventDefault(); dz.classList.add('drag-over'); });
  });
  ['dragleave', 'drop'].forEach(function (ev) {
    dz.addEventListener(ev, function (e) { e.preventDefault(); dz.classList.remove('drag-over'); });
  });
  dz.addEventListener('drop', function (e) {
    var f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    if (f) handleFile(f);
  });
  $('fileInput').addEventListener('change', function (e) {
    if (e.target.files && e.target.files[0]) handleFile(e.target.files[0]);
    e.target.value = '';
  });

  $('clearPhotoBtn').addEventListener('click', function () {
    currentPhoto = null;
    $('previewArea').hidden = true;
    $('resultsSection').hidden = true;
    updateAnalyzeState();
  });

  $('saveKeyBtn').addEventListener('click', function () {
    var v = $('apiKeyInput').value.trim();
    if (!v) { $('keyStatus').textContent = t('keyEmpty'); return; }
    try { localStorage.setItem(KEY_STORAGE, v); } catch (e) { /* storage unavailable */ }
    $('apiKeyInput').value = '';
    $('keyStatus').textContent = t('keySaved');
  });
  $('clearKeyBtn').addEventListener('click', function () {
    try { localStorage.removeItem(KEY_STORAGE); } catch (e) { /* ignore */ }
    $('apiKeyInput').value = '';
    $('keyStatus').textContent = t('keyCleared');
  });

  $('analyzeBtn').addEventListener('click', analyzePhoto);
});
