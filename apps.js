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
  vpn:       { ico: "🔐", uz: "VPN",          ru: "VPN",          zh: "VPN" },
  translate: { ico: "🗣", uz: "Tarjimon",     ru: "Переводчик",   zh: "翻译" },
  pay:       { ico: "💳", uz: "To‘lov",       ru: "Оплата",       zh: "支付" },
  chat:      { ico: "💬", uz: "Aloqa",        ru: "Связь",        zh: "通讯" },
  taxi:      { ico: "🚕", uz: "Taksi",        ru: "Такси",        zh: "打车" },
  map:       { ico: "🗺", uz: "Xarita",       ru: "Карты",        zh: "地图" },
  shop:      { ico: "🛒", uz: "Xarid",        ru: "Покупки",      zh: "购物" },
  food:      { ico: "🍜", uz: "Ovqat",        ru: "Еда",          zh: "外卖" },
  travel:    { ico: "🚄", uz: "Poyezd, mehmonxona", ru: "Поезда, отели", zh: "火车、酒店" },
};

// must: true — "Eng zarur" belgisi chiqadi
const APPS = [
  // ---- VPN
  { cat: "vpn", name: "Astrill VPN", must: true,
    uz: "Xitoyda eng ko‘p ishlatiladigan pullik VPN. Telegram, Instagram, Google uchun.",
    ru: "Самый популярный платный VPN в Китае. Для Telegram, Instagram, Google.",
    zh: "在华外国人常用的付费 VPN。" },
  { cat: "vpn", name: "LetsVPN", zh_name: "快连",
    uz: "Oddiy va tez ulanadigan VPN, telefonda qulay.",
    ru: "Простой и быстрый VPN, удобен на телефоне.",
    zh: "简单快速的 VPN，手机使用方便。" },
  { cat: "vpn", name: "ExpressVPN",
    uz: "Mashhur pullik VPN. Ishlashi vaqti-vaqti bilan o‘zgarib turadi.",
    ru: "Известный платный VPN. Работа периодически меняется.",
    zh: "知名付费 VPN，可用性时有变化。" },

  // ---- Tarjimon
  { cat: "translate", name: "Baidu Translate", zh_name: "百度翻译", must: true,
    uz: "VPN’siz ishlaydi. Matn, ovoz va kamera orqali tarjima.",
    ru: "Работает без VPN. Перевод текста, голоса и через камеру.",
    zh: "无需 VPN，支持文字、语音和拍照翻译。" },
  { cat: "translate", name: "Youdao Translate", zh_name: "有道翻译官",
    uz: "VPN’siz ishlaydi, oflayn rejim bor. Rasm va menyu tarjimasi uchun qulay.",
    ru: "Работает без VPN, есть офлайн-режим. Удобен для фото и меню.",
    zh: "无需 VPN，支持离线，拍照翻译菜单很方便。" },
  { cat: "translate", name: "Google Translate",
    uz: "VPN bilan ishlaydi. Oldindan xitoy tilini oflayn yuklab oling.",
    ru: "Работает через VPN. Заранее скачайте китайский офлайн.",
    zh: "需 VPN，请提前下载中文离线包。" },
  { cat: "translate", name: "Pleco",
    uz: "Xitoy tili lug‘ati: ierogliflar, pinyin, talaffuz.",
    ru: "Словарь китайского: иероглифы, пиньинь, произношение.",
    zh: "汉语词典：汉字、拼音、发音。" },

  // ---- To'lov
  { cat: "pay", name: "Alipay", zh_name: "支付宝", must: true,
    uz: "Asosiy to‘lov ilovasi. Chet el kartasini (Visa/Mastercard) ulash mumkin. Ichida taksi, metro, velosiped ham bor.",
    ru: "Главное платёжное приложение. Можно привязать иностранную карту (Visa/Mastercard). Внутри такси, метро, велосипеды.",
    zh: "主要支付应用，可绑定境外银行卡，内含打车、地铁、单车。" },
  { cat: "pay", name: "WeChat Pay", zh_name: "微信支付",
    uz: "WeChat ichidagi to‘lov. Do‘kon va bozorlarda QR orqali to‘lash.",
    ru: "Оплата внутри WeChat. QR-оплата в магазинах и на рынках.",
    zh: "微信内支付，商店和市场扫码付款。" },

  // ---- Aloqa
  { cat: "chat", name: "WeChat", zh_name: "微信", must: true,
    uz: "Xitoyda hamma ishlatadigan messenjer. Hamkorlar bilan aloqa shu yerda.",
    ru: "Мессенджер, которым пользуются все в Китае. Связь с партнёрами.",
    zh: "中国人人都用的通讯软件。" },

  // ---- Taksi
  { cat: "taxi", name: "DiDi", zh_name: "滴滴出行", must: true,
    uz: "Xitoyning asosiy taksi ilovasi. Ingliz tili bor, Alipay ichida ham ishlaydi.",
    ru: "Главное такси Китая. Есть английский, работает и внутри Alipay.",
    zh: "中国主要打车软件，支持英文，也可在支付宝内使用。" },

  // ---- Xarita
  { cat: "map", name: "Amap", zh_name: "高德地图", must: true,
    uz: "Eng aniq xarita va navigator. Google Maps Xitoyda yaxshi ishlamaydi.",
    ru: "Самые точные карты и навигация. Google Maps в Китае работает плохо.",
    zh: "最准确的地图导航。" },
  { cat: "map", name: "Baidu Maps", zh_name: "百度地图",
    uz: "Yana bir mashhur xarita: metro, avtobus yo‘nalishlari.",
    ru: "Ещё одна популярная карта: метро, автобусы.",
    zh: "常用地图：地铁、公交路线。" },

  // ---- Xarid
  { cat: "shop", name: "Taobao", zh_name: "淘宝",
    uz: "Eng katta onlayn bozor, deyarli hamma narsa bor.",
    ru: "Крупнейший онлайн-рынок, есть почти всё.",
    zh: "最大的网购平台。" },
  { cat: "shop", name: "1688", zh_name: "阿里巴巴1688",
    uz: "Ulgurji (optom) narxlar, to‘g‘ridan-to‘g‘ri zavodlardan.",
    ru: "Оптовые цены напрямую от фабрик.",
    zh: "批发采购，厂家直供。" },
  { cat: "shop", name: "Pinduoduo", zh_name: "拼多多",
    uz: "Arzon narxlardagi onlayn do‘kon.",
    ru: "Онлайн-магазин с низкими ценами.",
    zh: "低价网购平台。" },
  { cat: "shop", name: "JD", zh_name: "京东",
    uz: "Elektronika va tez yetkazib berish.",
    ru: "Электроника и быстрая доставка.",
    zh: "电子产品，快速配送。" },

  // ---- Ovqat
  { cat: "food", name: "Meituan", zh_name: "美团",
    uz: "Ovqat yetkazib berish, restoranlar, mehmonxonalar.",
    ru: "Доставка еды, рестораны, отели.",
    zh: "外卖、餐厅、酒店。" },
  { cat: "food", name: "Ele.me", zh_name: "饿了么",
    uz: "Ovqat yetkazib berish, Alipay bilan bog‘langan.",
    ru: "Доставка еды, связан с Alipay.",
    zh: "外卖平台，与支付宝关联。" },

  // ---- Sayohat
  { cat: "travel", name: "Trip.com", zh_name: "携程",
    uz: "Poyezd, samolyot, mehmonxona. Ingliz tilida, chet el kartasi bilan.",
    ru: "Поезда, самолёты, отели. На английском, с иностранной картой.",
    zh: "火车、机票、酒店预订。" },
  { cat: "travel", name: "12306", zh_name: "铁路12306",
    uz: "Xitoy temir yo‘lining rasmiy ilovasi — poyezd chiptalari.",
    ru: "Официальное приложение железных дорог Китая — билеты на поезд.",
    zh: "中国铁路官方购票应用。" },
];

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
  const g = GUIDE_T[lang];
  $("g-back").textContent = T[lang].back;
  $("g-title").textContent = g.title;
  $("g-sub").textContent = g.sub;
  $("g-tips-title").textContent = g.tipsTitle;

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
  Object.entries(GUIDE_CATS).forEach(([k, c]) => mk(k, `${c.ico} ${c[lang]}`));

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
    el.querySelector(".app-desc").textContent = a[lang] || a.uz;
    list.appendChild(el);
  });

  // foydali ma'lumotlar (matn bizniki, shuning uchun <b> ishlatsa bo'ladi)
  $("g-tips").innerHTML = TIPS[lang].map((t) => `<li>${t}</li>`).join("");
}

function openGuide() {
  renderGuide();
  show("guide");
}
