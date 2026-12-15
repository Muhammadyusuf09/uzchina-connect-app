// =====================================================================
// "📦 Xitoydan tovar" bo'limi: logistika + savdo bitta joyda.
//   1) O'zim olib kelaman  -> bepul qo'llanma + pullik darslik (tez orada)
//   2) Buyer orqali        -> ariza -> admin narx yuboradi -> to'lov (botda)
//   3) Yo'lovchi orqali    -> tez orada
//   4) Kargo narxlari      -> cargo.json dagi narxlar bo'yicha hisoblagich
// =====================================================================

const GOODS_T = {
  uz: {
    card: ["Xitoydan tovar", "O‘zingiz olib keling yoki buyer orqali"],
    title: "📦 Xitoydan tovar olib kelish",
    sub: "Hajmingizga mos yo‘lni tanlang:",
    opts: {
      learn: ["🎓 O‘zim olib kelaman", "Kichik hajm: qaysi ilova, qanday kargo — bepul qo‘llanma va darslik"],
      buyer: ["🛒 Buyer orqali", "O‘rta va katta hajm: biz topamiz, sotib olamiz va yuboramiz"],
      traveler: ["✈️ Yo‘lovchi orqali posilka", "Ketayotgan odamlar orqali tez yuborish"],
      cargo: ["🚚 Kargo narxlari", "1 kg narxi, muddat va hisoblagich"],
    },
    soon: "Tez orada",
    learnTitle: "🎓 O‘zim olib kelaman",
    learnSub: "Bepul qo‘llanma — asosiy narsalar. To‘liq darslik tez orada.",
    courseTitle: "🔒 To‘liq darslik",
    courseText: "Tovar topishdan to qo‘lingizga kelguncha: sotuvchini tekshirish, savdolashish, kargo tanlash, xavfsiz to‘lov, birinchi buyurtma namunasi.",
    courseSoon: "Tez orada ochiladi",
    buyerTitle: "🛒 Buyer orqali buyurtma",
    buyerSub: "Nima kerakligini yozing — narxni hisoblab, botga yuboramiz. To‘lov narxga rozi bo‘lganingizdan keyin.",
    item: "Mahsulot nomi", itemPh: "Masalan: ayollar sumkasi",
    desc: "To‘liq ma’lumot", descPh: "O‘lcham, rang, material, sifat, qadoq, brend/logo kerakmi...",
    qty: "Miqdori", qtyPh: "Masalan: 200 dona",
    price: "1 donasini necha puldan olardingiz?", pricePh: "Masalan: 5 $ yoki 60 000 so‘m",
    budget: "Umumiy byudjet (ixtiyoriy)", budgetPh: "Masalan: 1000 $",
    deadline: "Qachongacha kerak? (ixtiyoriy)", deadlinePh: "Masalan: 20-yanvargacha",
    city: "Qaysi shaharga yetkazish? (ixtiyoriy)", cityPh: "Masalan: Toshkent",
    link: "Havola (ixtiyoriy)", linkPh: "1688 / Taobao havolasi",
    photoHint: "📸 Ariza yuborilgach, bot chatda <b>mahsulot rasmlarini</b> so‘raydi — rasm bo‘lsa, narxni aniqroq aytamiz.",
    name: "Ismingiz", send: "Ariza yuborish",
    buyerNote: "Narx = tovar narxi + xizmat haqi + kargo. Hammasi oldindan aytiladi.",
    cargoTitle: "🚚 Kargo narxlari",
    cargoSub: "Taxminiy narxlar. Aniq narx tovar turi va hajmiga bog‘liq.",
    perKg: "1 kg", days: "Muddat", dayWord: "kun",
    weight: "Og‘irlik (kg)", estimate: "Taxminiy narx",
    noPrices: "Narxlar tez orada qo‘shiladi. Hozircha buyer arizasi orqali so‘rang.",
    cargoTypes: { avia: "✈️ Avia (tez)", auto: "🚚 Avto (arzon)" },
    sent: "Ariza yuborildi! Javob botga keladi.",
  },
  ru: {
    card: ["Товары из Китая", "Сами или через байера"],
    title: "📦 Товары из Китая",
    sub: "Выберите подходящий вариант:",
    opts: {
      learn: ["🎓 Привезу сам", "Малый объём: какие приложения, какое карго — бесплатный гайд и курс"],
      buyer: ["🛒 Через байера", "Средний и крупный объём: найдём, купим и отправим"],
      traveler: ["✈️ Посылка с попутчиком", "Быстрая отправка через путешественников"],
      cargo: ["🚚 Цены на карго", "Цена за 1 кг, сроки и калькулятор"],
    },
    soon: "Скоро",
    learnTitle: "🎓 Привезу сам",
    learnSub: "Бесплатный гайд — главное. Полный курс скоро.",
    courseTitle: "🔒 Полный курс",
    courseText: "От поиска товара до получения: проверка продавца, торг, выбор карго, безопасная оплата, первая пробная закупка.",
    courseSoon: "Скоро откроется",
    buyerTitle: "🛒 Заказ через байера",
    buyerSub: "Опишите, что нужно — рассчитаем цену и пришлём в бот. Оплата после согласия с ценой.",
    item: "Название товара", itemPh: "Например: женская сумка",
    desc: "Полное описание", descPh: "Размер, цвет, материал, качество, упаковка, нужен ли бренд/логотип...",
    qty: "Количество", qtyPh: "Например: 200 шт",
    price: "По какой цене готовы брать 1 шт?", pricePh: "Например: 5 $ или 60 000 сум",
    budget: "Общий бюджет (необязательно)", budgetPh: "Например: 1000 $",
    deadline: "К какому сроку нужно? (необязательно)", deadlinePh: "Например: до 20 января",
    city: "В какой город доставить? (необязательно)", cityPh: "Например: Ташкент",
    link: "Ссылка (необязательно)", linkPh: "Ссылка 1688 / Taobao",
    photoHint: "📸 После отправки бот попросит <b>фото товара</b> в чате — с фото цену назовём точнее.",
    name: "Ваше имя", send: "Отправить заявку",
    buyerNote: "Цена = товар + услуга + карго. Всё сообщаем заранее.",
    cargoTitle: "🚚 Цены на карго",
    cargoSub: "Ориентировочные цены. Точная цена зависит от товара и объёма.",
    perKg: "1 кг", days: "Срок", dayWord: "дн.",
    weight: "Вес (кг)", estimate: "Примерная цена",
    noPrices: "Цены скоро появятся. Пока узнайте через заявку байеру.",
    cargoTypes: { avia: "✈️ Авиа (быстро)", auto: "🚚 Авто (дешевле)" },
    sent: "Заявка отправлена! Ответ придёт в бот.",
  },
  en: {
    card: ["Goods from China", "Import yourself or via a buyer"],
    title: "📦 Goods from China",
    sub: "Choose the way that suits you:",
    opts: {
      learn: ["🎓 Import yourself", "Small batches: which apps, which cargo — free guide and course"],
      buyer: ["🛒 Via a buyer", "Medium and large batches: we find, buy and ship for you"],
      traveler: ["✈️ Traveler parcels", "Fast delivery with travelers"],
      cargo: ["🚚 Cargo prices", "Price per kg, delivery time and calculator"],
    },
    soon: "Coming soon",
    learnTitle: "🎓 Import yourself",
    learnSub: "Free guide — the basics. The full course is coming soon.",
    courseTitle: "🔒 Full course",
    courseText: "From finding goods to receiving them: checking sellers, negotiating, choosing cargo, safe payment, first test order.",
    courseSoon: "Opening soon",
    buyerTitle: "🛒 Order via a buyer",
    buyerSub: "Describe what you need — we calculate the price and send it to the bot. You pay only after agreeing on the price.",
    item: "Product", itemPh: "e.g. women's bags",
    desc: "Full details", descPh: "Size, colour, material, quality, packaging, brand/logo needed...",
    qty: "Quantity", qtyPh: "e.g. 200 pcs",
    price: "Target price per unit?", pricePh: "e.g. $5",
    budget: "Total budget (optional)", budgetPh: "e.g. $1000",
    deadline: "When needed (optional)", deadlinePh: "e.g. by January 20",
    city: "Delivery city (optional)", cityPh: "e.g. Tashkent",
    link: "Link (optional)", linkPh: "1688 / Taobao link",
    photoHint: "📸 After sending, the bot will ask for <b>product photos</b> in the chat for a more accurate quote.",
    name: "Your name", send: "Send request",
    buyerNote: "Price = goods + service fee + cargo, all stated in advance.",
    cargoTitle: "🚚 Cargo prices",
    cargoSub: "Approximate prices, depending on product type and volume.",
    perKg: "1 kg", days: "Time", dayWord: "days",
    weight: "Weight (kg)", estimate: "Estimated price",
    noPrices: "Prices will be updated soon — ask via a buyer request for now.",
    cargoTypes: { avia: "✈️ Air (fast)", auto: "🚚 Truck (cheap)" },
    sent: "Request sent! The reply will come to the bot.",
  },
  zh: {
    card: ["中国进货", "自己进货或通过采购代理"],
    title: "📦 从中国进货",
    sub: "请选择适合您的方式：",
    opts: {
      learn: ["🎓 自己进货", "小批量：用什么应用、选什么物流 — 免费指南和课程"],
      buyer: ["🛒 通过采购代理", "中大批量：我们帮您找货、购买并发货"],
      traveler: ["✈️ 旅客带货", "通过出行旅客快速寄送"],
      cargo: ["🚚 物流价格", "每公斤价格、时效和计算器"],
    },
    soon: "即将上线",
    learnTitle: "🎓 自己进货",
    learnSub: "免费指南 — 基础知识。完整课程即将上线。",
    courseTitle: "🔒 完整课程",
    courseText: "从找货到收货：核实卖家、议价、选择物流、安全付款、首单试采。",
    courseSoon: "即将开放",
    buyerTitle: "🛒 采购代理下单",
    buyerSub: "请描述您的需求，我们计算价格后发到机器人。同意价格后再付款。",
    item: "商品名称", itemPh: "例如：女士包",
    desc: "详细信息", descPh: "尺寸、颜色、材质、质量、包装、是否需要品牌/标志...",
    qty: "数量", qtyPh: "例如：200 件",
    price: "期望单价是多少？", pricePh: "例如：5 $",
    budget: "总预算（可选）", budgetPh: "例如：1000 $",
    deadline: "需要的时间（可选）", deadlinePh: "例如：1 月 20 日前",
    city: "送货城市（可选）", cityPh: "例如：塔什干",
    link: "链接（可选）", linkPh: "1688 / 淘宝链接",
    photoHint: "📸 提交后，机器人会在聊天中请您发送<b>商品图片</b>，以便更准确报价。",
    name: "您的姓名", send: "提交申请",
    buyerNote: "价格 = 商品 + 服务费 + 物流，全部提前告知。",
    cargoTitle: "🚚 物流价格",
    cargoSub: "参考价格，具体取决于商品种类和体积。",
    perKg: "1 公斤", days: "时效", dayWord: "天",
    weight: "重量（公斤）", estimate: "预估价格",
    noPrices: "价格即将更新，请先通过采购申请咨询。",
    cargoTypes: { avia: "✈️ 空运（快）", auto: "🚚 陆运（便宜）" },
    sent: "申请已提交！回复将发到机器人。",
  },
};

