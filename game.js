// ============================================================
//  みらいクエスト  〜自分の人生は、自分で切り開ける〜
// ============================================================
const $app = document.getElementById('app');
const yen = n => (n < 0 ? '-' : '') + Math.abs(Math.round(n)).toLocaleString() + '円';
const man = n => (Math.round(n / 1000) / 10) + '万円';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const shuffle = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(v => v[1]);

// ---------------- サウンド ----------------
let soundOn = true, actx = null;
function tone(freqs, dur = .12, type = 'triangle', gap = .09, vol = .12) {
  if (!soundOn) return;
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    freqs.forEach((f, i) => {
      const o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime + i * gap;
      o.type = type; o.frequency.value = f;
      g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dur + .2);
      o.connect(g).connect(actx.destination); o.start(t); o.stop(t + dur + .25);
    });
  } catch (e) { }
}
const SFX = {
  click: () => tone([660], .05, 'sine', 0, .08),
  good: () => tone([523, 659, 784, 1047], .12),
  bad: () => tone([330, 247], .25, 'sawtooth', .18, .06),
  coin: () => tone([988, 1319], .08, 'square', .07, .05),
  fanfare: () => tone([523, 523, 523, 659, 784, 659, 784, 1047], .16, 'triangle', .14),
};
document.getElementById('sound-btn').onclick = e => { soundOn = !soundOn; e.target.textContent = soundOn ? '🔊' : '🔇'; };

// ---------------- 演出：星と紙吹雪 ----------------
(() => { const s = document.getElementById('stars'); for (let i = 0; i < 70; i++) { const d = document.createElement('i'); d.style.left = Math.random() * 100 + '%'; d.style.top = Math.random() * 100 + '%'; d.style.animationDelay = (Math.random() * 3) + 's'; s.appendChild(d); } })();
const cv = document.getElementById('fx'), cx = cv.getContext('2d'); let parts = [];
function resize() { cv.width = innerWidth; cv.height = innerHeight; } addEventListener('resize', resize); resize();
function confetti(n = 120, emoji) {
  const cols = ['#f2c94c', '#f26b5b', '#2f80ed', '#2a9d8f', '#ffffff', '#ff9ad5'];
  for (let i = 0; i < n; i++) parts.push({ x: innerWidth / 2 + (Math.random() - .5) * 200, y: innerHeight / 3, vx: (Math.random() - .5) * 14, vy: -Math.random() * 14 - 4, r: Math.random() * 6 + 4, c: cols[i % cols.length], a: Math.random() * 6, life: 160, e: emoji && Math.random() < .3 ? emoji : null });
}
(function loop() {
  cx.clearRect(0, 0, cv.width, cv.height);
  parts = parts.filter(p => p.life-- > 0);
  parts.forEach(p => {
    p.vy += .35; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.a += .2;
    cx.save(); cx.translate(p.x, p.y); cx.rotate(p.a); cx.globalAlpha = Math.min(1, p.life / 40);
    if (p.e) { cx.font = '24px serif'; cx.fillText(p.e, 0, 0); } else { cx.fillStyle = p.c; cx.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); }
    cx.restore();
  });
  requestAnimationFrame(loop);
})();
let toastTimer;
function toast(msg) { const t = document.getElementById('toast'); t.innerHTML = msg; t.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2800); }

// ---------------- データ ----------------
const STATS = [
  { k: 'know', n: '知識', ic: '📚', c: '#2f80ed' },
  { k: 'skill', n: 'スキル', ic: '💻', c: '#a66bff' },
  { k: 'trust', n: '信頼', ic: '🤝', c: '#2a9d8f' },
  { k: 'heart', n: 'こころ', ic: '💖', c: '#f26b5b' },
  { k: 'health', n: 'けんこう', ic: '💪', c: '#27ae60' },
  { k: 'bond', n: 'つながり', ic: '🌈', c: '#f2c94c' },
];
const DREAMS = [
  { id: 'apparel', ic: '👗', nm: 'アパレル', ds: '服で人をワクワクさせる', qual: '色彩検定', co: 'ファッション企画', future: '自分のブランドの服が、お店にならんでいる' },
  { id: 'game', ic: '🎮', nm: 'ゲーム開発', ds: 'みんなが夢中になるゲームを作る', qual: 'ITパスポート', co: 'ゲーム開発', future: '自分が作ったゲームで、たくさんの子どもが笑っている' },
  { id: 'edu', ic: '🧑‍🏫', nm: '人材教育・人材斡旋', ds: '人の可能性を広げる', qual: '秘書検定', co: '人材サービス', future: '後輩たちの「やりたい」を応援する仕事をしている' },
  { id: 'tele', ic: '📡', nm: '通信工事', ds: '街のインフラを支える', qual: '第二種電気工事士', co: '通信設備', future: '自分がつないだ電波で、街の人の毎日を支えている' },
  { id: 'ai', ic: '🤖', nm: 'AI関連', ds: '未来の技術をつくる', qual: 'ITパスポート', co: 'AI・IT', future: '自分の作ったAIが、困っている人を助けている' },
  { id: 'own', ic: '🚀', nm: '自分の会社をつくる', ds: '20代で起業する！', qual: '簿記3級', co: 'ベンチャー', future: '仲間と一緒に、自分の会社を動かしている' },
];
const ACTIONS = [
  { id: 'study', ic: '📚', nm: '資格の勉強', ds: '知識UP・資格に近づく', d: { know: 14 } },
  { id: 'school', ic: '🏫', nm: '毎日学校に行く', ds: '遅刻・欠席をしない', d: { trust: 14, health: 3 } },
  { id: 'baito', ic: '🏪', nm: 'バイトに挑戦', ds: 'お金＋社会経験（月3万円）', d: { skill: 8, bond: 4, health: -4 }, money: 30000 },
  { id: 'hobby', ic: '🎸', nm: '熱中できる趣味', ds: '自分で気分を整える力', d: { heart: 15 } },
  { id: 'consult', ic: '🗣️', nm: '職員さんに相談', ds: '頼れる大人とつながる', d: { bond: 14 } },
  { id: 'pc', ic: '⌨️', nm: 'PC・タイピング練習', ds: 'Word・Excelは社会の武器', d: { skill: 14, know: 3 } },
  { id: 'money', ic: '💴', nm: 'お金の勉強', ds: '給与明細・税金・保険', d: { know: 6, skill: 5 } },
  { id: 'health', ic: '🦷', nm: '健康チェック', ds: '歯医者・眼鏡・保険証の使い方', d: { health: 16 } },
  { id: 'solo', ic: '🚃', nm: '1人行動の練習', ds: '1人で電車・買い物・手続き', d: { heart: 6, skill: 6, trust: 2 } },
];
const TERMS = ['1年生・前期', '1年生・後期', '2年生・前期', '2年生・後期', '3年生・前期', '3年生・後期'];

