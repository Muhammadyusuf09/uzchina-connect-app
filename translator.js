// =====================================================================
// "🗣 Tarjimon" bo'limi:
//   1) Tarjimon buyurtma qilish -> ariza botga -> admin narx -> to'lov -> tarjimon biriktiriladi
//   2) Tez so'zlashgich -> tayyor iboralar, katta ekranda ko'rsatish, ovozli o'qish
// =====================================================================

const TR_T = {
  uz: {
    title: "🗣 Tarjimon",
    sub: "Tarjimon buyurtma qiling yoki tayyor iboralardan foydalaning.",
    optOrder: ["🗣 Tarjimon buyurtma qilish", "Hujjat, uchrashuv, zavod yoki bozor, video qo‘ng‘iroq, ko‘rgazma"],
    optPhrases: ["📖 Tez so‘zlashgich", "Taksi, bozor, mehmonxona, restoran — telefonni ko‘rsating"],
    orderTitle: "🗣 Tarjimon buyurtma qilish",
    orderSub: "Ma’lumotlarni yozing — narxni hisoblab, botga yuboramiz. To‘lov narxga rozi bo‘lganingizdan keyin.",
    type: "Xizmat turi",
    types: { doc: "📄 Hujjat tarjimasi", meeting: "🤝 Uchrashuv / muzokara", factory: "🏭 Zavod yoki bozorga birga borish",
             video: "📞 Video qo‘ng‘iroq", expo: "🎪 Ko‘rgazma (Canton Fair va boshq.)" },
    langs: "Tillar",
    langList: { "uz-zh": "O‘zbek ⇄ Xitoy", "ru-zh": "Rus ⇄ Xitoy", "en-zh": "Ingliz ⇄ Xitoy", "uz-en": "O‘zbek ⇄ Ingliz" },
    field: "Soha",
    fields: { general: "Umumiy", business: "Biznes / savdo", tech: "Texnika", medical: "Tibbiyot", legal: "Huquq / sud" },
    city: "Shahar", cityPh: "Masalan: Guangzhou", date: "Sana", duration: "Davomiyligi", durationPh: "Masalan: 4 soat yoki 2 kun",
    pages: "Hajmi", pagesPh: "Masalan: 5 bet",
    note: "Izoh (ixtiyoriy)", notePh: "Mavzu, uchrashuv joyi, qo‘shimcha talablar...",
    name: "Ismingiz", send: "Ariza yuborish",
    docHint: "📄 Ariza yuborilgach, bot chatda hujjatni (fayl yoki rasm) so‘raydi.",
    phrasesTitle: "📖 Tez so‘zlashgich",
    phrasesSub: "Iborani bosing — katta qilib ko‘rsatish uchun. 🔊 — ovoz chiqarib o‘qish.",
    tapClose: "Yopish uchun bosing",
  },
  ru: {
    title: "🗣 Переводчик",
    sub: "Закажите переводчика или используйте готовые фразы.",
    optOrder: ["🗣 Заказать переводчика", "Документ, встреча, фабрика или рынок, видеозвонок, выставка"],
    optPhrases: ["📖 Разговорник", "Такси, рынок, отель, ресторан — покажите телефон"],
    orderTitle: "🗣 Заказать переводчика",
    orderSub: "Заполните данные — рассчитаем цену и пришлём в бот. Оплата после согласия с ценой.",
    type: "Тип услуги",
    types: { doc: "📄 Перевод документа", meeting: "🤝 Встреча / переговоры", factory: "🏭 Сопровождение на фабрику или рынок",
             video: "📞 Видеозвонок", expo: "🎪 Выставка (Canton Fair и др.)" },
    langs: "Языки",
    langList: { "uz-zh": "Узбекский ⇄ Китайский", "ru-zh": "Русский ⇄ Китайский", "en-zh": "Английский ⇄ Китайский", "uz-en": "Узбекский ⇄ Английский" },
    field: "Сфера",
    fields: { general: "Общая", business: "Бизнес / торговля", tech: "Техника", medical: "Медицина", legal: "Право / суд" },
    city: "Город", cityPh: "Например: Гуанчжоу", date: "Дата", duration: "Продолжительность", durationPh: "Например: 4 часа или 2 дня",
    pages: "Объём", pagesPh: "Например: 5 страниц",
    note: "Комментарий (необязательно)", notePh: "Тема, место встречи, доп. требования...",
    name: "Ваше имя", send: "Отправить заявку",
    docHint: "📄 После отправки бот попросит документ (файл или фото) в чате.",
    phrasesTitle: "📖 Разговорник",
    phrasesSub: "Нажмите на фразу — покажем крупно. 🔊 — прочитать вслух.",
    tapClose: "Нажмите, чтобы закрыть",
  },
  zh: {
    title: "🗣 翻译",
    sub: "预约翻译或使用常用语。",
    optOrder: ["🗣 预约翻译", "文件、会谈、陪同工厂或市场、视频通话、展会"],
    optPhrases: ["📖 常用语", "出租车、市场、酒店、餐厅"],
    orderTitle: "🗣 预约翻译",
    orderSub: "填写信息，我们计算价格后发到机器人。同意价格后再付款。",
    type: "服务类型",
    types: { doc: "📄 文件翻译", meeting: "🤝 会谈 / 谈判", factory: "🏭 陪同去工厂或市场", video: "📞 视频通话", expo: "🎪 展会（广交会等）" },
    langs: "语言",
    langList: { "uz-zh": "乌兹别克语 ⇄ 中文", "ru-zh": "俄语 ⇄ 中文", "en-zh": "英语 ⇄ 中文", "uz-en": "乌兹别克语 ⇄ 英语" },
    field: "领域",
    fields: { general: "一般", business: "商务 / 贸易", tech: "技术", medical: "医疗", legal: "法律" },
    city: "城市", cityPh: "例如：广州", date: "日期", duration: "时长", durationPh: "例如：4 小时或 2 天",
    pages: "篇幅", pagesPh: "例如：5 页",
    note: "备注（可选）", notePh: "主题、地点、其他要求...",
    name: "您的姓名", send: "提交申请",
    docHint: "📄 提交后，机器人会在聊天中请您发送文件（文件或图片）。",
    phrasesTitle: "📖 常用语",
    phrasesSub: "点击短语可放大显示，🔊 朗读。",
    tapClose: "点击关闭",
  },
};

