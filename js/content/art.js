/* 统一风格的原创简笔画（内联 SVG，原创绘制，无外部素材）。
   画法：粗深棕色轮廓 + 平涂色块，100×100 画布。
   所有人物共用同一个“大头小朋友”模板（kid），只靠服装和道具区分职业，不靠性别；
   也因为是矢量图，在任何手机上长得都一样（emoji 在不同系统里差别很大）。
   本文件在 data.js 之后加载：把 LESSONS 里每个词/句子的 emoji 换成对应的 SVG，
   找不到对应图时保留原来的 emoji，所以单独缺这个文件也不会坏。 */
const ART = (function(){
  const INK = "#4e342e", SKIN = "#ffe0b2";
  const RED = "#e53935", BLUE = "#1e88e5", YEL = "#fdd835", GRN = "#43a047", ORG = "#fb8c00",
        GRY = "#b0bec5", WHT = "#ffffff", BRN = "#8d6e63", SKY = "#29b6f6";
  const NS = 'stroke="none"';
  const n = v => Math.round(v * 10) / 10;
  const at = x => x ? " " + x : "";
  const path = (d, fill, ex) => `<path d="${d}" fill="${fill || "none"}"${at(ex)}/>`;
  const circ = (x, y, r, fill, ex) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill || "none"}"${at(ex)}/>`;
  const rect = (x, y, w, h, rx, fill, ex) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill || "none"}"${at(ex)}/>`;
  const ell = (x, y, rx, ry, fill, ex) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill || "none"}"${at(ex)}/>`;
  const line = (d, col, w) => path(d, "none", `stroke="${col || INK}" stroke-width="${w || 3}"`);
  // 带轮廓的粗线（胳膊、腿、水管）：先画深色粗线，再在上面画一条细一点的彩色线
  const tube = (d, col, w) => path(d, "none", `stroke="${INK}" stroke-width="${w + 5}"`) + path(d, "none", `stroke="${col}" stroke-width="${w}"`);
  const limb = (x1, y1, x2, y2, col) => tube(`M${x1} ${y1}L${x2} ${y2}`, col, 5);
  const star = (cx, cy, r, fill) => {
    const k = .3 * r, P = (x, y) => `${n(x)} ${n(y)}`;
    return path(`M${P(cx, cy - r)}L${P(cx + k, cy - k)}L${P(cx + r, cy)}L${P(cx + k, cy + k)}L${P(cx, cy + r)}L${P(cx - k, cy + k)}L${P(cx - r, cy)}L${P(cx - k, cy - k)}Z`, fill, 'stroke-width="2"');
  };
  const gear = (cx, cy, r, fill) => {
    const ri = r * .78, pts = [];
    for(let k = 0; k < 8; k++){
      [[-15, ri], [-9, r], [9, r], [15, ri]].forEach(([da, rr]) => {
        const t = (k * 45 + da) * Math.PI / 180;
        pts.push(`${n(cx + rr * Math.cos(t))} ${n(cy + rr * Math.sin(t))}`);
      });
    }
    return path("M" + pts.join("L") + "Z", fill, 'stroke-width="2.5"') + circ(cx, cy, n(r * .36), "none", 'stroke-width="2.5"');
  };

  /* 大头小朋友模板：头 (50,27) 半径 15，身体 x36–64、y43–70，腿到 y≈89。
     back / front：画在人物后面 / 前面的道具；hat、hair：头上的东西；
     armL / armR / legL / legR：自定义 [x1,y1,x2,y2]；torso：替换默认身体。 */
  function kid(o){
    const d = Object.assign({body: "#42a5f5", legs: "#5c6bc0", sleeve: null, arms: "down", mouth: "smile", back: "", front: "", hat: "", hair: "",
      torso: null, noLegs: false, noArms: false, legL: null, legR: null, armL: null, armR: null, glasses: false, skin: SKIN}, o);
    const AR = {down: [[37, 48, 29, 65], [63, 48, 71, 65]], up: [[37, 48, 25, 31], [63, 48, 75, 31]], out: [[37, 48, 21, 53], [63, 48, 79, 53]]}[d.arms];
    const aL = d.armL || AR[0], aR = d.armR || AR[1], lL = d.legL || [44, 69, 44, 89], lR = d.legR || [56, 69, 56, 89];
    let s = d.back;
    if(!d.noLegs) [lL, lR].forEach(l => { s += limb(l[0], l[1], l[2], l[3], d.legs) + ell(l[2], l[3] + 3, 6, 3.2, "#6d4c41", 'stroke-width="2"'); });
    s += d.torso || rect(36, 43, 28, 27, 8, d.body);
    if(!d.noArms) [aL, aR].forEach(a => { s += limb(a[0], a[1], a[2], a[3], d.sleeve || d.body) + circ(a[2], a[3], 4, d.skin, 'stroke-width="2.5"'); });
    s += circ(50, 27, 15, d.skin) + circ(41, 31, 2.4, "#ffab91", NS) + circ(59, 31, 2.4, "#ffab91", NS) +
         circ(45, 26, 1.8, INK, NS) + circ(55, 26, 1.8, INK, NS);
    s += d.mouth === "open" ? path("M45 31Q50 42 55 31Z", RED, 'stroke-width="2.5"') : path("M45 32Q50 37 55 32", "none", 'stroke-width="2.5"');
    if(d.glasses) s += circ(45, 26, 5.4, "none", 'stroke-width="2.2"') + circ(55, 26, 5.4, "none", 'stroke-width="2.2"');
    return s + d.hair + d.hat + d.front;
  }
  const dome = (fill, brim) => path("M34 19Q34 4 50 4Q66 4 66 19Z", fill) + rect(30, 17, 40, 5, 2.5, brim || fill);
  const steth = () => path("M42 45Q40 60 50 60Q60 60 58 45", "none", 'stroke-width="2.5"') + circ(50, 62, 3.5, GRY, 'stroke-width="2.2"');
  const kitCross = (x, y) => rect(x + 2.4, y, 2.4, 7, 0, RED, NS) + rect(x, y + 2.3, 7, 2.4, 0, RED, NS);
  const bell = () => path("M50 14C36 14 31 28 31 44C31 58 25 62 22 70H78C75 62 69 58 69 44C69 28 64 14 50 14Z", YEL) +
    circ(50, 12, 4, "#f9a825") + circ(50, 78, 6, "#f9a825") + line("M40 28Q38 38 38 48", "#fff59d", 3);
  const win = (x, y, w, h) => rect(x, y, w, h, 2, "#fff59d", 'stroke-width="2.5"');
  // 爱心（100×100 里画好的一颗）；sm 把一段图缩放、平移后放到别处；star5 是五角星
  const HEART = "M50 84C14 58 14 22 36 22C44 22 50 30 50 36C50 30 56 22 64 22C86 22 86 58 50 84Z";
  const heart = (fill, w) => path(HEART, fill, `stroke-width="${w || 3}"`);
  const sm = (x, y, s, body) => `<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`;
  const star5 = (cx, cy, R, fill) => {
    const pts = [];
    for(let k = 0; k < 10; k++){
      const r = k % 2 ? R * .45 : R, t = (-90 + 36 * k) * Math.PI / 180;
      pts.push(`${n(cx + r * Math.cos(t))} ${n(cy + r * Math.sin(t))}`);
    }
    return path("M" + pts.join("L") + "Z", fill, 'stroke-width="3"');
  };
  const eyes = (x1, x2, y) => circ(x1, y, 2, INK, NS) + circ(x2, y, 2, INK, NS);

  const I = {};

  /* ---------- 第一单元：消防 ---------- */
  I.fire_station = rect(14, 38, 72, 54, 3, RED) + rect(10, 32, 80, 8, 2, "#b71c1c") + rect(40, 12, 20, 22, 2, "#ef5350") +
    path("M35 14L50 3L65 14Z", "#b71c1c") + circ(50, 23, 6.5, WHT, 'stroke-width="2.5"') + line("M50 23V19.5M50 23L53 24.5", INK, 2) +
    rect(18, 46, 9, 9, 2, "#b3e5fc", 'stroke-width="2.5"') + rect(73, 46, 9, 9, 2, "#b3e5fc", 'stroke-width="2.5"') +
    rect(30, 58, 40, 34, 2, WHT) + line("M30 66H70M30 74H70M30 82H70", INK, 2);

  I.alarm_bell = bell() + line("M16 36Q10 46 16 56", RED, 3.5) + line("M84 36Q90 46 84 56", RED, 3.5);

  I.firefighter = kid({body: RED, legs: "#37474f", hat: dome(RED, "#c62828") + circ(50, 11, 3.2, YEL, 'stroke-width="2"'),
    front: rect(37, 57, 26, 4, 0, YEL, NS)});

  I.hose = circ(34, 56, 24, RED) + circ(34, 56, 16, "#ef9a9a") + circ(34, 56, 8, RED) + circ(34, 56, 3, WHT) +
    tube("M54 72Q82 86 84 60L84 40", RED, 5) + rect(75, 26, 18, 14, 3, YEL) + rect(77, 20, 14, 7, 2, ORG) +
    line("M80 16L76 6M84 16V4M88 16L92 6", SKY, 3.5);

  // 救生圈里探出一个被救起来的小朋友
  I.save = circ(50, 50, 38, WHT, NS) +
    `<circle cx="50" cy="50" r="29" fill="none" stroke="${RED}" stroke-width="18" stroke-dasharray="22.78 22.78" transform="rotate(-11 50 50)"/>` +
    circ(50, 50, 38, "none") + circ(50, 50, 20, "none") +
    circ(50, 51, 13, SKIN) + circ(46, 49.5, 1.6, INK, NS) + circ(54, 49.5, 1.6, INK, NS) + path("M46 54.5Q50 58 54 54.5", "none", 'stroke-width="2.2"') +
    line("M6 93Q15 87 24 93T42 93T60 93T78 93T94 93", SKY, 3.5);

  I.cheer = kid({body: "#ff8a65", legs: "#5c6bc0", arms: "up", mouth: "open",
    back: circ(14, 16, 3, RED, NS) + circ(86, 14, 3, BLUE, NS) + circ(8, 44, 2.5, GRN, NS) + circ(92, 46, 2.5, "#ab47bc", NS) +
      star(20, 9, 4, YEL) + star(80, 9, 4, ORG) + line("M12 28L18 31", ORG, 3) + line("M88 30L82 33", RED, 3)});

  I.pole = rect(6, 10, 34, 8, 2, BRN) + rect(60, 10, 34, 8, 2, BRN) + rect(6, 84, 88, 8, 2, BRN) + rect(44, 4, 12, 86, 6, YEL) +
    path("M12 82Q12 68 26 68Q40 68 40 82Z", RED) + rect(9, 80, 34, 5, 2.5, "#c62828") +
    line("M70 36L78 46L86 36", ORG, 4) + line("M70 52L78 62L86 52", ORG, 4);

  // 故事三句：警报铃响了 → 到达大楼 → 火被扑灭了
  I.s_alarm = `<g transform="translate(2 22) scale(.72)">` + bell() + `</g>` +
    line("M10 50Q5 60 10 70", RED, 3.5) + line("M72 52Q77 60 72 68", RED, 3.5) +
    rect(62, 16, 30, 7, 2, "#455a64") + path("M65 16Q65 6 77 6Q89 6 89 16Z", RED) +
    line("M60 12L56 8M94 12L97 8M77 4V3", ORG, 3) +
    rect(78, 28, 14, 14, 3, RED) + line("M85 31.5V37", WHT, 2.5) + circ(85, 40, 1.4, WHT, NS);

  I.s_reach = rect(54, 12, 38, 66, 3, "#90a4ae") +
    win(60, 18, 10, 10) + win(76, 18, 10, 10) + win(60, 34, 10, 10) + win(76, 34, 10, 10) + win(60, 50, 10, 10) + win(76, 50, 10, 10) +
    line("M4 88H96", INK, 2.5) +
    // 消防车：车厢 + 驾驶室 + 梯子 + 警灯 + 轮子
    line("M10 42H48M10 46H48M15 42V46M22 42V46M29 42V46M36 42V46M43 42V46", "#78909c", 2.5) +
    rect(6, 50, 46, 26, 3, RED) + path("M52 56H65L74 66V76H52Z", "#ef5350") + path("M56 59H64L69 66H56Z", "#b3e5fc", 'stroke-width="2.5"') +
    circ(60, 52, 3.2, YEL, 'stroke-width="2"') +
    circ(22, 78, 8, "#455a64") + circ(22, 78, 3, WHT, NS) + circ(62, 78, 8, "#455a64") + circ(62, 78, 3, WHT, NS);

  I.s_out = ell(50, 90, 38, 4.5, "#b3e5fc", 'stroke-width="2"') +
    rect(40, 28, 50, 58, 3, "#90a4ae") + win(48, 36, 12, 12) + win(70, 36, 12, 12) + win(48, 54, 12, 12) + win(70, 54, 12, 12) +
    rect(58, 70, 14, 16, 2, BRN) +
    rect(3, 58, 14, 10, 2, YEL) + line("M17 60Q30 30 48 38", SKY, 4) +
    circ(26, 62, 2.2, SKY, NS) + circ(33, 68, 2.2, SKY, NS) + circ(21, 72, 2, SKY, NS) +
    circ(80, 20, 12, GRN) + line("M73.5 20L78.5 25L87 15", WHT, 3.5);

  /* ---------- 第二单元：我长大想当… ---------- */
  I.grow_up = line("M6 88H94", BRN, 3) + line("M24 88V62", GRN, 4) +
    path("M24 72Q11 72 9 59Q22 59 24 72Z", GRN) + path("M24 66Q37 66 39 53Q26 53 24 66Z", GRN) +
    line("M44 72H62M56 65L63 72L56 79", ORG, 4) +
    rect(75, 56, 10, 32, 3, "#a1887f") + circ(80, 41, 16, GRN) + circ(74, 38, 3, RED, NS) + circ(86, 44, 3, RED, NS) + circ(80, 32, 3, RED, NS);

  I.job = rect(12, 34, 76, 48, 9, BRN) + path("M38 34V26Q38 20 44 20H56Q62 20 62 26V34", "none") +
    line("M12 56H88", INK, 2.5) + rect(43, 50, 14, 12, 3, YEL);

  I.teacher = kid({body: "#66bb6a", legs: "#455a64", glasses: true, armR: [63, 48, 72, 57],
    back: rect(66, 12, 30, 26, 3, "#2e7d32") + line("M71 33L75 18L79 33M72.5 28H77.5", WHT, 2.2) + line("M84 22H91M84 28H91", WHT, 2.2),
    front: line("M72 57L81 40", BRN, 2.5)});

  I.vet = kid({body: "#4db6ac", legs: "#37474f", armR: [63, 48, 75, 64],
    front: steth() +
      ell(69.5, 73, 4, 7.5, "#8d6e63") + ell(90.5, 73, 4, 7.5, "#8d6e63") + circ(80, 77, 11, "#ffcc80") +
      circ(76.5, 75, 1.6, INK, NS) + circ(83.5, 75, 1.6, INK, NS) + circ(80, 80, 2.6, INK, NS) +
      line("M80 82.5V84M80 84Q77 87 75 85M80 84Q83 87 85 85", INK, 2)});

  I.mechanic = kid({body: BLUE, legs: "#455a64",
    hat: path("M34 19Q34 4 50 4Q66 4 66 19Z", ORG) + path("M60 17Q79 15 82 22H60Z", "#ef6c00"),
    back: gear(20, 22, 12, GRY),
    front: rect(43, 55, 14, 11, 2, "#1565c0", 'stroke-width="2.5"')});

  I.builder = kid({body: ORG, legs: "#5d4037", armR: [63, 48, 76, 62], hat: dome(YEL, "#fbc02d") + line("M50 4V17", INK, 2.5),
    back: tube("M78 34V72", "#a1887f", 5) + rect(66, 24, 24, 10, 2, "#90a4ae"),
    front: rect(37, 57, 26, 4, 0, YEL, NS)});

  I.footballer = kid({body: YEL, legs: SKIN, arms: "out", legR: [56, 69, 68, 82],
    front: rect(37, 66, 26, 9, 3, BLUE) + rect(48, 46, 4, 20, 0, BLUE, NS) +
      circ(80, 86, 9, WHT) + path("M80 82.4L83.4 84.9L82.1 88.9L77.9 88.9L76.6 84.9Z", INK, 'stroke-width="1.5"') +
      line("M80 82.4V77.5M83.4 84.9L87.5 83.5M76.6 84.9L72.5 83.5", INK, 1.8)});

  I.musician = kid({body: "#ab47bc", legs: "#37474f", armR: [63, 48, 70, 60],
    hat: path("M33 19Q34 7 52 7Q67 8 67 19Q50 14 33 19Z", "#7e57c2") + circ(53, 6, 2.5, "#7e57c2"),
    back: circ(14, 32, 4.2, INK, NS) + line("M18 32V12", INK, 2.5) + line("M18 12Q27 14 25 22", INK, 2.5) +
      circ(8, 62, 3.5, INK, NS) + line("M11.5 62V47", INK, 2.2) + line("M11.5 47Q19 49 17 55", INK, 2.2) +
      rect(72, 14, 4, 22, 1.5, "#5d4037") + circ(74, 12, 3.5, "#5d4037") +
      path("M74 36C66 36 64 44 68 50C62 54 62 66 68 72C70 78 78 78 80 72C86 66 86 54 80 50C84 44 82 36 74 36Z", "#ff8a65") +
      line("M70 66H78", INK, 2) + line("M69.5 56Q68.5 60 69.5 63M78.5 56Q79.5 60 78.5 63", INK, 1.8) +
      line("M56 88L92 60", BRN, 2.5)});

  I.dancer = kid({legs: SKIN, sleeve: SKIN, armL: [40, 47, 20, 34], armR: [60, 47, 80, 34], legL: [44, 74, 44, 90], legR: [56, 74, 70, 82],
    torso: rect(40, 43, 20, 14, 5, "#f06292") + path("M40 54L28 75Q50 81 72 75L60 54Z", "#f48fb1"),
    hair: path("M35 22Q35 9 50 9Q65 9 65 22Q58 15 50 15Q42 15 35 22Z", "#6d4c41") + circ(50, 9, 4.5, "#6d4c41"),
    back: star(12, 18, 6, YEL) + star(88, 62, 5, YEL) + star(10, 70, 4, "#ff8a80")});

  I.hairdresser = kid({body: "#7986cb", legs: "#37474f", armR: [63, 48, 75, 66],
    hair: circ(38, 15, 7.5, "#ffb74d") + circ(50, 12.5, 8.5, "#ffb74d") + circ(62, 15, 7.5, "#ffb74d"),
    back: rect(12, 66, 24, 7, 2, "#ba68c8") + line("M15 73V78M19 73V78M23 73V78M27 73V78M31 73V78", INK, 2) +
      tube("M74 69L88 24", GRY, 3) + tube("M84 69L70 24", GRY, 3) +
      circ(72, 76, 6, "none", `stroke="${RED}" stroke-width="3.5"`) + circ(86, 76, 6, "none", `stroke="${RED}" stroke-width="3.5"`)});

  I.doctor = kid({body: WHT, legs: "#5c6bc0",
    hat: line("M35 20Q50 14 65 20", INK, 3) + circ(50, 11, 6.5, GRY, 'stroke-width="2.5"') + circ(50, 11, 2.2, "none", 'stroke-width="2"'),
    front: steth() + kitCross(54, 51)});

  I.nurse = kid({body: "#80deea", legs: "#5c6bc0", armR: [63, 48, 74, 64],
    hat: rect(36, 6, 28, 14, 4, WHT) + rect(48.5, 8.5, 3, 9, 0, RED, NS) + rect(45.5, 11.5, 9, 3, 0, RED, NS),
    front: path("M72 66V62H84V66", "none", 'stroke-width="2.5"') + rect(64, 66, 28, 22, 4, WHT) + kitCross(74, 70)});

  I.programmer = kid({body: "#455a64", torso: rect(30, 43, 40, 22, 9, "#455a64"), noLegs: true, noArms: true,
    hat: line("M33 26Q33 7 50 7Q67 7 67 26", INK, 3.5) + rect(28.5, 22, 8, 14, 3.5, RED) + rect(63.5, 22, 8, 14, 3.5, RED),
    front: rect(22, 54, 56, 28, 3, "#37474f") + line("M30 62L37 69L30 76", "#69f0ae", 3) + line("M42 76H58", "#69f0ae", 3) + line("M62 62H70", "#ffd54f", 3) +
      path("M14 85H86L80 92H20Z", GRY)});

  I.astronaut = kid({body: "#eceff1", legs: "#eceff1", armR: [63, 48, 77, 32],
    back: rect(30, 45, 40, 26, 5, GRY) + circ(16, 22, 7, "#ffb74d") + ell(16, 22, 12, 3.5, "none", 'transform="rotate(-20 16 22)"') +
      star(86, 16, 6, YEL) + star(90, 56, 4, YEL),
    front: circ(50, 27, 19, "#b3e5fc", 'fill-opacity=".5"') + line("M38 17Q41 12 47 11", WHT, 2.5) +
      rect(37, 43, 26, 5, 2.5, GRY) + rect(44, 54, 12, 8, 2, RED, 'stroke-width="2"')});

  /* ---------- 第三单元：家人与爱 ---------- */
  // 两个大人和一个小朋友
  I.family = circ(28, 30, 11, SKIN) + path("M17 28Q17 15 28 15Q39 15 39 28Q33 22 28 22Q22 22 17 28Z", "#6d4c41") +
    rect(17, 42, 22, 36, 8, BLUE) + eyes(24, 32, 31) + path("M24 36Q28 40 32 36", "none", 'stroke-width="2"') +
    circ(72, 30, 11, SKIN) + path("M61 32Q60 15 72 15Q84 15 83 32Q78 22 72 22Q66 22 61 32Z", "#ffb74d") +
    rect(61, 42, 22, 36, 8, "#f06292") + eyes(68, 76, 31) + path("M68 36Q72 40 76 36", "none", 'stroke-width="2"') +
    rect(40, 66, 20, 22, 7, YEL) + circ(50, 56, 11, SKIN) + path("M39 54Q40 43 50 43Q60 43 61 54Q55 49 50 49Q45 49 39 54Z", "#6d4c41") +
    eyes(46, 54, 57) + path("M46 61Q50 65 54 61", "none", 'stroke-width="2"') +
    sm(41, 1, .18, heart(RED, 7)) + line("M12 90H88", GRN, 3);

  I.hug = sm(-4, 12, .8, kid({body: BLUE, legs: "#5c6bc0", armL: [37, 48, 29, 62], armR: [63, 48, 88, 50]})) +
    sm(24, 12, .8, kid({body: "#f06292", legs: "#7e57c2", armL: [37, 48, 12, 50], armR: [63, 48, 71, 62]})) +
    sm(40, 2, .2, heart(RED, 7)) + sm(14, 6, .12, heart("#f48fb1", 9)) + sm(74, 6, .12, heart("#f48fb1", 9));

  // 彩虹鱼：身上有闪闪发亮的鳞片，是一条特别的鱼
  I.special = path("M70 50L94 30Q90 50 94 70Z", "#ab47bc") +
    path("M34 32Q46 12 62 34Z", "#ab47bc") + path("M38 68Q48 86 62 66Z", "#ec407a") +
    ell(44, 50, 32, 22, "#29b6f6") + path("M24 58Q44 72 70 54Q58 66 44 70Q32 70 24 58Z", "#81d4fa", NS) +
    line("M58 33Q66 50 58 67", "#ffd54f", 4) + line("M68 38Q73 50 68 62", "#ec407a", 4) +
    star(42, 42, 5, "#e0f7fa") + star(50, 55, 4.5, "#e0f7fa") + star(36, 56, 3.5, "#e0f7fa") + star(30, 44, 3, "#e0f7fa") +
    circ(24, 46, 5, WHT, 'stroke-width="2.5"') + circ(23, 46, 2.2, INK, NS) + path("M14 54Q18 57 21 55", "none", 'stroke-width="2.5"') +
    star(14, 14, 6, YEL) + star(86, 12, 5, "#80deea") + star(88, 86, 5, "#ce93d8") + star(12, 84, 4, YEL) +
    circ(8, 30, 2.5, "#b3e5fc") + circ(14, 24, 1.8, "#b3e5fc");

  // 给小熊贴创可贴的小朋友
  I.care = sm(-14, 4, .88, kid({body: "#4db6ac", legs: "#455a64", armR: [63, 48, 84, 56]})) +
    circ(70, 52, 5, "#a1887f") + circ(88, 52, 5, "#a1887f") + ell(79, 82, 12, 11, "#bc8f6b") + circ(79, 61, 12, "#bc8f6b") +
    ell(79, 65, 5, 4, "#ffe0b2", 'stroke-width="2"') + circ(79, 64, 1.8, INK, NS) + eyes(74.5, 83.5, 58) +
    `<g transform="rotate(-25 79 50)">` + rect(70, 47, 18, 7, 2, "#fff3c4", 'stroke-width="2.5"') + `</g>` +
    sm(66, 22, .2, heart(RED, 7)) + sm(10, 6, .16, heart("#f48fb1", 9));

  I.home = rect(68, 18, 12, 20, 0, BRN) + rect(16, 46, 68, 42, 3, "#ffcc80") + path("M8 50L50 12L92 50Z", RED) +
    circ(50, 36, 6, "#b3e5fc", 'stroke-width="2.5"') + rect(42, 62, 16, 26, 2, BRN) + circ(54, 76, 1.8, YEL, NS) +
    win(22, 58, 13, 13) + win(65, 58, 13, 13) + line("M4 90H96", GRN, 4);

  I.love = heart(RED, 4) + line("M30 40Q32 32 39 30", "#ffcdd2", 4) +
    sm(70, 4, .28, heart("#f48fb1", 8)) + sm(4, 8, .22, heart("#f48fb1", 9));

  I.kind = kid({body: "#fff176", legs: "#5c6bc0", armL: [37, 48, 34, 60], armR: [63, 48, 66, 60],
    back: sm(70, 4, .2, heart("#f48fb1", 9)) + sm(8, 8, .16, heart("#f48fb1", 9)),
    front: sm(35, 44, .3, heart(RED, 7))});

  I.forever = tube("M50 50C40 28 10 28 10 50C10 72 40 72 50 50C60 28 90 28 90 50C90 72 60 72 50 50Z", "#ef5350", 8) +
    sm(40, 4, .2, heart(RED, 7)) + star(12, 86, 5, YEL) + star(88, 86, 5, YEL) + star(50, 90, 4, "#80deea");

  // 五句话：只需要爱 / 你还好吗 / 我们被困住了 / 最后一根胡萝卜 / 你最棒
  I.s_love = heart(RED, 4) +
    circ(36, 46, 8, SKIN) + eyes(33, 39, 45) + circ(64, 46, 8, SKIN) + eyes(61, 67, 45) +
    circ(50, 62, 7, SKIN) + eyes(47.5, 52.5, 61) +
    sm(72, 2, .22, heart("#f48fb1", 9)) + sm(6, 4, .2, heart("#f48fb1", 9));

  I.s_ok = ell(80, 20, 16, 13, WHT) + path("M70 30L62 40L76 33Z", WHT) +
    line("M74 16Q74 11 80 11Q86 11 86 16Q86 20 80 22V25", INK, 2.5) + circ(80, 29, 1.4, INK, NS) +
    sm(-6, 10, .88, kid({body: "#66bb6a", legs: "#455a64", arms: "out"}));

  I.s_stuck = kid({body: "#ff8a65", arms: "up", mouth: "open", noLegs: true}) +
    path("M3 62Q12 55 25 62T50 62T75 62T97 62V96H3Z", BRN) + circ(16, 78, 3, "#6d4c41", NS) + circ(80, 84, 4, "#6d4c41", NS) + circ(60, 90, 2.5, "#6d4c41", NS) +
    line("M12 12V26", RED, 4) + circ(12, 33, 2.5, RED, NS) + line("M88 12V26", RED, 4) + circ(88, 33, 2.5, RED, NS);

  I.s_carrot = ell(50, 90, 38, 6, "#eceff1") +
    `<g transform="rotate(-25 50 54)">` +
    path("M50 36Q38 14 34 6Q48 10 50 24Q52 10 66 6Q62 14 50 36Z", GRN) +
    path("M38 36H62Q66 36 64 44L53 86Q50 92 47 86L36 44Q34 36 38 36Z", ORG) +
    line("M40 50H49M51 64H59M44 76H51", "#e65100", 2.5) + `</g>` +
    sm(72, 6, .24, heart(RED, 8));

  I.s_best = path("M30 14H70V38Q70 58 50 60Q30 58 30 38Z", YEL) +
    path("M30 20H18Q16 38 32 42", "none", `stroke="${ORG}" stroke-width="5"`) + path("M70 20H82Q84 38 68 42", "none", `stroke="${ORG}" stroke-width="5"`) +
    rect(46, 60, 8, 14, 0, YEL) + rect(34, 74, 32, 10, 3, "#fbc02d") + star5(50, 35, 11, "#fff59d") +
    star(12, 12, 6, "#ff8a80") + star(88, 14, 6, "#80deea") + star(90, 60, 4, YEL) + star(10, 62, 4, YEL);

  /* ---------- 第四单元：汽车与卡车（都朝右开，地面在 y≈86） ---------- */
  const wheel = (x, y, r) => circ(x, y, r, "#455a64") + circ(x, y, n(r * .42), GRY, 'stroke-width="2"');
  const glass = d => path(d, "#b3e5fc", 'stroke-width="2.5"');
  const road = () => line("M4 87H96", INK, 2.5);
  // 小轿车车身：color 车身色，roof 顶上要加的东西（出租车灯等）
  const sedan = (color, roof) => (roof || "") + path("M26 54L36 36H66L78 54Z", color) + rect(8, 52, 86, 22, 6, color) +
    glass("M32 52L39 40H49V52Z") + glass("M54 52V40H64L72 52Z") + circ(90, 60, 3, YEL, 'stroke-width="2"') + wheel(28, 76, 9) + wheel(74, 76, 9);
  const truckBox = (cargo, cab) => rect(4, 28, 56, 44, 3, cargo) + path("M60 42H78L94 58V72H60Z", cab) + glass("M65 46H76L86 58H65Z") +
    circ(91, 64, 2.6, YEL, 'stroke-width="2"') + wheel(24, 76, 9) + wheel(74, 76, 9);
  const garbageTruck = () => truckBox("#66bb6a", ORG) + rect(5, 40, 8, 32, 2, "#2e7d32") +
    path("M26 44H44L42 62H28Z", WHT, 'stroke-width="2.5"') + rect(24, 40, 22, 5, 2, WHT, 'stroke-width="2.5"') + line("M33 49V58M37 49V58", "#9e9e9e", 2);
  const iceTruck = () => path("M6 72V38Q6 32 12 32H62Q68 32 72 38L92 58V72Z", "#f8bbd0") + rect(12, 42, 30, 16, 2, "#fff59d", 'stroke-width="2.5"') +
    path("M10 42H44V34H10Z", WHT) + path("M10 34H18V42H10ZM26 34H34V42H26Z", "#ec407a", NS) + path("M10 34H44V42H10Z", "none", 'stroke-width="2.5"') +
    glass("M66 42L82 58H66Z") + circ(89, 64, 2.6, YEL, 'stroke-width="2"') + wheel(24, 76, 9) + wheel(72, 76, 9) +
    path("M33 14H45L39 30Z", "#ffcc80") + circ(39, 14, 7, "#f48fb1") + circ(39, 7, 2.4, RED, 'stroke-width="2"');
  const kidSeat = () => kid({body: "#ff8a65", legs: "#5c6bc0", mouth: "smile",
    back: rect(22, 34, 56, 56, 8, "#90a4ae") + rect(32, 62, 36, 26, 4, "#78909c", NS),
    front: tube("M39 44L61 70", "#37474f", 4) + rect(56, 66, 10, 8, 2, YEL, 'stroke-width="2.2"')});

  I.car = road() + sedan(RED);

  I.truck = road() + truckBox(WHT, BLUE) + rect(4, 28, 56, 8, 3, BLUE) + line("M18 50H46M18 58H46", "#90caf9", 3);

  I.race_car = line("M6 28H20M9 36H22M6 44H14", SKY, 3.5) + road() +
    rect(16, 36, 4, 28, 0, "#37474f") + rect(8, 33, 22, 5, 2, "#37474f") +
    path("M8 70Q8 60 18 58L38 54L50 44Q52 42 56 42H64Q68 42 70 46L74 54L90 58Q94 60 94 68V74H8Z", RED) +
    glass("M52 52L56 46H64L68 52Z") + circ(40, 64, 8, WHT, 'stroke-width="2.5"') + line("M40 59V69", INK, 3) +
    line("M12 66H28", WHT, 3) + wheel(28, 74, 11) + wheel(76, 74, 11);

  I.taxi = road() + sedan(YEL, rect(44, 24, 20, 10, 3, WHT) + rect(51, 32, 6, 5, 0, INK, NS)) +
    [14, 22, 30, 38, 46, 54, 62, 70].map((x, i) => rect(x, 60 + (i % 2) * 5, 4, 5, 0, INK, NS)).join("");

  I.tow_truck = road() +
    `<g transform="rotate(14 38 72)">` + rect(2, 56, 34, 14, 4, "#ab47bc") + path("M8 56L14 46H28L34 56Z", "#ab47bc") + glass("M14 55L17 48H22V55Z") +
      wheel(10, 72, 6) + wheel(30, 72, 6) + `</g>` +
    tube("M52 56L30 30", "#78909c", 5) + line("M30 30L22 52", INK, 2.5) + circ(22, 54, 3, GRY, 'stroke-width="2.5"') +
    rect(40, 56, 54, 14, 3, ORG) + path("M64 42H80L94 56V70H64Z", ORG) + glass("M69 46H78L86 56H69Z") +
    circ(91, 62, 2.6, YEL, 'stroke-width="2"') + circ(72, 38, 3.2, YEL, 'stroke-width="2"') + wheel(52, 76, 9) + wheel(80, 76, 9);

  I.garbage_truck = road() + garbageTruck() + circ(78, 22, 2, "#9e9e9e", NS) + circ(90, 28, 2.4, "#9e9e9e", NS);

  I.fire_engine = road() + rect(6, 44, 58, 28, 3, RED) + path("M64 44H80L94 58V72H64Z", "#ef5350") + glass("M69 48H78L87 58H69Z") +
    rect(66, 38, 12, 5, 2, YEL, 'stroke-width="2.2"') + rect(6, 56, 58, 5, 0, WHT, NS) +
    line("M10 38H60M10 31H60", GRY, 3.5) + line("M16 31V38M26 31V38M36 31V38M46 31V38M56 31V38", GRY, 3) +
    circ(91, 64, 2.6, YEL, 'stroke-width="2"') + wheel(22, 76, 9) + wheel(48, 76, 9) + wheel(80, 76, 9);

  I.ice_cream_truck = road() + iceTruck();

  I.electric_car = road() + rect(4, 36, 11, 38, 3, WHT) + rect(7, 40, 5, 8, 1, "#66bb6a", 'stroke-width="2"') +
    tube("M14 54Q22 54 24 62", "#455a64", 3) +
    sm(14, 8, .84, sedan("#26a69a")) +
    path("M52 56L46 68H52L49 76L60 63H54L58 56Z", YEL, 'stroke-width="2.2"');

  I.s_garbage = path("M6 54H28L25 86H9Z", GRY) + rect(4, 47, 26, 8, 2, "#78909c") + circ(12, 44, 5, "#c5e1a5", 'stroke-width="2"') + circ(22, 42, 4, "#ffe082", 'stroke-width="2"') +
    sm(30, 26, .66, road() + garbageTruck());

  I.s_taxi = sm(-4, 22, .62, kid({body: "#66bb6a", legs: "#455a64", arms: "up", mouth: "open"})) + sm(30, 24, .66, road() + sedan(YEL, rect(44, 24, 20, 10, 3, WHT)));

  I.s_icecream = path("M4 52H28L16 86Z", "#ffcc80") + line("M9 58L20 62M13 70L22 72", "#e0a040", 2) +
    circ(16, 42, 12, "#f48fb1") + circ(10, 36, 2, YEL, NS) + circ(22, 40, 2, "#80deea", NS) + circ(15, 47, 2, WHT, NS) + circ(16, 28, 3, RED, 'stroke-width="2"') +
    sm(30, 30, .66, road() + iceTruck());

  I.s_belt = kidSeat() + line("M12 86H88", INK, 2.5);

  /* ---------- 第五单元：图书馆 ---------- */
  const libBuilding = () => path("M8 40L50 14L92 40Z", "#ef9a9a") + rect(42, 26, 16, 10, 1.5, BLUE, 'stroke-width="2"') + line("M50 26V36", WHT, 2) +
    rect(10, 40, 80, 7, 2, "#bcaaa4") + rect(16, 47, 12, 32, 2, WHT) + rect(44, 47, 12, 32, 2, WHT) + rect(72, 47, 12, 32, 2, WHT) +
    rect(8, 79, 84, 10, 2, "#bcaaa4");
  const readKid = () => kid({body: "#66bb6a", legs: "#455a64", armL: [37, 48, 36, 64], armR: [63, 48, 64, 64],
    hair: path("M35 24Q36 10 50 10Q64 10 65 24Q58 17 50 17Q42 17 35 24Z", "#6d4c41"),
    front: path("M50 60Q42 55 33 58V74Q42 71 50 75Z", WHT) + path("M50 60Q58 55 67 58V74Q58 71 50 75Z", "#fff8e1") +
      line("M50 60V75", INK, 2.5) + line("M37 63Q42 62 46 64M37 68Q42 67 46 69", "#90a4ae", 1.8)});

  I.library = libBuilding();

  I.spot = rect(26, 64, 10, 22, 3, RED) + rect(64, 64, 10, 22, 3, RED) + rect(34, 64, 32, 26, 8, "#ffd54f") +
    line("M40 66L40 84M60 66L60 84", RED, 4) +
    ell(24, 44, 9, 17, "#f9a825") + ell(76, 44, 9, 17, "#f9a825") + ell(50, 44, 25, 23, "#ffd54f") +
    circ(40, 30, 4.5, "#f9a825", NS) + circ(60, 33, 3.5, "#f9a825", NS) +
    eyes(41, 59, 40) + ell(50, 50, 6, 4.5, INK, NS) + path("M44 57Q50 66 56 57Z", "#f48fb1", 'stroke-width="2.2"');

  I.books = rect(14, 66, 72, 18, 3, RED) + line("M22 66V84", "#ffcdd2", 3) + rect(78, 70, 5, 10, 0, WHT, NS) +
    rect(22, 48, 60, 18, 3, BLUE) + line("M30 48V66", "#bbdefb", 3) + rect(74, 52, 5, 10, 0, WHT, NS) +
    rect(10, 30, 62, 18, 3, GRN) + line("M18 30V48", "#c8e6c9", 3) + rect(64, 34, 5, 10, 0, WHT, NS) +
    star(82, 20, 6, YEL);

  I.story = path("M50 40Q34 30 12 34V80Q34 76 50 86Z", WHT) + path("M50 40Q66 30 88 34V80Q66 76 50 86Z", "#fff8e1") +
    line("M20 46Q34 44 42 50M20 56Q34 54 42 60M20 66Q34 64 42 70", "#90a4ae", 2) + line("M80 46Q66 44 58 50M80 56Q66 54 58 60M80 66Q66 64 58 70", "#90a4ae", 2) +
    star(50, 16, 8, YEL) + star(22, 20, 5, "#80deea") + star(78, 20, 5, "#f48fb1") + circ(34, 10, 2, YEL, NS) + circ(68, 8, 2, "#80deea", NS);

  I.reading = readKid();

  I.friends = [[-4, "#ef5350", "#5c6bc0"], [22, "#ffb74d", "#455a64"], [48, "#42a5f5", "#7e57c2"]].map(([x, b, l]) => sm(x, 22, .56, kid({body: b, legs: l, arms: "out"}))).join("") +
    sm(37, 4, .26, heart(RED, 7)) + line("M8 82H92", GRN, 3);

  I.favorite = star5(50, 48, 38, YEL) + sm(38, 33, .24, heart(RED, 8)) + circ(14, 14, 2.5, "#80deea", NS) + circ(88, 16, 2.5, "#f48fb1", NS) + circ(88, 86, 2.5, "#80deea", NS) + circ(12, 84, 2.5, "#f48fb1", NS);

  I.mrs_rabbit = ell(38, 22, 7, 15, "#cfd8dc") + ell(62, 22, 7, 15, "#cfd8dc") + ell(38, 24, 3, 10, "#f8bbd0", NS) + ell(62, 24, 3, 10, "#f8bbd0", NS) +
    rect(33, 60, 34, 28, 10, "#f8bbd0") + [[41, 68], [58, 69], [50, 78], [40, 82], [60, 82]].map(([x, y]) => circ(x, y, 2.6, "#ec407a", NS)).join("") +
    circ(50, 46, 17, "#cfd8dc") + eyes(43, 57, 43) + ell(50, 50, 3.4, 2.6, "#f48fb1", 'stroke-width="2"') + line("M50 53Q47 57 44 55M50 53Q53 57 56 55", INK, 2) +
    line("M28 50H38M28 56L37 54M72 50H62M72 56L63 54", "#78909c", 1.8);

  I.come = sm(18, 6, .8, kid({body: "#ffa726", legs: "#5c6bc0", mouth: "open", armL: [37, 48, 33, 64], armR: [63, 48, 80, 30]})) +
    path("M6 58H22V50L34 62L22 74V66H6Z", SKY) + line("M89 22Q94 30 89 38", ORG, 3);

  I.made = `<g transform="rotate(25 22 60)">` + rect(18, 40, 8, 44, 2, BRN) + rect(8, 32, 28, 14, 3, GRY) + `</g>` +
    path("M48 44L67 26L86 44Z", RED) + rect(52, 44, 30, 28, 2, "#ffcc80") + circ(67, 57, 5, INK, NS) + rect(64, 72, 6, 18, 0, BRN) +
    star(86, 14, 5, YEL);

  I.s_favplace = sm(8, 22, .7, libBuilding()) + star5(82, 24, 13, YEL) + sm(76, 58, .24, heart(RED, 8));

  I.s_readstory = sm(-8, 18, .78, readKid()) + ell(76, 30, 18, 14, WHT) + path("M62 38L46 46L68 42Z", WHT) + star(76, 30, 8, YEL) + circ(88, 52, 2.5, "#80deea", NS);

  I.s_borrow = sm(-8, 12, .8, kid({body: "#ab47bc", legs: "#455a64", armL: [37, 48, 33, 64], armR: [63, 48, 80, 50]})) +
    rect(62, 62, 30, 26, 2, "#a1887f") + rect(58, 56, 38, 8, 2, BRN) + rect(52, 38, 16, 22, 2, RED) + line("M57 38V60", "#ffcdd2", 2.5);

  /* ---------- 第六单元：我和我的家人 ---------- */
  const dress = col => path("M36 44H64L74 76Q50 84 26 76Z", col);
  const hairLong = col => path("M34 28Q34 8 50 8Q66 8 66 28V44Q60 44 60 36Q60 22 50 22Q40 22 40 36Q40 44 34 44Z", col);
  const hairShort = col => path("M35 24Q36 10 50 10Q64 10 65 24Q58 17 50 17Q42 17 35 24Z", col);
  const faceAt = (x, y, r) => circ(x, y, r, SKIN, 'stroke-width="2.5"') + circ(n(x - r * .38), n(y - r * .1), 1.6, INK, NS) + circ(n(x + r * .38), n(y - r * .1), 1.6, INK, NS) +
    path(`M${n(x - r * .35)} ${n(y + r * .4)}Q${x} ${n(y + r * .85)} ${n(x + r * .35)} ${n(y + r * .4)}`, "none", 'stroke-width="2"');
  const cloud = () => path("M24 66Q10 66 12 54Q14 44 28 46Q32 32 48 36Q58 26 70 38Q86 36 88 50Q96 56 88 66Z", WHT);
  const flyLines = () => line("M6 50H14M5 60H12M8 70H14", SKY, 3);

  I.me = circ(38, 50, 28, SKIN) +
    path("M12 44Q10 16 38 14Q66 16 64 44Q54 30 38 30Q22 30 12 44Z", "#6d4c41") +
    circ(24, 58, 4.5, "#ffab91", NS) + circ(52, 58, 4.5, "#ffab91", NS) + circ(30, 48, 3, INK, NS) + circ(46, 48, 3, INK, NS) +
    path("M29 61Q38 70 47 61", "none", 'stroke-width="3"') +
    path("M70 52L83 42V48H94V56H83V62Z", SKY) + sm(70, 4, .2, heart(RED, 8));

  I.mommy = kid({body: "#f06292", legs: "#455a64", torso: dress("#f06292"), hair: hairLong("#6d4c41"),
    front: sm(44, 50, .12, heart(WHT, 8))});

  I.daddy = kid({body: BLUE, legs: "#37474f", hair: hairShort("#37474f"), glasses: true,
    front: path("M50 44L46 50L50 63L54 50Z", RED, 'stroke-width="2"') + rect(36, 66, 28, 4, 0, "#37474f", NS)});

  I.brother = kid({body: "#fdd835", legs: "#5c6bc0", hat: dome(RED, "#c62828"), mouth: "open", arms: "out"});

  I.sister = kid({body: "#ba68c8", legs: "#7e57c2", torso: dress("#ba68c8"), arms: "out",
    hair: hairShort("#8d6e63") + circ(31, 25, 6, "#8d6e63") + circ(69, 25, 6, "#8d6e63") + circ(35, 18, 3, RED, 'stroke-width="2"') + circ(65, 18, 3, RED, 'stroke-width="2"')});

  I.clap = kid({body: "#ff8a65", legs: "#5c6bc0", mouth: "open", armL: [37, 48, 46, 57], armR: [63, 48, 54, 57],
    back: line("M30 38L22 32M70 38L78 32M26 52L16 52M74 52L84 52", ORG, 3) + star(18, 14, 4, YEL) + star(82, 14, 4, YEL)});

  I.snap = kid({body: "#7e57c2", legs: "#455a64", armL: [37, 48, 29, 65], armR: [63, 48, 70, 34],
    front: line("M78 28L85 21M80 37L90 35M72 24V15", ORG, 3)});

  I.pat = kid({body: "#26a69a", legs: "#455a64", armL: [37, 48, 31, 21], armR: [63, 48, 54, 60],
    front: line("M18 14L23 18M22 7L25 13M14 24L20 25", ORG, 3)});

  I.stomp = kid({body: "#ef5350", legs: "#455a64", mouth: "open", legL: [44, 69, 44, 89], legR: [56, 69, 74, 76],
    back: line("M32 90L22 86M31 94L21 94M58 94L66 90", ORG, 3) + line("M84 62L90 56M86 72L92 70", ORG, 3)});

  // “I am a ...”：小朋友穿上扮演的服装
  I.s_lion = kid({body: "#ffb74d", legs: "#ef6c00", mouth: "open",
    back: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(k => circ(n(50 + 17 * Math.cos(k * Math.PI / 5)), n(27 + 17 * Math.sin(k * Math.PI / 5)), 5, "#e65100")).join("") +
      line("M64 78Q82 78 82 62", "#e65100", 4) + circ(82, 60, 4.5, "#e65100", 'stroke-width="2"'),
    front: ell(50, 31, 3, 2.2, "#6d4c41", NS)});

  I.s_princess = kid({body: "#4fc3f7", legs: "#455a64", arms: "out", torso: path("M38 44H62L84 80Q50 90 16 80Z", "#4fc3f7") + path("M30 70Q50 78 70 70", "none", 'stroke="#e1f5fe" stroke-width="2.5"'), hair: hairLong("#ffb300"),
    hat: path("M38 14L40 4L45 10L50 3L55 10L60 4L62 14Z", YEL, 'stroke-width="2.5"'),
    front: line("M79 53L86 34", BRN, 3) + star(87, 29, 6, YEL)});

  I.s_robot = kid({body: "#90a4ae", legs: "#546e7a", skin: "#b0bec5",
    torso: rect(34, 43, 32, 28, 3, "#90a4ae") + circ(44, 54, 3, RED, 'stroke-width="2"') + circ(56, 54, 3, GRN, 'stroke-width="2"') + rect(42, 61, 16, 5, 1, YEL, 'stroke-width="2"'),
    hat: line("M50 12V8", INK, 3) + circ(50, 7, 3, RED, 'stroke-width="2"'),
    front: rect(31, 22, 5, 10, 1, GRY, 'stroke-width="2"') + rect(64, 22, 5, 10, 1, GRY, 'stroke-width="2"')});

  I.s_bee = kid({body: "#fdd835", legs: "#455a64", mouth: "open",
    torso: rect(36, 43, 28, 27, 8, "#fdd835") + rect(37, 51, 26, 4, 0, INK, NS) + rect(37, 60, 26, 4, 0, INK, NS),
    back: ell(27, 40, 13, 8, "#e1f5fe") + ell(73, 40, 13, 8, "#e1f5fe"),
    hat: line("M44 13Q42 6 36 6M56 13Q58 6 64 6", INK, 2.5) + circ(36, 6, 2.2, INK, NS) + circ(64, 6, 2.2, INK, NS)});

  I.s_justme = kid({body: "#4db6ac", legs: "#455a64", mouth: "open", armR: [63, 48, 53, 52],
    back: star(16, 14, 6, YEL) + star(84, 18, 5, "#80deea") + sm(66, 50, .2, heart("#f48fb1", 9)) + sm(4, 52, .18, heart("#f48fb1", 9))});

  // “The ... can fly.”：会飞的小动物和玩具
  I.s_beefly = flyLines() + path("M40 46Q30 22 46 24Q54 34 48 46Z", "#e1f5fe") + path("M50 46Q56 24 70 30Q68 42 56 48Z", "#e1f5fe") +
    ell(48, 58, 17, 13, "#fdd835") + line("M42 48Q40 58 42 68", INK, 4) + line("M54 47Q56 58 54 69", INK, 4) +
    circ(72, 54, 9, "#fdd835") + circ(75, 52, 1.8, INK, NS) + path("M66 58Q71 62 76 58", "none", 'stroke-width="2"') +
    path("M32 58L22 56V62Z", INK) + line("M70 46Q70 38 76 36", INK, 2.5);

  I.s_butterflyfly = path("M50 50Q30 14 14 30Q10 48 50 54Z", "#ab47bc") + path("M50 50Q70 14 86 30Q90 48 50 54Z", "#ab47bc") +
    path("M50 54Q22 54 24 76Q40 84 50 60Z", "#f48fb1") + path("M50 54Q78 54 76 76Q60 84 50 60Z", "#f48fb1") +
    circ(28, 34, 4, "#f3e5f5", NS) + circ(72, 34, 4, "#f3e5f5", NS) + circ(34, 68, 3, "#f3e5f5", NS) + circ(66, 68, 3, "#f3e5f5", NS) +
    ell(50, 56, 3.4, 16, INK) + line("M50 42Q46 30 40 26M50 42Q54 30 60 26", INK, 2.5);

  // 白头海雕：展翅正面，翼尖分叉羽毛、白头白尾、黄色钩嘴和利爪
  I.s_eaglefly = path("M42 44Q26 30 6 32L13 38L6 44L15 48L9 56L20 56L16 66L29 62L33 70L42 64Z", "#795548") +
    path("M58 44Q74 30 94 32L87 38L94 44L85 48L91 56L80 56L84 66L71 62L67 70L58 64Z", "#795548") +
    path("M42 47Q28 40 15 42L19 52Q31 52 42 58Z", "#a1887f", NS) + path("M58 47Q72 40 85 42L81 52Q69 52 58 58Z", "#a1887f", NS) +
    path("M42 68L37 92L45 88L50 94L55 88L63 92L58 68Z", "#fafafa") + ell(50, 56, 11, 18, "#6d4c41") +
    path("M44 71L42 80M50 73V82M56 71L58 80", "none", 'stroke="#fdd835" stroke-width="3.5"') +
    circ(50, 34, 11, WHT) + path("M45 36H55Q57 46 52 52Q52 46 48 44Q46 41 45 36Z", YEL, 'stroke-width="2.2"') +
    circ(45.5, 31, 2, INK, NS) + circ(54.5, 31, 2, INK, NS) + line("M41 27L48 30M59 27L52 30", INK, 2.2);

  I.s_batfly = path("M42 50Q28 34 6 40Q14 46 12 56Q20 54 22 62Q30 56 44 64Z", "#7e57c2") + path("M58 50Q72 34 94 40Q86 46 88 56Q80 54 78 62Q70 56 56 64Z", "#7e57c2") +
    path("M43 36L41 24L49 32Z", "#5e35b1") + path("M57 36L59 24L51 32Z", "#5e35b1") + ell(50, 58, 9, 14, "#5e35b1") + circ(50, 42, 8.5, "#5e35b1") +
    circ(46, 41, 2.2, WHT, NS) + circ(54, 41, 2.2, WHT, NS) + path("M46 47L47.5 51L49 47M51 47L52.5 51L54 47", "none", 'stroke="#ffffff" stroke-width="1.6"') +
    star(84, 14, 5, YEL);

  I.s_kitefly = path("M50 6L78 36L50 66L22 36Z", "#ef5350") + path("M50 6L78 36H50Z", "#fdd835", 'stroke-width="2.5"') + path("M50 66L22 36H50Z", "#fdd835", 'stroke-width="2.5"') +
    line("M50 6V66M22 36H78", INK, 2.5) + path("M50 66Q36 74 48 82T50 94", "none", 'stroke-width="2.5"') +
    circ(42, 76, 4, BLUE, 'stroke-width="2.2"') + circ(56, 86, 4, GRN, 'stroke-width="2.2"') + line("M82 60H92M86 70H94", SKY, 3);

  I.s_flies = rect(6, 6, 88, 88, 8, "#b3e5fc") + circ(72, 28, 12, YEL) + line("M72 8V12M92 28H88M86 14L83 17M58 14L61 17", ORG, 3) +
    sm(4, 50, .62, cloud()) + sm(46, 38, .5, cloud()) + line("M16 26Q22 18 28 26Q34 18 40 26", INK, 3) + line("M44 12Q48 7 52 12Q56 7 60 12", INK, 2.5);

  // 词组与家人
  I.s_oldyoung = sm(-10, 10, .86, kid({body: "#8d6e63", legs: "#455a64", hair: hairShort("#cfd8dc"), glasses: true, armR: [63, 48, 71, 65],
    front: line("M71 60V90", BRN, 3.5)})) +
    sm(46, 34, .56, kid({body: "#ffb74d", legs: "#5c6bc0", mouth: "open"}));

  // 家谱树：四位老人是树根，爸爸妈妈在树枝上，孩子在顶上的叶冠里
  const cap = (x, y, r, col) => path(`M${n(x - r)} ${n(y - 1)}Q${n(x - r)} ${n(y - r - 1)} ${x} ${n(y - r - 1)}Q${n(x + r)} ${n(y - r - 1)} ${n(x + r)} ${n(y - 1)}Q${x} ${n(y - r * .5)} ${n(x - r)} ${n(y - 1)}Z`, col, 'stroke-width="2"');
  const person = (x, y, r, hair) => faceAt(x, y, r) + cap(x, y, r, hair);
  const crown = [[28, 29, 14], [72, 29, 14], [50, 22, 16]];
  I.s_famtree = line("M50 69L39 80M50 69L61 80M50 69Q30 70 16 80M50 69Q70 70 84 80", BRN, 4) + line("M8 69H92", GRN, 3) +
    path("M43 40H57L59 69H41Z", BRN) + line("M50 56L30 54M50 56L70 54", BRN, 5) +
    crown.map(([x, y, r]) => circ(x, y, r, "#66bb6a")).join("") + crown.map(([x, y, r]) => circ(x, y, r, "#66bb6a", NS)).join("") +
    [[16, 86, "#cfd8dc"], [39, 86, "#b0bec5"], [61, 86, "#cfd8dc"], [84, 86, "#b0bec5"]].map(([x, y, h]) => person(x, y, 8, h)).join("") +
    person(22, 54, 9, "#6d4c41") + person(78, 54, 9, "#37474f") + person(50, 24, 11, "#ffb300");

  // 单元列表里的“我和我的家人”图标：爸爸、妈妈和中间举手的孩子
  I.icon_unit6 = sm(-10, 12, .66, I.daddy) + sm(44, 12, .66, I.mommy) + sm(37, -1, .26, heart(RED, 8)) +
    sm(20, 36, .6, kid({body: "#fdd835", legs: "#5c6bc0", mouth: "open", arms: "up"}));

  I.s_fourpeople = sm(36, 4, .28, heart(RED, 7)) +
    [[-8, "#42a5f5"], [15, "#f06292"], [39, "#ffb74d"], [62, "#66bb6a"]].map(([x, b]) => sm(x, 26, .46, kid({body: b, legs: "#455a64"}))).join("") +
    [15, 38, 62, 85].map((x, i) => circ(x, 84, 4.5, [BLUE, "#f06292", ORG, GRN][i], 'stroke-width="2.2"')).join("");

  I.s_lovefam = rect(10, 22, 80, 58, 5, BRN) + rect(17, 29, 66, 44, 2, "#e3f2fd", 'stroke-width="2"') +
    faceAt(34, 54, 10) + faceAt(56, 50, 10) + faceAt(72, 60, 7) + sm(36, 0, .3, heart(RED, 7)) + sm(2, 80, .16, heart("#f48fb1", 9)) + sm(80, 80, .16, heart("#f48fb1", 9));

  /* ---------- 第七单元：我们来做音乐 ---------- */
  const note = (x, y, col) => ell(x, y, 5, 3.6, col, 'stroke-width="2"') + line(`M${n(x + 4.2)} ${n(y - .5)}V${n(y - 17)}`, INK, 2.2) +
    path(`M${n(x + 4.2)} ${n(y - 17)}Q${n(x + 11)} ${n(y - 13)} ${n(x + 9)} ${n(y - 7)}`, "none", 'stroke-width="2.2"');
  const maraca = (cx, rot, col, col2) => `<g transform="rotate(${rot} ${cx} 52)">` + rect(cx - 3, 50, 6, 28, 2, "#ffcc80") + circ(cx, 82, 5, "#ffb74d", 'stroke-width="2.5"') +
    ell(cx, 32, 16, 21, col) + line(`M${cx - 13} 25Q${cx} 20 ${cx + 13} 25M${cx - 15} 33Q${cx} 28 ${cx + 15} 33M${cx - 13} 41Q${cx} 36 ${cx + 13} 41`, col2, 3) + `</g>`;
  const drumBody = () => path("M18 46V74Q50 90 82 74V46Z", RED) + ell(50, 46, 32, 11, "#eceff1") +
    path("M22 54L34 76L44 56L56 80L66 56L78 74", "none", 'stroke="#fff" stroke-width="2.5"');

  I.maracas = maraca(36, -14, RED, YEL) + maraca(64, 14, GRN, WHT) + star(50, 24, 5, YEL);

  I.ukulele = rect(45, 8, 10, 46, 1, "#6d4c41") + rect(42, 5, 16, 12, 3, "#5d4037") +
    circ(39, 9, 2.4, GRY, 'stroke-width="1.8"') + circ(39, 14, 2.4, GRY, 'stroke-width="1.8"') + circ(61, 9, 2.4, GRY, 'stroke-width="1.8"') + circ(61, 14, 2.4, GRY, 'stroke-width="1.8"') +
    ell(50, 58, 17, 13, ORG) + ell(50, 76, 22, 15, ORG) + ell(50, 58, 15.5, 11.5, ORG, NS) + ell(50, 76, 20.5, 13.5, ORG, NS) +
    circ(50, 68, 6.5, "#4e342e", NS) + rect(41, 81, 18, 4, 1, "#5d4037", NS) + line("M47 15V82M49 15V82M51 15V82M53 15V82", "#fff8e1", 1.2) +
    note(16, 40, "#ab47bc") + note(78, 30, "#26a69a");

  I.drum = drumBody() + line("M24 10L46 40", BRN, 4) + line("M76 10L54 40", BRN, 4) + circ(47, 41, 3.2, "#ffcc80", 'stroke-width="2"') + circ(53, 41, 3.2, "#ffcc80", 'stroke-width="2"');

  I.xylophone = line("M8 40H92M8 60H92", "#8d6e63", 4) +
    [RED, ORG, YEL, GRN, BLUE, "#7e57c2"].map((c, i) => rect(10 + 14 * i, 22 + 3 * i, 11, 56 - 6 * i, 3, c) +
      circ(15.5 + 14 * i, 28 + 3 * i, 1.8, WHT, NS) + circ(15.5 + 14 * i, 72 - 3 * i, 1.8, WHT, NS)).join("") +
    line("M26 7L38 20M80 7L68 22", BRN, 3.5) + circ(40, 22, 4.5, RED, 'stroke-width="2.2"') + circ(66, 24, 4.5, BLUE, 'stroke-width="2.2"');

  I.trumpet = path("M64 41Q80 39 92 22V70Q80 53 64 51Z", "#fdd835") + line("M92 22V70", "#f9a825", 4) +
    tube("M24 52V64Q24 72 32 72H52Q60 72 60 64V52", "#fdd835", 5) + rect(14, 40, 52, 12, 5, "#fdd835") + rect(6, 43, 9, 6, 2, GRY) +
    [30, 40, 50].map(x => rect(x, 28, 6, 12, 1, GRY, 'stroke-width="2.2"') + circ(x + 3, 26, 3.6, GRY, 'stroke-width="2.2"')).join("") +
    line("M30 45H62", "#fff59d", 2) + note(14, 28, "#ab47bc");

  I.music = ell(30, 70, 12, 9, "#7e57c2") + ell(70, 62, 12, 9, "#26a69a") + line("M41 67V22M81 59V14", INK, 4) +
    path("M41 22L81 14V28L41 36Z", INK) + note(12, 38, RED) + star(88, 48, 5, YEL) + star(52, 86, 4, "#80deea");

  // “I see ... and baby.”：妈妈和宝宝
  const chick = (x, y, r) => circ(x, y, r, "#ffd54f", 'stroke-width="2.2"') + circ(n(x - r * .35), n(y - r * .2), 1.2, INK, NS) +
    path(`M${n(x - r * .95)} ${n(y + r * .1)}L${n(x - r * 1.6)} ${n(y + r * .3)}L${n(x - r * .85)} ${n(y + r * .5)}Z`, ORG, 'stroke-width="1.5"');
  I.s_chicken = rect(4, 78, 92, 14, 4, "#aed581") +
    path("M72 44Q92 22 90 52Q82 50 76 58Z", "#ffe0b2") + line("M44 70V82M58 70V82", ORG, 3.5) + ell(54, 54, 26, 20, "#fff8e1") +
    path("M46 54Q58 44 70 52Q62 66 46 60Z", "#ffe0b2", 'stroke-width="2.2"') + circ(30, 36, 10, "#fff8e1") +
    circ(26, 26, 4, RED, 'stroke-width="2"') + circ(31, 24.5, 4, RED, 'stroke-width="2"') + circ(36, 27, 3.5, RED, 'stroke-width="2"') +
    path("M21 35L11 39L21 43Z", ORG, 'stroke-width="2"') + ell(24, 47, 3, 4, RED, 'stroke-width="2"') + circ(27, 34, 1.8, INK, NS) +
    chick(14, 80, 6.5) + chick(27, 83, 5) + chick(70, 81, 6) + chick(84, 80, 6.5);

  const cowHead = () => ell(17, 40, 11, 6, "#8d6e63", 'transform="rotate(-20 17 40)"') + ell(83, 40, 11, 6, "#8d6e63", 'transform="rotate(20 83 40)"') +
    path("M36 28Q32 14 24 12Q28 24 31 31Z", "#fff8e1") + path("M64 28Q68 14 76 12Q72 24 69 31Z", "#fff8e1") +
    ell(50, 48, 21, 25, WHT) + ell(40, 34, 9, 10, "#8d6e63", NS) + ell(50, 68, 15, 11, "#f8bbd0") +
    circ(41, 46, 2.2, INK, NS) + circ(59, 46, 2.2, INK, NS) + circ(44, 68, 2, "#ad1457", NS) + circ(56, 68, 2, "#ad1457", NS);
  const goatHead = () => path("M39 28Q38 10 24 8Q28 18 33 34Z", "#d7ccc8") + path("M61 28Q62 10 76 8Q72 18 67 34Z", "#d7ccc8") +
    ell(22, 44, 12, 5, "#cfd8dc", 'transform="rotate(20 22 44)"') + ell(78, 44, 12, 5, "#cfd8dc", 'transform="rotate(-20 78 44)"') +
    path("M44 70Q50 92 56 70Z", "#bcaaa4") + path("M34 34Q50 26 66 34L62 66Q50 78 38 66Z", "#eceff1") + ell(50, 66, 8, 5.5, "#f8bbd0") +
    ell(41, 44, 3.6, 3, "#fff176", 'stroke-width="1.5"') + ell(59, 44, 3.6, 3, "#fff176", 'stroke-width="1.5"') +
    ell(41, 44, 1, 2.4, INK, NS) + ell(59, 44, 1, 2.4, INK, NS) + circ(47, 66, 1.4, "#ad1457", NS) + circ(53, 66, 1.4, "#ad1457", NS);
  I.s_cow = sm(0, 8, .72, cowHead()) + sm(54, 50, .42, cowHead()) + sm(62, 10, .25, heart(RED, 8)) + line("M6 90H94", GRN, 3);
  I.s_goat = sm(0, 8, .72, goatHead()) + sm(54, 50, .42, goatHead()) + star(80, 24, 7, YEL) + line("M6 90H94", GRN, 3);

  // “It is made of ...”：用不同材料做的房子
  I.s_wood = rect(68, 14, 10, 24, 1, "#8d6e63") + [42, 51, 60, 69, 78].map(y => rect(14, y, 72, 9, 4.5, "#c8955a", 'stroke-width="2.2"')).join("") +
    path("M6 46L50 12L94 46Z", "#43a047") + rect(42, 56, 16, 31, 2, "#6d4c41") + circ(54, 72, 1.6, YEL, NS) +
    [22, 65].map(x => rect(x, 58, 13, 13, 2, "#fff59d", 'stroke-width="2.2"') + line(`M${x + 6.5} 58V71M${x} 64.5H${x + 13}`, INK, 1.8)).join("");

  I.s_snow = path("M12 82A38 40 0 0 1 88 82Z", "#e3f2fd") + line("M17 70H83M24 58H76M36 48H64", "#90caf9", 2) +
    line("M36 58V70M64 58V70M26 70V82M50 70V82M74 70V82", "#90caf9", 2) +
    path("M34 82V72Q34 62 50 62Q66 62 66 72V82Z", "#e3f2fd") + path("M41 82V74Q41 68 50 68Q59 68 59 74V82Z", "#546e7a") +
    path("M4 82Q28 76 50 82T96 82V90Q50 98 4 90Z", WHT) + star(18, 22, 6, "#80deea") + star(84, 16, 5, "#80deea") + circ(70, 34, 2.4, "#80deea", NS) + circ(30, 40, 2.4, "#80deea", NS);

  const sand = "#f6c768";
  I.s_sand = ell(50, 84, 46, 8, sand) + rect(40, 28, 20, 54, 2, sand) + rect(12, 46, 20, 36, 2, sand) + rect(68, 46, 20, 36, 2, sand) + rect(30, 58, 40, 24, 1, sand) +
    path("M38 30L50 12L62 30Z", "#e6a94b") + path("M10 48L22 32L34 48Z", "#e6a94b") + path("M66 48L78 32L90 48Z", "#e6a94b") +
    line("M50 12V6", INK, 2.2) + path("M50 6L58 9L50 12Z", RED, 'stroke-width="2"') +
    path("M44 82V68Q44 60 50 60Q56 60 56 68V82Z", "#795548") + rect(18, 56, 6, 8, 3, "#795548", NS) + rect(76, 56, 6, 8, 3, "#795548", NS) + rect(47, 38, 6, 8, 3, "#795548", NS) +
    line("M34 66H40M60 66H66", "#e6a94b", 2) +
    path("M5 90Q15 83 25 90T45 90T65 90T85 90T95 90V94H5Z", "#4fc3f7");

  I.s_candy = rect(27, 48, 50, 40, 3, "#a1887f") + path("M17 52L52 14L87 52Z", "#f48fb1") +
    [[52, 28, RED], [43, 38, YEL], [61, 38, BLUE], [34, 45, GRN], [70, 45, ORG], [52, 42, "#fff59d"]].map(([x, y, c]) => circ(x, y, 3.5, c, 'stroke-width="2"')).join("") +
    [23, 33, 43, 53, 63, 73, 81].map(x => circ(x, 52, 4.5, WHT, 'stroke-width="2"')).join("") +
    rect(44, 62, 16, 26, 8, "#ffcc80") + circ(56, 76, 1.8, RED, NS) +
    [32, 66].map(x => rect(x - 2, 62, 11, 11, 2, "#fff59d", 'stroke-width="2.2"')).join("") +
    line("M14 90V72", BRN, 3) + circ(14, 66, 6.5, "#ec407a") + circ(14, 66, 3, "none", 'stroke="#fff" stroke-width="2"') +
    line("M88 90V72", BRN, 3) + circ(88, 66, 6.5, "#42a5f5") + circ(88, 66, 3, "none", 'stroke="#fff" stroke-width="2"') +
    line("M20 90H84", GRN, 3);

  // “play the ...”、“keep a beat”、“Let's make music.”
  I.s_piano = kid({body: "#ec407a", noLegs: true, mouth: "open", armL: [37, 48, 34, 60], armR: [63, 48, 66, 60], hair: hairLong("#6d4c41"),
    front: rect(10, 62, 80, 10, 2, "#5d4037") + rect(10, 72, 80, 18, 2, WHT) +
      [21.4, 32.9, 44.3, 55.7, 67.1, 78.6].map(x => line(`M${x} 80V90`, INK, 1.5) + rect(x - 3, 72, 6, 10, 1, INK, NS)).join("") +
      note(10, 36, "#ab47bc") + note(82, 38, "#26a69a")});

  I.s_drums = kid({body: "#42a5f5", noLegs: true, mouth: "open", armL: [37, 48, 27, 60], armR: [63, 48, 73, 60], hair: hairShort("#37474f"),
    front: sm(22, 44, .56, drumBody()) + line("M27 60L38 67M73 60L62 67", BRN, 3.5) + note(8, 38, "#ab47bc") + note(84, 36, "#26a69a")});

  const conga = (cx, c1, c2) => path(`M${cx - 18} 52H${cx + 18}L${cx + 14} 90H${cx - 14}Z`, c1) +
    path(`M${cx - 16.6} 64H${cx + 16.6}L${cx + 15.8} 72H${cx - 15.8}Z`, c2, NS) + ell(cx, 52, 18, 6, "#fff3e0");
  I.s_beat = [14, 38, 62, 86].map((x, i) => circ(x, 12, i % 2 ? 4.5 : 6.5, [RED, ORG, GRN, BLUE][i], 'stroke-width="2.2"')).join("") +
    conga(28, "#ffb74d", "#ec407a") + conga(72, "#4db6ac", "#fdd835") +
    ell(28, 40, 7, 4.5, SKIN, 'stroke-width="2.2"') + ell(72, 40, 7, 4.5, SKIN, 'stroke-width="2.2"') +
    line("M14 32Q10 40 14 48M42 32Q46 40 42 48M58 32Q54 40 58 48M86 32Q90 40 86 48", ORG, 2.5);

  I.s_makemusic = sm(3, 3, .45, I.maracas) + sm(52, 3, .45, I.trumpet) + sm(3, 52, .45, I.ukulele) + sm(52, 52, .45, I.drum);

  /* ---------- 第八单元：我的心情 ---------- */
  // 表情：盖在 kid 的脸上（放进 hair 参数，画在脸之后、帽子之前）
  const emo = (eyes, mouth, extra) => circ(50, 27, 15, SKIN) + circ(41, 31, 2.4, "#ffab91", NS) + circ(59, 31, 2.4, "#ffab91", NS) + eyes + mouth + (extra || "");
  const dots = y => circ(45, y, 1.8, INK, NS) + circ(55, y, 1.8, INK, NS);
  const arcEyes = path("M42 27Q45 22 48 27", "none", 'stroke-width="2.2"') + path("M52 27Q55 22 58 27", "none", 'stroke-width="2.2"');
  const tear = (x, y) => path(`M${x} ${y}Q${x - 3.5} ${y + 5} ${x} ${y + 7}Q${x + 3.5} ${y + 5} ${x} ${y}Z`, "#4fc3f7", 'stroke-width="1.6"');
  const BIGSMILE = path("M43 31Q50 43 57 31Z", RED, 'stroke-width="2.5"');

  I.happy = kid({body: "#ffca28", legs: "#5c6bc0", arms: "up", hair: emo(arcEyes, BIGSMILE, hairShort("#6d4c41")),
    back: star5(14, 16, 6, "#ff7043") + star5(86, 14, 5, "#80deea") + line("M10 50H18M82 50H90", ORG, 3) + sm(72, 62, .16, heart("#f48fb1", 9)) + sm(12, 62, .16, heart("#f48fb1", 9))});

  I.sad = kid({body: "#78909c", legs: "#455a64", hair: emo(
      line("M41 23L48 20M59 23L52 20", INK, 2.2) + dots(27), path("M44 36Q50 30 56 36", "none", 'stroke-width="2.5"'), tear(43, 32) + tear(58, 33) + hairShort("#6d4c41")),
    back: sm(60, -3, .34, cloud()) + line("M70 27V32M76 28V33M83 27V32", SKY, 3)});

  I.angry = kid({body: RED, legs: "#455a64", armL: [37, 48, 31, 62], armR: [63, 48, 69, 62], hair: emo(
      line("M40 20L48 24M60 20L52 24", INK, 3) + dots(27), rect(44, 32, 12, 5, 2, WHT, 'stroke-width="2"') + line("M50 32V37", INK, 1.6),
      circ(41, 31, 3.5, "#ef5350", NS) + circ(59, 31, 3.5, "#ef5350", NS) + hairShort("#37474f")),
    back: line("M22 30L12 24M20 40L9 40M78 30L88 24M80 40L91 40", RED, 3) + line("M74 8L82 14M82 8L74 14", RED, 3)});

  I.shy = kid({body: "#f48fb1", legs: "#7986cb", noArms: true, hair: emo(
      circ(43, 27, 1.8, INK, NS) + circ(53, 27, 1.8, INK, NS) + line("M39 22Q43 20 47 22", INK, 1.8), "",
      circ(41, 31, 4, "#f06292", NS) + circ(59, 31, 4, "#f06292", NS) + hairLong("#8d6e63")),
    front: limb(37, 48, 43, 37, "#f48fb1") + limb(63, 48, 57, 37, "#f48fb1") + circ(44, 35, 4.5, SKIN, 'stroke-width="2.5"') + circ(56, 35, 4.5, SKIN, 'stroke-width="2.5"') +
      sm(70, 6, .14, heart("#f48fb1", 9)) + sm(16, 14, .12, heart("#f48fb1", 9))});

  I.full = kid({body: "#66bb6a", legs: "#455a64", armL: [38, 50, 39, 63], armR: [62, 50, 61, 63],
    torso: ell(50, 58, 20, 17, "#66bb6a") + path("M44 55Q50 63 56 55", "none", 'stroke="#2e7d32" stroke-width="2"') + circ(50, 62, 1.6, "#2e7d32", NS),
    hair: emo(arcEyes, path("M45 32Q50 37 55 32", "none", 'stroke-width="2.5"'), hairShort("#8d6e63")),
    front: path("M70 82H94Q94 94 82 94Q70 94 70 82Z", WHT, 'stroke-width="2.5"') + line("M74 86H90", GRY, 2) + sm(10, 6, .14, heart("#f48fb1", 9))});

  I.sleepy = kid({body: "#9575cd", legs: "#5c6bc0", noArms: false, armL: [37, 48, 31, 64], armR: [63, 48, 66, 36],
    hair: emo(line("M42 27H48M52 27H58", INK, 2.5), ell(50, 34, 3.5, 4.5, RED, 'stroke-width="2"')),
    hat: path("M33 20Q35 5 52 5Q64 5 67 20Z", "#7986cb") + rect(31, 17, 38, 6, 3, WHT) + circ(69, 8, 4, WHT, 'stroke-width="2.2"'),
    back: path("M26 8A12 12 0 1 0 38 26A9 9 0 0 1 26 8Z", YEL) + line("M74 18H82L74 28H82", "#7e57c2", 3) + line("M84 36H89L84 42H89", "#7e57c2", 2.5)});

  I.silly = kid({body: "#ab47bc", legs: "#fb8c00", armL: [37, 48, 22, 36], armR: [63, 48, 79, 58], legL: [44, 69, 38, 89], legR: [56, 69, 66, 83],
    torso: rect(36, 43, 28, 27, 8, "#ab47bc") + [[43, 52], [57, 52], [50, 62]].map(([x, y]) => circ(x, y, 3, YEL, NS)).join(""),
    back: [[29, 22, RED], [71, 22, GRN], [38, 12, YEL], [62, 12, BLUE], [50, 12, ORG]].map(([x, y, c]) => circ(x, y, 7, c, 'stroke-width="2.2"')).join(""),
    hair: emo(circ(45, 25, 4.4, WHT, 'stroke-width="2"') + circ(46.5, 26, 1.6, INK, NS) + path("M52 26Q55 22 58 26", "none", 'stroke-width="2.2"'),
      path("M43 33Q50 39 57 33", "none", 'stroke-width="2.5"') + path("M47 35V42Q50 46 53 42V35Z", "#f48fb1", 'stroke-width="2"') + circ(50, 29, 3, RED, 'stroke-width="2"')),
    front: star5(86, 20, 6, YEL) + star5(15, 58, 5, "#80deea")});

  I.hungry = kid({body: "#ff8a65", legs: "#455a64", armR: [63, 48, 54, 60], hair: emo(
      dots(24), ell(50, 34, 4, 3.5, RED, 'stroke-width="2"'), path("M54 37Q58 43 54 46Q50 43 54 37Z", "#b3e5fc", 'stroke-width="1.6"') + hairShort("#6d4c41")),
    back: circ(67, 40, 2.6, WHT, 'stroke-width="2"') + circ(72, 34, 3.4, WHT, 'stroke-width="2"') + circ(81, 20, 14, WHT, 'stroke-width="2.5"') +
      circ(81, 23, 7, RED, 'stroke-width="2.2"') + line("M81 16V12", INK, 2.2) + path("M81 13Q86 8 90 12Q86 16 81 13Z", GRN, 'stroke-width="1.8"') +
      line("M26 52Q20 58 26 64M70 70Q76 74 72 80", ORG, 3)});

  // 单元列表里的“我的心情”图标：开心和难过两张小脸
  const roundFace = (x, y, r, col) => circ(x, y, r, col);
  I.icon_unit8 = roundFace(32, 52, 25, "#ffd54f") + path("M20 46Q24 40 28 46M36 46Q40 40 44 46", "none", 'stroke-width="3"') + path("M20 58Q32 74 44 58Z", RED, 'stroke-width="3"') +
    roundFace(72, 40, 21, "#90caf9") + circ(64, 38, 2.4, INK, NS) + circ(80, 38, 2.4, INK, NS) + path("M63 52Q72 44 81 52", "none", 'stroke-width="3"') + tear(62, 42) +
    line("M58 34L66 31M86 34L78 31", INK, 2.5);

  // “happy & sad”、“crying & laughing”、“I am happy today.”
  I.s_happysad = sm(2, 18, .55, I.happy) + sm(44, 18, .55, I.sad);

  I.s_crylaugh = circ(28, 52, 21, SKIN) + path("M20 33Q24 24 28 31Q32 24 36 33", "none", 'stroke-width="2.5"') + line("M18 46H26M32 46H40", INK, 3) +
    path("M20 52Q15 60 21 68Q26 60 20 52Z", "#4fc3f7", 'stroke-width="2"') + path("M38 52Q43 60 37 68Q32 60 38 52Z", "#4fc3f7", 'stroke-width="2"') +
    path("M18 66H38Q38 79 28 79Q18 79 18 66Z", RED, 'stroke-width="2.5"') +
    circ(72, 52, 21, SKIN) + path("M62 48Q66 41 70 48M74 48Q78 41 82 48", "none", 'stroke-width="3"') + circ(62, 58, 3.5, "#ffab91", NS) + circ(82, 58, 3.5, "#ffab91", NS) +
    path("M60 56Q72 76 84 56Z", RED, 'stroke-width="2.5"') + ell(72, 66, 6, 3.5, "#ef9a9a", NS) + star5(88, 16, 5, YEL);

  I.s_amhappy = circ(78, 22, 10, YEL) + line("M78 6V8M92 22H90M89 11L88 12M67 11L68 12M89 33L88 32", ORG, 3) +
    sm(1, 0, .98, kid({body: "#66bb6a", legs: "#455a64", arms: "out", hair: emo(arcEyes, BIGSMILE, hairLong("#6d4c41")), back: line("M10 91H90", GRN, 3) +
      sm(6, 66, .14, heart("#f48fb1", 9)) + sm(80, 66, .14, heart("#f48fb1", 9))}));

  // “I go to school on a ...”
  I.s_bus = road() + rect(6, 26, 88, 46, 7, YEL) + rect(6, 56, 88, 6, 0, ORG, NS) + line("M6 56H94", INK, 2.2) +
    [12, 31, 50].map(x => win(x, 34, 15, 15)).join("") + win(72, 34, 18, 15) +
    [19.5, 38.5].map(x => circ(x, 45, 5, SKIN, 'stroke-width="1.8"') + circ(x - 1.7, 44, .9, INK, NS) + circ(x + 1.7, 44, .9, INK, NS) + path(`M${x - 2} 47Q${x} 49 ${x + 2} 47`, "none", 'stroke-width="1.2"')).join("") +
    rect(66, 34, 4, 36, 1, "#fff59d", 'stroke-width="2"') + circ(92, 62, 2.4, RED, NS) + wheel(26, 73, 9) + wheel(76, 73, 9);

  I.s_bike = circ(24, 70, 16, "none", 'stroke-width="3.5"') + circ(76, 70, 16, "none", 'stroke-width="3.5"') + circ(24, 70, 2.4, INK, NS) + circ(76, 70, 2.4, INK, NS) +
    line("M24 70L40 44M40 44L50 70M24 70H50M40 44L66 46M66 46L50 70M66 46L76 70", RED, 3.5) + line("M33 42H46", INK, 4.5) + line("M66 46L64 36H72", INK, 3.5) +
    limb(48, 28, 40, 44, "#42a5f5") + limb(48, 31, 67, 37, "#42a5f5") + circ(68, 37, 3.6, SKIN, 'stroke-width="2.2"') +
    limb(40, 44, 52, 62, "#5c6bc0") + ell(54, 64, 6, 3, "#6d4c41", 'stroke-width="2"') +
    circ(48, 18, 9.5, SKIN) + circ(51, 17, 1.5, INK, NS) + path("M50 22Q53 24 56 21", "none", 'stroke-width="1.8"') + path("M38 18Q38 8 50 8Q58 8 58 16Q48 13 38 18Z", "#37474f", 'stroke-width="2"');

  I.s_scooter = rect(18, 72, 62, 6, 3, "#26a69a") + wheel(22, 83, 6.5) + wheel(80, 83, 6.5) + line("M80 80L68 24", INK, 4.5) + line("M60 20H78", INK, 4.5) +
    limb(46, 29, 46, 52, "#ef5350") + limb(46, 52, 38, 72, "#455a64") + limb(46, 52, 56, 72, "#455a64") +
    ell(36, 74, 6, 2.8, "#6d4c41", 'stroke-width="2"') + ell(58, 74, 6, 2.8, "#6d4c41", 'stroke-width="2"') +
    limb(46, 33, 65, 26, "#ef5350") + circ(66, 25, 3.6, SKIN, 'stroke-width="2.2"') +
    circ(46, 18, 9.5, SKIN) + circ(49, 17, 1.5, INK, NS) + path("M48 22Q51 24 54 21", "none", 'stroke-width="1.8"') + path("M36 18Q36 8 48 8Q56 8 56 16Q46 13 36 18Z", "#ffb300", 'stroke-width="2"') +
    line("M10 60H20M6 68H16", SKY, 3);

  I.s_train = line("M4 88H96", INK, 2.5) +
    circ(58, 20, 6, "#eceff1", 'stroke-width="2.2"') + circ(66, 12, 5, "#eceff1", 'stroke-width="2.2"') +
    rect(6, 30, 30, 44, 3, RED) + rect(3, 26, 36, 6, 2, "#b71c1c") + win(12, 38, 16, 14) +
    rect(36, 46, 36, 28, 6, "#ef5350") + rect(54, 30, 10, 18, 1, "#455a64") + rect(51, 26, 16, 6, 2, "#455a64") + circ(72, 60, 3.4, YEL, 'stroke-width="2"') +
    path("M72 74L82 82V74Z", "#455a64", 'stroke-width="2"') +
    rect(77, 40, 16, 34, 3, BLUE) + win(80, 46, 10, 11) + rect(75, 36, 20, 5, 2, "#1565c0") + line("M72 70H77", INK, 3) +
    wheel(16, 79, 8) + wheel(36, 79, 7) + wheel(60, 79, 7) + wheel(87, 79, 7);

  // “There are ... in fall.”
  const maple = col => path("M50 6L58 26L74 18L68 40L92 38L74 56L84 72L60 68L50 90L40 68L16 72L26 56L8 38L32 40L26 18L42 26Z", col) +
    line("M50 90V60M50 60L30 44M50 60L70 44", "#6d4c41", 2.5);
  I.s_leaves = sm(2, 4, .62, maple("#e53935")) + sm(48, 36, .54, maple(ORG)) + sm(52, 2, .42, maple("#fdd835")) + sm(6, 58, .36, maple("#a1887f"));

  const pumpkin = () => ell(26, 60, 15, 24, ORG) + ell(54, 60, 15, 24, ORG) + ell(40, 60, 13, 26, "#ffa726") +
    rect(36, 26, 7, 11, 2, "#6d4c41") + path("M43 30Q52 22 58 28Q52 34 43 30Z", GRN, 'stroke-width="2.2"');
  I.s_pumpkins = line("M4 90H96", GRN, 3) + sm(2, 4, .98, pumpkin()) + sm(50, 40, .62, pumpkin()) + path("M12 90Q2 78 10 72Q16 80 18 88Z", GRN, 'stroke-width="2.2"');

  I.s_apples = path("M14 60Q50 -6 86 60", "none", 'stroke-width="4"') +
    circ(33, 44, 14, RED, 'stroke-width="2.5"') + circ(60, 38, 14, RED, 'stroke-width="2.5"') + circ(76, 52, 11.5, YEL, 'stroke-width="2.5"') +
    line("M33 31V26M60 25V20", INK, 2.5) + path("M60 23Q68 14 75 20Q68 27 60 23Z", GRN, 'stroke-width="2"') + line("M26 40Q27 36 31 35", WHT, 2.2) +
    path("M18 58H82L75 90H25Z", "#c8955a") + line("M21 68H79M23 78H77M32 58L34 90M50 58V90M68 58L66 90", "#8d6e63", 2);

  /* ---------- 第九单元：多彩的颜色 ---------- */
  // 颜色词：同一辆小火车涂上不同的颜色
  const toyTrain = (c1, c2) => rect(8, 70, 86, 7, 2, c2) + rect(10, 30, 26, 40, 4, c1) + path("M6 32Q6 16 23 16Q40 16 40 32Z", c2) + rect(15, 36, 16, 18, 6, WHT, 'stroke-width="2.5"') +
    rect(36, 44, 42, 26, 4, c1) + path("M78 44L92 56V70H78Z", c1) + path("M52 44V30H68V44Z", c2) + rect(49, 25, 22, 7, 2, c2) + circ(62, 54, 5, YEL, 'stroke-width="2.2"') +
    [[22, 80, 9], [52, 83, 6], [70, 83, 6]].map(([x, y, r]) => circ(x, y, r, c2) + circ(x, y, r * .4, WHT, 'stroke-width="2"')).join("");
  I.red = toyTrain("#e53935", "#b71c1c");
  I.yellow = toyTrain("#fdd835", "#f9a825");
  I.orange = toyTrain("#fb8c00", "#e65100");
  I.pink = toyTrain("#f48fb1", "#e91e63");
  I.blue = toyTrain("#1e88e5", "#0d47a1");
  I.purple = toyTrain("#8e24aa", "#4a148c");
  I.green = toyTrain("#43a047", "#1b5e20");

  I.colors = path("M50 14C20 12 6 40 14 62C20 80 40 90 52 82C60 76 52 66 62 62C74 58 90 62 92 48C92 28 74 16 50 14Z", "#ffcc80") +
    ell(40, 74, 6, 4.5, WHT, 'stroke-width="2.5"') +
    [[30, 34, RED], [48, 26, YEL], [66, 34, GRN], [24, 54, BLUE], [80, 46, "#8e24aa"], [40, 50, ORG]].map(([x, y, c]) => circ(x, y, 7, c, 'stroke-width="2.5"')).join("");

  // 单元列表里的“多彩的颜色”图标：色轮
  I.icon_unit9 = [RED, ORG, YEL, GRN, BLUE, "#8e24aa"].map((c, k) => {
    const a = (-90 + 60 * k) * Math.PI / 180, b = (-90 + 60 * (k + 1)) * Math.PI / 180;
    return path(`M50 50L${n(50 + 40 * Math.cos(a))} ${n(50 + 40 * Math.sin(a))}A40 40 0 0 1 ${n(50 + 40 * Math.cos(b))} ${n(50 + 40 * Math.sin(b))}Z`, c, 'stroke-width="2.5"');
  }).join("") + circ(50, 50, 9, WHT, 'stroke-width="2.5"');

  // “This is a baker.”、“This is a police officer.”、“This is me. What will I be?”
  I.s_baker = kid({body: WHT, legs: "#455a64", armL: [37, 48, 40, 62], armR: [63, 48, 60, 62],
    hat: path("M35 17Q28 8 37 6Q41 2 50 5Q59 2 63 6Q72 8 65 17Z", WHT) + rect(35, 14, 30, 5, 2, WHT),
    front: rect(26, 62, 48, 5, 1.5, GRY, 'stroke-width="2.2"') +
      [[35, 56], [50, 55], [65, 56]].map(([x, y]) => ell(x, y, 7, 4.5, "#d9a05b", 'stroke-width="2.2"') + line(`M${x - 3} ${y - 1.5}L${x - 1} ${y + 1}M${x + 1} ${y - 1.5}L${x + 3} ${y + 1}`, "#a1662f", 1.5)).join("")});

  I.s_police = kid({body: "#303f9f", legs: "#1a237e",
    hat: path("M34 18Q34 4 50 4Q66 4 66 18Z", "#1a237e") + rect(32, 15, 36, 5, 2, "#1a237e") + circ(50, 11, 3.4, YEL, 'stroke-width="2"'),
    front: rect(36, 64, 28, 4, 0, "#212121", NS) + star(43, 53, 6, YEL) + rect(54, 48, 6, 4, 1, GRY, 'stroke-width="1.6"')});

  I.s_thisme = kid({body: "#26a69a", legs: "#455a64", noArms: true, armL: null, hair: hairLong("#6d4c41"),
    back: circ(78, 20, 13, WHT, 'stroke-width="2.5"') + path("M73 16Q73 10 78 10Q83 10 83 15Q83 19 78 21V24", "none", 'stroke-width="2.5"') + circ(78, 29, 1.6, INK, NS) +
      circ(67, 38, 2.6, WHT, 'stroke-width="2"'),
    front: limb(37, 48, 31, 60, "#26a69a") + circ(31, 60, 4, SKIN, 'stroke-width="2.5"') + limb(63, 48, 58, 38, "#26a69a") + circ(56, 36, 4, SKIN, 'stroke-width="2.5"')});

  // “You can run / slide / kick!”
  I.s_yrun = line("M8 94H92", GRN, 3) + line("M8 36H18M6 48H14M10 60H18", SKY, 3) +
    kid({body: "#ff7043", legs: "#455a64", mouth: "open", legL: [46, 69, 34, 84], legR: [54, 69, 70, 78], armL: [37, 48, 26, 38], armR: [63, 48, 74, 58]});

  I.s_yslide = line("M12 55V92M28 55V92", BRN, 3.5) + line("M12 66H28M12 78H28", BRN, 3) + rect(8, 50, 36, 5, 2, "#8d6e63") +
    tube("M40 50Q64 56 88 86", "#42a5f5", 9) +
    sm(-1.5, 9.5, .55, kid({body: "#ec407a", legs: "#455a64", arms: "up", mouth: "open", legL: [44, 69, 76, 70], legR: [54, 69, 82, 76]}));

  I.s_ykick = line("M8 94H92", GRN, 3) +
    kid({body: "#7e57c2", legs: "#455a64", mouth: "open", legR: [56, 69, 74, 72], armL: [37, 48, 24, 40], armR: [63, 48, 72, 56]}) +
    circ(86, 74, 7, WHT, 'stroke-width="2.5"') + path("M86 70L90 73L88.5 77.5H83.5L82 73Z", INK, NS);

  // 词组：彩虹、黑白、深色、亮色
  const band = (r, c) => path(`M${50 - r} 78A${r} ${r} 0 0 1 ${50 + r} 78`, "none", `stroke="${c}" stroke-width="5.4"`);
  I.s_rainbowc = path("M24.5 78A25.5 25.5 0 0 1 75.5 78", "none", 'stroke="' + INK + '" stroke-width="36.4" stroke-linecap="butt"') +
    [[38, RED], [33, ORG], [28, YEL], [23, GRN], [18, BLUE], [13, "#8e24aa"]].map(([r, c]) => band(r, c)).join("") +
    sm(-2, 62, .4, cloud()) + sm(54, 62, .4, cloud());

  I.s_bw = circ(34, 50, 27, "#212121") + circ(66, 50, 27, WHT) +
    circ(24, 40, 3, "#616161", NS) + circ(76, 60, 3, "#eceff1", NS) + star5(74, 34, 6, "#212121") + star5(26, 66, 6, WHT);

  I.s_dark = rect(10, 10, 80, 80, 10, "#263238") + path("M40 20A15 15 0 0 0 40 50A19 19 0 0 1 40 20Z", YEL) +
    line("M64 19V33M57 26H71", YEL, 3) + line("M77 39V49M72 44H82", YEL, 2.5) + line("M56 40V48M52 44H60", YEL, 2.2) +
    [["#1a237e", 22], ["#4a148c", 41], ["#1b5e20", 60], ["#b71c1c", 79]].map(([c, x]) => circ(x, 74, 8, c, 'stroke="#cfd8dc" stroke-width="2"')).join("");

  I.s_bright = rect(10, 10, 80, 80, 10, "#fffde7") + circ(50, 34, 12, YEL) + line("M50 15V17M50 51V53M31 34H33M67 34H69M37 21L38.5 22.5M63 21L61.5 22.5M37 47L38.5 45.5M63 47L61.5 45.5", ORG, 3.5) +
    [["#ff1744", 22], ["#00e676", 41], ["#2979ff", 60], ["#ff9100", 79]].map(([c, x]) => circ(x, 74, 8, c, 'stroke-width="2.5"')).join("");

  // 故事卡片专用：新 emoji 在旧微信/系统字体里可能缺字，因此单独画同主题的清晰图。
  I.s_seered = circ(50, 58, 27, RED) + line("M50 31V20", INK, 3) + path("M50 23Q62 10 69 21Q60 31 50 23Z", GRN, 'stroke-width="2.5"') +
    circ(40, 49, 5, "#ff8a80", NS);
  I.s_seeyellow = path("M18 64Q28 20 42 22Q58 24 66 58Q45 79 18 64Z", YEL, 'stroke-width="3"') +
    path("M18 64Q10 56 8 46Q19 48 23 55Z", "#7cb342", 'stroke-width="2.5"') + line("M28 55Q43 68 58 58", "#f9a825", 2.5);
  I.s_seeorange = path("M24 23Q43 18 53 23Q70 30 79 45Q64 48 50 43Q38 39 24 23Z", ORG) +
    path("M50 42L22 82Q46 88 58 47Z", ORG) + line("M31 71L47 47M39 78L52 49", "#e65100", 2.5) +
    line("M50 24Q60 12 68 14M50 24Q42 12 34 14M50 24V10", GRN, 3);
  I.s_seepink = circ(50, 64, 28, "#fff176", 'stroke-width="2.5"') +
    [[50, 25], [72, 42], [68, 68], [32, 68], [28, 42]].map(([x, y]) => circ(x, y, 16, "#f48fb1", 'stroke-width="2.5"')).join("") +
    circ(50, 50, 10, YEL, 'stroke-width="2.5"') + line("M50 76V94", GRN, 4);
  I.s_seeblue = rect(8, 12, 84, 76, 8, "#b3e5fc") + path("M18 56Q33 38 58 48Q66 52 72 44Q82 42 90 52Q82 62 72 60Q66 52 58 56Q33 66 18 56Z", BLUE) +
    circ(65, 51, 2, WHT, NS) + line("M18 56L8 48V64Z", BLUE, 2.5) + circ(50, 74, 3, WHT, NS) + circ(62, 82, 2, WHT, NS);
  I.s_seepurple = [44, 62, 56].map((y, i) => circ([38, 50, 62][i], y, 12, "#8e24aa", 'stroke-width="2.5"')).join("") +
    circ(50, 30, 12, "#ab47bc", 'stroke-width="2.5"') + circ(38, 58, 12, "#7b1fa2", 'stroke-width="2.5"') + circ(62, 58, 12, "#7b1fa2", 'stroke-width="2.5"') +
    line("M50 21Q55 10 64 14M50 21Q43 10 35 13", GRN, 3);
  I.s_seegreen = circ(50, 54, 30, GRN) + circ(39, 44, 7, WHT, 'stroke-width="2.5"') + circ(61, 44, 7, WHT, 'stroke-width="2.5"') +
    circ(39, 44, 3, INK, NS) + circ(61, 44, 3, INK, NS) + path("M38 64Q50 76 62 64", "none", 'stroke-width="3"') +
    circ(30, 57, 4, "#a5d6a7", NS) + circ(70, 57, 4, "#a5d6a7", NS);
  I.s_seerainbow = I.s_rainbowc;
  I.s_youcan = sm(2, 10, .42, kid({body: "#42a5f5", legs: "#455a64", arms: "up", mouth: "open"})) +
    sm(54, 10, .42, kid({body: "#f48fb1", legs: "#455a64", arms: "up", mouth: "open"})) + star5(50, 10, 9, YEL);

  const wrap = body => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" role="img">${body}</svg>`;
  const out = {};
  Object.keys(I).forEach(k => { out[k] = wrap(I[k]); });
  return out;
})();

// 同一个词出现在两个单元里（id 不同）时共用一张图
const ART_ALIAS = {firefighter2: "firefighter", family2: "family"};
const artFor = id => ART[ART_ALIAS[id] || id] || null;
(function applyArt(){
  if(typeof LESSONS === "undefined") return;
  LESSONS.forEach(l => {
    l.items.forEach(it => { const svg = artFor(it.id); if(svg) it.emoji = svg; });
    if(ART["icon_" + l.id]) l.icon = ART["icon_" + l.id];
  });
})();