// Bepul qo'llanma (ruscha/xitoycha bo'lmasa o'zbekchasi ko'rsatiladi)
const GUIDE_STEPS = {
  uz: [
    ["📱 Qaysi ilovalar kerak",
      "<b>1688</b> — ulgurji, zavod narxi, odatda minimal partiya bor.<br><b>Taobao</b> — dona va kichik hajm.<br><b>Pinduoduo</b> — eng arzon, sifatini tekshiring.<br><b>Alipay</b> — to‘lov uchun. Hammasi «📲 Kerakli ilovalar» bo‘limida."],
    ["🔍 Tovar va sotuvchini qanday tanlash",
      "Do‘kon necha yildan beri ishlashi, reyting va <b>real rasmli sharhlar</b>ga qarang. Bir nechta sotuvchini solishtiring. Katta buyurtmadan oldin <b>namuna</b> (1–2 dona) buyurtma qiling."],
    ["🚚 Kargo qanday ishlaydi",
      "Tovarni kargo kompaniyasining Xitoydagi omboriga (ko‘pincha Guangzhou yoki Yiwu) yuborasiz, ular O‘zbekistonga olib keladi. <b>Avia</b> — tez, qimmatroq; <b>avto/temir yo‘l</b> — arzon, sekinroq. Narx kg bo‘yicha, yengil-hajmli tovarlar esa hajm bo‘yicha hisoblanadi."],
    ["🛃 Bojxona",
      "Shaxsiy foydalanish va tijorat partiyasi uchun qoidalar farq qiladi. Brend nusxalari va taqiqlangan tovarlarni olib kelmang. Kargo bilan bojxona masalasini <b>oldindan</b> aniqlashtiring."],
    ["🛡 Xavfsizlik",
      "To‘lovni platforma ichida qiling — sotuvchiga to‘g‘ridan-to‘g‘ri pul o‘tkazmang. Hamma kelishuvni yozma saqlang. Birinchi marta kichik hajmdan boshlang."],
  ],
  en: [
    ["📱 Which apps you need",
      "<b>1688</b> — wholesale, factory prices, usually with a minimum order.<br><b>Taobao</b> — single items and small volumes.<br><b>Pinduoduo</b> — cheapest, check the quality.<br><b>Alipay</b> — for payments. All are in the «📲 Useful apps» section."],
    ["🔍 How to choose goods and sellers",
      "Check how long the shop has been open, its rating and <b>reviews with real photos</b>. Compare several sellers. Before a large order, order a <b>sample</b> (1–2 pcs)."],
    ["🚚 How cargo works",
      "You send goods to the cargo company's warehouse in China (often Guangzhou or Yiwu), and they bring them to Uzbekistan. <b>Air</b> — fast, more expensive; <b>truck/rail</b> — cheaper, slower. Price is per kg; light bulky goods are charged by volume."],
    ["🛃 Customs",
      "Rules differ for personal use and commercial batches. Do not import brand copies or prohibited goods. Clarify customs with the cargo company <b>in advance</b>."],
    ["🛡 Safety",
      "Pay inside the platform — never transfer money directly to the seller. Keep all agreements in writing. Start small the first time."],
  ],
  ru: [
    ["📱 Какие приложения нужны",
      "<b>1688</b> — опт, заводские цены, обычно есть минимальная партия.<br><b>Taobao</b> — штучно и малый объём.<br><b>Pinduoduo</b> — самые низкие цены, проверяйте качество.<br><b>Alipay</b> — для оплаты. Всё есть в разделе «📲 Нужные приложения»."],
    ["🔍 Как выбрать товар и продавца",
      "Смотрите, сколько лет работает магазин, рейтинг и <b>отзывы с реальными фото</b>. Сравните несколько продавцов. Перед крупным заказом закажите <b>образец</b> (1–2 шт)."],
    ["🚚 Как работает карго",
      "Вы отправляете товар на склад карго в Китае (чаще Гуанчжоу или Иу), они везут в Узбекистан. <b>Авиа</b> — быстро, дороже; <b>авто/ж/д</b> — дешевле, дольше. Цена за кг, а лёгкие объёмные товары считают по объёму."],
    ["🛃 Таможня",
      "Правила для личного пользования и коммерческой партии отличаются. Не везите копии брендов и запрещённые товары. Уточняйте таможню с карго <b>заранее</b>."],
    ["🛡 Безопасность",
      "Платите внутри платформы — не переводите деньги продавцу напрямую. Сохраняйте договорённости письменно. Первый раз начните с малого объёма."],
  ],
};

