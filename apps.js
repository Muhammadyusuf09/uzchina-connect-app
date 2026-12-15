// =====================================================================
// "Xitoyda kerakli ilovalar va foydali ma'lumotlar" bo'limi.
// Yangi ilova qo'shish uchun APPS ro'yxatiga yana bitta qator qo'shing.
// =====================================================================

const GUIDE_T = {
  uz: {
    card: ["Kerakli ilovalar", "VPN, tarjimon, to‘lov, taksi..."],
    title: "📲 Xitoyda kerakli ilovalar",
    sub: "Xitoyga borishdan oldin o‘rnatib oling: u yerda App Store / Google Play’dan ba’zi ilovalarni yuklab bo‘lmaydi.",
    all: "Hammasi",
    tipsTitle: "💡 Foydali ma’lumotlar",
    must: "Eng zarur",
  },
  ru: {
    card: ["Нужные приложения", "VPN, переводчик, оплата, такси..."],
    title: "📲 Нужные приложения в Китае",
    sub: "Установите до поездки: в Китае некоторые приложения из App Store / Google Play недоступны.",
    all: "Все",
    tipsTitle: "💡 Полезная информация",
    must: "Самое нужное",
  },
  en: {
    card: ["Useful apps", "VPN, translator, payments, taxi..."],
    title: "📲 Must-have apps in China",
    sub: "Install before your trip: some apps cannot be downloaded from app stores in China.",
    all: "All",
    tipsTitle: "💡 Useful tips",
    must: "Essential",
  },
  zh: {
    card: ["必备应用", "VPN、翻译、支付、打车..."],
    title: "📲 在中国必备的应用",
    sub: "请在出发前安装：在中国部分应用商店应用无法下载。",
    all: "全部",
    tipsTitle: "💡 实用信息",
    must: "最必需",
  },
};

const GUIDE_CATS = {
  vpn:       { ico: "🔐", uz: "VPN",          ru: "VPN", en: "VPN",          zh: "VPN" },
  translate: { ico: "🗣", uz: "Tarjimon",     ru: "Переводчик", en: "Translator",   zh: "翻译" },
  pay:       { ico: "💳", uz: "To‘lov",       ru: "Оплата", en: "Payments",       zh: "支付" },
  chat:      { ico: "💬", uz: "Aloqa",        ru: "Связь", en: "Messaging",        zh: "通讯" },
  taxi:      { ico: "🚕", uz: "Taksi",        ru: "Такси", en: "Taxi",        zh: "打车" },
  map:       { ico: "🗺", uz: "Xarita",       ru: "Карты", en: "Maps",        zh: "地图" },
  shop:      { ico: "🛒", uz: "Xarid",        ru: "Покупки", en: "Shopping",      zh: "购物" },
  food:      { ico: "🍜", uz: "Ovqat",        ru: "Еда", en: "Food",          zh: "外卖" },
  travel:    { ico: "🚄", uz: "Poyezd, mehmonxona", ru: "Поезда, отели", en: "Trains, hotels", zh: "火车、酒店" },
};

// Ilovalar ro'yxati apps.json faylidan yuklanadi (Admin sahifasidan tahrirlanadi).
let APPS = [];
let appsState = "loading";

async function loadApps() {
  try {
    const r = await fetch("apps.json?" + Date.now());
    APPS = await r.json();
    appsState = "ok";
  } catch (e) {
    appsState = "error";
  }
  renderGuide();
  renderAdmin();
}

function openLink(url) {
  if (tg && tg.openLink) tg.openLink(url);
  else window.open(url, "_blank", "noopener");
}

