/* Rồng ghép mảnh, giống thanglong.cloud: mỗi mảnh là một "vảy", bay lên và ghép lại thành con rồng trong logo.
   Riêng trang này, chọn ngành nào thì rồng thay vảy theo màu của ngành đó (window.rongDoi). */
(function () {
  'use strict';
  const cv = document.querySelector('[data-rong]');
  if (!cv || !cv.getContext) return;
  const g = cv.getContext('2d');
  const NET = new Path2D('M379.66 162.83C387.73 199.39 406.19 217.79 436.79 237.26C400.83 247.85 366.65 271.70 352.33 307.31C366.28 296.90 378.90 289.32 395.15 282.93C385.70 292.19 377.14 301.63 370.24 312.99C351.42 343.96 347.86 384.07 365.00 416.58C368.79 423.76 373.59 429.81 378.86 435.94C374.80 409.76 375.16 389.44 384.39 364.33C386.17 401.53 393.30 428.10 423.78 452.33C436.07 462.10 449.98 469.56 464.06 476.36C487.52 487.69 521.05 498.45 530.49 525.51C536.38 542.39 530.67 556.13 521.66 570.35C552.38 559.69 574.88 537.30 576.37 503.60C577.10 487.33 572.61 471.79 562.98 458.59C534.38 419.35 475.20 407.77 457.30 361.72C449.92 342.74 454.26 326.25 464.22 309.27C462.72 322.99 462.67 336.11 467.98 349.13C490.72 404.86 578.85 414.50 590.02 482.39C593.29 502.28 589.53 518.65 580.78 536.43C615.17 509.38 624.55 463.30 596.48 427.73C584.06 411.98 566.89 400.66 549.49 391.07C533.13 382.04 490.89 362.90 498.95 338.42C504.76 320.78 528.33 323.34 542.24 327.63C553.73 331.18 563.89 338.18 572.72 346.21C576.36 349.51 579.92 353.34 584.28 355.71C595.11 361.60 610.39 360.03 619.00 350.96C622.71 347.06 624.49 342.38 626.39 337.46C605.50 333.20 586.97 326.46 571.60 311.05C575.17 309.09 578.01 307.23 582.01 306.25C595.74 302.87 613.36 305.57 623.90 315.55C627.01 318.49 628.62 322.08 630.52 325.82C638.52 323.22 646.30 320.28 652.31 314.10C661.79 304.35 667.91 279.54 654.47 270.47C652.26 268.97 649.57 268.28 646.98 267.86C631.89 265.39 622.84 266.35 606.82 260.36C581.92 251.06 597.28 238.35 570.68 226.44C560.61 221.93 549.94 220.75 539.13 219.51C515.35 216.78 491.68 209.52 473.95 192.95C477.19 204.64 480.78 210.86 488.78 219.94C446.58 212.00 407.78 196.56 379.66 162.83ZM537.93 249.95C556.40 258.16 550.67 257.22 563.69 270.15C569.46 269.42 575.32 268.87 581.05 268.00C577.24 264.34 573.73 259.82 569.66 256.48C561.66 249.91 547.70 250.78 537.93 249.95Z');           // nét rồng lấy từ logo, khung 354..661 x 163..568
  const HOP = { x: 354, y: 163, w: 307, h: 405 };
  const tinh = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Các đường dẫn hướng cho vảy: từ mõm về đuôi, ra bờm, ra sừng */
  const HUONG = [
    [[655,285],[600,283],[545,272],[490,276],[440,300],[410,345],[410,395],[440,435],[490,468],[535,500],[552,530],[530,565]],
    [[624,345],[575,338],[530,316],[488,322],[474,350],[492,388],[545,415],[595,460],[602,500],[584,535]],
    [[480,240],[430,222],[381,165]], [[522,234],[495,215],[475,194]], [[450,250],[395,270],[354,305]], [[415,290],[372,335],[358,380],[378,435]]
  ];
  const doan = [];
  HUONG.forEach(c => { for (let i = 0; i < c.length - 1; i++) for (let k = 0; k < 6; k++) {
    const t = (k + .5) / 6, [a, b] = [c[i], c[i + 1]];
    doan.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, Math.atan2(b[1] - a[1], b[0] - a[0])]);
  } });
  const huong = (x, y) => { let sx = 0, sy = 0; for (const s of doan) { const w = 1 / Math.pow((x - s[0]) ** 2 + (y - s[1]) ** 2 + 30, 1.7); sx += Math.cos(s[2]) * w; sy += Math.sin(s[2]) * w; } return Math.atan2(sy, sx); };
  const doc = (x, y) => { const m = HUONG[0]; let d0 = 1e9, r = 0; for (let i = 0; i < m.length - 1; i++) for (let k = 0; k < 4; k++) { const t = k / 4, px = m[i][0] + (m[i + 1][0] - m[i][0]) * t, py = m[i][1] + (m[i + 1][1] - m[i][1]) * t, d = (px - x) ** 2 + (py - y) ** 2; if (d < d0) { d0 = d; r = i + t; } } return r / (m.length - 1); };
  let hat = 7; const R = () => (hat = (hat * 16807) % 2147483647) / 2147483647;
  const so = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
  const pha = (a, b, t) => { const A = so(a), B = so(b); return 'rgb(' + A.map((v, i) => Math.round(v + (B[i] - v) * t)).join() + ')'; };
  const kep = (v, a, b) => Math.max(a, Math.min(b, v));

  /* Bộ màu vảy theo ngành: than (đầu tới đuôi), bom (bờm), diem (vài vảy khác màu), bay (vảy bay trước mõm, chỉ có ở điện thoại) */
  const MAU = {
    'thoi-trang': { than: ['#ffffff', '#a9d3c4'], bom: ['#ffd366', '#ffb524'], diem: ['#ffc845', '#0f4a4a', '#ffe9dd'] },
    'qua-tang': { than: ['#fff8e6', '#ffc4b4'], bom: ['#ffe27a', '#ffc21f'], diem: ['#ffffff', '#a80f2c', '#1d6f5c'] },
    'do-an': { than: ['#fff6e0', '#f2c078'], bom: ['#7d3f17', '#5a2a0c'], diem: ['#ffffff', '#5a2a0c', '#ffe27a'] },
    'lam-dep': { than: ['#ffffff', '#d3c0ee'], bom: ['#ffd3e2', '#ffb0cb'], diem: ['#a9d3c4', '#5d3585', '#ffe4ee'] },
    'su-kien': { than: ['#f1e8ff', '#7f63d6'], bom: ['#ffe27a', '#ffc21f'], diem: ['#ff9fd0', '#23134f', '#ffffff'] },
    'dao-tao': { than: ['#ffffff', '#8cc8f2'], bom: ['#ffe45c', '#ffcb2e'], diem: ['#8fd6a0', '#1f4f9c', '#ffd3dd'] },
    'vat-tu': { than: ['#f2f6fa', '#7f9cb6'], bom: ['#ffd23a', '#f5b400'], diem: ['#2673e8', '#1b3557', '#ffffff'] },
    'sua-chua': { than: ['#e2f6f2', '#3f9c91'], bom: ['#ffd23a', '#ffb524'], diem: ['#ffffff', '#0f3f40', '#ffe9dd'] }
  };
  const mauVay = (v, M) => {
    if (v.q < kep(v.bom * .95, 0, .92)) return pha(M.bom[0], M.bom[1], v.r);
    if (v.q > .975) return M.diem[0];
    if (v.q > .945 && v.u > .2) return M.diem[1];
    if (v.r > .9) return M.diem[2];
    return pha(M.than[0], M.than[1], kep(kep((v.u - .25) / .65, 0, 1) * .85 + (v.r - .5) * .42, 0, 1));
  };
  let ten = MAU[cv.dataset.rong] ? cv.dataset.rong : 'thoi-trang';

  /* Xếp vảy */
  const vay = [];
  const trong = (x, y) => g.isPointInPath(NET, x, y, 'evenodd');
  for (let j = 0, y = 158; y < 574; y += 6.6, j++) for (let x = 346 + (j % 2) * 4.2; x < 668; x += 8.4) {
    const px = x + (R() - .5) * 1.2, py = y + (R() - .5) * 1.2;
    let gan = trong(px, py);
    for (let a = 0; a < 8 && !gan; a++) gan = trong(px + 4 * Math.cos(a * .785), py + 4 * Math.sin(a * .785));
    if (!gan) continue;
    const r = R(), q = R(), u = doc(px, py), bom = Math.max((410 - px) / 50, (226 - py) / 36);
    const v = { r, q, u, bom };
    vay.push({ ...v, x: px, y: py, a: huong(px, py) + (R() - .5) * .16, mau: mauVay(v, MAU[ten]), tre: (1 - u) * 950 + R() * 260, dx: (R() - .5) * 90, dy: 70 + R() * 150, l: 60 + R() * 90, xo: (R() - .5) * 2.4 });
  }
  vay.sort((p, q) => q.y - p.y);

  const hinhVay = c => { c.beginPath(); c.moveTo(8.2, 0); c.bezierCurveTo(5.4, 4.4, 1.6, 5.6, -2, 5.2); c.bezierCurveTo(-5.4, 4.6, -5.4, -4.6, -2, -5.2); c.bezierCurveTo(1.6, -5.6, 5.4, -4.4, 8.2, 0); c.closePath(); };

  let S = 1, ox = 0, oy = 0, dpr = 1, W = 0, H = 0, nen, xong = false, chay = 0, sprite = {};
  const goc = () => g.setTransform(1, 0, 0, 1, 0, 0);
  const canh = c => c.setTransform(S * dpr, 0, 0, S * dpr, ox * dpr - HOP.x * S * dpr, oy * dpr - HOP.y * S * dpr);

  function veVay(c, v, x, y, a, s, bong) {
    c.save(); c.translate(x, y); c.rotate(a); c.scale(s, s); hinhVay(c); c.fillStyle = v.mau;
    if (bong) { c.shadowColor = 'rgba(150,34,0,.38)'; c.shadowBlur = 2 * S * dpr; c.shadowOffsetX = .6 * S * dpr; c.shadowOffsetY = .9 * S * dpr; }
    c.fill(); c.shadowColor = 'transparent';
    c.strokeStyle = 'rgba(249,82,30,.32)'; c.lineWidth = .45; c.beginPath(); c.moveTo(-3, 0); c.lineTo(6.5, 0); c.stroke();
    c.restore();
  }
  /* Ảnh nhỏ vẽ sẵn cho từng màu, để lúc bay không phải tính bóng lại */
  function anhVay(v) {
    if (sprite[v.mau]) return sprite[v.mau];
    const k = S * dpr, c = document.createElement('canvas'); c.width = c.height = Math.ceil(24 * k);
    const d = c.getContext('2d'); d.setTransform(k, 0, 0, k, 12 * k, 12 * k); hinhVay(d);
    d.fillStyle = v.mau; d.shadowColor = 'rgba(150,34,0,.4)'; d.shadowBlur = 2.2 * k; d.fill();
    d.shadowColor = 'transparent'; d.strokeStyle = 'rgba(249,82,30,.32)'; d.lineWidth = .45; d.beginPath(); d.moveTo(-3, 0); d.lineTo(6.5, 0); d.stroke();
    return (sprite[v.mau] = c);
  }
  function xep() {
    const b = cv.getBoundingClientRect(); W = b.width; H = b.height; if (!W || !H) return;
    dpr = Math.min(devicePixelRatio || 1, 2); cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    if (innerWidth > 860) {                          // máy tính: rồng bên trái, đuôi nằm sau bảng đơn hàng
      const cao = Math.min(H - 62, W * .56); S = cao / HOP.h; ox = kep(W * .232 - HOP.w * S / 2, 24, 1e4); oy = H - cao - 34;
      const le = Math.max(20, (W - 1240) / 2); ox = Math.max(ox, le * .62);
      const chu = document.querySelector('.loi-dau'), pl = chu ? chu.getBoundingClientRect().left - 34 : W;   // chừa khoảng trống trước chữ
      if (ox + HOP.w * S > pl) { ox = Math.max(14, pl - HOP.w * S); if (ox + HOP.w * S > pl) { S = (pl - ox) / HOP.w; oy = H - HOP.h * S - 34; } }
    } else { const cao = H - 26; S = cao / HOP.h; ox = Math.max(20, W * .05) - 2; oy = 18; }
    sprite = {}; roi = [];
    if (innerWidth <= 860) {
      const x0 = ox + HOP.w * S, dai = W - x0; let h2 = 11; const Q = () => (h2 = (h2 * 16807) % 2147483647) / 2147483647;
      if (dai > 60) for (let i = 0; i < 34; i++) {
        const t = (i + Q()) / 34, x = x0 - 14 + dai * 1.05 * t, y = H * (.3 + .2 * Math.sin(t * 3.4 + .5) + (Q() - .5) * (.16 + .5 * t));
        roi.push({ k: Math.floor(Q() * 6), x, y, a: Math.PI + (Q() - .5) * 1.1, s: 1.5 + Q() * 1.3 });
      }
    }
    nen = veNen();
  }
  function veNen() {
    const o = document.createElement('canvas'); o.width = cv.width; o.height = cv.height;
    const c = o.getContext('2d'); canh(c); vay.forEach(v => veVay(c, v, v.x, v.y, v.a, 1, true));
    c.globalCompositeOperation = 'destination-in'; c.fill(NET, 'evenodd');
    c.globalCompositeOperation = 'source-over'; if (roi.length) veRoi(c, 1);
    return o;
  }
  let roi = [];
  function veRoi(c, mo) {
    const M = MAU[ten], ds = [M.than[0], '#ddeee7', M.bom[0], M.than[1], M.diem[2], M.diem[1]];
    c.save(); c.globalAlpha = mo;
    roi.forEach(v => { c.setTransform(S * dpr, 0, 0, S * dpr, v.x * dpr, v.y * dpr); c.rotate(v.a); c.scale(v.s, v.s); hinhVay(c); c.fillStyle = ds[v.k]; c.fill(); });
    c.restore();
  }
  const veTinh = () => { goc(); g.clearRect(0, 0, cv.width, cv.height); g.drawImage(nen, 0, 0); };
  const cham = p => 1 - Math.pow(1 - p, 3);

  function bay(t0) {
    const DAI = 950, HET = 950 + 260 + DAI, NOI = 320;
    (function khung(t) {
      const m = t - t0; goc(); g.clearRect(0, 0, cv.width, cv.height);
      const q = kep((m - HET + 60) / NOI, 0, 1), k = 24 * S * dpr;
      if (q < 1) {
        for (const v of vay) {
          const p = kep((m - v.tre) / DAI, 0, 1); if (!p) continue;
          const e = cham(p), n = 1 - e, x = v.x + (Math.cos(v.a) * v.l + v.dx) * n, y = v.y + (Math.sin(v.a) * v.l * .5 + v.dy) * n, s = .55 + .45 * e, a = v.a + v.xo * n;
          g.globalAlpha = Math.min(1, p * 2.6) * (1 - q);
          const X = (ox + (x - HOP.x) * S) * dpr, Y = (oy + (y - HOP.y) * S) * dpr, cs = Math.cos(a) * s, sn = Math.sin(a) * s;
          g.setTransform(cs, sn, -sn, cs, X, Y); g.drawImage(anhVay(v), -k / 2, -k / 2);
        }
      }
      goc(); g.globalAlpha = q; if (q) g.drawImage(nen, 0, 0); g.globalAlpha = 1;
      if (m < HET + NOI) chay = requestAnimationFrame(khung); else { xong = true; veTinh(); }
    })(t0);
  }

  /* Gợn sáng chạy từ đuôi lên đầu, và vảy nhấc lên theo con trỏ */
  let song = null, tro = null, dang = false;
  function gon(t) {
    if (!xong) { dang = false; return; }
    veTinh(); let con = false;
    const w = song === null ? null : 1.12 - (t - song) / 1500 * 1.3;
    if (doi) { if (w === null || w < -.05) { nen = doi.sau; doi = null; } else moVay(w); veTinh(); }
    if (w !== null) { if (w < -.12) song = null; else con = true; }
    if (tro) { tro.s += ((tro.con ? 1 : 0) - tro.s) * .16; if (tro.s > .02 || tro.con) con = true; else tro = null; }
    canh(g);
    for (const v of vay) {
      let n = 0;
      if (w !== null) n = Math.max(n, 1 - Math.abs(v.u - w) / .085);
      if (tro) n = Math.max(n, (1 - Math.hypot(v.x - tro.x, v.y - tro.y) / 34) * tro.s);
      if (n <= 0 || !trongLogo(v)) continue;
      veVay(g, v, v.x, v.y - 1.6 * n, v.a, 1 + .26 * n, false);
      g.save(); g.translate(v.x, v.y - 1.6 * n); g.rotate(v.a); g.scale(1 + .26 * n, 1 + .26 * n); hinhVay(g); g.fillStyle = 'rgba(255,240,190,' + (.62 * n) + ')'; g.fill(); g.restore();
    }
    goc();
    if (con) requestAnimationFrame(gon); else { dang = false; veTinh(); }
  }
  /* Đổi vảy theo ngành: vẽ sẵn con rồng màu mới, rồi mở dần từng vảy từ đuôi lên đầu theo gợn sáng */
  let doi = null;
  window.rongDoi = moi => {
    if (!MAU[moi] || moi === ten) return;
    ten = moi; sprite = {}; vay.forEach(v => { v.mau = mauVay(v, MAU[ten]); });
    if (!nen) return;                                 // khung chưa có kích thước, lúc xếp sẽ dùng màu mới
    const o = veNen();
    if (tinh || !xong || !hien) { nen = o; doi = null; if (xong) veTinh(); return; }
    if (doi) nen = doi.sau;                           // bấm liên tiếp: lần trước coi như xong
    doi = { sau: o, w: 2 }; song = performance.now(); goiGon();
  };
  function moVay(w) {
    const c = nen.getContext('2d'); c.save(); canh(c); c.beginPath();
    for (const v of vay) if (v.u >= w && v.u < doi.w) { c.moveTo(v.x + 8.6, v.y); c.arc(v.x, v.y, 8.6, 0, 6.3); }
    c.clip(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, nen.width, nen.height); c.drawImage(doi.sau, 0, 0); c.restore();
    doi.w = w;
  }
  const nho = new Map();
  const trongLogo = v => { if (!nho.has(v)) { goc(); nho.set(v, g.isPointInPath(NET, v.x, v.y, 'evenodd')); canh(g); } return nho.get(v); };
  const goiGon = () => { if (!dang && xong && !tinh) { dang = true; requestAnimationFrame(gon); } };
  window.rongGon = () => { if (hien && xong && !tinh) { song = performance.now(); goiGon(); } };

  let hien = true;
  if ('IntersectionObserver' in window) new IntersectionObserver(k => { hien = k[0].isIntersecting; }, { threshold: .15 }).observe(cv);
  cv.parentElement.addEventListener('pointermove', e => {
    if (!xong || e.pointerType === 'touch') return;
    const b = cv.getBoundingClientRect(), x = (e.clientX - b.left - ox) / S + HOP.x, y = (e.clientY - b.top - oy) / S + HOP.y;
    const con = x > HOP.x - 10 && x < HOP.x + HOP.w + 10 && y > HOP.y - 10 && y < HOP.y + HOP.h + 10;
    if (!con) { if (tro) tro.con = false; return; }
    tro = { x, y, s: tro ? tro.s : 0, con: true }; goiGon();
  });
  cv.parentElement.addEventListener('pointerleave', () => { if (tro) tro.con = false; });

  xep();
  if (tinh || document.hidden) { xong = true; veTinh(); } else requestAnimationFrame(t => bay(t + 120));
  let cho, wCu = innerWidth;
  addEventListener('resize', () => { clearTimeout(cho); cho = setTimeout(() => { if (innerWidth === wCu && innerWidth <= 860) return; wCu = innerWidth; cancelAnimationFrame(chay); xong = true; doi = null; xep(); veTinh(); }, 120); });
})();
