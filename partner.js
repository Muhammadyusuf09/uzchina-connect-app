// =====================================================================
// "🤝 Hamkor topish": umumiy forma ustiga qo'shimcha maydonlar.
// Ariza adminga boradi, admin bot orqali mijoz bilan yozishadi.
// =====================================================================

const PARTNER_T = {
  uz: {
    who: "Siz kimsiz?", what: "Qanday hamkorlik kerak?", field: "Soha / mahsulot", fieldPh: "Masalan: kiyim-kechak, qurilish mollari",
    text: "Batafsil yozing", textPh: "Nimani taklif qilasiz va nima kerak: hajm, shahar, muddat...",
    whoList: { maker: "🏭 Ishlab chiqaruvchi / zavod", trader: "📦 Ulgurji savdogar", shop: "🏪 Do‘kon / tadbirkor",
               investor: "💼 Investor", other: "👤 Boshqa" },
    whatList: { supplier: "Xitoydan yetkazib beruvchi topish", export: "Mahsulotimni Xitoyga sotish",
                dealer: "Diler / distribyutor bo‘lish", invest: "Investitsiya / qo‘shma korxona", other: "Boshqa" },
    note: "Ariza yuborilgach, menejer shu bot orqali siz bilan yozishadi.",
  },
  ru: {
    who: "Кто вы?", what: "Какое сотрудничество нужно?", field: "Сфера / товар", fieldPh: "Например: одежда, стройматериалы",
    text: "Подробнее", textPh: "Что предлагаете и что нужно: объём, город, сроки...",
    whoList: { maker: "🏭 Производитель / завод", trader: "📦 Оптовик", shop: "🏪 Магазин / предприниматель",
               investor: "💼 Инвестор", other: "👤 Другое" },
    whatList: { supplier: "Найти поставщика в Китае", export: "Продавать свой товар в Китай",
                dealer: "Стать дилером / дистрибьютором", invest: "Инвестиции / совместное предприятие", other: "Другое" },
    note: "После отправки менеджер напишет вам в этом боте.",
  },
  en: {
    who: "Who are you?", what: "What kind of partnership?", field: "Industry / product", fieldPh: "e.g. clothing, building materials",
    text: "Details", textPh: "What you offer and what you need: volume, city, timing…",
    whoList: { maker: "🏭 Manufacturer / factory", trader: "📦 Wholesaler", shop: "🏪 Shop / business owner", investor: "💼 Investor", other: "👤 Other" },
    whatList: { supplier: "Find a supplier in China", export: "Sell my product to China", dealer: "Become a dealer / distributor", invest: "Investment / joint venture", other: "Other" },
    note: "After sending, a manager will contact you through this bot.",
  },
  zh: {
    who: "您是？", what: "需要什么合作？", field: "行业 / 产品", fieldPh: "例如：服装、建材",
    text: "详细说明", textPh: "您能提供什么、需要什么：数量、城市、时间……",
    whoList: { maker: "🏭 生产商 / 工厂", trader: "📦 批发商", shop: "🏪 商店 / 企业主", investor: "💼 投资者", other: "👤 其他" },
    whatList: { supplier: "在中国找供应商", export: "把产品卖到中国", dealer: "成为经销商 / 代理", invest: "投资 / 合资", other: "其他" },
    note: "提交后，经理会通过本机器人与您联系。",
  },
};

function renderPartnerForm() {
  const isPartner = current && current.key === "partner";
  $("partner-extra").style.display = isPartner ? "block" : "none";
  const def = T[lang];
  if (!isPartner) {
    $("t-text").textContent = def.text;
    $("f-text").placeholder = "";
    $("t-note").textContent = def.note;
    return;
  }
  const p = PARTNER_T[lang] || PARTNER_T.uz;
  $("p-who-l").textContent = p.who;
  $("p-what-l").textContent = p.what;
  $("p-field-l").textContent = p.field;
  $("p-field").placeholder = p.fieldPh;
  fillSelect("p-who", p.whoList);
  fillSelect("p-what", p.whatList);
  $("t-text").textContent = p.text;
  $("f-text").placeholder = p.textPh;
  $("t-note").textContent = p.note;
}

function partnerData() {
  const u = PARTNER_T.uz; // admin o'zbekcha o'qiydi
  return {
    who: u.whoList[$("p-who").value] || "",
    what: u.whatList[$("p-what").value] || "",
    field: $("p-field").value.trim(),
  };
}
