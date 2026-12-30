/* Hình minh họa vẽ bằng nét, đổi theo lựa chọn trên trang.
   Khung chung cho tám ngành: rộng 326, cao 258, giữa hình ở x = 150, mặt đất ở y = 246. */
window.HINH = (function () {
  'use strict';
  const bong = (rx = 92, x = 150) => `<ellipse cx="${x}" cy="246" rx="${rx}" ry="9" fill="#0f1a1c" opacity=".14"/>`;
  const P = (d, f, x = '') => `<path d="${d}" fill="${f}" ${x}/>`;
  const L = (d, m, w, x = '') => `<path d="${d}" fill="none" stroke="${m}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
  const C = (x, y, r, f, k = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${k}/>`;

  /* ---------- Thời trang: áo dài đổi màu ---------- */
  const aoDai = c => bong() + `<path d="M150 6v14" stroke="#7a4a1c" stroke-width="4"/><path d="M96 40q54-34 108 0" fill="none" stroke="#7a4a1c" stroke-width="6" stroke-linecap="round"/><path d="M112 176h34v68h-40zM154 176h34l6 68h-40z" fill="#fff8ea"/><path d="M170 176h18l6 68h-16z" fill="#e6d8bf"/><path d="M134 30q16 9 32 0l4 8q28 6 34 22l22 92q-14 9-30 6l-14-60q-6 22 0 40l18 78q-50 16-100 0l18-78q6-18 0-40l-14 60q-16 3-30-6l22-92q6-16 34-22z" fill="${c}"/><path d="M160 34l10 4q28 6 34 22l22 92q-14 9-30 6l-14-60q-6 22 0 40l18 78q-18 6-36 7 14-90-4-189z" fill="#0000002e"/><path d="M134 30q16 9 32 0l2 9q-18 10-36 0z" fill="#ffd97a"/><path d="M152 43q14 22 30 28" fill="none" stroke="#ffd97a" stroke-width="3"/><g fill="#ffd97a"><circle cx="156" cy="50" r="3.4"/><circle cx="166" cy="61" r="3.4"/><circle cx="180" cy="70" r="3.4"/></g><path d="M101 209q49 15 98 0" fill="none" stroke="#ffd97a" stroke-width="3"/><g fill="none" stroke="#ffd97a99" stroke-width="2"><circle cx="132" cy="88" r="7"/><circle cx="140" cy="132" r="7"/><circle cx="122" cy="172" r="7"/><circle cx="160" cy="178" r="7"/><circle cx="166" cy="112" r="7"/></g>`;

  /* ---------- Quà tặng: giỏ đổi màu nơ, to nhỏ theo cỡ ---------- */
  const gio = (c, s) => {
    const k = [.84, .93, 1.02][s];
    return bong(92 * k) + `<g transform="translate(150 246) scale(${k}) translate(-150 -246)"><path d="M74 160Q78 22 150 22t76 138" fill="none" stroke="#8c5423" stroke-width="11"/><path d="M118 66h18v24q10 8 10 24v52h-38v-52q0-16 10-24z" fill="#5a1022"/><path d="M130 66h6v24q10 8 10 24v52h-14z" fill="#0004"/><path d="M108 120h38v26h-38z" fill="#fff0cf"/><path d="M116 54h22v14h-22z" fill="#ffd25a"/><rect x="150" y="96" width="46" height="70" rx="5" fill="#f5c542"/><path d="M178 96h13a5 5 0 015 5v65h-18z" fill="#0002"/><circle cx="172" cy="128" r="13" fill="#c41b2e"/><path d="M82 126h30v40H82z" fill="#2c8a78"/><path d="M80 116h34v14H80z" fill="#1f6558"/><circle cx="208" cy="146" r="19" fill="#f08a24"/><path d="M208 127q9-9 15-3-6 6-15 3z" fill="#3c8b45"/>${s > 0 ? '<circle cx="96" cy="112" r="17" fill="#e8b23a"/><path d="M96 95q-8-9-14-3 5 6 14 3z" fill="#3c8b45"/>' : ''}${s > 1 ? '<path d="M146 98l8-34h24l8 34z" fill="#f7b7c4"/><path d="M168 64h10l8 34h-14z" fill="#0000001f"/><path d="M150 82h32l2 8h-36z" fill="#fff"/>' : ''}<path d="M64 158h172l-19 84q-67 10-134 0z" fill="#c98743"/><path d="M178 158h58l-19 84q-17 3-38 4z" fill="#0003"/><g stroke="#8c5423" stroke-width="4" fill="none"><path d="M68 178q82 10 164 0M73 200q77 10 154 0M78 222q72 9 144 0M100 164l8 78M132 166l4 80M168 166l-4 80M200 164l-8 78"/></g><path d="M58 152h184v13H58z" fill="#a9682c"/><path d="M150 172q-44-32-52-6t52 14q44 12 52-14t-52 6z" fill="${c}"/><path d="M144 176l-24 48 16-3 10 13 8-54zM156 176l24 48-16-3-10 13-6-54z" fill="${c}"/><path d="M156 176l24 48-16-3-10 13-6-54zM150 172q44-32 52-6t-52 14z" fill="#0000002b"/><circle cx="150" cy="176" r="11" fill="${c}"/><circle cx="150" cy="176" r="11" fill="#0000001f"/></g>`;
  };

  /* ---------- Đồ ăn: hộp bánh quy, to nhỏ theo cỡ ---------- */
  const banh = s => {
    const c = '#c62f2f', k = [.78, .9, 1.02][s];
    return bong(92 * k) + `<g transform="translate(150 246) scale(${k}) translate(-150 -246)"><path d="M58 128v78q0 40 92 40t92-40v-78z" fill="${c}"/><path d="M178 128h64v78q0 32-64 39z" fill="#0000002b"/><path d="M58 176q0 38 92 38t92-38v14q0 38-92 38t-92-38z" fill="#fff3d8"/><ellipse cx="150" cy="126" rx="92" ry="42" fill="#fff"/><ellipse cx="150" cy="128" rx="84" ry="36" fill="#d8c7a8"/><g>${[[104, 122], [196, 122], [128, 142], [172, 142], [150, 112], [120, 98], [180, 98], [150, 84]].map(([x, y]) => `<ellipse cx="${x}" cy="${y + 5}" rx="29" ry="15" fill="#a8692b"/><ellipse cx="${x}" cy="${y}" rx="29" ry="15" fill="#e6a951"/><path d="M${x - 12} ${y - 3}q6-6 11 0-5 6-11 0zM${x + 4} ${y + 4}q6-6 11 0-5 6-11 0zM${x + 3} ${y - 8}q5-4 9 0-4 5-9 0z" fill="#fbe7bd"/>`).join('')}</g><path d="M66 130q8 36 84 36t84-36q8 0 8-2v6q0 42-92 42t-92-42v-6q0 2 8 2z" fill="${c}"/><path d="M178 163q56-7 56-33 8 0 8-2v6q0 32-64 40z" fill="#0000002b"/></g>`;
  };

  /* ---------- Làm đẹp: chậu gội đầu, đổi theo mùi ---------- */
  const hoaBuoi = (x, y, s = 1, q = 0) => `<g transform="translate(${x} ${y}) rotate(${q}) scale(${s})">${[0, 72, 144, 216, 288].map(a => `<path d="M0 0C-9 -7 -8 -21 0 -24C8 -21 9 -7 0 0Z" transform="rotate(${a})" fill="#fff" stroke="#e9dfc6" stroke-width=".8"/>`).join('')}${C(0, 0, 5, '#ffc845')}</g>`;
  const latChanh = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s} ${s * .62})">${C(0, 0, 21, '#5f9e2f')}${C(0, 0, 18, '#eef6c4')}${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path d="M0 -2L5.400 -15.500Q0 -18 -5.400 -15.500Z" transform="rotate(${a})" fill="#b7d64d"/>`).join('')}</g>`;
  const boKet = (x, y, q, s = 1) => `<g transform="translate(${x} ${y}) rotate(${q}) scale(${s})"><path d="M-40 4C-30 -10 -8 -9 6 -8C22 -7 34 -12 42 -4C36 8 18 7 4 6C-12 6 -28 14 -40 4Z" fill="#3a2013"/><path d="M-32 1C-20 -5 -6 -4 6 -3C18 -2 28 -6 36 -4" fill="none" stroke="#7b4b2c" stroke-width="2.400" stroke-linecap="round"/></g>`;
  const la = (x, y, q, s = 1, m = '#4d8a4a') => `<path transform="translate(${x} ${y}) rotate(${q}) scale(${s})" d="M0 0C8 -10 24 -12 36 0C24 10 8 9 0 0Z" fill="${m}"/>`;
  const chau = s => {
    const nuoc = ['#8b5a34', '#d7e59a', '#fbf1d4'][s];
    const noi = [
      boKet(118, 142, -14) + boKet(186, 150, 12, .92) + boKet(150, 128, 4, .8) + la(196, 132, -20, .7),
      latChanh(112, 144, 1.1) + latChanh(178, 152, 1) + latChanh(158, 130, .8) + L('M196 140L232 84M204 144L246 94', '#7fae4a', 7) + L('M196 140L206 124M204 144L215 131', '#eef3d0', 7),
      la(98, 150, -8, .8) + la(200, 138, 18, .8) + hoaBuoi(116, 142, .92, 12) + hoaBuoi(182, 150, .84, 40) + hoaBuoi(152, 128, .74, 0)
    ][s];
    return bong(104) +
      /* khăn cuộn phía sau */
      `<g><rect x="206" y="196" width="82" height="42" rx="21" fill="#fff"/><path d="M267 196h0a21 21 0 0 1 0 42 21 21 0 0 1 0-42z" fill="#dfece6"/>${L('M267 206a11 11 0 1 1-10 11 6 6 0 1 1 7 6', '#a9d3c4', 3)}<rect x="212" y="162" width="70" height="38" rx="19" fill="#f7b8c9"/>${L('M263 171a10 10 0 1 1-9 10 5 5 0 1 1 6 5', '#e98aa4', 3)}</g>` +
      /* chậu gỗ */
      P('M50 146L66 230Q150 256 234 230L250 146Z', '#c98a4b') + P('M176 246Q208 242 234 230L250 146L196 150Z', '#0000001c') +
      `<g stroke="#a56a30" stroke-width="2.500" fill="none"><path d="M84 160L94 238M118 166L123 244M150 168V246M182 166L177 244M216 160L206 238"/></g>` +
      L('M57 184Q150 214 243 184', '#ffc845', 7) + L('M64 220Q150 248 236 220', '#ffc845', 7) +
      `<ellipse cx="150" cy="146" rx="100" ry="31" fill="#e0a565"/><ellipse cx="150" cy="146" rx="90" ry="25" fill="${nuoc}"/><ellipse cx="128" cy="138" rx="46" ry="9" fill="#ffffff" opacity=".18"/>` + noi +
      /* hơi ấm */
      `<g opacity=".85">${L('M112 96C102 82 122 74 112 58M150 86C138 68 162 58 150 38M190 96C180 82 200 74 190 58', '#fff', 6)}</g>`;
  };

  /* ---------- Sự kiện: MC đổi trang phục và phông theo chương trình ---------- */
  const DA = '#eab391', TOC = '#2b1712';
  const mat = P('M110 84h20v30q-10 8-20 0z', '#d99c79') + `<ellipse cx="120" cy="64" rx="24" ry="29" fill="${DA}"/>` + L('M106 63q5 4 9 0M125 63q5 4 9 0', '#3a1f18', 2.4) + P('M112 77q8 9 16 0z', '#b8343f');
  const tay = (m, m2) => L('M79 136L54 188L88 214', m, 21) + C(93, 215, 10, DA) + `<g transform="rotate(-14 96 200)"><rect x="76" y="182" width="46" height="32" rx="3" fill="#fff"/><path d="M82 191h32M82 198h32M82 205h20" stroke="${m2}" stroke-width="2.5"/></g>` + L('M161 136L190 184L157 126', m, 21) + L('M154 124L139 95', '#1c1c22', 8) + C(137, 91, 9, '#3b3b45') + C(134, 88, 3, '#8d8d99') + C(154, 120, 10, DA);
  const TP = [
    () => P('M92 58Q84 26 120 24Q156 26 148 58L158 178Q120 196 82 178z', TOC) + P('M88 230L70 440H170L152 230z', '#fff') + P('M106 104L86 116Q74 122 76 140L90 196L84 250L72 424Q120 440 168 424L156 250L150 196L164 140Q166 122 154 116L134 104Q120 112 106 104z', '#d8344a') + P('M107 98h26v12q-13 8-26 0z', '#ffc845') + P('M120 250l4 184q24-2 44-10L156 250l-6-54q-14 8-30 9z', '#00000017') + [[104, 300], [128, 246], [100, 214], [142, 220]].map(([x, y]) => C(x, y, 5.5, '#ffe2b8') + C(x, y, 2, '#ffc845')).join('') + mat + P('M95 60Q92 34 120 34Q148 34 145 60Q138 44 120 43Q102 44 95 60z', TOC) + L('M88 52Q96 18 120 18Q144 18 152 52', '#ffd98a', 11) + tay('#d8344a', '#d8344a'),
    () => P('M96 194Q120 204 144 194L196 434Q120 456 44 434z', '#2fb7a5') + P('M144 194L196 434Q180 440 160 443z', '#0000001c') + P('M86 118Q104 108 108 104h24Q136 108 154 118L148 140H92z', DA) + P('M90 124Q106 142 120 130Q134 142 150 124L145 200Q120 210 95 200z', '#2fb7a5') + P('M95 190Q120 200 145 190v10Q120 210 95 200z', '#ffd98a') + C(120, 24, 15, TOC) + mat + P('M95 66Q88 28 120 28Q152 28 145 66Q142 48 122 44Q100 48 95 66z', TOC) + C(96, 80, 3.5, '#ffd98a') + C(144, 80, 3.5, '#ffd98a') + tay(DA, '#2fb7a5'),
    () => P('M80 254h80l-5 184h-27l-8-140-8 140H85z', '#d9c7b4') + P('M108 106L84 116Q67 124 67 144L75 266H165L173 144Q173 124 156 116L132 106L120 112z', '#fff4e6') + P('M108 106L120 176L132 106L120 114z', '#fff') + P('M108 106L92 122L100 134L95 140L120 182L111 122zM132 106L148 122L140 134L145 140L120 182L129 122z', '#ead7c0') + P('M120 118l-13-7v14zM120 118l13-7v14z', '#c62f2f') + C(120, 204, 3.5, '#b99d80') + mat + P('M95 66Q86 26 121 26Q155 26 146 66Q145 52 134 45Q114 53 101 48Q96 56 95 66z', TOC) + tay('#fff4e6', '#b99d80')
  ];
  const mc = s => {
    const phong = [
      /* đám cưới: vòm hoa */
      L('M52 246V120C52 52 100 14 150 14C200 14 248 52 248 120V246', '#ffe6ea', 7) + [[52, 214, 15], [54, 176, 18], [58, 136, 17], [68, 98, 19], [88, 64, 18], [116, 38, 17], [150, 26, 16], [184, 38, 17], [212, 64, 18], [232, 98, 19], [242, 136, 17], [246, 176, 18], [248, 214, 15]].map(([x, y, r], i) => la(x, y, i * 47, .9, '#6fa37a') + C(x, y, r * .82, ['#fff', '#ffd0d9', '#ff9fb2'][i % 3]) + C(x, y, r * .44, ['#ffe2b8', '#ff9fb2', '#e8637c'][i % 3])).join(''),
      /* tiệc công ty: dây đèn */
      L('M-13 26Q60 76 150 40T313 30M-13 66Q50 112 118 92M313 76Q250 116 190 92', '#a895d8', 2.5) + [[22, 44], [64, 57], [106, 52], [150, 40], [194, 34], [240, 38], [284, 38], [18, 82], [62, 97], [104, 95], [282, 90], [238, 101], [200, 96]].map(([x, y], i) => C(x, y + 8, 15, ['#ffc845', '#ff9fd0', '#a9d3c4'][i % 3], 'opacity=".22"') + C(x, y + 8, 6.5, ['#ffc845', '#ff9fd0', '#a9d3c4'][i % 3])).join(''),
      /* khai trương: băng rôn đỏ, lẵng hoa */
      P('M-13 24H313V52Q280 74 246 52T180 52T114 52T48 52T-13 52Z', '#d8344a') + P('M-13 24H313V34H-13Z', '#ffc845') + [[30], [270]].map(([x]) => L(`M${x} 246V186M${x - 14} 246L${x} 190L${x + 14} 246`, '#c98a4b', 5) + [[-20, 176], [20, 176], [0, 184], [-11, 158], [11, 158], [0, 142]].map(([a, y], i) => C(x + a, y, 15, ['#ffc845', '#d8344a', '#fff'][i % 3]) + C(x + a, y, 6, ['#f08a24', '#ff9fb2', '#ffc845'][i % 3])).join('')).join('')
    ][s];
    return P('M150 -40L46 250H254Z', '#ffffff', 'opacity=".12"') + P('M150 -40L84 250H216Z', '#ffffff', 'opacity=".12"') + phong + `<ellipse cx="150" cy="250" rx="118" ry="14" fill="#ffffff" opacity=".22"/>` + `<svg x="38" y="20" width="224" height="240" viewBox="8 0 224 240" preserveAspectRatio="xMidYMin slice">${TP[s]()}</svg>`;
  };

  /* ---------- Đào tạo: giá vẽ, tranh đổi theo tuổi ---------- */
  const tranh = [
    /* 5 đến 7 tuổi: nét sáp màu */
    '<rect width="164" height="116" fill="#fffdf4"/>' + L('M6 14C40 6 60 20 96 10S140 18 158 8M4 24C30 16 70 30 100 20', '#7cc3f0', 5, 'opacity=".75"') + C(28, 34, 13, '#ffc845') + L('M28 14V8M44 22L49 17M50 36H57M12 22L7 17M8 38H2M42 48L46 53M16 48L12 54', '#ffb524', 3.6) + P('M62 60L92 34L122 60Z', '#e4503a') + '<path d="M68 60H116V96H68Z" fill="#ffd9a8" stroke="#a8692b" stroke-width="2.500"/>' + '<path d="M86 74H99V96H86Z" fill="#7a4a1c"/>' + L('M2 98C30 92 60 102 92 97S140 101 162 95', '#58a35a', 7) + L('M140 96V72', '#58a35a', 4) + [0, 72, 144, 216, 288].map(a => `<circle cx="140" cy="60" r="6.500" fill="#ff8fb0" transform="rotate(${a} 140 68)"/>`).join('') + C(140, 68, 5, '#ffc845') + L('M20 96V82M20 82L12 74M20 82L28 74M20 74V66', '#3b3b45', 3) + C(20, 62, 6, '#ffd9a8'),
    /* 8 đến 10 tuổi: cá chép nhiều vảy */
    '<rect width="164" height="116" fill="#cfeaf6"/>' + L('M0 20Q20 12 40 20T80 20T120 20T164 20M0 100Q20 92 40 100T80 100T120 100T164 100', '#9fd0f5', 4) + P('M118 58C132 44 146 34 158 30C154 44 154 50 150 58C154 66 154 74 158 88C146 82 132 72 118 58Z', '#ff8a4c') + P('M14 60C28 28 68 22 98 40C110 47 118 52 124 58C116 66 108 72 98 78C66 96 30 90 14 60Z', '#f9521e') + P('M56 32C64 14 86 14 96 30C86 34 72 34 56 32Z', '#ffc845') + P('M60 86C66 98 82 100 92 92C84 84 74 82 60 86Z', '#ffc845') + '<g fill="none" stroke="#ffd9a8" stroke-width="2.200" stroke-linecap="round">' + [[52, 44], [68, 42], [84, 46], [48, 60], [64, 58], [80, 60], [96, 60], [54, 76], [70, 75], [86, 74]].map(([x, y]) => `<path d="M${x} ${y - 7}C${x + 9} ${y - 5} ${x + 9} ${y + 5} ${x} ${y + 7}"/>`).join('') + '</g>' + C(30, 54, 5.5, '#fff') + C(29, 54, 2.8, '#1c282b') + L('M14 62Q20 66 25 64', '#8f2408', 2.4) + '<g fill="none" stroke="#fff" stroke-width="2"><circle cx="10" cy="42" r="3.500"/><circle cx="16" cy="30" r="5"/><circle cx="8" cy="16" r="3"/></g>',
    /* 11 đến 13 tuổi: phong cảnh có lớp xa gần */
    '<rect width="164" height="116" fill="#ffd6a3"/><rect width="164" height="40" fill="#ffb98a"/>' + C(112, 44, 15, '#fff3d3') + P('M0 66L30 34L52 56L80 26L112 62L134 46L164 68V80H0Z', '#8aa5c2') + P('M0 78L24 56L48 76L74 52L104 80L132 60L164 82V92H0Z', '#4f7a86') + P('M0 84H164V116H0Z', '#7fb7bd') + P('M104 84H120L132 116H92Z', '#ffe2b8', 'opacity=".7"') + P('M0 92C30 84 52 94 66 116H0Z', '#24524f') + P('M164 88C146 90 136 100 134 116H164Z', '#24524f') + L('M18 100V70M30 104V80', '#163a38', 3.5) + P('M18 58L8 82H28ZM30 70L22 90H38Z', '#163a38') + P('M66 98H92L86 105H72Z', '#7a3b1c') + P('M79 80V97L92 95Z', '#fff')
  ];
  const lopVe = s => bong(104) +
    L('M88 246L122 40M212 246L178 40M150 40V232', '#b0753c', 9) + L('M150 40V18', '#b0753c', 9) + L('M84 172H216', '#8c5423', 11) +
    `<rect x="62" y="44" width="176" height="128" rx="4" fill="#fff"/><rect x="62" y="44" width="176" height="128" rx="4" fill="none" stroke="#0f1a1c" stroke-opacity=".08" stroke-width="2"/><svg x="68" y="50" width="164" height="116" viewBox="0 0 164 116">${tranh[s]}</svg>` +
    /* bảng màu và cốc cọ */
    P('M206 214C206 198 226 190 250 190C276 190 296 200 296 216C296 232 276 240 262 238C254 237 256 230 248 230C240 230 240 240 230 238C216 236 206 228 206 214Z', '#e0a565') + [[226, 208, '#e4503a'], [244, 202, '#ffc845'], [264, 203, '#58a35a'], [281, 213, '#2673e8'], [274, 227, '#fff']].map(([x, y, m]) => `<ellipse cx="${x}" cy="${y}" rx="7.500" ry="5" fill="${m}"/>`).join('') +
    L('M22 200L14 158M34 198L36 146M46 200L58 162', '#c98a4b', 5) + P('M9 162Q8 150 13 144Q20 152 19 161ZM31 148Q30 132 36 126Q43 134 41 148ZM54 164Q58 150 66 147Q67 158 62 167Z', '#1c282b') + P('M8 198H60L55 244H13Z', '#0f6a6b') + P('M44 198H60L55 244H42Z', '#0000002b') + P('M8 198H60L59 208H9Z', '#a9d3c4');

  /* ---------- Vật tư: pallet nhựa xếp chồng, nhiều dần theo số lượng ---------- */
  const K = .866, pt = (x, y, z) => `${((x - y) * K).toFixed(1)} ${((x + y) * .5 - z).toFixed(1)}`;
  const mp = (a, f) => `<path d="M${a.map(p => pt(...p)).join('L')}z" fill="${f}"/>`;
  const hop = (x, y, z, a, b, c, f) => mp([[x, y, z + c], [x + a, y, z + c], [x + a, y + b, z + c], [x, y + b, z + c]], f) + [[[[x, y + b, z], [x + a, y + b, z], [x + a, y + b, z + c], [x, y + b, z + c]], '#0000002e'], [[[x + a, y, z], [x + a, y + b, z], [x + a, y + b, z + c], [x + a, y, z + c]], '#00000052']].map(([p, d]) => mp(p, f) + mp(p, d)).join('');
  const lo = (x, y, z, a, b, nx, ny, le, khe) => { let d = ''; const w = (a - 2 * le + khe) / nx, h = (b - 2 * le + khe) / ny; for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const u = x + le + i * w, v = y + le + j * h; d += 'M' + [[u, v, z], [u + w - khe, v, z], [u + w - khe, v + h - khe, z], [u, v + h - khe, z]].map(p => pt(...p)).join('L') + 'z'; } return `<path d="${d}" fill="#00000073"/>`; };
  const pal = (f, x, y, z, dinh) => {
    const a = 120, b = 100; let s = '';
    for (const j of [0, 1, 2]) { const v = y + j * (b - 18) / 2; if (j === 2) s += hop(x, v, z, a, 18, 3, f); for (const i of [0, 1, 2]) if (i === 2 || j === 2) s += hop(x + i * (a - 22) / 2, v, z + 3, 22, 18, 7, f); }
    return s + hop(x, y, z + 10, a, b, 6, f) + (dinh ? lo(x, y, z + 16, a, b, 10, 8, 5, 3.2) : '');
  };
  const pallet = (f, s) => {
    const cum = [[[0, 0, 5]], [[-64, 56, 6], [64, -56, 8]], [[-64, 56, 8], [64, -56, 11], [66, 62, 6]]][s];
    const tl = [1.06, .76, .73][s], ox = [150, 143, 143][s], oy = [128, 150, 144][s];
    return `<g transform="translate(${ox} ${oy}) scale(${tl})">` + cum.map(([x, y]) => mp([[x - 6, y + 4, 0], [x + 124, y + 4, 0], [x + 124, y + 108, 0], [x - 6, y + 108, 0]], '#0f1a1c22')).join('') + cum.map(([x, y, n]) => Array.from({ length: n }, (_, i) => pal(f, x, y, i * 16, i === n - 1)).join('')).join('') + '</g>';
  };

  /* ---------- Sửa chữa: vệ sinh máy lạnh, đổi theo loại máy và số máy ---------- */
  const mayLanh = (loai, so) => {
    const n = so + 1, W = [150, 112, 84][so], khoang = [0, 124, 94][so], x0 = 128 - (n - 1) * khoang / 2, k = W / 150; let s = '';
    s += bong(118, 146);
    /* thang chữ A và hộp đồ nghề */
    s += L('M254 246L270 92L292 246', '#ffc845', 8) + L('M260 208H284M263 174H280M266 140H277', '#e0a019', 6);
    for (let i = 0; i < n; i++) {
      const cx = x0 + i * khoang;
      if (!loai) {
        s += `<g transform="translate(${cx} 34) scale(${k})"><path d="M-86 6H86L66 74Q34 96 12 120H-12Q-34 96 -66 74Z" fill="#7cc3f0" opacity=".55"/><rect x="-75" y="-18" width="150" height="54" rx="13" fill="#fff"/><path d="M-75 16H75V23a13 13 0 0 1-13 13H-62a13 13 0 0 1-13-13Z" fill="#dce9e5"/><path d="M-58 26H58" stroke="#8fb0a8" stroke-width="4" stroke-linecap="round"/><circle cx="58" cy="2" r="4" fill="#2fb7a5"/><path d="M-86 6H86" stroke="#2f86c0" stroke-width="5" stroke-linecap="round"/></g>`;
      } else {
        s += `<g transform="translate(${cx} 30) scale(${k})"><path d="M-84 6H84L60 62Q32 92 12 120H-12Q-32 92 -60 62Z" fill="#7cc3f0" opacity=".55"/><path d="M-58 -24H58L84 14H-84Z" fill="#fff"/><path d="M-84 14H84V24H-84Z" fill="#dce9e5"/><path d="M-32 -12H32L42 4H-42Z" fill="#c4d6d1"/><path d="M-46 -17H46M-60 9H60" stroke="#8fb0a8" stroke-width="4" stroke-linecap="round"/><path d="M-52 -14L-66 6M52 -14L66 6" stroke="#8fb0a8" stroke-width="4" stroke-linecap="round"/></g>`;
      }
      const y0 = 34 + 120 * k;
      s += L(`M${cx} ${y0 - 2}C${cx} ${y0 + 34} ${128 + (cx - 128) * .3} 176 ${128 + (cx - 128) * .16} 206`, '#2f86c0', 8);
    }
    /* xô hứng nước */
    s += P('M92 198H164L155 246H101Z', '#1c282b') + P('M142 198H164L155 246H138Z', '#00000055') + `<ellipse cx="128" cy="198" rx="36" ry="9" fill="#3a4a4e"/><ellipse cx="128" cy="199" rx="29" ry="6" fill="#7fa6b5"/>`;
    s += P('M188 212H242V246H188Z', '#f9521e') + P('M188 212H242V222H188Z', '#c4380c') + L('M204 212V203H226V212', '#1c282b', 5) + '<rect x="209" y="218" width="12" height="9" rx="2" fill="#ffc845"/>';
    return s;
  };

  /* =====================================================================
     TÁM GIẢI PHÁP bày trên kệ. Khung cao 190, đáy hình chạm mặt kệ ở y = 190.
     Món đầu tiên rộng 520, các món còn lại rộng 250.
     ===================================================================== */
  const vay = (x, y, r, f, q = 45, them = '') => `<path transform="translate(${x} ${y}) rotate(${q}) scale(${r})" d="M-1 0A1 1 0 0 1 1 0V.86A.14 .14 0 0 1 .86 1H0A1 1 0 0 1 -1 0Z" fill="${f}" ${them}/>`;
  const nho = (x, y, w, h, hinh, nen, r = 8, khung = '-13 -2 326 258') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${nen}"/><svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${khung}" preserveAspectRatio="xMidYMid meet">${hinh}</svg>`;
  const chu = (x, y, t, co, f, them = '') => `<text x="${x}" y="${y}" font-size="${co}" fill="${f}" ${them}>${t}</text>`;

  const mon = {
    trang: () => `<svg viewBox="0 0 520 190" aria-hidden="true">
      <path d="M62 170H354L370 184Q371 190 363 190H53Q45 190 46 184Z" fill="#c9dcd5"/><path d="M46 184H370Q371 190 363 190H53Q45 190 46 184Z" fill="#93b3a9"/>
      <path d="M78 24Q78 12 90 12H326Q338 12 338 24V170H78Z" fill="#0f1a1c"/>
      <rect x="88" y="22" width="240" height="140" rx="4" fill="#fff"/>
      ${nho(98, 32, 108, 120, aoDai('#b5152b'), '#ffc845', 10)}
      ${chu(218, 50, 'Áo dài gấm cổ tròn', 10.4, '#1c282b', 'font-weight="700"')}${chu(218, 67, '690.000đ', 12.5, '#c4380c', 'font-weight="700"')}
      ${['#b5152b', '#ec7f92', '#17756f', '#27408a'].map((m, i) => C(226 + i * 20, 84, 7, m) + (i ? '' : C(226, 84, 9.5, 'none', 'stroke="#1c282b" stroke-width="1.6"'))).join('')}
      ${['S', 'M', 'L'].map((t, i) => `<rect x="${218 + i * 26}" y="100" width="22" height="19" rx="6" fill="${i === 1 ? '#0f3f40' : '#ddeee7'}"/>` + chu(229 + i * 26, 114, t, 11, i === 1 ? '#fff' : '#1c282b', 'text-anchor="middle" font-weight="600"')).join('')}
      <rect x="218" y="128" width="96" height="24" rx="12" fill="#1c282b"/>${chu(266, 144, 'Đặt hàng', 11.5, '#fff', 'text-anchor="middle" font-weight="600"')}
      <g transform="translate(346 0)"><rect x="0" y="26" width="86" height="164" rx="15" fill="#0f1a1c"/><rect x="6" y="33" width="74" height="150" rx="10" fill="#fff"/>
      ${nho(11, 39, 64, 68, aoDai('#b5152b'), '#ffc845', 7)}<rect x="11" y="113" width="50" height="6" rx="3" fill="#1c282b"/><rect x="11" y="124" width="32" height="6" rx="3" fill="#c4380c"/>${['#b5152b', '#ec7f92', '#17756f', '#27408a'].map((m, i) => C(16 + i * 13, 141, 4.6, m)).join('')}<rect x="11" y="154" width="64" height="21" rx="10.5" fill="#f9521e"/>${chu(43, 168.500, 'Đặt hàng', 10, '#0f1a1c', 'text-anchor="middle" font-weight="700"')}</g>
      <g transform="translate(446 190) rotate(5)"><path d="M-6 0V-118Q-6 -128 4 -128H52Q62 -128 62 -118V0Z" fill="#a9d3c4"/></g>
      <g transform="translate(440 190)"><path d="M0 0V-104Q0 -114 10 -114H56Q66 -114 66 -104V0Z" fill="#fff"/>${chu(10, -94, 'Đơn mới', 11, '#1c282b', 'font-weight="700"')}<path d="M10 -82H56M10 -70H46M10 -58H52M10 -46H38" stroke="#cfe0d9" stroke-width="5" stroke-linecap="round"/><path d="M0 -32H66" stroke="#cfe0d9" stroke-width="1.6" stroke-dasharray="4 4"/>${C(33, -16, 10, '#0f3f40')}${L('M28.500 -16L32 -12.500L38 -19.500', '#fff', 2.6)}</g></svg>`,

    gian: () => `<svg viewBox="0 0 250 190" aria-hidden="true">
      <path d="M36 60H46V190H36ZM204 60H214V190H204Z" fill="#c98a4b"/><path d="M46 84H204V136H46Z" fill="#0b3233"/>
      ${nho(54, 90, 42, 42, aoDai('#ec7f92'), '#ffe9dd', 7)}${nho(104, 90, 42, 42, gio('#c41b2e', 1), '#ddeee7', 7)}${nho(154, 90, 42, 42, banh(1), '#fff3d3', 7)}
      <path d="M26 136H224V150H26Z" fill="#e0a565"/><path d="M34 150H216V190H34Z" fill="#c98a4b"/><path d="M34 150H216V157H34Z" fill="#00000026"/>
      <path d="M80 157V190M125 157V190M170 157V190" stroke="#a56a30" stroke-width="2.500"/>
      <path d="M42 18H208L232 58H18Z" fill="#f9521e"/><path d="M69.600 18H97.300L90 58H54ZM125 18H152.700L161.700 58H125.700ZM180.400 18H208L232 58H196.500Z" fill="#fff"/>
      ${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${18 + i * 35.7} 57H${53.700 + i * 35.7}V66A17.850 17.850 0 0 1 ${18 + i * 35.7} 66Z" fill="${i % 2 ? '#fff' : '#f9521e'}"/>`).join('')}
      <path d="M18 57H232V61H18Z" fill="#0000001f"/></svg>`,

    agent: () => `<svg viewBox="0 0 250 190" aria-hidden="true">
      <path d="M76 178H92V190H76ZM158 178H174V190H158Z" fill="#0b2a2b"/>
      <rect x="104" y="6" width="42" height="24" rx="9" fill="#ffc845"/><path d="M104 20H146V30H104Z" fill="#e0a019"/><path d="M119.500 10.500V17.500M130.500 10.500V17.500" stroke="#1c282b" stroke-width="4" stroke-linecap="round"/>
      <path d="M50 70A46 46 0 0 1 96 24H154A46 46 0 0 1 200 70V171A11 11 0 0 1 189 182H92A42 42 0 0 1 50 140Z" fill="#f9521e"/>
      <path d="M176 29.500A46 46 0 0 1 200 70V171A11 11 0 0 1 189 182H160Q180 110 176 29.500Z" fill="#0000001a"/>
      <path d="M60 71A37 37 0 0 1 97 34H153A37 37 0 0 1 190 71V168A4 4 0 0 1 186 172H93A33 33 0 0 1 60 139Z" fill="none" stroke="#fff" stroke-width="2.600" stroke-linecap="round" stroke-dasharray="8 7"/>
      <svg x="98" y="42" width="54" height="70" viewBox="0 0 325 420"><use href="#rong" fill="#fff"/></svg>
      <rect x="70" y="122" width="110" height="38" rx="11" fill="#0f3f40"/>${chu(125, 139, 'Đang trực', 12, '#a9d3c4', 'text-anchor="middle" font-weight="600"')}${chu(125, 153.500, 'tin nhắn khách', 12, '#fff', 'text-anchor="middle" font-weight="600"')}
      <circle cx="213" cy="62" r="4" fill="#ffc845"/><path d="M214 46A17 17 0 0 1 229 62M216 33A30 30 0 0 1 242 62" fill="none" stroke="#ffc845" stroke-width="4.500" stroke-linecap="round"/></svg>`,

    crm: () => `<svg viewBox="0 0 250 190" aria-hidden="true">
      ${[[34, '#a9d3c4', 'Khách', 34], [24, '#ffc845', 'Đơn hàng', 76], [14, '#fff', 'Kho', 140], [4, '#f9521e', 'Tiền', 174]].reverse().map(([y, m, t, x], i) => { const w = t.length > 6 ? 62 : t === 'Khách' ? 48 : 40; return `<path d="M${30} ${y + 34}H${x - 6}Q${x} ${y + 34} ${x + 2} ${y + 28}L${x + 5} ${y + 18}Q${x + 7} ${y + 12} ${x + 13} ${y + 12}H${x + w - 8}Q${x + w - 2} ${y + 12} ${x + w} ${y + 18}L${x + w + 3} ${y + 28}Q${x + w + 5} ${y + 34} ${x + w + 11} ${y + 34}H220V150H30Z" fill="${m}"/>` + chu(x + w / 2 + 2.500, y + 27, t, t.length > 6 ? 9.800 : 10.500, '#0f1a1c', 'text-anchor="middle" font-weight="700"'); }).join('')}
      <path d="M30 68H220V150H30Z" fill="#a9d3c4"/>
      <rect x="44" y="76" width="162" height="40" rx="10" fill="#fff"/><path d="M54 96A11 11 0 0 1 76 96A11 11 0 0 1 65 107H76" fill="#ffc845"/>${C(65, 96, 11, '#ffc845')}${chu(65, 100, 'N', 11, '#1c282b', 'text-anchor="middle" font-weight="700"')}${chu(84, 93, 'Chị Ngân', 12, '#1c282b', 'font-weight="700"')}${chu(84, 107, 'Gọi lại sáng mai', 10.5, '#4a5f62')}
      <path d="M20 122Q20 116 26 116H224Q230 116 230 122L226 184Q225.500 190 219 190H31Q24.500 190 24 184Z" fill="#1c282b"/><path d="M20 122Q20 116 26 116H224Q230 116 230 122L229.500 128H20.500Z" fill="#33464a"/>
      <rect x="84" y="138" width="82" height="26" rx="6" fill="#ddeee7"/>${chu(125, 155.500, 'Hồ sơ khách', 11.5, '#1c282b', 'text-anchor="middle" font-weight="700"')}<path d="M108 172H142" stroke="#8fa39e" stroke-width="6" stroke-linecap="round"/></svg>`,

    crmRieng: () => `<svg viewBox="0 0 250 190" aria-hidden="true">
      <g transform="rotate(-5 60 100)"><path d="M12 62C28 62 38 54 42 40L72 40C72 70 84 88 102 92L102 176L12 176Z" fill="#f7fbf9"/><path d="M20 70C36 68 46 60 50 48L65 48C67 74 78 92 94 98L94 168L20 168Z" fill="none" stroke="#7fa79b" stroke-width="2" stroke-dasharray="6 5"/>${chu(54, 122, 'Đơn hàng', 13, '#1c282b', 'text-anchor="middle" font-weight="700"')}<path d="M54 134V154M49 149L54 155L59 149" fill="none" stroke="#0f3f40" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g>
      <path d="M168 128H176V178H168Z" fill="#c98a4b"/><path d="M136 190Q138 176 172 176T208 190Z" fill="#8c5423"/>
      <path d="M163 10H181V24H163Z" fill="#8c5423"/><ellipse cx="172" cy="10" rx="9" ry="4" fill="#c98a4b"/>
      <path d="M160 22Q172 28 184 22Q206 28 214 42Q218 58 208 74Q204 88 210 104Q216 122 206 136Q172 146 138 136Q128 122 134 104Q140 88 136 74Q126 58 130 42Q138 28 160 22Z" fill="#f9521e"/><path d="M184 22Q206 28 214 42Q218 58 208 74Q204 88 210 104Q216 122 206 136Q194 140 182 141Q190 80 176 25Z" fill="#0000001f"/>
      <path d="M172 26V142" stroke="#ffffffb3" stroke-width="2" stroke-dasharray="6 5"/>
      <path d="M137 80Q172 94 207 80L206 92Q172 106 138 92Z" fill="#ffc845"/><path d="M146 86.500V92M156 89V97M166 90.500V96M176 90.500V98.500M186 89.500V95M196 87V94" stroke="#1c282b" stroke-width="1.800" stroke-linecap="round"/><path d="M150 96C146 116 152 132 144 152" fill="none" stroke="#ffc845" stroke-width="10"/><path d="M144 108H152M145 120H150M146 132H152M143 144H148" stroke="#1c282b" stroke-width="1.800"/></svg>`,

    noiDung: () => `<svg viewBox="0 0 250 190" aria-hidden="true">
      <g transform="translate(66 186) rotate(-9)"><rect x="-37" y="-134" width="74" height="136" rx="13" fill="#0f1a1c"/>${nho(-32, -129, 64, 126, banh(1), '#ffd9b0', 9, '20 -20 260 512')}<path d="M-32 -34H32V-12A9 9 0 0 1 23 -3H-23A9 9 0 0 1 -32 -12Z" fill="#0f1a1cb3"/><path d="M-23 -23H14M-23 -13H0" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>
      <g transform="translate(186 186) rotate(9)"><rect x="-37" y="-134" width="74" height="136" rx="13" fill="#0f1a1c"/>${nho(-32, -129, 64, 126, gio('#c41b2e', 1), '#f7b1a4', 9, '20 -20 260 512')}<path d="M-32 -34H32V-12A9 9 0 0 1 23 -3H-23A9 9 0 0 1 -32 -12Z" fill="#0f1a1cb3"/><path d="M-23 -23H16M-23 -13H4" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>
      <rect x="83" y="16" width="86" height="174" rx="15" fill="#0f1a1c"/><rect x="83" y="16" width="86" height="174" rx="15" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="1.500"/>${nho(89, 22, 74, 162, aoDai('#b5152b'), '#ffc845', 10, '40 -110 220 482')}
      <path d="M89 146H163V174A10 10 0 0 1 153 184H99A10 10 0 0 1 89 174Z" fill="#0f1a1cbf"/><path d="M99 158H146M99 170H128" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
      ${C(126, 84, 21, '#fff')}<path d="M119 73.500L136 84L119 94.500Z" fill="#f9521e" stroke="#f9521e" stroke-width="3" stroke-linejoin="round"/></svg>`,

    quangCao: () => `<svg viewBox="0 0 250 190" aria-hidden="true">
      ${vay(196, 40, 13, '#ffc845', 20)}${vay(222, 74, 10, '#a9d3c4', 70)}${vay(206, 108, 14, '#fff', 100)}${vay(232, 122, 8, '#f9521e', 40)}${vay(230, 34, 8, '#fff', 0)}${vay(176, 18, 8, '#a9d3c4', 80)}${vay(240, 96, 6, '#ffc845', 10)}
      <path d="M64 112L82 180Q84 190 94 190H108Q116 190 114 181L100 116Z" fill="#c4380c"/><path d="M60 190H128" stroke="#0b2a2b" stroke-width="8" stroke-linecap="round" transform="translate(0 -4)" opacity="0"/>
      <path d="M34 64H78V124H34Q14 124 14 104V84Q14 64 34 64Z" fill="#fff"/><path d="M14 100V104Q14 124 34 124H78V106H34Q18 106 14 100Z" fill="#00000017"/>
      <path d="M78 64L162 22V166L78 124Z" fill="#f9521e"/><path d="M78 106L162 126V166L78 124Z" fill="#00000021"/>
      <ellipse cx="163" cy="94" rx="17" ry="73" fill="#ffc845"/><ellipse cx="166" cy="94" rx="11" ry="58" fill="#c4380c"/><ellipse cx="168" cy="94" rx="6" ry="22" fill="#1c282b"/>
      <svg x="30" y="74" width="31" height="40" viewBox="0 0 325 420"><use href="#rong" fill="#f9521e"/></svg></svg>`,

    chienLuoc: () => `<svg viewBox="0 0 250 190" aria-hidden="true">
      <path d="M14 48L78 30V172L14 190Z" fill="#ddeee7"/><path d="M78 30L146 48V190L78 172Z" fill="#a9d3c4"/><path d="M146 48L210 30V172L146 190Z" fill="#ddeee7"/>
      <path d="M14 142Q46 120 78 132V172L14 190ZM78 132Q112 148 146 136V190L78 172Z" fill="#7fb7bd" opacity=".55"/><path d="M146 60Q176 52 210 74V30L146 48Z" fill="#ffc845" opacity=".45"/>
      <path d="M38 142C56 104 78 128 98 104S136 96 150 112S184 118 186 78" fill="none" stroke="#1c282b" stroke-width="3.600" stroke-linecap="round" stroke-dasharray="1 9"/>
      ${[[38, 142, '#0f3f40'], [108, 98, '#ffc845'], [186, 78, '#f9521e']].map(([x, y, m]) => `<ellipse cx="${x}" cy="${y + 2}" rx="8" ry="3" fill="#0f1a1c" opacity=".25"/><path d="M${x} ${y}C${x - 7} ${y - 14} ${x - 17} ${y - 20} ${x - 17} ${y - 33}A17 17 0 0 1 ${x + 17} ${y - 33}C${x + 17} ${y - 20} ${x + 7} ${y - 14} ${x} ${y}Z" fill="${m}"/>` + C(x, y - 33, 6.5, '#fff')).join('')}
      <g transform="translate(206 152)">${C(0, 0, 37, '#1c282b')}${C(0, 0, 30, '#fff')}<path d="M0 -24V-18M0 24V18M24 0H18M-24 0H-18" stroke="#8fa39e" stroke-width="3" stroke-linecap="round"/><g transform="rotate(38)"><path d="M0 -21L7 0H-7Z" fill="#f9521e"/><path d="M0 21L7 0H-7Z" fill="#0f3f40"/></g>${C(0, 0, 3.2, '#fff')}</g></svg>`
  };

  return { aoDai, gio, banh, chau, mc, lopVe, pallet, mayLanh, mon };
})();
