// ============================================================
//  イラスト（SVG）
//  img/ フォルダに同じ名前の画像（例: img/sunrise.png）を置くと
//  自動でそちらが使われます。ChatGPT で作った絵に差し替えできます。
//  プロンプトは PROMPTS.md を見てください。
// ============================================================

const ART = {};

const kid = (x, y, s, hair, bag, skirt, flip) => `
<g transform="translate(${x},${y}) scale(${flip ? -s : s},${s})">
  <ellipse cx="0" cy="118" rx="22" ry="4" fill="#000" opacity=".25"/>
  <rect x="-9" y="70" width="7" height="46" rx="3" fill="#1b2238"/>
  <rect x="2" y="70" width="7" height="46" rx="3" fill="#1b2238"/>
  ${skirt ? `<path d="M-16 62 L16 62 L20 86 L-20 86 Z" fill="#2c3a5e"/>
  <path d="M-12 62 v24 M-4 62 v24 M4 62 v24 M12 62 v24" stroke="#3f507c" stroke-width="2"/>` : ''}
  <path d="M-17 26 Q0 18 17 26 L19 70 L-19 70 Z" fill="#1f2a48"/>
  <rect x="-24" y="28" width="16" height="34" rx="6" fill="${bag}"/>
  <circle cx="0" cy="8" r="15" fill="#f1c7a5"/>
  <path d="M-16 6 Q-16 -14 0 -12 Q16 -14 16 6 Q14 -4 0 -4 Q-12 -4 -16 6Z" fill="${hair}"/>
  ${skirt ? `<path d="M14 0 Q26 14 18 34" stroke="${hair}" stroke-width="6" fill="none" stroke-linecap="round"/>` : ''}
</g>`;

ART.sunrise = `
<svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
<defs>
 <linearGradient id="sky1" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#0f2547"/><stop offset=".45" stop-color="#3b5fa0"/>
  <stop offset=".75" stop-color="#f4a261"/><stop offset="1" stop-color="#ffd27a"/>
 </linearGradient>
 <radialGradient id="sun1"><stop offset="0" stop-color="#fff8d6"/><stop offset=".35" stop-color="#ffe08a"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>
</defs>
<rect width="800" height="450" fill="url(#sky1)"/>
<g class="twinkle" fill="#fff">
 <circle cx="80" cy="40" r="1.6"/><circle cx="200" cy="70" r="1.2"/><circle cx="330" cy="30" r="1.8"/>
 <circle cx="520" cy="55" r="1.3"/><circle cx="650" cy="25" r="1.7"/><circle cx="740" cy="80" r="1.1"/>
</g>
<circle class="sunpulse" cx="620" cy="300" r="150" fill="url(#sun1)"/>
<circle cx="620" cy="300" r="34" fill="#fff6c9"/>
<g fill="#fff" opacity=".55" class="cloud">
 <ellipse cx="200" cy="140" rx="70" ry="14"/><ellipse cx="240" cy="130" rx="40" ry="14"/>
 <ellipse cx="520" cy="170" rx="80" ry="12"/><ellipse cx="560" cy="160" rx="40" ry="12"/>
</g>
<path d="M0 320 Q120 270 260 300 T520 290 T800 300 V450 H0Z" fill="#5b4a7a" opacity=".8"/>
<path d="M0 350 Q160 310 330 340 T640 330 T800 340 V450 H0Z" fill="#3a3560"/>
<path d="M0 390 Q200 350 420 380 T800 370 V450 H0Z" fill="#232848"/>
${kid(170, 270, 1.15, '#1a1a1a', '#2d3550', false, true)}
${kid(240, 285, 1.0, '#2b1d14', '#34406a', true, true)}
${kid(320, 265, 1.2, '#161616', '#2d3550', false, true)}
${kid(400, 282, 1.02, '#3a2416', '#34406a', true, true)}
</svg>`;

