const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)];
const tabs = [
  ["map", "Map", "商售區地圖"],
  ["tickets", "Ticket", "滿額票根"],
  ["lottery", "Gift", "一番賞"],
];
const goods = [
  [
    "台北限定｜隨機社群貼文風卡片",
    "4a",
    "卡片",
    "台北新繪製插圖，炭治郎、善逸、義勇、胡蝶忍。",
  ],
  [
    "台北限定｜新繪製插圖徽章組",
    "4a",
    "徽章",
    "台北新繪製插圖，炭治郎、善逸、義勇、胡蝶忍。",
  ],
  ["原畫掛布", "2a", "其他", "多款原畫掛軸。"],
  ["壓克力原畫色紙", "1a 2b 7", "色紙", "A4、A6 分區請依現場標示確認。"],
  ["動畫原畫集封面資料夾", "", "其他", "鬼滅シアター 全編劇場上映"],
  [
    "柱稽古篇 KVアナザーカット 半身壓克力板",
    "cash",
    "立牌",
    "胡蝶忍等多款角色・櫃檯抽選",
  ],
  ["角色托特包（大）", "", "其他", "栗花落香奈乎等角色"],
  ["隨機拼接壓克力立牌 A", "", "立牌", "無限城篇第一章"],
  ["隨機拼接壓克力立牌", "", "立牌", "柱稽古篇"],
  ["隨機拍立得風小卡", "8", "卡片", "マチ★アソビ vol.28"],
  ["角色意象徽章 第二彈", "8", "徽章", "無限城篇第一章"],
  ["鬼插圖看板立牌", "", "立牌", "DINING・獪岳等角色"],
  ["連結插圖壓克力對夾", "", "其他", "無限城篇第一章"],
  ["竈門炭治郎｜雙面大型立牌", "cash", "立牌", "椅子系列・來店插圖・櫃檯抽選"],
  ["富岡義勇｜雙面大型立牌", "cash", "立牌", "椅子系列・來店插圖・櫃檯抽選"],
  ["富岡義勇｜全方位收藏徽章", "8", "徽章", "無限城篇第一章・隨機 25 款"],
  [
    "新繪製插圖展示徽章",
    "8",
    "徽章",
    "無限城篇第一章・75 mm・不死川實彌等角色",
  ],
  ["奶油蘇打冰果室｜隨機立牌", "", "立牌", "壓克力立牌"],
  ["富岡義勇｜團扇", "", "其他", "煙火大會 2025 後期"],
  ["不死川實彌｜立體舞台立牌", "", "立牌", "生日祭 2026・壓克力"],
  [
    "AGF2024 一起去純喫茶大型壓克力板",
    "cash",
    "立牌",
    "純喫茶・宇髓天元等多款角色・櫃檯抽選",
  ],
  ["聖誕節 2025｜隨機裝飾吊飾", "", "其他", "聖誕節系列"],
  ...[1, 2, 3].map((n) => [
    "HIROMA 迷你透明卡 Vol. " + n,
    "",
    "卡片",
    "HIROMA 三週年海報復刻系列",
  ]),
  ["兩人組大立牌", "cash", "立牌", "櫃檯抽選・兩人組系列"],
  ["刀匠村背影立牌", "6b", "立牌", "新上架・刀匠村篇"],
];
const drawRule =
  "半身、純喫茶、椅子、兩人組大立牌，四類只能擇一。請向櫃檯人員提出抽選，中籤後才能購買。";
const img = (i) => "assets/" + i + ".webp";
const photo = (i, name) => `<img src="${img(i)}" alt="${name}" loading="lazy">`;
const btn = (i, name, action, css = "outline") =>
  `<button class="${css}" onclick="${action}">${icon(i)}${name}</button>`;
const link = (i, name, url) =>
  `<a class="outline line" target="_blank" rel="noopener" href="${url}">${icon(i)}${name}</a>`;
let category = "全部",
  mode = 0,
  scale = 1,
  zone = "";
const dialog = $("dialog");
function popup(title, html) {
  $("#inside").innerHTML =
    `<div class="head"><h2>${title}</h2><button aria-label="關閉" onclick="dialog.close()">${icon("X")}</button></div><div class="body">${html}</div>`;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}