const EVENTS = [
  {
    art: 'phone', t: '📸 SNSのワナ', q: '友達と部屋で撮った写真。すごくよく撮れた！…でも、<b>制服と名札</b>と<b>部屋の窓の外の景色</b>が写ってる。SNSにのせる？',
    a: [
      { t: 'いい写真だし、そのままのせる！', good: false, d: { trust: -8, heart: -4 }, r: '制服・名札・景色から、<b>学校や住んでいる場所が特定</b>されることがあるよ。一度ネットに出た情報は<b>消せない</b>。就職のときに調べられることもあるんだ。' },
      { t: '写っちゃいけないものがないか確認。今回はのせない', good: true, d: { trust: 6, know: 4 }, r: 'ナイス判断！<b>制服・名札・部屋の背景・位置がわかる写真</b>はSNSにのせない。自分と仲間を守るルールだよ。' },
    ]
  },
  {
    art: 'school', t: '⏰ 朝がつらい…', q: '夜中までスマホで動画を見ちゃって、朝ぜんぜん起きられない。今日の1時間目は苦手な教科…',
    a: [
      { t: '今日くらい休んじゃおう', good: false, d: { trust: -8, health: -3 }, r: '「今日くらい」がクセになると、社会に出てからも遅刻・欠席が続いてしまう。会社は<b>出席の記録</b>をちゃんと見ているよ。' },
      { t: 'がんばって行く。今夜から寝る1時間前にスマホを置く！', good: true, d: { trust: 5, health: 8 }, r: 'すばらしい！<b>睡眠・食事のリズム</b>は、社会に出る前の大事な「資本」。完璧じゃなくていい、<b>続けられること</b>が大事。' },
    ]
  },
  {
    art: 'phone', t: '⚠️ あやしいDMが来た', q: '知らない人からDM。<br>「<b>1日で5万円！</b>スマホでカンタンなお仕事。まずは身分証の写真を送ってね😊」',
    a: [
      { t: '5万円！？やってみたい…', good: false, d: { trust: -15, heart: -10 }, r: 'これは<b>「闇バイト」</b>。犯罪の手伝いをさせられて、身分証を送ると脅されて抜けられなくなる。今回は職員さんが気づいて止めてくれた…！<br><b>「うまい話」は100%疑う。</b>' },
      { t: '返信せずにブロック。職員さんに報告する', good: true, d: { trust: 8, bond: 6 }, r: 'カンペキ！<b>簡単・高収入をうたう話は詐欺</b>。ひとりで抱えずに大人に話せたのが最高の行動だよ。' },
    ]
  },
  {
    art: 'school', t: '❓ 授業がわからない', q: '数学の授業、途中からまったくわからなくなっちゃった。まわりはみんなわかってるっぽい…',
    a: [
      { t: 'わかったフリをしておく', good: false, d: { know: -5, heart: -3 }, r: 'わからないままにすると、どんどん積み重なってしまう。社会に出てからも同じだよ。' },
      { t: '放課後、先生に「ここがわからないです」と聞きに行く', good: true, d: { know: 9, bond: 4 }, r: '<b>「わからない」を聞く勇気</b>は、社会人で生き抜くための大きな武器！聞ける人は、どんどん伸びるよ。' },
    ]
  },
  {
    art: 'phone', t: '📱 先輩からのお願い', q: '知り合いの先輩から「お前の名前でスマホを契約して、オレに貸してくれない？<b>お礼に1万円</b>あげるよ」',
    a: [
      { t: '先輩だし…1万円もらえるならいいか', good: false, d: { trust: -12, heart: -6 }, money: -20000, r: 'これは<b>「名義貸し」</b>。料金を払わされたり、犯罪に使われたりする。<b>君の名前で借金が残る</b>ことも。今回は2万円の請求が来てしまった…' },
      { t: 'きっぱり断る。困ったら職員さんに相談', good: true, d: { trust: 6, heart: 4 }, r: 'えらい！<b>スマホの名義貸し・クレカの不正利用</b>は、大人のワナの代表。断る力は自分を守る力だよ。' },
    ]
  },
  {
    art: 'school', t: '🗂️ 進路面談', q: '職員さん「もうすぐ卒業だね。ひとり暮らしの準備で、何か聞いておきたいことある？」',
    a: [
      { t: '特にないです。なんとかなると思います', good: false, d: { heart: -2 }, r: '実は、<b>知らないと損をする支援金</b>がたくさんあるんだ。聞かなかったので、今回はもらいそびれてしまった…。' },
      { t: '「使える制度を全部教えてください！」', good: true, d: { know: 6, bond: 8 }, flag: 'support', r: '大正解！<br>🎓 <b>給付型奨学金</b>：返さなくていい<br>🏠 <b>自立支援資金</b>：敷金などを貸付。5年働けば返済免除の場合も<br>🛋️ <b>身支度金</b>：家具・家電など新生活の準備を補助<br>（制度は地域・年度で変わるので、必ず職員さんに確認！）' },
    ]
  },
];