const TIPS = {
  uz: [
    "🔐 VPN va ilovalarni Xitoyga kelishdan <b>oldin</b> o‘rnating.",
    "💳 Naqd pul kam ishlatiladi — Alipay yoki WeChat Pay’ni oldindan sozlang.",
    "📶 Roaming yoki eSIM oling: chet el SIM kartasida Telegram va Google VPN’siz ishlashi mumkin.",
    "🆘 Favqulodda raqamlar: politsiya — <b>110</b>, tez yordam — <b>120</b>, o‘t o‘chirish — <b>119</b>.",
    "🔌 Elektr: 220V. Rozetkalar A va I turida — adapter oling.",
    "🛂 Pasport va viza nusxasini telefonda saqlang.",
    "⚠️ VPN bo‘yicha qoidalar o‘zgarib turadi — Xitoy qonunlariga rioya qiling.",
  ],
  ru: [
    "🔐 Установите VPN и приложения <b>до</b> приезда в Китай.",
    "💳 Наличные используются редко — заранее настройте Alipay или WeChat Pay.",
    "📶 Возьмите роуминг или eSIM: с иностранной SIM Telegram и Google могут работать без VPN.",
    "🆘 Экстренные номера: полиция — <b>110</b>, скорая — <b>120</b>, пожарные — <b>119</b>.",
    "🔌 Электричество: 220В. Розетки типов A и I — возьмите адаптер.",
    "🛂 Храните копию паспорта и визы в телефоне.",
    "⚠️ Правила по VPN меняются — соблюдайте законы Китая.",
  ],
  en: [
    "🔐 Install a VPN and apps <b>before arriving</b> in China.",
    "💳 Cash is rarely used — set up Alipay or WeChat Pay in advance.",
    "📶 Use roaming or an eSIM: with a foreign SIM, Telegram and Google may work without a VPN.",
    "🆘 Emergency numbers: police <b>110</b>, ambulance <b>120</b>, fire <b>119</b>.",
    "🔌 Power: 220V. Sockets are type A and I — bring an adapter.",
    "🛂 Keep copies of your passport and visa on your phone.",
    "⚠️ VPN rules change — follow Chinese law.",
  ],
  zh: [
    "🔐 请在<b>来华之前</b>安装 VPN 和应用。",
    "💳 现金使用较少，请提前设置支付宝或微信支付。",
    "📶 可使用漫游或 eSIM。",
    "🆘 紧急电话：报警 <b>110</b>，急救 <b>120</b>，火警 <b>119</b>。",
    "🔌 电压 220V，插座为 A 型和 I 型。",
    "🛂 请在手机中保存护照和签证复印件。",
    "⚠️ 请遵守中国法律法规。",
  ],
};

let guideCat = "all";

function renderGuide() {
  const g = GUIDE_T[lang] || GUIDE_T.uz;
  $("g-back").textContent = T[lang].back;
  $("g-title").textContent = g.title;
  $("g-sub").textContent = g.sub;
  $("g-tips-title").textContent = g.tipsTitle;
  $("g-admin").style.display = IS_ADMIN ? "block" : "none";

  // kategoriya tugmalari
  const chips = $("g-chips");
  chips.innerHTML = "";
  const mk = (key, label) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = label;
    b.className = guideCat === key ? "on" : "";
    b.onclick = () => { guideCat = key; renderGuide(); };
    chips.appendChild(b);
  };
  mk("all", g.all);
  Object.entries(GUIDE_CATS).forEach(([k, c]) => mk(k, `${c.ico} ${c[lang] || c.uz}`));

  // ilovalar ro'yxati
  const list = $("g-list");
  list.innerHTML = "";
  APPS.filter((a) => guideCat === "all" || a.cat === guideCat).forEach((a) => {
    const el = document.createElement("div");
    el.className = "app";
    el.innerHTML = `<div class="app-ico"></div><div class="app-body">
      <div class="app-name"><span class="n"></span><span class="z"></span><span class="must"></span></div>
      <div class="app-desc"></div></div>`;
    el.querySelector(".app-ico").textContent = GUIDE_CATS[a.cat].ico;
    el.querySelector(".n").textContent = a.name;
    el.querySelector(".z").textContent = a.zh_name ? ` ${a.zh_name}` : "";
    el.querySelector(".must").textContent = a.must ? g.must : "";
    if (!a.must) el.querySelector(".must").remove();
    el.querySelector(".app-desc").textContent = a[lang] || (lang === "en" ? a.ru : "") || a.uz;
    if (a.ios || a.android) {
      const dl = document.createElement("div");
      dl.className = "dl";
      [["ios", "🍎 iOS"], ["android", "🤖 Android"]].forEach(([k, label]) => {
        if (!a[k]) return;
        const b = document.createElement("button");
        b.type = "button";
        b.className = "dl-" + k;
        b.textContent = label;
        b.onclick = () => openLink(a[k]);
        dl.appendChild(b);
      });
      el.querySelector(".app-body").appendChild(dl);
    }
    list.appendChild(el);
  });

  // foydali ma'lumotlar (matn bizniki, shuning uchun <b> ishlatsa bo'ladi)
  $("g-tips").innerHTML = (TIPS[lang] || TIPS.uz).map((t) => `<li>${t}</li>`).join("");
}