dialog.onclick = (e) => {
  if (e.target === dialog) dialog.close();
};
function original(k, title) {
  popup(
    title,
    `<img class="full" src="assets/${k}" alt="${title}"><a class="outline line" href="assets/${k}" target="_blank">開啟完整大圖 ${icon("ExternalLink")}</a>`,
  );
}
function render() {
  dialog.close();
  const tab = tabs.find((t) => "#" + t[0] === location.hash) || tabs[0];
  $("nav").innerHTML = tabs
    .map(
      (t) =>
        `<a class="${t === tab ? "active" : ""}" href="#${t[0]}">${icon(t[1])}${t[2]}</a>`,
    )
    .join("");
  $("h1").textContent = tab[2];
  if (tab === tabs[0]) mapPage();
  else if (tab === tabs[1]) tickets();
  else lottery();
  window.scrollTo(0, 0);
}
function mapPage() {
  scale = 1;
  category = "全部";
  zone = "";
  mode = 0;
  $("main").innerHTML = `<div class="layout"><section class="panel floor">

 <div class="head"><h2>場內平面圖</h2><div class="segments">${["全區", "入場動線", "結帳動線"].map((s, i) => btn(["LayoutGrid", "Footprints", "ShoppingCart"][i], s, "draw(" + i + ")", i ? "" : "active")).join("")}</div></div>
 <div class="mapbox"><div class="viewport"></div><div class="controls">${["Minus", "Plus", "Maximize"].map((k, i) => `<button aria-label="${["縮小", "放大", "重設視圖"][i]}" onclick="zoom(${i - 1})">${icon(k)}</button>`).join("")}</div></div>
 <div class="limits"><span>左側盲抽合計 <b>限 10 抽</b>（台北系列除外）</span><span>右半部商品合計 <b>限 3 件</b></span></div>
 <div class="legend">${colors.map(([bg, bd, n]) => `<span style="--bg:${bg};--bd:${bd}">${n}</span>`).join("")}${btn("Download", "下載地圖", "saveMap()", "")}</div>
 </section><aside class="panel catalog"><div class="head"><h2>商品索引</h2><div class="line"><button class="rule-link" onclick="popup('限購規則',$('.limits').outerHTML+'<p class=&quot;alert&quot;>'+drawRule+'</p>')">限購規則</button><span class="muted" id="count" aria-live="polite"></span></div></div>
 <label class="search">${icon("Search")}<input type="search" placeholder="搜尋商品、角色或櫃號" aria-label="搜尋商品、角色或櫃號" oninput="filterGoods()"></label><div class="chips"></div><button class="counter" onclick="showZone('cash')">${photo(40, "柱稽古篇")}${photo(55, "純喫茶")}<span><strong>櫃檯抽選・四選一</strong><br>半身／純喫茶／椅子／兩人組</span>${icon("ChevronRight")}</button><div class="rows" tabindex="0" aria-label="商品清單"></div></aside></div>
 <div class="bottom"><p class="muted">點選區域查看詳情。未確認櫃位依參考圖推估，實際陳列以現場為準。</p><div class="actions">${btn("Image", "平面原圖", "original('map.jpg','平面原圖・@iris_sy_du')")}${btn("Info", "入場須知", "guide()")}</div></div>`;
  draw(0);
  filterGoods();
}
function guide() {
  popup(
    "入場須知",
    `<h3>新光三越 台北信義新天地 A11 6F</h3><p>台北市信義區松壽路 11 號・捷運市政府站 3 號出口。11:00–21:00，依百貨營業時間調整。</p><p>${areas.entry[1]}</p><p>${areas.wait[1]} ${areas.queue[1]}</p><p>${areas.exhibit[1]}</p>${link("ExternalLink", "漫遊社 LINE 預約", "https://line.me/R/ti/p/@255hbvsv")}`,
  );
}
function draw(i) {
  mode = i;
  $$(".segments button").forEach((b, j) =>
    b.classList.toggle("active", i === j),
  );
  $(".viewport").innerHTML = plan(i);
  $(".plan").style.width = $(".plan").style.height = scale * 100 + "%";
  $$(".zone").forEach((g) => {
    g.classList.toggle("selected", g.dataset.zone === zone);
    g.onclick = () => showZone(g.dataset.zone);
    g.onkeydown = (e) => {
      if (["Enter", " "].includes(e.key)) {
        e.preventDefault();
        g.onclick();
      }
    };
  });
  let el = $(".route");
  if (el) el.remove();
  if (i)
    $(".mapbox").insertAdjacentHTML(
      "beforebegin",
      `<div class="route">${icon("Route")} ${i === 1 ? "場外等候 → 入口 → 排隊入場 → 從 1 號起往右選購" : "中央通道 → 排隊結帳 → 櫃台 → 符合滿額再至票根抽選處"}</div>`,
    );
}
function zoom(change) {
  let el = $(".viewport"),
    old = scale;
  scale =
    change === 1
      ? 1
      : Math.max(1, Math.min(4, scale + (change === 0 ? 0.5 : -0.5)));
  let x = (el.scrollLeft + el.clientWidth / 2) / old,
    y = (el.scrollTop + el.clientHeight / 2) / old;
  $(".plan").style.width = $(".plan").style.height = scale * 100 + "%";
  el.scrollTo(x * scale - el.clientWidth / 2, y * scale - el.clientHeight / 2);
}
function row(i) {
  const [name, k] = goods[i];
  return `<button class="row" onclick="product(${i})">${k === "6b" ? '<span class="new-pin">6B<small>新上架</small></span>' : i === 25 ? '<span class="new-pin">雙人<small>四選一</small></span>' : photo(35 + i, name)}<div><strong>${name}</strong><span class="tag ${k ? "" : "unknown"}">${k === "6b" ? "已確認 6B 櫃" : k === "cash" ? "櫃檯抽選・四選一" : k ? "推估 " + k.replaceAll(" ", " / ") + " 櫃" : "櫃位待確認"}</span></div>${icon("ChevronRight")}</button>`;
}
function filterGoods() {
  const q = $("input")
    .value.trim()
    .toLowerCase()
    .replaceAll("冨", "富")
    .replaceAll("臺", "台")
    .replaceAll("檯", "台")
    .replace(/\s/g, "");
  $(".chips").innerHTML = ["全部", "卡片", "徽章", "立牌", "色紙", "其他"]
    .map(
      (k) =>
        `<button class="${category === k ? "active" : ""}" onclick="category='${k}';filterGoods()">${k}</button>`,
    )
    .join("");
  let out = [],
    matches = [];
  goods.forEach((g, i) => {
    if (
      (category === "全部" || g[2] === category) &&
      (
        g.join("") +
        g[1]
          .split(" ")
          .map((k) => areas[k]?.[0] || "")
          .join("")
      )
        .toLowerCase()
        .replaceAll("檯", "台")
        .replace(/\s/g, "")
        .includes(q)
    )
      g[1] === "6b" ? out.unshift(row(i)) : out.push(row(i));
  });
  if (q && category === "全部")
    Object.entries(areas).forEach(([k, [n]]) => {
      if ((k + n).toLowerCase().includes(q))
        matches.push(
          `<button class="row" onclick="showZone('${k}')">${icon("MapPin")}${/^\d/.test(k) ? k + " " : ""}${n}</button>`,
        );
    });
  $("#count").textContent = "共 " + out.length + " 項商品";
  $(".rows").innerHTML =
    matches.join("") + out.join("") ||
    '<p class="note">查無商品，請試試其他關鍵字或分類。</p>';
  $(".rows").scrollTop = 0;
}
function product(i) {
  const [n, k, c, d] = goods[i];
  if (k === "6b")
    return popup(
      n,
      `<p>新上架・已確認在 6B 櫃，位於上排最右側，靠近海報展示牆。</p><p class="alert">右半部商品合計限 3 件。</p>${btn("MapPin", "查看 6B 櫃", "focusZone('6b')", "solid")}`,
    );
  if (k === "cash")
    return popup(
      n,
      (i === 25 ? "" : photo(i + 35, n)) +
        `<p>${d}</p><p class="alert">${drawRule}</p>${btn("MapPin", "查看櫃檯位置", "focusZone('cash')", "solid")}`,
    );
  popup(
    n,
    photo(i + 35, n) +
      `<p>${d}</p><p class="muted">${k ? "依品類推估，點櫃號查看位置。" : "參考圖未標出此商品，請向現場人員確認。"}價格與庫存以現場為準。</p><div class="actions">${
        k
          ? k
              .split(" ")
              .map((a) => btn("MapPin", a + " 櫃", "showZone('" + a + "')"))
              .join("")
          : ""
      }</div>`,
  );
}
function showZone(k) {
  zone = k;
  $$(".zone").forEach((g) =>
    g.classList.toggle("selected", g.dataset.zone === k),
  );
  const [name, d] = areas[k],
    isShelf = /^\d/.test(k);
  let rows = goods
    .map((g, i) => (g[1].split(" ").includes(k) ? row(i) : ""))
    .join("");
  popup(
    (isShelf && !name.startsWith(k) ? k.toUpperCase() + "　" : "") + name,
    `<p>${d}</p>${k === "cash" ? '<h3>立牌購買資格抽選・四選一</h3><p class="alert">' + drawRule + "</p>" + rows : ""}${isShelf ? '<p class="note">' + (k === "6b" ? "已確認上架" : rows ? "可能陳列的商品，依品類推估" : "官網亮點圖未能對應此處商品，請以現場為準。") + "</p>" + rows : ""}<div class="actions">${btn("LocateFixed", "在地圖上查看", "focusZone('" + k + "')", "solid")}${["lotto", "wall"].includes(k) ? '<a class="outline" href="#lottery">一番賞整理</a>' : ["bonus", "exhibit", "cash"].includes(k) ? '<a class="outline" href="#tickets">滿額票根</a>' : isShelf ? "" : btn("Info", "入場須知", "guide()")}</div>`,
  );
}
function focusZone(k) {
  zone = k;
  dialog.close();
  scale = k === "cash" ? 1 : innerWidth < 680 ? 2.2 : 1.5;
  draw(mode);
  let el = $(".viewport"),
    g = $(".selected"),
    r = g.getBoundingClientRect(),
    v = el.getBoundingClientRect();
  el.scrollBy(
    r.left + r.width / 2 - v.left - v.width / 2,
    r.top + r.height / 2 - v.top - v.height / 2,
  );
  el.scrollIntoView({ block: "center" });
}
$$("[data-icon]").forEach((e) => (e.outerHTML = icon(e.dataset.icon)));