// Iboralar: [o'zbekcha, ruscha, xitoycha, pinyin]
const PHRASES = {
  taxi: { ico: "🚕", uz: "Taksi", ru: "Такси", zh: "出租车", items: [
    ["Meni shu manzilga olib boring", "Отвезите меня по этому адресу", "请带我去这个地址", "Qǐng dài wǒ qù zhège dìzhǐ"],
    ["Shu yerda to‘xtang", "Остановите здесь", "请在这里停车", "Qǐng zài zhèlǐ tíngchē"],
    ["Qancha bo‘ladi?", "Сколько стоит?", "多少钱？", "Duōshǎo qián?"],
    ["Taksometrni yoqing", "Включите счётчик", "请打表", "Qǐng dǎ biǎo"],
    ["Aeroportga", "В аэропорт", "去机场", "Qù jīchǎng"],
    ["Temir yo‘l vokzaliga", "На ж/д вокзал", "去火车站", "Qù huǒchēzhàn"],
  ]},
  market: { ico: "🛒", uz: "Bozor", ru: "Рынок", zh: "市场", items: [
    ["Bu qancha turadi?", "Сколько это стоит?", "这个多少钱？", "Zhège duōshǎo qián?"],
    ["Juda qimmat", "Слишком дорого", "太贵了", "Tài guì le"],
    ["Arzonroq qilib bering", "Сделайте подешевле", "便宜一点吧", "Piányi yìdiǎn ba"],
    ["Ulgurji narx qancha?", "Какая оптовая цена?", "批发价多少？", "Pīfā jià duōshǎo?"],
    ["Minimal buyurtma qancha?", "Какой минимальный заказ?", "起订量是多少？", "Qǐdìngliàng shì duōshǎo?"],
    ["Namuna bormi?", "Есть образец?", "有样品吗？", "Yǒu yàngpǐn ma?"],
    ["Boshqa rangi bormi?", "Есть другие цвета?", "有别的颜色吗？", "Yǒu bié de yánsè ma?"],
  ]},
  hotel: { ico: "🏨", uz: "Mehmonxona", ru: "Отель", zh: "酒店", items: [
    ["Menda bron bor", "У меня есть бронь", "我有预订", "Wǒ yǒu yùdìng"],
    ["Bo‘sh xona bormi?", "Есть свободные номера?", "有空房间吗？", "Yǒu kòng fángjiān ma?"],
    ["Wi-Fi paroli qanday?", "Какой пароль от Wi-Fi?", "Wi-Fi密码是多少？", "Wi-Fi mìmǎ shì duōshǎo?"],
    ["Soat nechada chiqish kerak?", "Во сколько выезд?", "几点退房？", "Jǐ diǎn tuìfáng?"],
    ["Yuklarimni qoldirsam bo‘ladimi?", "Можно оставить багаж?", "可以寄存行李吗？", "Kěyǐ jìcún xíngli ma?"],
  ]},
  food: { ico: "🍜", uz: "Restoran", ru: "Ресторан", zh: "餐厅", items: [
    ["Menyu bering", "Дайте меню", "请给我菜单", "Qǐng gěi wǒ càidān"],
    ["Halol ovqat bormi?", "Есть халяльная еда?", "有清真菜吗？", "Yǒu qīngzhēn cài ma?"],
    ["Cho‘chqa go‘shtisiz", "Без свинины", "不要猪肉", "Bú yào zhūròu"],
    ["Achchiq bo‘lmasin", "Не острое", "不要辣", "Bú yào là"],
    ["Hisobni bering", "Счёт, пожалуйста", "买单", "Mǎidān"],
    ["Olib ketaman", "С собой", "打包", "Dǎbāo"],
  ]},
  help: { ico: "🆘", uz: "Yordam", ru: "Помощь", zh: "求助", items: [
    ["Menga yordam kerak", "Мне нужна помощь", "我需要帮助", "Wǒ xūyào bāngzhù"],
    ["Kasalxona qayerda?", "Где больница?", "医院在哪里？", "Yīyuàn zài nǎlǐ?"],
    ["Dorixona qayerda?", "Где аптека?", "药店在哪里？", "Yàodiàn zài nǎlǐ?"],
    ["Tez yordam chaqiring", "Вызовите скорую", "请叫救护车", "Qǐng jiào jiùhùchē"],
    ["Politsiyani chaqiring", "Вызовите полицию", "请报警", "Qǐng bàojǐng"],
    ["Bu yerim og‘riyapti", "У меня здесь болит", "我这里疼", "Wǒ zhèlǐ téng"],
  ]},
  basic: { ico: "💬", uz: "Umumiy", ru: "Общее", zh: "常用", items: [
    ["Salom", "Здравствуйте", "你好", "Nǐ hǎo"],
    ["Rahmat", "Спасибо", "谢谢", "Xièxie"],
    ["Tushunmadim", "Я не понимаю", "我听不懂", "Wǒ tīng bù dǒng"],
    ["Inglizcha gapirasizmi?", "Вы говорите по-английски?", "你会说英语吗？", "Nǐ huì shuō Yīngyǔ ma?"],
    ["Hojatxona qayerda?", "Где туалет?", "洗手间在哪里？", "Xǐshǒujiān zài nǎlǐ?"],
    ["Men O‘zbekistondanman", "Я из Узбекистана", "我来自乌兹别克斯坦", "Wǒ láizì Wūzībiékèsītǎn"],
  ]},
};

