/* Thở sâu cùng Linora — app tập thở có hướng dẫn (Linora Yoga) */
(() => {
'use strict';
const $ = s => document.querySelector(s);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const ease = p => 0.5 - 0.5 * Math.cos(Math.PI * clamp(p, 0, 1));
const wait = ms => new Promise(r => setTimeout(r, ms));
const R = Math.random;

/* ================= DỮ LIỆU ================= */
const PH = {
  hit:  { lb: 'Hít vào', short: 'Hít',    v: 'hit', cls: '' },
  nin:  { lb: 'Nín thở', short: 'Nín',    v: 'nin', cls: 't-nin' },
  tho:  { lb: 'Thở ra',  short: 'Thở ra', v: 'tho', cls: 't-tho' },
  nghi: { lb: 'Nín thở', short: 'Nín',    v: 'nin', cls: 't-nin' }   // nín sau khi thở ra
};
const BAI = [
  { id: 'can-bang', kick: 'Mỗi ngày', scene: 'Biển bình minh', bg: '10', shape: 'tron',
    title: 'Thở đều cho lòng nhẹ', tech: 'Thở cân bằng 5-5',
    sub: 'Nhịp chậm, đều · Thở cân bằng 5-5',
    desc: 'Hít vào 5, thở ra 5, khoảng 6 hơi mỗi phút. Không nín, không gắng — bài dễ nhất để bắt đầu.',
    ph: [['hit', 5], ['tho', 5]],
    long: 'Hít vào và thở ra dài bằng nhau, khoảng 6 hơi mỗi phút. Nhịp chậm và đều giúp cơ thể dịu lại, đầu óc bớt dồn dập. Không có thì nín nên rất nhẹ nhàng, hợp người mới và người lớn tuổi.',
    steps: ['Ngồi hoặc nằm thoải mái. Thả lỏng vai, đặt một tay lên bụng.', '<b>Hít vào 5 giây</b> bằng mũi, bụng phồng lên nhẹ nhàng.', '<b>Thở ra 5 giây</b>, chậm và đều, bụng xẹp xuống tự nhiên.', 'Nhìn viên bi: nửa vòng hít vào, nửa vòng thở ra. Không cố hít thật sâu.'],
    when: 'Mỗi ngày: sáng mới dậy, giữa giờ làm, hay bất cứ lúc nào muốn chậm lại một chút.' },
  { id: 'tho-ra-dai', kick: 'Sau giờ làm', scene: 'Rừng tre sương sớm', bg: '07', shape: 'song',
    title: 'Thả lỏng sau một ngày dài', tech: 'Thở ra dài 4-6',
    sub: 'Bớt căng thẳng, vai cổ nhẹ hơn · Thở 4-6',
    desc: 'Hơi thở ra dài hơn hơi hít vào là cách đơn giản nhất để cơ thể dịu xuống.',
    ph: [['hit', 4], ['tho', 6]],
    long: 'Khi hơi thở ra dài hơn hơi hít vào, cơ thể dần chuyển sang trạng thái nghỉ: nhịp tim chậm lại, vai và cổ chùng xuống. Hợp sau giờ làm hoặc sau khi ngồi máy tính lâu.',
    steps: ['Ngồi thoải mái, thả hai vai xa tai, cằm hơi thu lại.', '<b>Hít vào 4 giây</b> nhẹ nhàng bằng mũi.', '<b>Thở ra 6 giây</b>, có thể chúm môi như thổi nến. Cảm nhận vai hạ xuống theo hơi thở ra.', 'Thở ra cho hết rồi mới hít vào. Lặp lại 3–5 phút.'],
    when: 'Sau giờ làm, khi thấy căng thẳng, hoặc ngồi máy tính lâu thấy cổ vai mỏi.' },
  { id: 'tinh-tao', kick: 'Đầu ngày', scene: 'Rừng nắng sớm', bg: '03', shape: 'tamgiac',
    title: 'Tỉnh táo, tập trung hơn', tech: 'Thở tam giác 4-4-4',
    sub: 'Gom đầu óc trước khi vào việc · Thở 4-4-4',
    desc: 'Ba nhịp đều như đi quanh tam giác, đầu óc tỉnh lại sau từng vòng.',
    ph: [['hit', 4], ['nin', 4], ['tho', 4]],
    long: 'Ba thì bằng nhau: hít vào, nín nhẹ, thở ra. Nhịp đều và rõ giúp bạn chú ý vào hơi thở, gom đầu óc lại trước khi bắt đầu việc cần tập trung.',
    steps: ['Ngồi thẳng lưng, mở nhẹ vai, hai tay đặt lên đùi.', '<b>Hít vào 4 giây</b>, viên bi đi lên cạnh trái, lồng ngực nở rộng.', '<b>Nín thở 4 giây</b> thật nhẹ, không gồng. Viên bi đi ngang cạnh trên.', '<b>Thở ra 4 giây</b> theo viên bi đi xuống cạnh phải. Lặp lại 3–5 phút.'],
    when: 'Sáng mới dậy, trước khi làm việc, học bài, họp, hoặc buổi chiều thấy uể oải.' },
  { id: 'de-ngu', kick: 'Trước khi ngủ', scene: 'Hồ đêm trăng', bg: '01', shape: 'tamgiac',
    title: 'Dịu người, dễ vào giấc', tech: 'Thở 4-7-8',
    sub: 'Thả lỏng trước giờ ngủ · Thở 4-7-8',
    desc: 'Hơi thở ra dài gấp đôi hơi hít vào. Cơ thể chùng xuống, không cần cố ngủ.',
    ph: [['hit', 4], ['nin', 7], ['tho', 8]],
    long: 'Hít vào 4, nín 7, thở ra 8. Hơi thở ra dài gấp đôi hơi hít vào giúp cơ thể chùng xuống, tâm trí lắng dịu. Nhiều người thấy dễ vào giấc hơn khi tập vài phút trước lúc ngủ.',
    steps: ['Nằm ngửa hoặc ngồi thoải mái. Thả lỏng vai và hàm, thở ra hết một hơi trước khi bắt đầu.', '<b>Hít vào 4 giây</b> nhẹ nhàng bằng mũi.', '<b>Nín thở 7 giây</b>, giữ thoải mái, không gồng ngực hay mặt.', '<b>Thở ra 8 giây</b> bằng miệng, chậm và êm như thổi tắt ngọn nến.'],
    when: 'Trước khi ngủ, khi nằm mãi chưa ngủ được, hoặc thức giấc giữa đêm. Nín 7 giây thấy khó thì tập bài 5-5 trước.' },
  { id: 'binh-tinh', kick: 'Khi căng thẳng', scene: 'Hồ núi tuyết', bg: '06', shape: 'vuong',
    title: 'Lấy lại bình tĩnh', tech: 'Thở hộp 4-4-4-4',
    sub: 'Khi hồi hộp, lo lắng · Thở hộp 4-4-4-4',
    desc: 'Bốn thì bằng nhau như đi quanh bốn cạnh chiếc hộp. Đi hết vài vòng, lòng lắng lại.',
    ph: [['hit', 4], ['nin', 4], ['tho', 4], ['nghi', 4]],
    long: 'Bốn thì bằng nhau: hít vào, nín, thở ra, nín. Nhịp đều, dễ nhớ, giúp bạn bình tĩnh lại và tập trung trở lại khi đang hồi hộp.',
    steps: ['Ngồi thẳng lưng, vai buông, mắt khép hờ.', '<b>Hít vào 4 giây</b>, viên bi đi lên cạnh trái.', '<b>Nín thở 4 giây</b>, đi ngang cạnh trên.', '<b>Thở ra 4 giây</b>, đi xuống cạnh phải.', '<b>Nín thở 4 giây</b>, đi ngang cạnh dưới. Lặp lại 3–5 phút.'],
    when: 'Trước buổi nói chuyện, phỏng vấn, thi cử, hoặc khi thấy hồi hộp, lo lắng.' }
];
BAI.forEach(b => {
  b.n = b.ph.length; b.off = []; let o = 0;
  b.ph.forEach(p => { b.off.push(o); o += p[1]; });
  b.C = o;
});
const SVG = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round">${d}</svg>`;
const SHAPES = [
  { k: 'tron',    lb: 'Tròn',     ok: () => true,      d: '<circle cx="12" cy="12" r="8"/>' },
  { k: 'song',    lb: 'Sóng',     ok: () => true,      d: '<path d="M2.5 15c3.2 0 3.2-7 6.3-7s3.2 8 6.4 8 3.1-6 6.3-6"/>' },
  { k: 'tamgiac', lb: 'Tam giác', ok: b => b.n === 3,  d: '<path d="M4.2 6.2h15.6L12 19.6z"/>' },
  { k: 'vuong',   lb: 'Vuông',    ok: b => b.n === 4,  d: '<rect x="5" y="5" width="14" height="14" rx="3.6"/>' }
];
const icon = k => SVG(SHAPES.find(s => s.k === k).d);
const MUSIC = [['tat', 'Tắt'], ['thien', 'Nhạc thiền'], ['song', 'Sóng biển'], ['suoi', 'Suối chảy'], ['mua', 'Mưa rơi']];
const VOICE = [['tat', 'Tắt'], ['dau', '3 vòng đầu'], ['luon', 'Mỗi nhịp']];
const BELL  = [['tat', 'Tắt'], ['bat-tram', 'Bát trầm'], ['bat-ngan', 'Bát ngân'], ['em', 'Chuông êm'], ['sang', 'Chuông sáng']];
const MINS = [3, 5, 10];
const PREP = 4;            // giây chuẩn bị trước vòng đầu
const FILES = {
  'v-hit': 'am-thanh/giong-linh/hit-vao.mp3', 'v-nin': 'am-thanh/giong-linh/nin-tho.mp3', 'v-tho': 'am-thanh/giong-linh/tho-ra.mp3',
  'b-bat-tram': 'am-thanh/chuong/chuong-bat-tram.mp3', 'b-bat-ngan': 'am-thanh/chuong/chuong-bat-ngan.mp3',
  'b-em': 'am-thanh/chuong/chuong-em.mp3', 'b-sang': 'am-thanh/chuong/chuong-sang.mp3'
};

/* ================= LƯU TRẠNG THÁI ================= */
const LS = 'linora-tho-v1';
const S = Object.assign({ bai: 'can-bang', min: 5, music: 'thien', voice: 'luon', bell: 'bat-ngan', vol: 0.5, hinh: {}, stats: { days: {}, total: 0, n: 0 } },
  (() => { try { return JSON.parse(localStorage.getItem(LS)) || {}; } catch (e) { return {}; } })());
const has = (list, k) => list.some(x => x[0] === k);
if (!BAI.some(b => b.id === S.bai)) S.bai = 'can-bang';
if (!MINS.includes(S.min)) S.min = 5;
if (!has(MUSIC, S.music)) S.music = 'thien';
if (!has(VOICE, S.voice)) S.voice = 'luon';
if (!has(BELL, S.bell)) S.bell = 'bat-ngan';
if (!(S.vol >= 0 && S.vol <= 1)) S.vol = 0.5;
if (!S.hinh || typeof S.hinh !== 'object') S.hinh = {};
if (!S.stats || !S.stats.days) S.stats = { days: {}, total: 0, n: 0 };
const fromHash = location.hash.slice(1);
if (BAI.some(b => b.id === fromHash)) S.bai = fromHash;
function save() { try { localStorage.setItem(LS, JSON.stringify(S)); } catch (e) {} }

const cur = () => BAI.find(b => b.id === S.bai);
const shapeOf = b => { const sh = SHAPES.find(s => s.k === S.hinh[b.id]); return sh && sh.ok(b) ? sh.k : b.shape; };
const label = (list, k) => (list.find(x => x[0] === k) || ['', ''])[1];
const musicVol = () => Math.pow(S.vol, 1.5) * 1.6;

/* ================= THỐNG KÊ ================= */
const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
function streak() {
  const d = new Date(); let n = 0;
  if (!S.stats.days[dayKey(d)]) d.setDate(d.getDate() - 1);
  while (S.stats.days[dayKey(d)]) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
function fmtDur(sec) {
  sec = Math.round(sec); const m = Math.floor(sec / 60), s = sec % 60;
  return m ? (s ? `${m} phút ${s} giây` : `${m} phút`) : `${s} giây`;
}
const fmtClock = sec => `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;
function record(sec) {
  const k = dayKey();
  S.stats.days[k] = (S.stats.days[k] || 0) + Math.round(sec);
  S.stats.total += Math.round(sec); S.stats.n++;
  const keys = Object.keys(S.stats.days).sort();
  while (keys.length > 120) delete S.stats.days[keys.shift()];
  save(); renderToday();
}
function renderToday() {
  const t = S.stats.days[dayKey()] || 0, st = streak();
  $('#todayTxt').textContent = t ? `Hôm nay bạn đã thở ${t >= 60 ? Math.round(t / 60) + ' phút' : fmtDur(t)}` : 'Một chút mỗi ngày';
  $('#streakTxt').textContent = st > 1 ? `Chuỗi ${st} ngày liên tiếp · giữ nhịp nhé` : (t ? 'Mai mình thở tiếp nhé' : 'Hôm nay bạn chưa thở bài nào');
}

/* ================= GIAO DIỆN BẢNG CHỌN ================= */
const stage = $('#stage');
function renderList() {
  $('#list').innerHTML = BAI.map(b => `<button class="bai${b.id === S.bai ? ' on' : ''}" data-id="${b.id}" type="button">
    <span class="th" style="background-image:url(anh/nho/nen-${b.bg}.jpg)"><i>${icon(b.shape)}</i></span>
    <span><b>${b.kick}</b><strong>${b.title}</strong><small>${b.tech}</small></span></button>`).join('');
}
function renderShapes() {
  const b = cur(), on = shapeOf(b);
  $('#shapes').innerHTML = SHAPES.map(s => {
    const ok = s.ok(b);
    return `<button class="chip${s.k === on ? ' on' : ''}" data-k="${s.k}" type="button"${ok ? '' : ` disabled title="Hợp với bài ${s.k === 'tamgiac' ? 3 : 4} nhịp"`}>${icon(s.k)}${s.lb}</button>`;
  }).join('');
}
function renderMins() {
  $('#mins').innerHTML = MINS.map(m => `<button class="chip${m === S.min ? ' on' : ''}" data-m="${m}" type="button">${m} phút</button>`).join('');
}
function renderSoundSum() {
  const parts = [S.music === 'tat' ? 'Không nhạc' : label(MUSIC, S.music), S.voice === 'tat' ? 'Không giọng hô' : 'Giọng cô Linh', S.bell === 'tat' ? 'Không chuông' : label(BELL, S.bell)];
  $('#soundSum').textContent = parts.join(' · ');
}
function setInfo() {
  const b = cur();
  $('#iKick').textContent = `${b.kick} · ${b.scene}`;
  $('#iTitle').textContent = b.title;
  $('#iSub').textContent = b.sub;
  $('#iDesc').textContent = b.desc;
}
let bgFlip = false;
function setBg(b) {
  const on = bgFlip ? $('#bgA') : $('#bgB'), off = bgFlip ? $('#bgB') : $('#bgA');
  on.style.backgroundImage = `url(anh/nen/nen-${b.bg}.jpg), url(anh/nho/nen-${b.bg}.jpg)`;
  if (!off.classList.contains('on')) { on.style.transition = 'none'; requestAnimationFrame(() => requestAnimationFrame(() => { on.style.transition = ''; })); }   // lần mở đầu: hiện ngay, không mờ dần
  on.classList.add('on'); off.classList.remove('on'); bgFlip = !bgFlip;
}
let prevT0 = performance.now() / 1000;
function select(id, scroll) {
  if (SES) return;
  S.bai = id; save();
  try { history.replaceState(history.state, '', '#' + id); } catch (e) {}
  renderList(); renderShapes(); setInfo(); setBg(cur());
  prevT0 = performance.now() / 1000 + 0.5;
  if (scroll) stage.scrollIntoView({ behavior: 'smooth', block: 'center' });
}
function renderCards() {
  $('#cards').innerHTML = BAI.map(b => `<article class="card">
    <div class="hd"><img src="anh/nho/nen-${b.bg}.jpg" alt="" loading="lazy"><div><b>${b.kick}</b><span>${b.tech}</span></div></div>
    <h3>${b.title}</h3>
    <div class="tags">${b.ph.map(([k, d]) => `<span class="${PH[k].cls}">${PH[k].short} ${d}</span>`).join('')}</div>
    <p>${b.long}</p>
    <ol>${b.steps.map(s => `<li>${s}</li>`).join('')}</ol>
    <div class="when"><b>Nên tập:</b> ${b.when}</div>
    <button class="go" data-id="${b.id}" type="button">Tập bài này</button></article>`).join('');
}

/* ================= ÂM THANH ================= */
const A = { ctx: null, master: null, buf: {}, loading: null, pv: null, pvm: null, pm: null, pmTimer: 0 };
function initAudio() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  if (!A.ctx) {
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}   // iPhone: vẫn kêu khi gạt im lặng
    A.ctx = new AC();
    const comp = A.ctx.createDynamicsCompressor();
    comp.threshold.value = -8; comp.knee.value = 6; comp.ratio.value = 3; comp.attack.value = 0.005; comp.release.value = 0.25;
    comp.connect(A.ctx.destination);
    A.master = A.ctx.createGain(); A.master.gain.value = 0.9; A.master.connect(comp);
    const b = A.ctx.createBuffer(1, 1, 22050), s = A.ctx.createBufferSource();   // mở khoá âm thanh trên iOS
    s.buffer = b; s.connect(A.ctx.destination); s.start(0);
    A.loading = Promise.all(Object.entries(FILES).map(([k, u]) =>
      fetch(u).then(r => { if (!r.ok) throw new Error(u); return r.arrayBuffer(); })
        .then(ab => new Promise((res, rej) => A.ctx.decodeAudioData(ab, res, rej)))
        .then(buf => { A.buf[k] = buf; }).catch(() => {})));
  }
  if (A.ctx.state !== 'running') A.ctx.resume().catch(() => {});
  return A.ctx;
}
function playBuf(key, when, vol, out, fadeAt) {
  const b = A.buf[key]; if (!b || !out) return;
  const ctx = A.ctx, s = ctx.createBufferSource(), gn = ctx.createGain();
  s.buffer = b; gn.gain.value = vol;
  s.connect(gn); gn.connect(out); s.start(when);
  if (fadeAt) {
    gn.gain.setValueAtTime(vol, when + fadeAt);
    gn.gain.exponentialRampToValueAtTime(0.0008, when + fadeAt + 1.4);
    s.stop(when + fadeAt + 1.5);
  }
}

/* --- nhạc nền tự tạo (không cần file) --- */
const NOISE = new WeakMap();
function noiseBufs(ctx) {
  let o = NOISE.get(ctx); if (o) return o;
  const sr = ctx.sampleRate;
  const mk = type => {
    const n = sr * 4 | 0, f = sr * 0.25 | 0, d = new Float32Array(n + f);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0, last = 0;
    for (let i = 0; i < n + f; i++) {
      const w = R() * 2 - 1;
      if (type === 'white') d[i] = w * 0.35;
      else if (type === 'pink') {
        b0 = .99886 * b0 + w * .0555179; b1 = .99332 * b1 + w * .0750759; b2 = .969 * b2 + w * .153852;
        b3 = .8665 * b3 + w * .3104856; b4 = .55 * b4 + w * .5329522; b5 = -.7616 * b5 - w * .016898;
        d[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * .5362) * .09; b6 = w * .115926;
      } else { last = (last + .02 * w) / 1.02; d[i] = last * 3.2; }
    }
    const buf = ctx.createBuffer(1, n, sr), ch = buf.getChannelData(0);
    for (let i = 0; i < n; i++) ch[i] = d[i];
    for (let i = 0; i < f; i++) { const a = i / f; ch[i] = d[n + i] * (1 - a) + d[i] * a; }   // nối vòng không bị tách
    return buf;
  };
  o = { white: mk('white'), pink: mk('pink'), brown: mk('brown') };
  const m = sr * 0.06 | 0; o.drop = ctx.createBuffer(1, m, sr);
  const dd = o.drop.getChannelData(0);
  for (let i = 0; i < m; i++) dd[i] = (R() * 2 - 1) * Math.exp(-i / (sr * 0.012));
  const L = sr * 2.6 | 0; o.ir = ctx.createBuffer(2, L, sr);
  for (let c = 0; c < 2; c++) { const x = o.ir.getChannelData(c); for (let i = 0; i < L; i++) x[i] = (R() * 2 - 1) * Math.pow(1 - i / L, 2.6) * 0.5; }
  NOISE.set(ctx, o); return o;
}
function Music(ctx, kind, out) {
  const N = noiseBufs(ctx), live = new Set(), t0 = ctx.currentTime + 0.05;
  const trim = ctx.createGain(); trim.gain.value = { mua: 1.5, suoi: 1.12 }[kind] || 1; trim.connect(out);   // cân độ to giữa các loại nhạc
  const bus = ctx.createGain(); bus.gain.value = 0; bus.connect(trim);
  const gain = (v, to) => { const x = ctx.createGain(); x.gain.value = v; if (to) x.connect(to); return x; };
  const filt = (type, f, q, to) => { const x = ctx.createBiquadFilter(); x.type = type; x.frequency.value = f; x.Q.value = q; if (to) x.connect(to); return x; };
  const pan = (v, to) => { if (!ctx.createStereoPanner) return to; const p = ctx.createStereoPanner(); p.pan.value = v; p.connect(to); return p; };
  const track = s => { live.add(s); s.onended = () => live.delete(s); return s; };
  const noise = (type, to) => { const s = ctx.createBufferSource(); s.buffer = N[type]; s.loop = true; s.connect(to); s.start(t0, R() * 3); return track(s); };
  let rv = null;
  const reverb = wet => { if (!rv) { rv = ctx.createConvolver(); rv.buffer = N.ir; rv.connect(gain(wet, bus)); } return rv; };
  let ticker = () => {}, endAt = Infinity;
  const nx = {};

  if (kind === 'mua') {                       // mưa rơi
    noise('pink', filt('highpass', 600, .5, filt('lowpass', 7000, .5, gain(.32, pan(-.6, bus)))));
    noise('pink', filt('highpass', 600, .5, filt('lowpass', 7000, .5, gain(.32, pan(.6, bus)))));
    noise('brown', filt('lowpass', 450, .5, gain(.12, bus)));
    nx.d = t0;
    ticker = until => {
      while (nx.d < until) {
        const t = nx.d, big = R() < .07, s = ctx.createBufferSource();
        s.buffer = N.drop;
        const gg = gain(0, pan(R() * 1.6 - .8, bus));
        s.connect(filt('bandpass', big ? 700 + R() * 900 : 2200 + R() * 5200, big ? 2 : 1.2 + R() * 3, gg));
        gg.gain.setValueAtTime(big ? .3 + R() * .25 : .08 + R() * .22, t);
        gg.gain.exponentialRampToValueAtTime(.0005, t + (big ? .16 : .05 + R() * .05));
        s.start(t); s.stop(t + .2); track(s);
        nx.d += .008 + R() * .05;
      }
    };
  } else if (kind === 'song') {               // sóng biển
    const L = [0, 1].map(i => {
      const g1 = gain(.05, pan(i ? .4 : -.4, bus)), lp = filt('lowpass', 400, .4, g1);
      noise('pink', lp); noise('brown', gain(.5, lp));
      return { g: g1, lp, n: t0 + i * (3.5 + R() * 2) };
    });
    noise('white', filt('highpass', 3000, .5, gain(.015, bus)));
    ticker = until => L.forEach(l => {
      while (l.n < until) {
        const t = l.n, P = 7 + R() * 5, up = P * (.38 + R() * .12), pk = .55 + R() * .45;
        l.g.gain.setValueAtTime(.06, t); l.g.gain.linearRampToValueAtTime(pk, t + up); l.g.gain.setTargetAtTime(.06, t + up, P * .17);
        l.lp.frequency.setValueAtTime(320, t); l.lp.frequency.linearRampToValueAtTime(1100 + R() * 900, t + up); l.lp.frequency.setTargetAtTime(300, t + up, P * .2);
        l.n += P;
      }
    });
  } else if (kind === 'suoi') {               // suối chảy
    noise('white', filt('bandpass', 1800, .6, gain(.22, bus)));
    noise('pink', filt('lowpass', 800, .5, gain(.35, bus)));
    const bp = filt('bandpass', 1200, 2.5, gain(.55, bus)); noise('pink', bp);
    const rev = reverb(.5); nx.g = t0; nx.b = t0;
    ticker = until => {
      while (nx.g < until) { bp.frequency.setTargetAtTime(500 + R() * 2600, nx.g, .03); nx.g += .05 + R() * .12; }
      while (nx.b < until) {
        const t = nx.b, o = ctx.createOscillator(), f0 = 450 + R() * 1100, gg = gain(0, pan(R() * 1.4 - .7, bus));
        gg.connect(rev); o.type = 'sine'; o.connect(gg);
        o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f0 * (1.5 + R() * .8), t + .05 + R() * .04);
        gg.gain.setValueAtTime(0, t); gg.gain.linearRampToValueAtTime(.025 + R() * .05, t + .006); gg.gain.exponentialRampToValueAtTime(.0003, t + .1);
        o.start(t); o.stop(t + .12); track(o);
        nx.b += .06 + R() * .3;
      }
    };
  } else if (kind === 'thien') {              // nhạc thiền: hợp âm nền + tiếng chuông nhỏ
    const rev = reverb(.9), dry = gain(.4, bus), lp = filt('lowpass', 1500, .5, gain(.8, bus)); lp.connect(rev);
    const CH = [[73.42, 110, 146.83, 220, 293.66, 329.63, 369.99], [61.74, 92.5, 123.47, 185, 220, 277.18, 293.66],
                [98, 146.83, 196, 246.94, 293.66, 369.99], [110, 164.81, 220, 293.66, 329.63, 440]];
    const PENTA = [587.33, 659.25, 739.99, 880, 987.77, 1174.66];
    let ci = 0; nx.c = t0; nx.n = t0 + 3;
    ticker = until => {
      while (nx.c < until) {
        const t = nx.c, dur = 15;
        CH[ci % 4].forEach(f => {
          const amp = f < 100 ? .05 : f < 200 ? .035 : .022;
          [-6, 6].forEach(dt => {
            const o = ctx.createOscillator(), gg = gain(0, lp);
            o.type = f < 160 ? 'triangle' : 'sine'; o.frequency.value = f; o.detune.value = dt + R() * 2; o.connect(gg);
            gg.gain.setValueAtTime(0, t); gg.gain.linearRampToValueAtTime(amp, t + 4.5); gg.gain.setValueAtTime(amp, t + dur - 5); gg.gain.linearRampToValueAtTime(0, t + dur);
            o.start(t); o.stop(t + dur + .05); track(o);
          });
        });
        ci++; nx.c += 11;
      }
      while (nx.n < until) {
        const t = nx.n, f = PENTA[R() * PENTA.length | 0];
        [[1, .03], [2.005, .008]].forEach(([m, a]) => {
          const o = ctx.createOscillator(), gg = gain(0, rev);
          gg.connect(dry); o.type = 'sine'; o.frequency.value = f * m; o.connect(gg);
          gg.gain.setValueAtTime(0, t); gg.gain.linearRampToValueAtTime(a, t + .01); gg.gain.exponentialRampToValueAtTime(.0002, t + 3.8);
          o.start(t); o.stop(t + 3.9); track(o);
        });
        nx.n += 2.8 + R() * 4.5;
      }
    };
  }
  return {
    start(t = t0) { bus.gain.cancelScheduledValues(t); bus.gain.setValueAtTime(0, t); bus.gain.linearRampToValueAtTime(1, t + 2.5); },
    tick(until) { ticker(Math.min(until, endAt)); },
    stop(t, fade = 1.2) {
      t = Math.max(t, ctx.currentTime); endAt = t + fade;
      bus.gain.cancelScheduledValues(t); bus.gain.setValueAtTime(1, t); bus.gain.linearRampToValueAtTime(0, t + fade);
      setTimeout(() => { live.forEach(s => { try { s.stop(); } catch (e) {} }); live.clear(); try { bus.disconnect(); trim.disconnect(); } catch (e) {} },
        (t - ctx.currentTime + fade + .3) * 1000);
    }
  };
}

/* --- nghe thử trong bảng âm thanh --- */
function previewBus() {
  if (!A.pv) { A.pv = A.ctx.createGain(); A.pv.connect(A.master); A.pvm = A.ctx.createGain(); A.pvm.connect(A.pv); }
  A.pvm.gain.value = musicVol(); return A.pv;
}
function stopPreview() {
  clearInterval(A.pmTimer); A.pmTimer = 0;
  if (A.pm && A.ctx) A.pm.stop(A.ctx.currentTime, .6);
  A.pm = null;
}
function previewMusic(k) {
  stopPreview();
  if (k === 'tat') return;
  previewBus();
  A.pm = Music(A.ctx, k, A.pvm); A.pm.start();
  A.pm.tick(A.ctx.currentTime + 1.5);
  A.pmTimer = setInterval(() => A.pm && A.pm.tick(A.ctx.currentTime + 1.5), 200);
}

/* ================= HÌNH DẪN NHỊP ================= */
const cv = $('#cv'), g = cv.getContext('2d');
let W = 0, H = 0, DPR = 1;
function resize() {
  const r = stage.getBoundingClientRect();
  W = r.width; H = r.height; DPR = Math.min(2, window.devicePixelRatio || 1);
  cv.width = Math.max(1, Math.round(W * DPR)); cv.height = Math.max(1, Math.round(H * DPR));
}
if (window.ResizeObserver) new ResizeObserver(resize).observe(stage); else window.addEventListener('resize', resize);
resize();

const sub2 = (a, b) => [a[0] - b[0], a[1] - b[1]];
const nrm = v => { const l = Math.hypot(v[0], v[1]) || 1; return [v[0] / l, v[1] / l]; };
const GEO = {};
function geo(shape, n) {          // toạ độ đơn vị, tâm (0,0), cỡ 1
  const key = shape + n; if (GEO[key]) return GEO[key];
  const segs = [], labels = []; let cy = 0;
  if (shape === 'tron') {
    const a0 = n === 4 ? Math.PI * .75 : Math.PI / 2, span = 2 * Math.PI / n, r = .5;
    for (let i = 0; i < n; i++) {
      const pts = [];
      for (let j = 0; j <= 48; j++) { const a = a0 + span * (i + j / 48); pts.push([r * Math.cos(a), r * Math.sin(a)]); }
      segs.push(pts);
      const am = a0 + span * (i + .5);
      labels.push({ x: r * Math.cos(am), y: r * Math.sin(am), nx: Math.cos(am), ny: Math.sin(am), rot: null });
    }
  } else {
    let V, rc;
    if (shape === 'vuong') { V = [[-.5, .5], [-.5, -.5], [.5, -.5], [.5, .5]]; rc = .15; }
    else { const s = 1.12, h = s * Math.sqrt(3) / 2; V = [[0, h / 2], [-s / 2, -h / 2], [s / 2, -h / 2]]; rc = .09; cy = -h / 6; }
    const m = V.length;
    const C = V.map((v, i) => {
      const dp = nrm(sub2(V[(i - 1 + m) % m], v)), dq = nrm(sub2(V[(i + 1) % m], v));
      return { A: [v[0] + dp[0] * rc, v[1] + dp[1] * rc], V: v, B: [v[0] + dq[0] * rc, v[1] + dq[1] * rc] };
    });
    const qb = (c, t) => { const u = 1 - t; return [u * u * c.A[0] + 2 * u * t * c.V[0] + t * t * c.B[0], u * u * c.A[1] + 2 * u * t * c.V[1] + t * t * c.B[1]]; };
    for (let i = 0; i < m; i++) {
      const c = C[i], c2 = C[(i + 1) % m], pts = [];
      for (let j = 0; j <= 8; j++) pts.push(qb(c, .5 + j / 16));
      for (let j = 1; j <= 24; j++) { const t = j / 24; pts.push([c.B[0] + (c2.A[0] - c.B[0]) * t, c.B[1] + (c2.A[1] - c.B[1]) * t]); }
      for (let j = 1; j <= 8; j++) pts.push(qb(c2, j / 16));
      segs.push(pts);
      const d = nrm(sub2(V[(i + 1) % m], V[i]));
      let rot = Math.atan2(d[1], d[0]);
      if (rot > Math.PI / 2 + 1e-3) rot -= Math.PI;
      if (rot < -Math.PI / 2 - 1e-3) rot += Math.PI;
      labels.push({ x: (V[i][0] + V[(i + 1) % m][0]) / 2, y: (V[i][1] + V[(i + 1) % m][1]) / 2, nx: d[1], ny: -d[0], rot });
    }
  }
  const out = segs.map(pts => {
    const cum = [0];
    for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    return { pts, cum, len: cum[cum.length - 1] };
  });
  return (GEO[key] = { segs: out, labels, cy });
}
function pointAt(seg, p) {
  const L = seg.len * clamp(p, 0, 1), c = seg.cum;
  let lo = 0, hi = c.length - 1;
  while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (c[mid] < L) lo = mid; else hi = mid; }
  const t = (L - c[lo]) / ((c[hi] - c[lo]) || 1), a = seg.pts[lo], b = seg.pts[hi];
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, hi];
}
function phaseAt(b, t) {
  t = Math.max(0, t);
  const cyc = Math.floor(t / b.C); let tc = t - cyc * b.C;
  for (let i = 0; i < b.n; i++) {
    const d = b.ph[i][1];
    if (tc < d || i === b.n - 1) return { i, p: clamp(tc / d, 0, 1), left: Math.max(0, d - tc), cyc };
    tc -= d;
  }
}
function levelAt(b, t) {
  if (t < 0) return 0;
  const f = phaseAt(b, t), k = b.ph[f.i][0];
  return k === 'hit' ? ease(f.p) : k === 'nin' ? 1 : k === 'tho' ? 1 - ease(f.p) : 0;
}

const FONT_S = '"Be Vietnam Pro", system-ui, sans-serif', FONT_T = 'Lora, Georgia, serif';
function ball(x, y, s, pulse) {
  const R0 = clamp(s * .032, 7, 12) * (1 + pulse);
  let gr = g.createRadialGradient(x, y, 0, x, y, R0 * 3.6);
  gr.addColorStop(0, 'rgba(255,214,170,.6)'); gr.addColorStop(1, 'rgba(255,214,170,0)');
  g.fillStyle = gr; g.beginPath(); g.arc(x, y, R0 * 3.6, 0, 7); g.fill();
  gr = g.createRadialGradient(x - R0 * .3, y - R0 * .3, 0, x, y, R0);
  gr.addColorStop(0, '#fffdf8'); gr.addColorStop(.6, '#ffe6c6'); gr.addColorStop(1, '#f3b987');
  g.fillStyle = gr; g.beginPath(); g.arc(x, y, R0, 0, 7); g.fill();
}
function textShadow(on) { g.shadowColor = on ? 'rgba(0,0,0,.38)' : 'transparent'; g.shadowBlur = on ? 10 : 0; }

function drawShape(b, shape, t, L, f, prep) {
  const G = geo(shape, b.n), X = p => L.cx + p[0] * L.s, Y = p => L.cy + p[1] * L.s;
  g.lineCap = 'round'; g.lineJoin = 'round';
  g.shadowColor = 'rgba(255,240,220,.5)'; g.shadowBlur = 10;
  G.segs.forEach((seg, i) => {
    g.beginPath(); seg.pts.forEach((p, j) => j ? g.lineTo(X(p), Y(p)) : g.moveTo(X(p), Y(p)));
    g.strokeStyle = i === f.i && !prep ? 'rgba(255,250,242,.8)' : 'rgba(255,250,242,.42)'; g.lineWidth = 2.4; g.stroke();
  });
  let pos = G.segs[0].pts[0];
  if (!prep) {
    const seg = G.segs[f.i], pt = pointAt(seg, f.p);
    g.beginPath();
    for (let j = 0; j < pt[2]; j++) { const p = seg.pts[j]; j ? g.lineTo(X(p), Y(p)) : g.moveTo(X(p), Y(p)); }
    g.lineTo(X(pt), Y(pt));
    g.shadowColor = 'rgba(255,196,140,.85)'; g.shadowBlur = 14; g.strokeStyle = 'rgba(255,228,196,.98)'; g.lineWidth = 3.6; g.stroke();
    pos = pt;
  }
  g.shadowBlur = 0;
  G.segs.forEach(seg => { g.beginPath(); g.arc(X(seg.pts[0]), Y(seg.pts[0]), 3, 0, 7); g.fillStyle = 'rgba(255,255,255,.85)'; g.fill(); });
  const fs = clamp(L.s * .05, 11.5, 15);
  g.font = `600 ${fs}px ${FONT_S}`; g.textAlign = 'center'; g.textBaseline = 'middle'; textShadow(true);
  G.labels.forEach((lab, i) => {
    const txt = PH[b.ph[i][0]].lb, act = i === f.i && !prep;
    g.fillStyle = act ? 'rgba(255,255,255,.98)' : 'rgba(255,255,255,.6)';
    if (lab.rot === null) {
      const w = g.measureText(txt).width, off = 18 + Math.abs(lab.nx) * w / 2 + Math.abs(lab.ny) * fs * .5;
      g.fillText(txt, L.cx + lab.x * L.s + lab.nx * off, L.cy + lab.y * L.s + lab.ny * off);
    } else {
      g.save(); g.translate(L.cx + lab.x * L.s + lab.nx * 20, L.cy + lab.y * L.s + lab.ny * 20); g.rotate(lab.rot); g.fillText(txt, 0, 0); g.restore();
    }
  });
  textShadow(false);
  ball(X(pos), Y(pos), L.s, prep ? .12 * Math.sin(performance.now() / 260) : 0);
  return L.cy + G.cy * L.s;
}

function drawWave(b, t, L, f, prep) {
  const ww = Math.min(W * .88, L.s * 2.3), hh = L.s * .7, x0 = L.cx - ww / 2, pps = ww / (b.C * 1.35);
  const yOf = tt => L.cy + hh / 2 - levelAt(b, tt) * hh;
  const edge = x => clamp(Math.min(x - x0, x0 + ww - x) / (ww * .2), 0, 1);
  const gr = g.createLinearGradient(x0, 0, x0 + ww, 0);
  gr.addColorStop(0, 'rgba(255,250,242,0)'); gr.addColorStop(.2, 'rgba(255,250,242,.5)'); gr.addColorStop(.5, 'rgba(255,250,242,.8)');
  gr.addColorStop(.8, 'rgba(255,250,242,.45)'); gr.addColorStop(1, 'rgba(255,250,242,0)');
  g.lineCap = 'round'; g.lineJoin = 'round';
  g.beginPath();
  for (let x = 0; x <= ww; x += 3) { const y = yOf(t + (x - ww / 2) / pps); x ? g.lineTo(x0 + x, y) : g.moveTo(x0 + x, y); }
  g.shadowColor = 'rgba(255,240,220,.5)'; g.shadowBlur = 10; g.strokeStyle = gr; g.lineWidth = 2.4; g.stroke();
  const tr = g.createLinearGradient(L.cx - ww * .32, 0, L.cx, 0);
  tr.addColorStop(0, 'rgba(255,228,196,0)'); tr.addColorStop(1, 'rgba(255,228,196,.98)');
  g.beginPath();
  for (let x = ww * .18; x <= ww / 2 + .1; x += 3) { const y = yOf(t + (x - ww / 2) / pps); x > ww * .18 ? g.lineTo(x0 + x, y) : g.moveTo(x0 + x, y); }
  g.shadowColor = 'rgba(255,196,140,.85)'; g.shadowBlur = 14; g.strokeStyle = tr; g.lineWidth = 3.6; g.stroke();
  g.shadowBlur = 0;
  const tA = t - (ww / 2) / pps, tB = t + (ww / 2) / pps, fs = clamp(L.s * .05, 11.5, 15);
  g.font = `600 ${fs}px ${FONT_S}`; g.textAlign = 'center'; g.textBaseline = 'middle';
  for (let c = Math.floor(tA / b.C) - 1; c * b.C < tB; c++) {
    for (let i = 0; i < b.n; i++) {
      const ts = c * b.C + b.off[i]; if (ts < 0) continue;
      const xs = L.cx + (ts - t) * pps;
      if (xs >= x0 && xs <= x0 + ww) { g.globalAlpha = edge(xs); g.beginPath(); g.arc(xs, yOf(ts), 3, 0, 7); g.fillStyle = '#fff'; g.fill(); }
      const xm = L.cx + (ts + b.ph[i][1] / 2 - t) * pps;
      if (xm >= x0 && xm <= x0 + ww) {
        const act = !prep && t >= ts && t < ts + b.ph[i][1];
        g.globalAlpha = edge(xm) * (act ? 1 : .62); textShadow(true); g.fillStyle = '#fff';
        g.fillText(PH[b.ph[i][0]].lb, xm, L.cy + hh / 2 + 24); textShadow(false);
      }
    }
  }
  g.globalAlpha = 1;
  ball(L.cx, yOf(t), L.s, prep ? .12 * Math.sin(performance.now() / 260) : 0);
  return L.cy - hh / 2 - clamp(L.s * .12, 22, 40) * 2;
}

let lay = null;
function targetLayout() {
  const live = stage.classList.contains('live');
  const top = 66, bottom = live ? ($('#play').offsetTop || H * .72) : $('#info').offsetTop;
  const avail = Math.max(140, bottom - top);
  const s = clamp(Math.min(W * .58, avail - 100), 110, live ? Math.min(460, W * .5 + 120) : 340);
  return { cx: W / 2, cy: top + avail / 2 + (live ? 0 : 6), s };
}
function draw(b, shape, t, inSession) {
  const T = targetLayout();
  if (!lay || Math.abs(lay.cx - T.cx) > W) lay = T;
  else { const k = .14; lay = { cx: lay.cx + (T.cx - lay.cx) * k, cy: lay.cy + (T.cy - lay.cy) * k, s: lay.s + (T.s - lay.s) * k }; }
  const L = lay, prep = t < 0, f = phaseAt(b, t), lvl = levelAt(b, t), kind = b.ph[f.i][0];
  // quầng sáng thở (to ra khi hít, nhỏ lại khi thở ra)
  const gy = shape === 'song' ? L.cy : L.cy + geo(shape, b.n).cy * L.s;
  const rr = L.s * (.22 + .2 * lvl), gl = g.createRadialGradient(L.cx, gy, 0, L.cx, gy, rr);
  gl.addColorStop(0, `rgba(255,236,214,${.1 + .12 * lvl})`); gl.addColorStop(1, 'rgba(255,236,214,0)');
  g.fillStyle = gl; g.beginPath(); g.arc(L.cx, gy, rr, 0, 7); g.fill();
  const ty = shape === 'song' ? drawWave(b, t, L, f, prep) : drawShape(b, shape, t, L, f, prep);
  // chữ giữa
  const fsz = clamp(L.s * .12, 22, 40), main = prep ? 'Chuẩn bị' : PH[kind].lb;
  const showNum = inSession;
  const fade = prep ? 1 : clamp((b.ph[f.i][1] - f.left) / .4, .3, 1);
  g.textAlign = 'center'; g.textBaseline = 'middle'; textShadow(true);
  g.globalAlpha = fade; g.fillStyle = '#fff'; g.font = `600 ${fsz}px ${FONT_T}`;
  g.fillText(main, L.cx, ty - (showNum ? fsz * .3 : 0));
  if (showNum) {
    const num = prep ? Math.ceil(-t) : Math.max(1, Math.ceil(f.left - 1e-6));
    g.globalAlpha = .8; g.font = `500 ${fsz * .62}px ${FONT_S}`;
    g.fillText(String(num), L.cx, ty + fsz * .72);
  }
  g.globalAlpha = 1; textShadow(false);
}

/* ================= BUỔI TẬP ================= */
let SES = null, starting = false, lastTxt = '';
const clockRaw = () => (SES && SES.useCtx) ? A.ctx.currentTime : performance.now() / 1000;
function curT() {
  if (!SES) return Math.max(0, performance.now() / 1000 - prevT0);
  if (SES.done) return SES.el;
  if (SES.paused) return SES.pauseT;
  return clockRaw() - SES.t0;
}
function cue(i, cyc, when) {
  const kind = SES.b.ph[i][0], d = SES.b.ph[i][1];
  if (S.voice === 'luon' || (S.voice === 'dau' && cyc < 3)) playBuf('v-' + PH[kind].v, when, 1, SES.out);
  if (S.bell !== 'tat') playBuf('b-' + S.bell, when, .34, SES.out, clamp(d - 1.6, .5, 2));
}
function schedule() {
  const s = SES; if (!s || s.done || s.paused || !s.useCtx) return;
  const now = A.ctx.currentTime, la = document.hidden ? 3.5 : 1.5, b = s.b, end = s.t0 + s.total;
  for (;;) {
    const cyc = Math.floor(s.k / b.n), i = s.k % b.n, ts = s.t0 + cyc * b.C + b.off[i];
    if (ts >= end - .01 || ts > now + la) break;
    s.k++;
    try { cue(i, cyc, Math.max(ts, now + .01)); } catch (e) {}
  }
  if (!s.endSched && end < now + la) {
    s.endSched = true;
    if (S.bell !== 'tat') playBuf('b-' + S.bell, end + .05, .75, s.out);
    if (s.music) s.music.stop(end - 1, 5);
  }
  if (s.music) s.music.tick(now + la);
}
function tick() {
  if (!SES || SES.done) return;
  schedule();
  const t = curT();
  if (t >= SES.total) finish(true);
}
setInterval(tick, 250);

function updatePlayUI(t) {
  const s = SES; if (!s || s.done) return;
  const left = t < 0 ? s.total : Math.max(0, s.total - t), txt = fmtClock(Math.ceil(left));
  if (txt !== lastTxt) { $('#pTime').textContent = txt; lastTxt = txt; }
  const meta = t < 0 ? 'Ngồi thoải mái, thả lỏng vai' : `Vòng ${Math.min(s.cycles, Math.floor(t / s.b.C) + 1)}/${s.cycles}${s.paused ? ' · đang tạm dừng' : ''}`;
  const pm = $('#pMeta'); if (pm.textContent !== meta) pm.textContent = meta;
  $('#pBar').style.width = (clamp(t / s.total, 0, 1) * 100).toFixed(2) + '%';
}

let liveHist = false;
function enterLive(b) {
  stage.classList.add('live', 'playing'); stage.classList.remove('ended');
  stage.scrollTop = 0; stage.scrollLeft = 0;
  document.body.classList.add('live');
  $('#pTitle').textContent = `${b.kick} · ${b.tech}`;
  setPauseBtn(false); lastTxt = '';
  $('#pTime').textContent = fmtClock(Math.round(Math.max(1, Math.round(S.min * 60 / b.C)) * b.C));
  if (!liveHist) { try { history.pushState({ live: 1 }, ''); liveHist = true; } catch (e) {} }
}
function exitLive() {
  if (SES && !SES.done) finish(false, true);
  SES = null;
  stage.classList.remove('live', 'playing', 'ended');
  document.body.classList.remove('live');
  prevT0 = performance.now() / 1000 + .4;
  if (liveHist) { liveHist = false; try { history.back(); } catch (e) {} }
}
window.addEventListener('popstate', () => { if (liveHist) { liveHist = false; exitLive(); } });
window.addEventListener('hashchange', () => { const id = location.hash.slice(1); if (!SES && id !== S.bai && BAI.some(b => b.id === id)) select(id); });

async function startSession() {
  if (starting || (SES && !SES.done)) return;
  starting = true;
  SES = null;
  const b = cur(), shape = shapeOf(b);
  stopPreview(); closeSheet();
  const ctx = initAudio();
  enterLive(b);
  let useCtx = false;
  if (ctx) {
    try { await Promise.race([ctx.resume(), wait(1000)]); } catch (e) {}
    useCtx = ctx.state === 'running';
    if (useCtx) await Promise.race([A.loading, wait(2500)]);
  }
  starting = false;
  if (!stage.classList.contains('live')) return;
  const cycles = Math.max(1, Math.round(S.min * 60 / b.C));
  const now = useCtx ? ctx.currentTime : performance.now() / 1000;
  SES = { b, shape, cycles, total: cycles * b.C, t0: now + PREP, k: 0, useCtx, paused: false, done: false, endSched: false };
  if (useCtx) {
    SES.out = ctx.createGain(); SES.out.connect(A.master);
    SES.mg = ctx.createGain(); SES.mg.gain.value = musicVol(); SES.mg.connect(SES.out);
    if (S.music !== 'tat') { SES.music = Music(ctx, S.music, SES.mg); SES.music.start(now + .1); }
    if (S.bell !== 'tat') playBuf('b-' + S.bell, now + .15, .7, SES.out);
  }
  lockOn();
}
function finish(full, silent) {
  const s = SES; if (!s || s.done) return;
  const el = full ? s.total : clamp(curT(), 0, s.total);
  s.done = true; s.el = el; s.full = full;
  if (el >= 20) record(el);
  lockOff();
  if (s.useCtx) {
    const ctx = A.ctx;
    if (s.paused) ctx.resume().catch(() => {});
    if (!full) {
      const now = ctx.currentTime;
      if (s.music) s.music.stop(now, .4);
      s.out.gain.cancelScheduledValues(now); s.out.gain.setValueAtTime(s.out.gain.value, now); s.out.gain.linearRampToValueAtTime(0, now + .5);
    }
    const out = s.out; setTimeout(() => { try { out.disconnect(); } catch (e) {} }, full ? 10000 : 800);
  }
  if (silent) return;
  if (el < 15) { exitLive(); return; }
  showEnd(s);
}
function showEnd(s) {
  stage.classList.remove('playing'); stage.classList.add('ended');
  const st = streak(), laps = Math.floor(s.el / s.b.C + 1e-6);
  $('#eTitle').textContent = s.full ? 'Hoàn thành' : `Đã thở ${fmtDur(s.el)}`;
  $('#eText').textContent = s.full
    ? `Bạn vừa thở ${Math.max(1, Math.round(s.el / 60))} phút, ${s.cycles} vòng ${s.b.tech.toLowerCase()}. Cơ thể đang dịu lại, ngồi yên thêm một chút để giữ cảm giác này nhé.`
    : (laps ? `Bạn đi được ${laps} vòng. Một chút mỗi ngày là cơ thể quen nhịp.` : 'Một chút mỗi ngày là cơ thể quen nhịp.');
  const es = $('#eStreak');
  es.textContent = st > 1 ? `Chuỗi ${st} ngày liên tiếp · tổng ${Math.round(S.stats.total / 60)} phút` : (s.el >= 20 ? 'Ngày đầu tiên · mai mình thở tiếp nhé' : '');
  es.style.display = es.textContent ? '' : 'none';
  $('#end').scrollTop = 0;
}
function setPauseBtn(paused) {
  $('#pauseBtn').innerHTML = paused
    ? '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.4-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z"/></svg><span>Tiếp tục</span>'
    : '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1.2"/><rect x="14" y="5" width="4" height="14" rx="1.2"/></svg><span>Tạm dừng</span>';
}
function togglePause() {
  const s = SES; if (!s || s.done) return;
  if (!s.paused) {
    s.pauseT = curT(); s.paused = true; setPauseBtn(true);
    if (s.useCtx) A.ctx.suspend().catch(() => {});
    lockOff();
  } else {
    const go = () => { s.t0 = clockRaw() - s.pauseT; s.paused = false; setPauseBtn(false); lockOn(); };
    if (s.useCtx) A.ctx.resume().then(go, go); else go();
  }
}

/* giữ màn hình sáng khi đang thở */
let wl = null;
async function lockOn() { try { if ('wakeLock' in navigator && !wl) { wl = await navigator.wakeLock.request('screen'); wl.addEventListener('release', () => { wl = null; }); } } catch (e) {} }
function lockOff() { try { if (wl) wl.release(); } catch (e) {} wl = null; }
document.addEventListener('visibilitychange', () => {
  if (document.hidden || !SES || SES.done) return;
  if (!SES.paused) { lockOn(); if (SES.useCtx && A.ctx.state !== 'running') A.ctx.resume().catch(() => {}); }
});

/* ================= VÒNG VẼ ================= */
function frame() {
  requestAnimationFrame(frame);
  if (document.hidden) return;
  g.setTransform(DPR, 0, 0, DPR, 0, 0); g.clearRect(0, 0, W, H);
  if (SES && SES.done) return;
  const t = curT();
  if (SES) {
    try { schedule(); } catch (e) { console.warn(e); }
    updatePlayUI(t);
    if (!SES.done && t >= SES.total) { finish(true); return; }
  }
  const b = SES ? SES.b : (starting ? cur() : cur());
  draw(b, SES ? SES.shape : shapeOf(b), SES ? t : (starting ? -PREP : t), !!SES || starting);
}

/* ================= BẢNG ÂM THANH ================= */
const sheet = $('#sheet');
function renderSheet() {
  const pills = (el, list, val, grp) => { $(el).innerHTML = list.map(([k, lb]) => `<button class="pill${k === val ? ' on' : ''}" data-g="${grp}" data-k="${k}" type="button">${lb}</button>`).join(''); };
  pills('#optMusic', MUSIC, S.music, 'music');
  pills('#optVoice', VOICE, S.voice, 'voice');
  pills('#optBell', BELL, S.bell, 'bell');
  $('#vol').value = S.vol;
}
function openSheet() { renderSheet(); sheet.classList.add('on'); }
function closeSheet() { sheet.classList.remove('on'); stopPreview(); }
sheet.addEventListener('click', e => {
  if (e.target === sheet) { closeSheet(); return; }
  const p = e.target.closest('.pill'); if (!p) return;
  const grp = p.dataset.g, k = p.dataset.k;
  S[grp] = k; save(); renderSheet(); renderSoundSum();
  const ctx = initAudio(); if (!ctx) return;
  const active = SES && !SES.done && SES.useCtx;
  if (grp === 'music') {
    if (active) {
      if (SES.music) SES.music.stop(ctx.currentTime, 1);
      SES.music = null;
      if (k !== 'tat' && !SES.endSched) { SES.music = Music(ctx, k, SES.mg); SES.music.start(ctx.currentTime + .05); }
    } else previewMusic(k);
  } else if (k !== 'tat' && !active) {
    A.loading.then(() => playBuf(grp === 'bell' ? 'b-' + k : 'v-hit', ctx.currentTime + .05, grp === 'bell' ? .6 : 1, previewBus()));
  }
});
$('#vol').addEventListener('input', e => {
  S.vol = +e.target.value; save();
  if (A.pvm) A.pvm.gain.value = musicVol();
  if (SES && SES.mg) SES.mg.gain.setTargetAtTime(musicVol(), A.ctx.currentTime, .05);
});
$('#sheetX').addEventListener('click', closeSheet);
$('#sheetOk').addEventListener('click', closeSheet);

/* ================= CHIA SẺ ================= */
const toastEl = $('#toast'); let toastT = 0;
function toast(msg) { toastEl.textContent = msg; toastEl.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('on'), 3200); }
async function share(b) {
  const url = location.origin + location.pathname + '#' + b.id;
  const data = { title: 'Thở sâu cùng Linora', text: `${b.title} (${b.tech}) — bài thở có hướng dẫn, giọng cô Ngọc Linh. Mở là tập, miễn phí:`, url };
  if (navigator.share) { try { await navigator.share(data); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(url); toast('Đã chép link. Dán gửi cho người thân nhé!'); }
  catch (e) { toast(url); }
}

/* ================= SỰ KIỆN ================= */
$('#list').addEventListener('click', e => { const el = e.target.closest('.bai'); if (el) select(el.dataset.id); });
$('#shapes').addEventListener('click', e => {
  const el = e.target.closest('.chip'); if (!el || el.disabled) return;
  S.hinh[S.bai] = el.dataset.k; save(); renderShapes(); prevT0 = performance.now() / 1000 + .3;
});
$('#mins').addEventListener('click', e => { const el = e.target.closest('.chip'); if (!el) return; S.min = +el.dataset.m; save(); renderMins(); });
$('#soundBtn').addEventListener('click', openSheet);
$('#pSound').addEventListener('click', openSheet);
$('#goBtn').addEventListener('click', startSession);
$('#shareBtn').addEventListener('click', () => share(cur()));
$('#eShare').addEventListener('click', () => share(SES ? SES.b : cur()));
$('#pauseBtn').addEventListener('click', togglePause);
$('#stopBtn').addEventListener('click', () => finish(false));
$('#closeBtn').addEventListener('click', () => { if (SES && !SES.done) finish(false); else exitLive(); });
$('#againBtn').addEventListener('click', () => { SES = null; startSession(); });
$('#backBtn').addEventListener('click', exitLive);
$('#cards').addEventListener('click', e => { const el = e.target.closest('.go'); if (el) select(el.dataset.id, true); });
document.addEventListener('keydown', e => {
  if (sheet.classList.contains('on')) { if (e.key === 'Escape') closeSheet(); return; }
  if (!stage.classList.contains('live')) return;
  if (e.key === ' ' && SES && !SES.done) { e.preventDefault(); togglePause(); }
  if (e.key === 'Escape') { if (SES && !SES.done) finish(false); else exitLive(); }
});

/* ================= KHỞI ĐỘNG ================= */
renderList(); renderShapes(); renderMins(); renderSoundSum(); renderToday(); renderCards(); setInfo(); setBg(cur());
requestAnimationFrame(frame);
setTimeout(() => BAI.forEach(b => { const i = new Image(); i.src = `anh/nen/nen-${b.bg}.jpg`; }), 1500);
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
})();