ART.school = `
<svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
<defs><linearGradient id="sk2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd3ff"/><stop offset="1" stop-color="#e8f7ff"/></linearGradient></defs>
<rect width="800" height="450" fill="url(#sk2)"/>
<g fill="#fff" class="cloud"><ellipse cx="150" cy="80" rx="60" ry="18"/><ellipse cx="190" cy="70" rx="40" ry="20"/><ellipse cx="620" cy="60" rx="70" ry="18"/></g>
<g fill="#ffb7c5" opacity=".9">
 <circle cx="80" cy="250" r="55"/><circle cx="130" cy="220" r="45"/><circle cx="720" cy="240" r="60"/><circle cx="670" cy="215" r="40"/>
</g>
<rect x="100" y="270" width="12" height="90" fill="#7a5a3a"/><rect x="700" y="270" width="12" height="90" fill="#7a5a3a"/>
<rect x="200" y="160" width="400" height="200" fill="#f6efe2" stroke="#d8cdb8" stroke-width="3"/>
<rect x="350" y="110" width="100" height="70" fill="#f6efe2" stroke="#d8cdb8" stroke-width="3"/>
<circle cx="400" cy="145" r="22" fill="#fff" stroke="#355" stroke-width="3"/>
<path d="M400 145 V130 M400 145 H412" stroke="#355" stroke-width="3" stroke-linecap="round"/>
${[0,1,2,3,4,5].map(i => `<rect x="${222 + i*62}" y="190" width="40" height="34" fill="#9fd5f5" stroke="#7aa" />
<rect x="${222 + i*62}" y="250" width="40" height="34" fill="#9fd5f5" stroke="#7aa"/>`).join('')}
<rect x="370" y="300" width="60" height="60" fill="#6c87a8"/>
<rect x="0" y="360" width="800" height="90" fill="#9bd66b"/>
<path d="M330 450 L370 360 H430 L470 450Z" fill="#e0c9a0"/>
</svg>`;

ART.phone = `
<svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
<defs><radialGradient id="ph" cx=".5" cy=".5" r=".7"><stop offset="0" stop-color="#3a1c4f"/><stop offset="1" stop-color="#0c0b1d"/></radialGradient></defs>
<rect width="800" height="450" fill="url(#ph)"/>
<g opacity=".25" stroke="#ff5f7e" stroke-width="2" fill="none" class="warnring">
 <circle cx="400" cy="225" r="120"/><circle cx="400" cy="225" r="170"/><circle cx="400" cy="225" r="220"/>
</g>
<rect x="320" y="60" width="160" height="320" rx="24" fill="#111" stroke="#555" stroke-width="4"/>
<rect x="332" y="84" width="136" height="272" rx="8" fill="#1d2b46"/>
<rect x="344" y="110" width="112" height="44" rx="10" fill="#ff5f7e"/>
<text x="400" y="138" text-anchor="middle" font-size="16" fill="#fff" font-weight="bold">💰 高収入！</text>
<rect x="344" y="166" width="96" height="30" rx="10" fill="#33456b"/>
<rect x="344" y="206" width="104" height="30" rx="10" fill="#33456b"/>
<rect x="344" y="246" width="80" height="30" rx="10" fill="#33456b"/>
<circle cx="470" cy="80" r="18" fill="#ff3355"/><text x="470" y="87" text-anchor="middle" font-size="20" fill="#fff" font-weight="bold">!</text>
</svg>`;

ART.room = `
<svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
<rect width="800" height="450" fill="#f3e6d3"/>
<rect x="0" y="330" width="800" height="120" fill="#c89f74"/>
<g stroke="#b58c62" stroke-width="2">${[0,1,2,3,4,5,6,7].map(i=>`<line x1="${i*110}" y1="330" x2="${i*110-40}" y2="450"/>`).join('')}</g>
<rect x="470" y="60" width="240" height="190" fill="#ffcf8a" stroke="#8a6a4a" stroke-width="8"/>
<rect x="470" y="60" width="240" height="190" fill="url(#none)"/>
<circle cx="640" cy="120" r="28" fill="#fff3c4"/>
<path d="M470 200 Q560 160 710 190 V250 H470Z" fill="#e88f5f"/>
<line x1="590" y1="60" x2="590" y2="250" stroke="#8a6a4a" stroke-width="6"/>
<rect x="90" y="250" width="260" height="90" rx="12" fill="#5b7bb5"/>
<rect x="90" y="220" width="70" height="50" rx="12" fill="#fff"/>
<rect x="400" y="280" width="140" height="60" fill="#8a6a4a"/><rect x="415" y="250" width="50" height="34" fill="#333"/>
<rect x="150" y="80" width="80" height="100" fill="#fff" stroke="#ddd"/><text x="190" y="125" text-anchor="middle" font-size="26">🌱</text>
<text x="190" y="160" text-anchor="middle" font-size="14" fill="#555">NEW LIFE</text>
<circle cx="740" cy="300" r="26" fill="#5fae6a"/><rect x="728" y="310" width="24" height="30" fill="#b86b3c"/>
</svg>`;