let cargoCfg = null;

function gT() { return GOODS_T[lang] || GOODS_T.uz; }

function renderGoods() {
  const g = gT();
  $("go-back").textContent = T[lang].back;
  $("go-title").textContent = g.title;
  $("go-sub").textContent = g.sub;
  const list = $("go-opts");
  list.innerHTML = "";
  Object.entries(g.opts).forEach(([key, [name, desc]]) => {
    const el = document.createElement("div");
    el.className = "opt";
    el.innerHTML = `<div class="opt-body"><div class="name"></div><div class="desc"></div></div><div class="opt-arrow">›</div>`;
    el.querySelector(".name").textContent = name;
    el.querySelector(".desc").textContent = desc;
    if (key === "traveler") {
      const b = document.createElement("span");
      b.className = "soon";
      b.textContent = g.soon;
      el.querySelector(".name").appendChild(b);
      el.classList.add("disabled");
    } else {
      el.onclick = () => openGoodsPage(key);
    }
    list.appendChild(el);
  });

  // O'zim olib kelaman
  $("le-back").textContent = T[lang].back;
  $("le-title").textContent = g.learnTitle;
  $("le-sub").textContent = g.learnSub;
  const steps = GUIDE_STEPS[lang] || GUIDE_STEPS[lang === "zh" ? "ru" : "uz"];
  $("le-steps").innerHTML = "";
  steps.forEach(([title, body], i) => {
    const d = document.createElement("details");
    d.className = "step";
    if (i === 0) d.open = true;
    d.innerHTML = `<summary></summary><div class="step-body">${body}</div>`; // matn bizniki
    d.querySelector("summary").textContent = title;
    $("le-steps").appendChild(d);
  });
  $("le-course-title").textContent = g.courseTitle;
  $("le-course-text").textContent = g.courseText;
  $("le-course-btn").textContent = g.courseSoon;

  // Buyer
  $("bu-back").textContent = T[lang].back;
  $("bu-title").textContent = g.buyerTitle;
  $("bu-sub").textContent = g.buyerSub;
  ["item", "desc", "qty", "price", "budget", "deadline", "city", "link"].forEach((k) => {
    const ph = k + "Ph";
    $("bu-" + k + "-l").textContent = g[k];
    $("bu-" + k).placeholder = g[ph];
  });
  $("bu-name-l").textContent = g.name;
  $("bu-photo-hint").innerHTML = g.photoHint; // matn bizniki
  $("bu-send").textContent = g.send;
  $("bu-note").textContent = g.buyerNote;

  renderCargo();
}