// ---------------- 状態 ----------------
let S;
function newState() {
  S = { name: '', dream: null, st: { know: 25, skill: 20, trust: 30, heart: 45, health: 45, bond: 25 }, money: 0, flags: {}, badges: [], counts: {}, job: null, net: 0, budget: null, month: 0, stage: '' };
}

// ---------------- HUD ----------------
function hud(show = true) {
  document.getElementById('hud').classList.toggle('hidden', !show);
  if (!show) return;
  document.getElementById('hud-stage').textContent = S.stage;
  document.getElementById('hud-money').textContent = '💰 ' + yen(S.money);
  const box = document.getElementById('hud-stats');
  if (!box.children.length) box.innerHTML = STATS.map(s => `<div class="stat" id="st-${s.k}">${s.ic} ${s.n} <span></span><div class="bar"><b style="background:${s.c}"></b></div></div>`).join('');
  STATS.forEach(s => {
    const el = document.getElementById('st-' + s.k); const v = S.st[s.k];
    el.querySelector('span').textContent = v; el.querySelector('b').style.width = v + '%';
  });
}
function apply(d = {}, money = 0) {
  let html = '';
  for (const k in d) {
    const before = S.st[k]; S.st[k] = Math.max(0, Math.min(100, S.st[k] + d[k]));
    const s = STATS.find(x => x.k === k); const diff = S.st[k] - before;
    if (diff) {
      html += `<span class="delta ${diff > 0 ? 'up' : 'down'}">${s.ic}${s.n} ${diff > 0 ? '+' : ''}${diff}</span>`;
      const el = document.getElementById('st-' + k); if (el) { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }
    }
  }
  if (money) { S.money += money; html += `<span class="delta ${money > 0 ? 'up' : 'down'}">💰 ${money > 0 ? '+' : ''}${yen(money)}</span>`; if (money > 0) SFX.coin(); }
  hud(); return html;
}
function badge(name) { if (S.badges.includes(name)) return; S.badges.push(name); toast('🏅 バッジ獲得！「' + name + '」'); confetti(60, '⭐'); SFX.fanfare(); }

const SENPAI = '🧑‍🎓';
function say(text, who = 'ミライ先輩', ic = SENPAI) {
  return `<div class="speech"><div class="speaker">${ic}</div><div class="speaker-name">${who}</div>${text}</div>`;
}
function render(html) { $app.innerHTML = `<div class="screen">${html}</div>`; scrollTo({ top: 0, behavior: 'smooth' }); }
function on(sel, fn) { $app.querySelectorAll(sel).forEach(el => el.addEventListener('click', e => { SFX.click(); fn(el, e); })); }

// ============================================================
//  画面
// ============================================================
function title() {
  newState(); hud(false);
  render(`
  ${artHTML('sunrise')}
  <h1 class="title">みらいクエスト</h1>
  <div class="subtitle">〜 自分の人生は、自分で切り開ける 〜</div>
  <p class="center lead">高校3年間 → 就職 → ひとり暮らし。<br>きみの「選択」で、未来が変わるシミュレーションゲーム。</p>
  <div class="row"><button class="btn" id="start">▶ はじめる</button></div>
  <p class="center note" style="margin-top:20px">プレイ時間：約15分 ／ 音が出ます（右上でOFFにできます）</p>`);
  on('#start', intro);
}

function intro() {
  render(`
  ${artHTML('sunrise')}
  ${say('はじめまして！ぼくは<b>ミライ先輩</b>。きみと同じように施設で暮らしていたこともあって、今は社会人として働いているよ。')}
  ${say('将来を決めるのは、<b>きみ自身</b>。でも、未来の土台が決まるのは<b>学生時代</b>なんだ。<br>このゲームで、高校生活からひとり暮らしまでを<b>先に体験</b>してみよう！')}
  <div class="panel center"><p>まずは、きみの名前を教えて！</p>
  <input class="name" id="nm" maxlength="10" placeholder="ニックネーム">
  <div class="row"><button class="btn" id="go" disabled>決定！</button></div></div>`);
  const nm = document.getElementById('nm'), go = document.getElementById('go');
  nm.addEventListener('input', () => go.disabled = !nm.value.trim());
  nm.addEventListener('keydown', e => { if (e.key === 'Enter' && nm.value.trim()) go.click(); });
  on('#go', () => { S.name = nm.value.trim(); chooseDream(); });
  nm.focus();
}

function chooseDream() {
  render(`
  <h2>🌟 ${S.name}さんは将来、何をやりたい？</h2>
  ${say('突然だけど…きみには<b>やりたいこと</b>はある？<br>まだはっきりしなくても大丈夫。「ちょっと気になる」でOK！')}
  <div class="cards">${DREAMS.map(d => `<button class="card" data-id="${d.id}"><span class="ic">${d.ic}</span><div class="nm">${d.nm}</div><div class="ds">${d.ds}</div></button>`).join('')}</div>`);
  on('.card', el => { S.dream = DREAMS.find(d => d.id === el.dataset.id); backcast(); });
}

function backcast() {
  const d = S.dream;
  render(`
  <h2>${d.ic} 夢：${d.nm}</h2>
  ${say(`いいね！<b>${d.nm}</b>、すごくワクワクする夢だ！<br>大切なのは、<b>やりたいことから「逆算」</b>して、今なにをするか考えること。`)}
  <div class="flow">
    <div class="box" style="animation-delay:.1s"><b>💡</b>やりたいことを<br>考える<br><small class="ok">✔ ${d.nm}</small></div><div class="arrow">➜</div>
    <div class="box" style="animation-delay:.4s"><b>📖</b>必要な資格・<br>知識・経験を知る<br><small>例：${d.qual}</small></div><div class="arrow">➜</div>
    <div class="box" style="animation-delay:.7s"><b>🏃</b>小さく<br>挑戦する</div><div class="arrow">➜</div>
    <div class="box" style="animation-delay:1s"><b>🚩</b>目標に<br>近づく</div>
  </div>
  ${say(`これから<b>高校3年間（6ターン）</b>を過ごすよ。毎ターン<b>2つ</b>行動を選んでね。<br>上のメーター（📚知識・💻スキル・🤝信頼・💖こころ・💪けんこう・🌈つながり）が、きみの未来をつくるんだ。`)}
  <div class="row"><button class="btn" id="go">高校生活スタート！🏫</button></div>`);
  on('#go', () => hsTerm(0));
}