const names = [
  "時透無一郎",
  "甘露寺蜜璃",
  "富岡義勇",
  "胡蝶忍",
  "不死川實彌",
  "伊黑小芭內",
  "悲鳴嶼行冥",
  "煉獄杏壽郎 ①",
  "煉獄杏壽郎 ②",
  "宇髓天元",
  "炭治郎・禰豆子",
  "竈門兄妹",
  "善逸・伊之助・炭治郎",
  "蝴蝶姊妹",
  "義勇・錆兔",
];
const xs = [55, 260, 463, 666, 869, 1074, 1277, 1481, 1683, 1885];
function stub(i) {
  return `<span class="stub" style="background-position:${xs[i % 10] / 19.26}% ${(i < 10 ? 130 : 731) / 8.48}%"></span>`;
}
function download(k, n) {
  return `<a download href="guides/${k}.png" class="solid line">${icon("Download")}下載${n}</a>`;
}
function saveMap() {
  let a = document.createElement("a");
  a.href = "guides/map.png";
  a.download = "商售區地圖.png";
  a.click();
}
function tickets() {
  $("main").innerHTML =
    `<section class="panel intro"><div><h2>前期票根・15 款</h2><p>2026.12.11 – 12.31　商售區單筆每滿 <b>NT$500</b> 贈 1 張，最多 2 張。<br>2027.01.01 – 01.24 後期更換圖案。以下為前期參考圖，點選可放大。</p></div></section>
 <section class="tickets">${names.map((n, i) => `<button onclick="popup('${n}',stub(${i}))">${stub(i)}${n}</button>`).join("")}</section>
 <section class="panel summary"><h2>票根怎麼用？</h2>結帳後請依工作人員指示至入口旁的票根抽選櫃台。持票卡可從場內下方的展覽入口入場，餐飲區位於展覽區內。<br>每張可攜帶 1 名 5 歲（含）以下孩童，請備妥孩童身分證明正本。<div class="actions">${btn("MapPin", "查看抽選櫃台", "jump('bonus')")}${btn("DoorOpen", "展覽入口", "jump('exhibit')")}</div></section>`;
}
function jump(k) {
  location.hash = "map";
  window.addEventListener(
    "hashchange",
    () => {
      zone = k;
      focusZone(k);
    },
    { once: true },
  );
}
const cafeAwards = [
  ["A", "壓克力立牌", 2],
  ["B", "迷你雙層立牌", 2],
  ["C", "組合徽章", 2],
  ["D", "收藏卡", 4],
];
const ginzaAwards = [
  "迷你壓克力立牌",
  "壓克力吊飾",
  "閃粉徽章",
  "珍藏照片卡",
  "A4 金屬感透明文件夾",
  "瓶身標籤風格貼紙",
];
function awardList(items, columns) {
  const heading = columns.map((c) => "<strong>" + c + "</strong>").join("");
  return `<div class="comparisons"><div class="compare labels"><span>獎項</span>${heading}</div>${items.map(([mark, title, count, files]) => `<div class="compare"><div><b>${mark}</b><span>${title}</span><small>各 ${count} 款</small></div>${files.map((file, i) => poster("lotto/" + file, columns[i] + "・" + title)).join("")}</div>`).join("")}</div>`;
}
const ginzaFiles = ["acpanel", "charm", "canbadge", "card", "file", "label"];
function poster(n, title) {
  return `<button onclick="original('${n}.webp','${title}')" aria-label="放大${title}"><img src="assets/${n}.webp" alt="${title}"></button>`;
}
function lottery() {
  $("main").innerHTML = `
 <div class="draw-sheet">
 <section class="panel intro"><div><h2>一番賞・抽獎指南</h2><p>在販售櫃台購買，保留明細，當天到場外抽取區抽獎並兌換。</p></div><div class="actions">${btn("MapPin", "查看抽取區", "jump('lotto')")}${download("lottery", "整理圖")}</div></section>
 <div class="draw-grid">
 <section class="panel series cafe">
 <div class="series-head"><span>01　/　CAFE</span><h2>咖啡廳抽獎</h2><p>12 月號　我妻善逸・宇髓天元</p></div>
 <div class="featured"><div class="posters">${poster("lotto/S", "咖啡廳特別賞・圓形海報 A–E")}</div><div><b>特別賞</b><h3>大型圓形海報</h3><p>100 × 100 cm・5 款</p></div></div>
 <div class="minor"><h3>依角色分開抽取</h3><p>善逸與天元各有以下四個獎級。</p>
 ${awardList(
   cafeAwards.map(([mark, title, count]) => [
     mark + " 賞",
     title,
     count,
     [mark + "_zenitsu", mark + "_uzui"],
   ]),
   ["我妻善逸", "宇髓天元"],
 )}</div></section>
 <section class="panel series ginza">
 <div class="series-head"><span>02　/　GINZA</span><h2>銀座收藏抽獎</h2><p>第一彈・第二彈　時透無一郎</p></div>
 <div class="featured"><div class="posters">${["彩色", "漸層", "原畫"].map((n, i) => poster(60 + i, "時透無一郎・" + n + "版")).join("")}</div><div><b>特別賞</b><h3>角色 B2 海報</h3><p>九柱 × 3 版，27 選 1</p><p>彩色・漸層・原畫</p></div></div>
 <div class="minor"><h3>兩彈小賞一覽</h3><p>兩彈各有六種小賞，圖案依彈別不同，限當週發售角色。</p>
 ${awardList(
   ginzaAwards.map((n, i) => [
     "0" + (i + 1),
     n,
     4,
     ["1-" + ginzaFiles[i], "2-" + ginzaFiles[i]],
   ]),
   ["第一彈", "第二彈"],
 )}</div></section></div>
 <p class="refs">獎品圖來源　<a href="https://www.ufotable.co.jp/cafe/special/characters_cafe_ikebukuro/" target="_blank" rel="noopener">ufotable 池袋咖啡廳</a> ・ <a href="https://www.ufotable.co.jp/bar/mocktail_bar_ginza/goods/" target="_blank" rel="noopener">銀座 MOCKTAIL BAR</a> ・ <a href="https://manyougravity.com/events/ufotable-webshop-popup-2026" target="_blank" rel="noopener">漫遊引力</a>。台北場供應及兌換方式以現場為準。</p>
 </div>`;
}
window.onhashchange = render;
render();