async function loadCargo() {
  try {
    const r = await fetch("cargo.json?" + Date.now());
    cargoCfg = await r.json();
  } catch (e) {
    cargoCfg = null;
  }
  renderCargo();
}

function renderCargo() {
  const g = gT();
  $("ca-back").textContent = T[lang].back;
  $("ca-title").textContent = g.cargoTitle;
  $("ca-sub").textContent = g.cargoSub;
  $("ca-weight-l").textContent = g.weight;
  const types = (cargoCfg && cargoCfg.types) || {};
  const priced = Object.entries(types).filter(([, c]) => Number(c.usd_per_kg) > 0);
  $("ca-empty").textContent = g.noPrices;
  $("ca-empty").style.display = priced.length ? "none" : "block";
  $("ca-calc").style.display = priced.length ? "block" : "none";
  const list = $("ca-list");
  list.innerHTML = "";
  const kg = Number($("ca-weight").value) || 0;
  priced.forEach(([key, c]) => {
    const row = document.createElement("div");
    row.className = "rate-row";
    const est = kg > 0 ? ` · ${g.estimate}: <b>≈ ${Math.round(kg * c.usd_per_kg)} $</b>` : "";
    row.innerHTML = `<span><b></b><br><span class="lbl"></span></span><span class="val"></span>`;
    row.querySelector("b").textContent = g.cargoTypes[key] || key;
    row.querySelector(".lbl").innerHTML = `${g.days}: ${c.days || "—"} ${g.dayWord}${est}`;
    row.querySelector(".val").textContent = `${c.usd_per_kg} $ / ${g.perKg}`;
    list.appendChild(row);
  });
}

function openGoods() {
  renderGoods();
  show("goods");
}

function openGoodsPage(key) {
  if (key === "buyer" && tgUser && !$("bu-name").value) {
    $("bu-name").value = [tgUser.first_name, tgUser.last_name].filter(Boolean).join(" ");
  }
  show({ learn: "learn", buyer: "buyer", cargo: "cargo" }[key]);
}

function submitBuyer(e) {
  e.preventDefault();
  const data = {
    type: "buyer",
    service: "goods",
    lang,
    name: $("bu-name").value.trim(),
  };
  ["item", "desc", "qty", "price", "budget", "deadline", "city", "link"].forEach((k) => (data[k] = $("bu-" + k).value.trim()));
  // Telegram sendData chegarasi 4096 bayt
  if (new TextEncoder().encode(JSON.stringify(data)).length > 4000) return alert("Matn juda uzun — tavsifni qisqartiring.");
  submitData(data, () => $("bu-form").reset());
}