// ---------------- 高校生活 ----------------
function hsTerm(i) {
  S.stage = '🏫 高校 ' + TERMS[i]; hud();
  const picked = [];
  render(`
  <div class="progress-dots">${TERMS.map((_, j) => `<i class="${j <= i ? 'on' : ''}"></i>`).join('')}</div>
  ${artHTML('school')}
  <h2>${TERMS[i]}：どう過ごす？</h2>
  <p>行動を <b>2つ</b> 選んでね。（${S.dream.qual}の資格は「資格の勉強」を2回で取れるよ）</p>
  <div class="cards">${ACTIONS.map(a => `<button class="card" data-id="${a.id}"><span class="ic">${a.ic}</span><div class="nm">${a.nm}</div><div class="ds">${a.ds}</div></button>`).join('')}</div>
  <div class="row"><button class="btn" id="go" disabled>この2つで決定！</button></div>`);
  on('.card', el => {
    const id = el.dataset.id, k = picked.indexOf(id);
    if (k >= 0) { picked.splice(k, 1); el.classList.remove('sel'); }
    else if (picked.length < 2) { picked.push(id); el.classList.add('sel'); }
    document.getElementById('go').disabled = picked.length !== 2;
  });
  on('#go', () => termResult(i, picked));
}

function termResult(i, picked) {
  let html = '', msgs = [];
  picked.forEach(id => {
    const a = ACTIONS.find(x => x.id === id);
    S.counts[id] = (S.counts[id] || 0) + 1;
    html += apply(a.d, a.money || 0);
    if (id === 'consult') S.flags.consult = true;
    if (id === 'health') S.flags.health = true;
    if (id === 'money') S.flags.moneyKnow = true;
  });
  if (!picked.includes('school')) { html += apply({ trust: -2 }); msgs.push('学校を休みがちだったかも…（🤝信頼 少しダウン）'); }
  // バッジ
  if (S.counts.study === 2) { S.flags.qual = true; badge('資格ゲット：' + S.dream.qual); msgs.push(`🎉 <b>${S.dream.qual}</b> に合格！ 資格は自信になる！`); }
  if (S.counts.school === 3) badge('皆勤ハンター');
  if (S.counts.baito === 2) badge('バイト経験者');
  if (S.counts.pc === 2) badge('タイピングマスター');
  if (S.counts.hobby === 2) badge('熱中できる趣味');
  if (S.counts.solo === 2) badge('ひとり行動の達人');
  if (S.counts.money === 1) badge('お金の知識');
  SFX.good();
  render(`
  <h2>✨ ${TERMS[i]} の結果</h2>
  <div class="panel"><div>${html}</div>${msgs.map(m => `<p>${m}</p>`).join('')}</div>
  <div class="row"><button class="btn" id="go">つぎへ ▶</button></div>`);
  on('#go', () => hsEvent(i));
}

function hsEvent(i) {
  const ev = EVENTS[i];
  render(`
  ${artHTML(ev.art)}
  <h2>${ev.t}</h2>
  <div class="panel"><p class="lead">${ev.q}</p>
  ${shuffle(ev.a.map((a, k) => ({ ...a, k }))).map(a => `<button class="choice" data-k="${a.k}">${a.t}</button>`).join('')}
  <div id="res"></div></div>`);
  on('.choice', el => {
    const a = ev.a[+el.dataset.k];
    $app.querySelectorAll('.choice').forEach(c => { c.disabled = true; c.style.pointerEvents = 'none'; });
    el.classList.add(a.good ? 'good' : 'bad');
    if (a.flag) S.flags[a.flag] = true;
    const d = apply(a.d, a.money || 0);
    if (a.good) { SFX.good(); confetti(50); } else SFX.bad();
    if (i === 2 && a.good) badge('詐欺を見抜く目');
    document.getElementById('res').innerHTML = `<div class="result ${a.good ? 'good' : 'bad'}"><b>${a.good ? '⭕ ナイス選択！' : '💦 あちゃー…'}</b><p>${a.r}</p>${d}</div>
    <div class="row"><button class="btn" id="go">${i < 5 ? 'つぎのターンへ ▶' : '卒業式へ 🌸'}</button></div>`;
    on('#go', () => i < 5 ? hsTerm(i + 1) : graduation());
  });
}

function graduation() {
  S.stage = '🌸 卒業'; hud(); SFX.fanfare(); confetti(160, '🌸');
  render(`
  ${artHTML('sunrise')}
  <h1 class="title" style="font-size:clamp(28px,6vw,46px)">🎓 卒業おめでとう！</h1>
  ${say(`${S.name}さん、3年間おつかれさま！ここからは<b>社会人編</b>。<br>いよいよ<b>就職活動</b>だ。まずは「求人票」を読み比べてみよう。`)}
  <div class="panel"><b>これまでに集めたバッジ</b><div class="badges">${S.badges.length ? S.badges.map((b, i) => `<span class="badge" style="color:#333;animation-delay:${i * .1}s">🏅 ${b}</span>`).join('') : '<span class="note">まだなし。社会人編でかせごう！</span>'}</div>
  <p>バイトなどで貯めたお金：<b>${yen(S.money)}</b></p></div>
  <div class="row"><button class="btn" id="go">就職活動へ 💼</button></div>`);
  on('#go', jobHunt);
}