let phraseCat = "taxi";

function trT() { return TR_T[lang] || TR_T.uz; }

function fillSelect(id, obj) {
  const sel = $(id);
  const val = sel.value;
  sel.innerHTML = "";
  Object.entries(obj).forEach(([k, label]) => {
    const o = document.createElement("option");
    o.value = k;
    o.textContent = label;
    sel.appendChild(o);
  });
  if (val && obj[val]) sel.value = val;
}

function renderTranslator() {
  const t = trT();
  // hub
  $("tr-back").textContent = T[lang].back;
  $("tr-title").textContent = t.title;
  $("tr-sub").textContent = t.sub;
  const opts = $("tr-opts");
  opts.innerHTML = "";
  [["order", t.optOrder], ["phrases", t.optPhrases], ["dict", dictT().opt], ["library", libT().opt]].forEach(([key, [name, desc]]) => {
    const el = document.createElement("div");
    el.className = "opt";
    el.innerHTML = `<div class="opt-body"><div class="name"></div><div class="desc"></div></div><div class="opt-arrow">›</div>`;
    el.querySelector(".name").textContent = name;
    el.querySelector(".desc").textContent = desc;
    el.onclick = () => (key === "order" ? openTrOrder() : show(key));
    opts.appendChild(el);
  });

  // forma
  $("to-back").textContent = T[lang].back;
  $("to-title").textContent = t.orderTitle;
  $("to-sub").textContent = t.orderSub;
  ["type", "langs", "field", "city", "date", "duration", "pages", "note", "name"].forEach((k) => ($("to-" + k + "-l").textContent = t[k]));
  ["city", "duration", "pages", "note"].forEach((k) => ($("to-" + k).placeholder = t[k + "Ph"]));
  fillSelect("to-type", t.types);
  fillSelect("to-langs", t.langList);
  fillSelect("to-field", t.fields);
  $("to-send").textContent = t.send;
  $("to-doc-hint").textContent = t.docHint;
  trTypeChanged();

  // so'zlashgich
  $("ph-back").textContent = T[lang].back;
  $("ph-title").textContent = t.phrasesTitle;
  $("ph-sub").textContent = t.phrasesSub;
  renderPhrases();
  renderRateBars();
  renderLibrary();
  renderDict();
}