ART.office = `
<svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
<defs><linearGradient id="sk3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4f8fd8"/><stop offset="1" stop-color="#cfe8ff"/></linearGradient></defs>
<rect width="800" height="450" fill="url(#sk3)"/>
<g fill="#2a4d7a">
 <rect x="40" y="180" width="110" height="270"/><rect x="170" y="120" width="140" height="330"/>
 <rect x="330" y="60" width="150" height="390" fill="#1f3c63"/><rect x="500" y="150" width="120" height="300"/><rect x="640" y="200" width="130" height="250"/>
</g>
<g fill="#ffe28a" opacity=".9">
${Array.from({length:60},(_,i)=>{const cols=[[50,140],[180,300],[340,470],[510,610],[650,760]];const c=cols[i%5];const x=c[0]+((i*37)%(c[1]-c[0]-14));const y=190+((i*53)%240);return `<rect x="${x}" y="${y}" width="10" height="12"/>`}).join('')}
</g>
<path d="M395 20 L405 60 H385Z" fill="#c33"/><rect x="398" y="20" width="4" height="40" fill="#999"/>
</svg>`;

ART.tired = `
<svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
<defs><linearGradient id="sk4" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b1f3a"/><stop offset="1" stop-color="#3b3f6a"/></linearGradient></defs>
<rect width="800" height="450" fill="url(#sk4)"/>
<g fill="#9aa6d8" opacity=".5" class="rain">${Array.from({length:40},(_,i)=>`<rect x="${(i*53)%800}" y="${(i*97)%450}" width="2" height="18"/>`).join('')}</g>
<circle cx="660" cy="90" r="40" fill="#e6e6ff" opacity=".7"/><circle cx="676" cy="80" r="40" fill="#1f2342"/>
<rect x="250" y="250" width="300" height="120" rx="10" fill="#2a2e52"/>
<rect x="330" y="200" width="140" height="80" rx="6" fill="#4b5fa0"/><rect x="338" y="208" width="124" height="64" fill="#a7c2ff" opacity=".6"/>
${kid(400, 250, 1.1, '#1a1a1a', '#2d3550', false, false)}
<text x="470" y="200" font-size="30">💭</text>
</svg>`;

ART.future = `
<svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
<defs>
 <linearGradient id="sk5" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f6fd0"/><stop offset=".6" stop-color="#ffb36b"/><stop offset="1" stop-color="#ffe8a8"/></linearGradient>
 <radialGradient id="sun5"><stop offset="0" stop-color="#fff"/><stop offset=".4" stop-color="#ffe9a0"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>
</defs>
<rect width="800" height="450" fill="url(#sk5)"/>
<g fill="none" stroke-width="14" opacity=".55" class="rainbow">
 <path d="M80 400 A320 320 0 0 1 720 400" stroke="#ff6b6b"/><path d="M94 400 A306 306 0 0 1 706 400" stroke="#ffb86b"/>
 <path d="M108 400 A292 292 0 0 1 692 400" stroke="#ffe66b"/><path d="M122 400 A278 278 0 0 1 678 400" stroke="#7be07b"/>
 <path d="M136 400 A264 264 0 0 1 664 400" stroke="#6bb8ff"/><path d="M150 400 A250 250 0 0 1 650 400" stroke="#a78bfa"/>
</g>
<circle class="sunpulse" cx="400" cy="330" r="170" fill="url(#sun5)"/>
<g fill="#20305a">
 <rect x="0" y="340" width="70" height="110"/><rect x="80" y="300" width="60" height="150"/><rect x="150" y="320" width="80" height="130"/>
 <rect x="560" y="310" width="70" height="140"/><rect x="640" y="280" width="60" height="170"/><rect x="710" y="330" width="90" height="120"/>
</g>
<path d="M0 410 Q400 370 800 410 V450 H0Z" fill="#162244"/>
${kid(400, 300, 1.3, '#1a1a1a', '#e76f51', false, false)}
</svg>`;

// 画像があればそれを、なければ SVG を返す
function artHTML(name) {
  const svg = ART[name] || ART.sunrise;
  return `<div class="art"><div class="art-svg">${svg}</div>
  <img class="art-img" src="img/${name}.jpg" alt="" onload="this.parentNode.classList.add('has-img')"
   onerror="if(!this.dataset.png){this.dataset.png=1;this.src='img/${name}.png'}else{this.remove()}"></div>`;
}