// ---------------- 就職 ----------------
function jobs() {
  const d = S.dream;
  return [
    { id: 'A', nm: 'スピード物流 株式会社', stamp: '💴 給料高い！', base: 230000, allow: 0, rows: [['月給（額面）', '23万円'], ['年間休日', '<span class="warn">95日</span>'], ['残業', '<span class="warn">月45時間</span>'], ['休日出勤', '<span class="warn">あり</span>'], ['住宅手当', 'なし'], ['昇給', '記載なし']], need: null, eff: { heart: -9, health: -9 } },
    { id: 'B', nm: `ミライ${d.co} 株式会社`, stamp: `${d.ic} 夢に近い！`, base: 200000, allow: 10000, rows: [['月給（額面）', '20万円'], ['年間休日', '<span class="ok">125日（完全週休二日）</span>'], ['残業', '<span class="ok">ほぼなし</span>'], ['住宅手当', '<span class="ok">1万円</span>'], ['資格取得支援', '<span class="ok">あり</span>'], ['昇給', '<span class="ok">年1回</span>']], need: { know: 50, trust: 50 }, eff: { heart: 5, skill: 8, know: 4 } },
    { id: 'C', nm: 'まちの役場（地元）', stamp: '🏠 地元で安定', base: 170000, allow: 5000, rows: [['月給（額面）', '17万円'], ['年間休日', '<span class="ok">120日</span>'], ['残業', '少し'], ['住宅手当', '0.5万円'], ['昇給', 'あり'], ['安定度', '<span class="ok">高い</span>']], need: { trust: 45 }, eff: { heart: 4, trust: 4, health: 2 } },
  ];
}
const needOK = n => !n || Object.keys(n).every(k => S.st[k] >= n[k]);
const needTxt = n => Object.keys(n).map(k => { const s = STATS.find(x => x.k === k); return `${s.ic}${s.n} ${n[k]}以上（今 ${S.st[k]}）`; }).join('・');