function openGuide() {
  renderGuide();
  show("guide");
}


// =====================================================================
// ADMIN: ilovalarni qo'shish / tahrirlash / o'chirish.
// Tugma faqat bot "admin=1" bilan ochganda ko'rinadi. Haqiqiy tekshiruv
// botda: o'zgarishni faqat ADMIN_ID egasidan qabul qiladi.
// =====================================================================

const IS_ADMIN = new URLSearchParams(location.search).get("admin") === "1";
let editingId = null;

function renderAdmin() {
  const sel = $("a-cat");
  if (!sel.options.length) {
    Object.entries(GUIDE_CATS).forEach(([k, c]) => {
      const o = document.createElement("option");
      o.value = k;
      o.textContent = `${c.ico} ${c.uz}`;
      sel.appendChild(o);
    });
  }
  const list = $("a-list");
  list.innerHTML = "";
  APPS.forEach((a) => {
    const row = document.createElement("div");
    row.className = "a-row";
    row.innerHTML = `<div class="a-info"><div class="app-name"></div><div class="app-desc"></div></div>
      <button type="button" class="a-edit">✏️</button><button type="button" class="a-del">🗑</button>`;
    row.querySelector(".app-name").textContent = `${GUIDE_CATS[a.cat]?.ico || ""} ${a.name}`;
    row.querySelector(".app-desc").textContent =
      `${a.ios ? "🍎" : "—"} iOS   ${a.android ? "🤖" : "—"} Android`;
    row.querySelector(".a-edit").onclick = () => openAdminForm(a);
    row.querySelector(".a-del").onclick = () => deleteApp(a);
    list.appendChild(row);
  });
}

function openAdmin() {
  renderAdmin();
  $("a-form-wrap").style.display = "none";
  show("admin");
}

function openAdminForm(a) {
  editingId = a ? a.id : null;
  $("a-form-title").textContent = a ? `✏️ ${a.name}` : "➕ Yangi ilova";
  $("a-cat").value = a ? a.cat : "vpn";
  $("a-name").value = a ? a.name : "";
  $("a-zh-name").value = a ? a.zh_name || "" : "";
  $("a-must").checked = a ? !!a.must : false;
  $("a-uz").value = a ? a.uz || "" : "";
  $("a-ru").value = a ? a.ru || "" : "";
  $("a-zh").value = a ? a.zh || "" : "";
  $("a-ios").value = a ? a.ios || "" : "";
  $("a-android").value = a ? a.android || "" : "";
  $("a-form-wrap").style.display = "block";
  $("a-form-wrap").scrollIntoView({ behavior: "smooth" });
}

function sendAdmin(payload) {
  const json = JSON.stringify(payload);
  if (json.length > 4000) {
    alert("Matn juda uzun. Tavsiflarni qisqartiring.");
    return;
  }
  if (IN_TG) {
    tg.sendData(json); // botga yuboradi, bot saqlab GitHub'ga joylaydi
  } else {
    console.log("Telegram tashqarisida — admin so'rovi:", payload);
    alert("Bu faqat Telegram ichida ishlaydi.");
  }
}

function deleteApp(a) {
  const go = () => sendAdmin({ type: "apps_admin", op: "delete", id: a.id });
  const q = `"${a.name}" o‘chirilsinmi?`;
  if (tg && tg.showConfirm) tg.showConfirm(q, (ok) => ok && go());
  else if (confirm(q)) go();
}

function validUrl(u) {
  return !u || /^https:\/\/\S+$/.test(u);
}

function submitAdminForm(e) {
  e.preventDefault();
  const app = {
    id: editingId,
    cat: $("a-cat").value,
    name: $("a-name").value.trim(),
    zh_name: $("a-zh-name").value.trim(),
    must: $("a-must").checked,
    uz: $("a-uz").value.trim(),
    ru: $("a-ru").value.trim(),
    zh: $("a-zh").value.trim(),
    ios: $("a-ios").value.trim(),
    android: $("a-android").value.trim(),
  };
  if (!validUrl(app.ios) || !validUrl(app.android)) {
    alert("Havola https:// bilan boshlanishi kerak.");
    return;
  }
  sendAdmin({ type: "apps_admin", op: "save", app });
}
