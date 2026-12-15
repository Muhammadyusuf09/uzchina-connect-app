// =====================================================================
// Sayt rejimi: Telegram'dan tashqarida (oddiy brauzerda) ochilganda
// arizalar o'z serverimizga (/api/request) yuboriladi, telefon raqami so'raladi.
// Telegram ichida esa avvalgidek botga (sendData) boradi.
// =====================================================================

const BOT_LINK = "https://t.me/uzchina_connect_uz_bot";
const WEB_T = {
  uz: { title: "📞 Siz bilan qanday bog‘lanamiz?", phone: "Telefon raqamingiz", phonePh: "+998 90 123 45 67",
        tg: "Telegram (ixtiyoriy)", tgPh: "@username", send: "Yuborish", cancel: "Bekor qilish",
        badPhone: "Telefon raqamini to‘g‘ri kiriting.", fail: "Yuborib bo‘lmadi. Internetni tekshiring yoki Telegram bot orqali yozing.",
        noServer: "Bu sahifadan ariza yuborib bo‘lmaydi. Telegram bot orqali yuboring:", openBot: "🤖 Telegram botni ochish",
        privacy: "Raqamingiz faqat ariza bo‘yicha bog‘lanish uchun ishlatiladi." },
  ru: { title: "📞 Как с вами связаться?", phone: "Ваш телефон", phonePh: "+998 90 123 45 67",
        tg: "Telegram (необязательно)", tgPh: "@username", send: "Отправить", cancel: "Отмена",
        badPhone: "Введите номер телефона правильно.", fail: "Не удалось отправить. Проверьте интернет или напишите в Telegram-бот.",
        noServer: "С этой страницы заявку отправить нельзя. Отправьте через Telegram-бот:", openBot: "🤖 Открыть Telegram-бот",
        privacy: "Номер используется только для связи по заявке." },
  en: { title: "📞 How can we contact you?", phone: "Your phone", phonePh: "+998 90 123 45 67",
        tg: "Telegram (optional)", tgPh: "@username", send: "Send", cancel: "Cancel",
        badPhone: "Please enter a valid phone number.", fail: "Could not send. Check your internet or write to our Telegram bot.",
        noServer: "Requests cannot be sent from this page. Please use the Telegram bot:", openBot: "🤖 Open Telegram bot",
        privacy: "Your number is used only to contact you about this request." },
  zh: { title: "📞 我们如何联系您？", phone: "您的电话", phonePh: "+998 90 123 45 67",
        tg: "Telegram（可选）", tgPh: "@username", send: "提交", cancel: "取消",
        badPhone: "请输入正确的电话号码。", fail: "发送失败。请检查网络或通过 Telegram 机器人联系。",
        noServer: "此页面无法提交申请，请通过 Telegram 机器人提交：", openBot: "🤖 打开 Telegram 机器人",
        privacy: "号码仅用于就申请与您联系。" },
};
let webPending = null;
let webOnDone = null;

function webT() { return WEB_T[lang] || WEB_T.uz; }

// Hamma formalar shu funksiya orqali yuboradi
function submitData(data, onDone) {
  if (IN_TG) {
    tg.sendData(JSON.stringify(data)); // botga yuboradi va oynani yopadi
    return;
  }
  webPending = data;
  webOnDone = onDone || null;
  const t = webT();
  $("w-title").textContent = t.title;
  $("w-phone-l").textContent = t.phone;
  $("w-phone").placeholder = t.phonePh;
  $("w-tg-l").textContent = t.tg;
  $("w-tg").placeholder = t.tgPh;
  $("w-send").textContent = t.send;
  $("w-cancel").textContent = t.cancel;
  $("w-privacy").textContent = t.privacy;
  $("w-err").textContent = "";
  $("w-bot").style.display = "none";
  $("w-phone").value = localStorage.getItem("webPhone") || "";
  $("w-tg").value = localStorage.getItem("webTg") || "";
  $("webdlg").style.display = "flex";
}

async function webSend(e) {
  e.preventDefault();
  const t = webT();
  const phone = $("w-phone").value.trim();
  const digits = phone.replace(/\D/g, "");
  if (digits.length < 9 || digits.length > 15) return ($("w-err").textContent = t.badPhone);
  const tgName = $("w-tg").value.trim().replace(/^@/, "").slice(0, 40);
  $("w-send").disabled = true;
  try {
    const r = await fetch("/api/request", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ data: webPending, phone, tg: tgName, site: $("w-site").value }),
    });
    if (r.status === 404 || r.status === 405) { // GitHub Pages: serveri yo'q
      $("w-err").textContent = t.noServer;
      $("w-bot").textContent = t.openBot;
      $("w-bot").style.display = "block";
      return;
    }
    const j = await r.json().catch(() => ({}));
    if (!r.ok || !j.ok) return ($("w-err").textContent = j.error || t.fail);
    localStorage.setItem("webPhone", phone);
    localStorage.setItem("webTg", tgName);
    $("webdlg").style.display = "none";
    if (webOnDone) webOnDone();
    $("t-sent2").textContent = `#${j.id} · ${T[lang].sent2}`;
    show("sent");
  } catch (err) {
    $("w-err").textContent = t.fail;
  } finally {
    $("w-send").disabled = false;
  }
}
