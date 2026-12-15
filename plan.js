const icon = (k, x, y, w = 19) =>
  `<svg class="ico" ${x == null ? 'aria-hidden="true"' : `x="${x - w / 2}" y="${y - w / 2}" width="${w}" height="${w}"`} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[k]}</svg>`;
const colors = [
  ["#f9e3aa", "#bc8a39", "商品櫃"],
  ["#d8eade", "#6b9e83", "排隊區"],
  ["#f3d4cf", "#bf746c", "抽獎區"],
  ["#dce9f1", "#7999ac", "公共設施"],
  ["#eee7d8", "#a89779", "櫃台"],
];
const areas = {
  cash: [
    "結帳櫃台・立牌抽選",
    "從排隊結帳區依指示前往上方或左側櫃台。購買抽獎後請保留明細，限當日兌換。",
  ],
  bonus: [
    "票根抽選櫃台",
    "入口左上方，靠側邊櫃台。單筆商售消費每滿 NT$500 可獲 1 張展覽入場特典票卡，最多 2 張。",
  ],
  pay: ["排隊結帳區", "從入場排隊區上方的通道進入，沿橫向折返線前往結帳櫃台。"],
  wait: [
    "場外等候區",
    "依預約抽選序號排隊，1–65 號靠入口側，66–130 號沿另一側折返。",
  ],
  entry: [
    "商售區入口",
    "請先透過漫遊社官方 LINE 實名預約，每筆限本人 1 位。依工作人員指示由左側進場。",
  ],
  queue: [
    "排隊入場區",
    "場內沿直向通道折返。1 號位於右上方，由 1 號起依序往右進入商品區。",
  ],
  exhibit: [
    "展覽入口",
    "持展覽入場特典票卡進場。每張可帶 1 位 5 歲以下（含）孩童，需出示孩童身分證明正本。餐飲區在展覽區內。",
  ],
  lock: [
    "置物櫃",
    "進入商售區後沿左側牆面往展覽入口方向走，在排隊入場區左側。",
  ],
  lotto: [
    "一番賞抽取區",
    "位在商售區外，手扶梯與廁所之間。請先於販售櫃台購買，當日憑購買明細抽取並兌獎。",
  ],
  wc: ["廁所 WC", "位於場外一番賞抽取區下方。"],
  lift: ["電梯", "場外左上方，參考圖標示只上不下。"],
  stairs: ["手扶梯", "場外一番賞上方，參考圖標示只下不上。"],
  "1a": ["A4 色紙", "下排第一座左側，靠排隊入場區。附近另有九柱出沒地標記。"],
  "1b": ["1b 商品櫃", "下排第一座右側，面向 2a。"],
  "1c": ["1c 端架", "下排第一座朝中央通道的短邊。"],
  "2a": ["原畫掛軸", "下排中間左側，面向 1b。官網以原畫掛布列出相關商品。"],
  "2b": ["A6 色紙", "下排中間右側，面向 3a。"],
  "3a": ["百景袋袋", "下排最右座左側，面向 2b。"],
  "3b": ["3b 商品櫃", "下排最右座靠外牆一側。"],
  "4a": [
    "台北限定",
    "上排第一座左側，靠排隊結帳區。找台北新繪製插圖商品可先看這裡。",
  ],
  "4b": ["4b 商品櫃", "上排第一座右側，面向 5a。"],
  "5a": ["萬聖節", "上排中間左側，面向 4b。"],
  "5b": ["5b 商品櫃", "上排中間右側，面向 6a。"],
  "6a": ["6a 商品櫃", "上排最右座左側，面向 5b。"],
  "6b": ["刀匠村背影立牌", "上排最右座靠外牆一側。右半部商品合計限 3 件。"],
  7: [
    "A4・A6 色紙",
    "下方靠牆，左側為 A4、右側為 A6。附近另有九柱出沒地標記。",
  ],
  8: ["盲抽小卡・徽章・應援肩帶", "上方靠牆，左側小卡及徽章，右側應援肩帶。"],
  wall: ["圓形海報展示", "最右側牆面展示大型圓形海報，非商品販售櫃。"],
};
function plan(mode = 0) {
  const rect = (x, y, w, h, c, r = 6) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${colors[c][0]}" stroke="${colors[c][1]}" stroke-width="1.4"/>`;
  const t = (x, y, s, n = 15, f = "#333935") =>
    `<text x="${x}" y="${y}" font-size="${n}" fill="${f}" text-anchor="middle" dominant-baseline="central">${s}</text>`;
  const vert = (x, y, s) =>
    s
      .match(/A[46]|./g)
      .map((a, i) => t(x, y + 18 * i, a))
      .join("");
  const z = (k, s) =>
    `<g class="zone" data-zone="${k}" role="button" tabindex="0" aria-label="${k.match(/^\d/) ? k + " " : ""}${areas[k][0]}"><title>${areas[k][0]}</title>${s}</g>`;
  const pin = (x, y, k) =>
    `<circle cx="${x}" cy="${y}" r="16" fill="#fffdf4" stroke="#ac792c" stroke-width="1.4"/>${t(x, y, k, 16, "#734813")}`;
  const path = (d, c = "#529276", arrow = true) =>
    `<path d="${d}" stroke="${c}" stroke-width="2.7" stroke-dasharray="7 5" fill="none" stroke-linejoin="round" ${arrow ? 'marker-end="url(#' + (c === "#529276" ? "green" : "blue") + ')"' : ""}/>`;
  let s = `<svg class="plan" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 604" color="#34413d" font-family="PingFang TC,sans-serif" font-weight="600"><defs>${["green", "blue"].map((k, i) => `<marker id="${k}" orient="auto" markerWidth="6" markerHeight="6" refX="5" refY="3"><path fill="${i ? "#35779c" : "#529276"}" d="M0 0L6 3L0 6Z"/></marker>`).join("")}<pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" fill="#eae7dc"/><path d="M0 0V7" stroke="#c9c5b8" stroke-width="2"/></pattern></defs><rect width="880" height="604" fill="#fcfaf2"/><path d="M158 157H184V23H857V557H184V239H158" fill="#fffef9" stroke="#666453" stroke-width="3.5" stroke-linejoin="round"/><path d="M158 157Q158 197 184 197Q158 197 158 239" stroke="#9d9789" stroke-dasharray="4 4" fill="none"/>`;
  s += z(
    "cash",
    [0, 1, 2, 3, 4]
      .map(
        (i) =>
          rect(201 + i * 65, 32, 58, 30, 4, 3) +
          t(230 + i * 65, 47, "櫃台", 13),
      )
      .join("") +
      rect(193, 72, 30, 55, 4, 3) +
      vert(208, 90, "櫃台") +
      t(333, 74, "立牌抽選四選一・請洽櫃檯", 13, "#a63825"),
  );
  s += z(
    "bonus",
    rect(92, 75, 85, 52, 2) +
      icon("Ticket", 134, 90) +
      t(134, 112, "票根抽選", 14) +
      '<path d="M177 115H191V132" stroke="#bf746c" fill="none"/>' +
      rect(191, 132, 32, 36, 2) +
      icon("Ticket", 207, 150),
  );
  s += z("entry", t(210, 195, "入口", 16) + icon("ArrowRight", 210, 216));
  s += z(
    "lift",
    rect(16, 74, 68, 64, 3) +
      icon("ArrowUpFromLine", 50, 88, 16) +
      t(50, 106, "電梯", 14) +
      t(50, 124, "只上不下", 12, "#9e3d30"),
  );
  s += z(
    "stairs",
    rect(16, 153, 95, 77, 3) +
      icon("ArrowDownToLine", 63, 171) +
      t(63, 192, "手扶梯") +
      t(63, 213, "只下不上", 12, "#9e3d30"),
  );
  s += z(
    "lotto",
    rect(16, 253, 70, 241, 2) +
      icon("Gift", 51, 301, 24) +
      vert(51, 335, "一番賞抽取區"),
  );
  s += z("wc", rect(16, 511, 70, 43, 3) + t(51, 533, "廁所 WC", 14));
  s += z(
    "lock",
    rect(194, 339, 40, 178, 4) +
      icon("LockKeyhole", 214, 387) +
      vert(214, 416, "置物櫃"),
  );
  s += z(
    "exhibit",
    rect(256, 519, 254, 36, 3, 3) +
      icon("DoorOpen", 340, 537) +
      t(394, 537, "展覽入口"),
  );
  s += z(
    "wait",
    rect(103, 253, 67, 301, 1) +
      t(137, 273, "等候區") +
      t(121, 298, "130", 12) +
      t(154, 298, "1", 12) +
      path("M120 315V494H153V313") +
      t(120, 515, "66", 12) +
      t(153, 515, "65", 12),
  );
  s += z(
    "pay",
    rect(247, 86, 268, 171, 1, 10) +
      path("M269 270V239H493V208H269V176H493V143H269V109H493V66") +
      `<path stroke="#93b7a0" stroke-width="3" d="M247 224H469M291 192H515M247 159H469M291 126H515"/><rect x="309" y="153" width="144" height="38" rx="19" fill="#f4fbf4" stroke="#96b9a1"/>` +
      icon("CreditCard", 335, 172) +
      t(394, 172, "排隊結帳區", 16, "#285f4e"),
  );
  s += z(
    "queue",
    rect(270, 320, 241, 173, 1, 10) +
      path("M289 467V341H339V471H389V341H439V471H489V350") +
      `<path stroke="#93b7a0" stroke-width="3" d="M314 493V362M364 320V452M414 493V362M464 320V452"/><rect x="319" y="389" width="144" height="38" rx="19" fill="#f4fbf4" stroke="#96b9a1"/>` +
      icon("Users", 344, 408) +
      t(404, 408, "排隊入場區", 16, "#285f4e") +
      t(291, 481, "130", 12) +
      t(489, 336, "1", 13),
  );
  s +=
    path("M489 319V292H832", "#35779c") +
    t(378, 292, "依序號進入商售區", 14, "#35779c");
  for (let i = 1; i <= 6; i++) {
    let x = 538 + ((i - 1) % 3) * 106,
      y = i > 3 ? 93 : 320;
    s +=
      i === 1
        ? z("1c", rect(x, y, 88, 36, 0, 4) + t(x + 44, y + 18, "1c"))
        : `<rect x="${x}" y="${y}" width="88" height="33" rx="4" fill="url(#hatch)" stroke="#c7c1b1"/>`;
    for (let a of ["a", "b"]) {
      let k = i + a,
        l = x + (a === "a" ? 0 : 45),
        label =
          k === "6b"
            ? "背影立牌"
            : areas[k][0].includes("商品櫃")
              ? ""
              : areas[k][0];
      s += z(
        k,
        rect(l, y + 37, 43, 136, 0, 4) +
          pin(l + 21.5, y + (label ? 61 : 105), k === "6b" ? "6B" : k) +
          (k === "6b"
            ? vert(l + 31, y + 89, "刀匠村") + vert(l + 13, y + 89, "背影立牌")
            : label
              ? vert(l + 22, y + 89, label.replace(" ", ""))
              : ""),
      );
    }
  }
  s += z(
    "8",
    rect(538, 32, 300, 42, 0) +
      pin(563, 53, 8) +
      t(701, 53, "盲抽小卡・徽章・應援肩帶"),
  );
  s += z(
    "7",
    rect(538, 514, 300, 41, 0) +
      pin(563, 534, 7) +
      t(700, 534, "A4 色紙　　　 A6 色紙"),
  );
  s += z(
    "wall",
    `<path stroke="#bca171" stroke-width="5" d="M847 101V258M847 330V490"/>` +
      t(866, 292, "海報展示", 13).replace(
        "<text",
        '<text transform="rotate(90 866 292)"',
      ),
  );
  if (mode === 1)
    s += `<path d="M152 264V225H241V293H289V318" fill="none" stroke="#35779c" stroke-width="4" stroke-dasharray="7 4" marker-end="url(#blue)"/>`;
  if (mode === 2) s += path("M811 274H269V257") + path("M199 48H183V145H190");
  return s + "</svg>";
}