function trTypeChanged() {
  const doc = $("to-type").value === "doc";
  // hujjatda: sana/davomiylik o'rniga hajm (bet)
  $("to-onsite").style.display = doc ? "none" : "block";
  $("to-docbox").style.display = doc ? "block" : "none";
  $("to-doc-hint").style.display = doc ? "block" : "none";
}

function renderPhrases() {
  const chips = $("ph-chips");
  chips.innerHTML = "";
  Object.entries(PHRASES).forEach(([k, c]) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = `${c.ico} ${c[lang] || c.uz}`;
    b.className = phraseCat === k ? "on" : "";
    b.onclick = () => { phraseCat = k; renderPhrases(); };
    chips.appendChild(b);
  });
  const list = $("ph-list");
  list.innerHTML = "";
  PHRASES[phraseCat].items.forEach(([uz, ru, zh, py]) => {
    const mine = lang === "ru" ? ru : uz;
    const el = document.createElement("div");
    el.className = "phrase";
    el.innerHTML = `<div class="ph-text"><div class="ph-mine"></div><div class="ph-zh"></div><div class="ph-py"></div></div>
      <button type="button" class="ph-say">🔊</button>`;
    el.querySelector(".ph-mine").textContent = lang === "zh" ? uz : mine;
    el.querySelector(".ph-zh").textContent = zh;
    el.querySelector(".ph-py").textContent = py;
    el.querySelector(".ph-text").onclick = () => showPhrase(zh, py, lang === "zh" ? uz : mine);
    el.querySelector(".ph-say").onclick = () => sayChinese(zh);
    list.appendChild(el);
  });
}

function showPhrase(zh, py, mine) {
  $("big-zh").textContent = zh;
  $("big-py").textContent = py;
  $("big-mine").textContent = mine;
  $("big-close").textContent = trT().tapClose;
  $("big").style.display = "flex";
  sayChinese(zh);
}

// Ovoz tezligi: tanlov telefon xotirasida saqlanadi
const RATES = [[0.45, "🐢"], [0.7, "🚶"], [1, "🏃"]];
let SPEECH_RATE = parseFloat(localStorage.getItem("speechRate")) || 0.7;
const RATE_T = { uz: ["Sekin", "O‘rta", "Normal"], ru: ["Медленно", "Средне", "Обычно"], zh: ["慢速", "中速", "正常"] };

function renderRateBars() {
  document.querySelectorAll(".rate-bar").forEach((bar) => {
    bar.innerHTML = "";
    RATES.forEach(([r, ico], i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = `${ico} ${(RATE_T[lang] || RATE_T.uz)[i]}`;
      b.className = SPEECH_RATE === r ? "on" : "";
      b.onclick = () => {
        SPEECH_RATE = r;
        localStorage.setItem("speechRate", r);
        renderRateBars();
        sayChinese("你好");
      };
      bar.appendChild(b);
    });
  });
}

function sayChinese(text) {
  try {
    if (!window.speechSynthesis) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "zh-CN";
    u.rate = SPEECH_RATE;
    speechSynthesis.speak(u);
  } catch (e) { /* ovoz bo'lmasa, jim qoladi */ }
}

function openTranslator() {
  renderTranslator();
  show("tr");
}

function openTrOrder() {
  if (tgUser && !$("to-name").value) $("to-name").value = [tgUser.first_name, tgUser.last_name].filter(Boolean).join(" ");
  show("tr-order");
}

function submitTrOrder(e) {
  e.preventDefault();
  const t = trT();
  const type = $("to-type").value;
  const data = {
    type: "translator",
    service: "translator",
    lang,
    kind: type,
    kind_label: TR_T.uz.types[type],
    langs: TR_T.uz.langList[$("to-langs").value],
    field: TR_T.uz.fields[$("to-field").value],
    city: $("to-city").value.trim(),
    date: type === "doc" ? "" : $("to-date").value,
    duration: type === "doc" ? "" : $("to-duration").value.trim(),
    pages: type === "doc" ? $("to-pages").value.trim() : "",
    note: $("to-note").value.trim(),
    name: $("to-name").value.trim(),
  };
  if (type !== "doc" && (!data.city || !data.date)) return alert(`${t.city}, ${t.date}?`);
  if (new TextEncoder().encode(JSON.stringify(data)).length > 4000) return alert("Matn juda uzun.");
  if (IN_TG) {
    tg.sendData(JSON.stringify(data));
  } else {
    console.log("Telegram tashqarisida — tarjimon arizasi:", data);
    alert("OK");
  }
}