function jobHunt() {
  S.stage = '💼 就職活動'; hud();
  const J = jobs();
  render(`
  ${artHTML('office')}
  <h2>📄 求人票を読み比べよう</h2>
  ${say('求人票は、<b>月給だけじゃなく</b>「手取りの目安・休日・残業・住宅手当・昇給」も必ずチェック！<br>応募条件をクリアしている会社に応募できるよ。')}
  <div class="jobs">${J.map(j => {
    const ok = needOK(j.need);
    return `<button class="job ${ok ? '' : 'locked'}" data-id="${j.id}" ${ok ? '' : 'disabled'}>
      <span class="stamp">${j.stamp}</span><h3>${j.nm}</h3>
      <table>${j.rows.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</table>
      <p style="font-size:13px;margin:8px 0 0">${j.need ? (ok ? '<span class="ok">✔ 応募条件クリア！</span>' : `<span class="warn">🔒 応募条件：${needTxt(j.need)}</span>`) : '<span class="note">応募条件：なし</span>'}</p>
    </button>`;
  }).join('')}</div>`);
  on('.job:not(.locked)', el => chooseJob(J.find(j => j.id === el.dataset.id)));
}

function chooseJob(j) {
  S.job = j;
  const msg = {
    A: `給料が高いのは魅力的…でも<b>残業45時間・休日出勤あり</b>は要注意。<br>ぼくの同級生にも、地元に近いというだけで入社して、心と体をこわしてしまった人がいるんだ。<b>働き方</b>までよく見ることが大切だよ。`,
    B: `すごい！夢に近い会社に入れたね！<br>ぼくの同級生にも、学生時代に<b>資格の勉強</b>をがんばって、残業なし・完全週休二日の会社で活躍している人がいるよ。<b>学習→情報収集→挑戦</b>の成果だね！`,
    C: `地元の役場！休みも多くて安定しているね。<br>給料はひかえめだから、<b>お金のやりくり</b>がカギになるよ。`,
  }[j.id];
  if (j.id === 'B') { badge('夢への第一歩'); confetti(120); }
  render(`
  <h2>🏢 ${j.nm} に就職！</h2>
  ${say(msg)}
  <div class="row"><button class="btn" id="go">初めての給料を見てみる 💴</button></div>`);
  on('#go', salary);
}

function salary() {
  const j = S.job, gross = j.base + j.allow;
  const ded = [['🧓 厚生年金', .0915], ['🏥 健康保険', .05], ['💼 雇用保険', .006], ['🧾 所得税など', .02]].map(([n, r]) => [n, Math.round(gross * r / 100) * 100]);
  const total = ded.reduce((a, b) => a + b[1], 0);
  S.net = gross - total;
  render(`
  <h2>💴 初めての給料日！</h2>
  ${say(`求人票の「月給」は<b>額面</b>。実際にもらえる<b>手取り</b>は、いろいろ差し引かれて少なくなるんだ。`)}
  <div class="flow">
    <div class="box"><b>${man(gross)}</b>額面給与<br><small>（総支給額）</small></div><div class="arrow">➜</div>
    <div class="box" style="min-width:200px">差し引かれるもの<div id="ded" style="text-align:left;font-size:14px;margin-top:6px"></div></div><div class="arrow">➜</div>
    <div class="box" style="background:#f2c94c"><b id="net">？</b>手取り額<br><small>（実際にもらえる額）</small></div>
  </div>
  <p class="center note">※ 金額は目安です。住民税は2年目から引かれるので、さらに少なくなるよ。</p>
  <div class="row"><button class="btn hidden" id="go">ひとり暮らしをはじめる 🏠</button></div>`);
  (async () => {
    const box = document.getElementById('ded');
    for (const [n, v] of ded) { await sleep(600); box.innerHTML += `<div>${n}　<b class="warn">-${yen(v)}</b></div>`; SFX.click(); }
    await sleep(700); const el = document.getElementById('net');
    let x = 0; const step = S.net / 30;
    for (let k = 0; k < 30; k++) { x += step; el.textContent = man(x); await sleep(25); }
    el.textContent = man(S.net); SFX.coin(); confetti(40, '💴');
    document.getElementById('go').classList.remove('hidden');
  })();
  on('#go', moveIn);
}

// ---------------- ひとり暮らし ----------------
function moveIn() {
  S.stage = '🏠 ひとり暮らし準備'; hud();
  let text, d;
  if (S.flags.support) {
    text = `進路面談で聞いておいた<b>身支度金</b>で、家具・家電をそろえられた！<br>知っているだけで、こんなに助かるんだ。`;
    d = apply({ heart: 8 });
    badge('制度マスター');
  } else {
    text = `家具・家電（冷蔵庫・洗濯機・ふとん…）を買うのに<b>15万円</b>かかった…。<br>実は<b>身支度金</b>という支援があったんだけど、知らなかったのでもらえなかった。`;
    d = apply({ heart: -4 }, -150000);
    if (S.money < 0) text += `<br>貯金が足りなくて、<b>${yen(-S.money)}の借金（分割払い）</b>をすることに…。早めに返していこう。`;
  }
  render(`
  ${artHTML('room')}
  <h2>🏠 新生活スタート！</h2>
  ${say(text)}
  <div class="panel">${d}<p>今の貯金：<b class="${S.money < 0 ? 'warn' : ''}">${yen(S.money)}</b></p></div>
  ${say(`次は<b>1か月の予算</b>を決めよう。コツは、手取りを<b>「先に分ける」</b>こと。<br>特に<b>貯金は先取り</b>！残りで趣味や交際費を楽しもう。`)}
  <div class="row"><button class="btn" id="go">予算を決める 📝</button></div>`);
  on('#go', budget);
}

const BUDGET = [
  { k: 'rent', n: '🏠 家賃', o: [[40000, '4万（駅から遠い・せまい）'], [55000, '5.5万（ふつう）'], [70000, '7万（駅近・広い）']] },
  { k: 'food', n: '🍙 食費', o: [[25000, '2.5万（自炊がんばる）'], [35000, '3.5万（ふつう）'], [50000, '5万（外食・コンビニ多め）']] },
  { k: 'util', n: '💡 電気・水道・ガス', o: [[15000, '1.5万']] },
  { k: 'phone', n: '📱 スマホ・ネット', o: [[3000, '0.3万（格安SIM）'], [10000, '1万（大手キャリア）']] },
  { k: 'save', n: '🐷 先取り貯金', o: [[0, '0円'], [10000, '1万'], [20000, '2万'], [30000, '3万']] },
];
function budget() {
  S.stage = '📝 1か月の予算'; hud();
  const B = S.budget || { rent: 55000, food: 35000, util: 15000, phone: 10000, save: 0 };
  const draw = () => {
    const used = Object.values(B).reduce((a, b) => a + b, 0), free = S.net - used;
    const cols = { rent: '#2f80ed', food: '#f26b5b', util: '#2a9d8f', phone: '#f2c94c', save: '#a66bff' };
    render(`
    <h2>📝 1か月の予算をつくろう</h2>
    <p>月の手取り：<b style="color:var(--gold)">${yen(S.net)}</b></p>
    ${BUDGET.map(b => `<div class="budget-row"><span class="lbl">${b.n}</span><div class="opts">${b.o.map(([v, t]) => `<button class="opt ${B[b.k] === v ? 'sel' : ''}" data-k="${b.k}" data-v="${v}">${t}</button>`).join('')}</div></div>`).join('')}
    <div class="meter">${Object.keys(cols).map(k => `<span style="width:${Math.max(0, B[k] / S.net * 100)}%;background:${cols[k]}">${B[k] ? man(B[k]) : ''}</span>`).join('')}<span style="width:${Math.max(0, free / S.net * 100)}%;background:#ffffff44">自由</span></div>
    <p class="center">趣味・交際費に使える「自由なお金」</p>
    <div class="bignum ${free < 0 ? 'neg' : ''}">${yen(free)}</div>
    ${free < 0 ? '<p class="center warn" style="color:#ff8a7a">⚠️ 手取りをこえちゃってる！どこかを減らそう</p>' : free < 15000 ? '<p class="center note">⚠️ 自由なお金が少ないと、急な出費でピンチになるかも</p>' : ''}
    <div class="row"><button class="btn" id="go" ${free < 0 ? 'disabled' : ''}>この予算で3か月くらしてみる ▶</button></div>`);
    on('.opt', el => { B[el.dataset.k] = +el.dataset.v; draw(); });
    on('#go', () => { S.budget = B; if (B.save >= 10000) badge('先取り貯金'); S.month = 0; month(); });
  };
  draw();
}

const MONTH_EVENTS = [
  {
    art: 'room', t: '🤒 熱が出た！', q: '朝起きたら38度の熱…。どうする？',
    a: () => [
      { t: '保険証を持って病院へ行く。会社にも連絡する', good: true, cost: S.flags.health ? 3000 : 6000, d: { health: 6, trust: 4 }, r: S.flags.health ? '高校時代に<b>保険証の使い方</b>を練習していたから、スムーズに受診できた！（自己負担3割で3,000円）' : '病院には行けたけど、手続きに戸惑って時間がかかった…。保険証の使い方は早めに覚えておこう。' },
      { t: 'お金がもったいないから、がまんして出勤', good: false, cost: 0, d: { health: -12, trust: -4 }, r: 'こじらせて1週間休むことに…。<b>健康は社会に出る前の「資本」</b>。体調が悪いときは休む勇気も必要だよ。' },
    ]
  },
  { crisis: true },
  {
    art: 'room', t: '🧊 冷蔵庫がこわれた！', q: '突然、冷蔵庫が動かなくなった！修理・買い替えに<b>3万円</b>かかる…',
    a: () => [
      { t: S.money >= 30000 ? '貯金から払う' : '貯金が足りない…職員さんに相談する', good: true, cost: S.money >= 30000 ? 30000 : 10000, d: S.money >= 30000 ? { heart: 3 } : { bond: 8 }, r: S.money >= 30000 ? '<b>先取り貯金</b>のおかげで、あわてずに済んだ！急な出費のために、貯金はとても大事。' : '職員さんが<b>使える支援制度</b>を教えてくれて、負担が1万円で済んだ！<b>困った時に助けを求められる</b>のも立派な自立だよ。' },
      { t: 'クレジットカードのリボ払いで新品を買う', good: false, cost: 0, debt: 40000, d: { heart: -6 }, r: 'リボ払いは<b>手数料（利息）</b>がどんどんふくらむ…。結果的に<b>4万円</b>以上払うことに。お金の知識は身を守る武器だよ。' },
    ]
  },
];

function month() {
  const m = S.month; S.stage = `🏠 ひとり暮らし ${m + 1}か月目`; hud();
  const B = S.budget, used = Object.values(B).reduce((a, b) => a + b, 0), free = S.net - used;
  // 毎月の収支
  let html = apply(S.job.eff);
  S.money += B.save; // 先取り貯金
  if (B.food === 50000) html += apply({ health: -3 });
  if (B.food === 25000) html += apply(S.job.id === 'A' ? { health: -2 } : { health: 3, skill: 2 });
  if (free >= 20000) html += apply({ heart: 4, bond: 3 });
  if (free < 10000) html += apply({ heart: -4 });
  hud();
  render(`
  <div class="progress-dots">${[0, 1, 2].map(j => `<i class="${j <= m ? 'on' : ''}"></i>`).join('')}</div>
  <h2>📅 ${m + 1}か月目の給料日</h2>
  <div class="panel">
    <div class="flow" style="margin:0">
      <div class="box"><b>${man(S.net)}</b>手取り</div><div class="arrow">➜</div>
      <div class="box"><b>${man(used - B.save)}</b>生活費</div>
      <div class="box" style="background:#d9c8ff"><b>${man(B.save)}</b>先取り貯金</div>
      <div class="box" style="background:#f2c94c"><b>${man(free)}</b>自由なお金</div>
    </div>
    <p>${S.job.id === 'A' ? '😩 今月も残業と休日出勤でヘトヘト…' : '😊 仕事にも少しずつ慣れてきた！'}</p>
    <div>${html}</div>
    <p>貯金：<b>${yen(S.money)}</b></p>
  </div>
  <div class="row"><button class="btn" id="go">今月のできごと ▶</button></div>`);
  on('#go', () => MONTH_EVENTS[m].crisis ? crisis() : monthEvent(m, free));
}

function monthEvent(m, free) {
  const ev = MONTH_EVENTS[m], opts = ev.a();
  render(`
  ${artHTML(ev.art)}
  <h2>${ev.t}</h2>
  <div class="panel"><p class="lead">${ev.q}</p>
  ${opts.map((a, k) => `<button class="choice" data-k="${k}">${a.t}</button>`).join('')}
  <div id="res"></div></div>`);
  on('.choice', el => {
    const a = opts[+el.dataset.k];
    $app.querySelectorAll('.choice').forEach(c => { c.style.pointerEvents = 'none'; });
    el.classList.add(a.good ? 'good' : 'bad');
    // 出費はまず自由なお金から、足りない分は貯金から
    const fromSave = Math.max(0, a.cost - Math.max(0, free));
    let d = apply(a.d, -fromSave);
    if (a.debt) d += apply({}, -a.debt);
    if (a.good) { SFX.good(); confetti(40); } else SFX.bad();
    document.getElementById('res').innerHTML = `<div class="result ${a.good ? 'good' : 'bad'}"><b>${a.good ? '⭕ いい判断！' : '💦 うーん…'}</b><p>${a.r}</p>${a.cost ? `<p class="note">出費：${yen(a.cost)}（自由なお金で足りない分は貯金から）</p>` : ''}${d}</div>
    <div class="row"><button class="btn" id="go">${m < 2 ? '次の月へ ▶' : '未来をのぞいてみる 🔭'}</button></div>`;
    on('#go', () => { S.month++; m < 2 ? month() : ending(); });
  });
}

// ---------------- 「辞めたい」ピンチ ----------------
function crisis() {
  const heavy = S.job.id === 'A';
  const steps = ['😴 眠る・休む', '🗣️ 施設職員や支援者に話す', '👔 上司へ相談する', '🧭 次を決めてから動く'];
  const pool = shuffle([...steps, '🏃 何も言わずに消える']);
  let done = 0;
  render(`
  ${artHTML('tired')}
  <h2>🌧️ 「もう、辞めたい…」</h2>
  <div class="panel"><p class="lead">${heavy ? '毎日の残業と休日出勤で、心も体もヘトヘト。朝、会社に行こうとすると涙が出てくる…。' : '職場の人間関係がうまくいかない。ミスをして怒られて、「向いてないのかも」と考えてしまう…。'}</p></div>
  ${say(`そんな時に覚えておいてほしい。<b style="color:#c0392b">辞めても、死なない。</b><br>でも、<b>無断で消えるのは絶対NG</b>。正しい順番でステップをタップしてみて！`)}
  <div class="order-slots">${steps.map((_, k) => `<div class="slot" id="slot${k}"><b>${k + 1}</b><span class="note">？</span></div>`).join('')}</div>
  <div class="order-pool">${pool.map(p => `<button class="choice" data-t="${p}">${p}</button>`).join('')}</div>
  <div id="res"></div>`);
  on('.order-pool .choice', el => {
    const t = el.dataset.t;
    if (t === steps[done]) {
      document.getElementById('slot' + done).innerHTML = `<b>${done + 1}</b>${t}`;
      document.getElementById('slot' + done).style.borderColor = '#5fe0cf';
      el.remove(); done++; SFX.good();
      if (done === 4) crisisDone(heavy);
    } else if (t.includes('消える')) {
      SFX.bad(); toast('🚫 無断で消えるのは絶対NG！まずは休んで、相談しよう'); el.classList.add('bad');
    } else { SFX.bad(); toast('🤔 順番がちがうかも？まずは自分を守ることから'); }
  });
}
function crisisDone(heavy) {
  let msg, d;
  if (heavy) {
    const g = 210000; S.job = { ...S.job, id: 'A2', nm: '転職先：地元の安定企業', eff: { heart: 4, health: 3, skill: 3 } };
    const old = S.net; S.net = g - Math.round(g * .1665 / 100) * 100;
    msg = `しっかり休んで、職員さんに話して、上司にも相談した。<br>そして<b>次の会社を決めてから</b>転職！手取りは${man(old)}→${man(S.net)}になったけど、残業が減って<b>心と体が元気</b>になった。`;
    d = apply({ heart: 18, health: 15, bond: 8 });
  } else {
    msg = `休んで気持ちを整え、職員さんに話を聞いてもらった。上司に相談したら、仕事の分担を見直してもらえた！<br><b>「わからない」「つらい」を言える人</b>は強い。`;
    d = apply({ heart: 12, bond: 8, trust: 5 });
  }
  badge('助けを求められる人');
  confetti(80, '🌈');
  document.getElementById('res').innerHTML = `<div class="result good"><b>⭕ 本当の「自立」とは？</b>
  <p>✖ 1人で全てをやる<br>⭕ <b>困った時に、助けを求められる</b></p><p>${msg}</p>${d}</div>
  <div class="row"><button class="btn" id="go">次の月へ ▶</button></div>`;
  on('#go', () => { S.month++; month(); });
}

// ---------------- エンディング ----------------
function ending() {
  S.stage = '🔭 10年後の未来'; hud();
  const total = Object.values(S.st).reduce((a, b) => a + b, 0);
  const score = total + Math.max(-20, Math.min(40, Math.round(S.money / 10000)));
  const d = S.dream;
  let rank, future;
  if (score >= 420) { rank = '🌟 夢をかなえた未来'; future = `${d.future}。毎日がたいへんだけど、とても充実しているよ。`; }
  else if (score >= 330) { rank = '🚀 夢へまっすぐ進む未来'; future = `${d.nm}の世界に向けて、一歩ずつ近づいている。資格の勉強も続けているよ。`; }
  else if (score >= 250) { rank = '🌱 自分らしく生きる未来'; future = `回り道もしたけれど、自分のペースで生活を整えて、${d.nm}への挑戦を始めたところ。`; }
  else { rank = '🌈 ここから始まる未来'; future = `うまくいかないこともたくさんあった。でも、助けてくれる人がいることを知った。<b>未来は、今日からでも変えられる</b>。`; }
  SFX.fanfare(); confetti(200, '⭐');
  const letter = `${S.name}へ

元気にしてる？ 10年後のわたしだよ。
${future.replace(/<[^>]+>/g, '')}

高校生のころのきみは、毎日が不安だったよね。
でも、きみが選んだ「小さな行動」が、ちゃんと今につながっているよ。
${S.flags.qual ? `あのとき取った「${d.qual}」は、今でもわたしの自信だよ。\n` : ''}${S.badges.includes('助けを求められる人') ? 'つらいときに「助けて」と言えたこと、本当にえらかった。\n' : ''}
きみは、一人じゃない。
自分の人生は、自分で切り開ける。

10年後のわたしより`;
  render(`
  ${artHTML('future')}
  <h1 class="title" style="font-size:clamp(26px,6vw,44px)">${rank}</h1>
  <h2>💌 10年後の自分からの手紙</h2>
  <div class="letter" id="letter" style="white-space:pre-wrap"></div>
  <div id="after" class="hidden">
    <div class="cert">
      <h2>🏆 みらいクエスト 修了証</h2>
      <div class="who">${S.name} さん</div>
      <p>あなたは「${d.ic} ${d.nm}」の夢に向かって<br>高校生活から ひとり暮らしまでを 見事にのりこえました。</p>
      <div class="badges">${S.badges.map((b, i) => `<span class="badge" style="animation-delay:${i * .12}s">🏅 ${b}</span>`).join('') || '<span class="badge">🏅 チャレンジャー</span>'}</div>
      <p style="font-size:14px;margin-bottom:0">${STATS.map(s => `${s.ic}${s.n} ${S.st[s.k]}`).join('　')}<br>💰 最終貯金 ${yen(S.money)}</p>
    </div>
    <div class="panel">
      <h2>✅ 今日からできる行動リスト</h2>
      <p class="note">ゲームの中だけじゃなく、本当の毎日でもやってみよう。チェックはこの端末に保存されるよ。</p>
      <div class="checklist">${['将来を見据えて行動する', '資格を取得する（まずは1つ調べてみる）', '現在の社会情勢を知る（ニュースを1つ読む）', '小さな目標を立て、達成感を得る', '学校には毎日行く', 'わからないことは自分で調べ、大人に相談・質問する', '職員さんに「使える制度を全部教えて」と聞く'].map((t, i) => `<label><input type="checkbox" data-i="${i}"> ${t}</label>`).join('')}</div>
    </div>
    ${say('<b>未来は、小さな行動の積み重ねで変えられる。</b><br>周りの大人と支援を使おう。<b style="color:#c0392b">君たちは、一人じゃない。</b><br>今日から、一つからでも挑戦！')}
    <div class="row"><button class="btn" id="again">🔁 もう一度あそぶ</button><button class="btn ghost" id="other">🌟 ちがう夢でためす</button></div>
  </div>`);
  // 手紙のタイピング演出
  (async () => {
    const el = document.getElementById('letter'); el.classList.add('typing');
    for (let k = 0; k < letter.length; k++) { el.textContent = letter.slice(0, k + 1); if (k % 3 === 0) await sleep(28); }
    el.classList.remove('typing');
    document.getElementById('after').classList.remove('hidden'); confetti(80, '🌸');
    const saved = JSON.parse(localStorage.getItem('mirai-check') || '[]');
    $app.querySelectorAll('.checklist input').forEach(c => {
      c.checked = saved.includes(+c.dataset.i);
      c.onchange = () => { const v = [...$app.querySelectorAll('.checklist input')].filter(x => x.checked).map(x => +x.dataset.i); localStorage.setItem('mirai-check', JSON.stringify(v)); if (c.checked) { SFX.good(); confetti(20, '✅'); } };
    });
    on('#again', title);
    on('#other', () => { const n = S.name; newState(); S.name = n; hud(false); chooseDream(); });
  })();
}

title();
