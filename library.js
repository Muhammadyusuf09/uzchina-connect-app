// =====================================================================
// "📚 Kutubxona" (Tarjimon bo'limi ichida): HSK kitoblari va boshqalar.
// Ro'yxat books.json'dan o'qiladi (admin botda /kitob orqali qo'shadi).
// "Olish" bosilsa, kitob fayli bot chatiga yuboriladi.
// =====================================================================

const LIB_T = {
  uz: {
    opt: ["📚 Kutubxona", "HSK kitoblari — fayl botga keladi"],
    title: "📚 Kutubxona", sub: "Kitobni tanlang — fayl bot chatiga yuboriladi.",
    all: "Hammasi", other: "Boshqa", get: "📥 Olish", empty: "Bu bo‘limda hozircha kitob yo‘q. Tez orada qo‘shiladi!",
    outside: "Kitob faqat Telegram ichida yuboriladi.",
    levels: { hsk1: "~150 so‘z · boshlang‘ich", hsk2: "~300 so‘z", hsk3: "~600 so‘z · kundalik muloqot",
              hsk4: "~1200 so‘z · erkin suhbat", hsk5: "~2500 so‘z · gazeta, film", hsk6: "~5000 so‘z · yuqori daraja" },
  },
  ru: {
    opt: ["📚 Библиотека", "Книги HSK — файл придёт в бот"],
    title: "📚 Библиотека", sub: "Выберите книгу — файл придёт в чат бота.",
    all: "Все", other: "Другое", get: "📥 Получить", empty: "В этом разделе пока нет книг. Скоро добавим!",
    outside: "Книга отправляется только внутри Telegram.",
    levels: { hsk1: "~150 слов · начальный", hsk2: "~300 слов", hsk3: "~600 слов · бытовое общение",
              hsk4: "~1200 слов · свободная беседа", hsk5: "~2500 слов · газеты, фильмы", hsk6: "~5000 слов · высокий уровень" },
  },
  en: {
    opt: ["📚 Library", "HSK books — the file is sent to the bot"],
    title: "📚 Library", sub: "Choose a book — the file will be sent to your bot chat.",
    all: "All", other: "Other", get: "📥 Get", empty: "No books in this section yet — coming soon!",
    outside: "Books can only be sent inside Telegram.",
    levels: { hsk1: "~150 words · beginner", hsk2: "~300 words", hsk3: "~600 words · everyday communication",
              hsk4: "~1200 words · free conversation", hsk5: "~2500 words · newspapers, films", hsk6: "~5000 words · advanced" },
  },
  zh: {
    opt: ["📚 图书馆", "HSK 教材 — 文件发送到机器人"],
    title: "📚 图书馆", sub: "选择书籍，文件将发送到机器人聊天。",
    all: "全部", other: "其他", get: "📥 获取", empty: "该分类暂无书籍，敬请期待！",
    outside: "书籍只能在 Telegram 内发送。",
    levels: { hsk1: "约 150 词 · 入门", hsk2: "约 300 词", hsk3: "约 600 词 · 日常交流",
              hsk4: "约 1200 词 · 自由交谈", hsk5: "约 2500 词 · 报纸、电影", hsk6: "约 5000 词 · 高级" },
  },
};

let BOOKS = [];
let libLevel = "all";

function libT() { return LIB_T[lang] || LIB_T.uz; }

async function loadBooks() {
  try {
    const r = await fetch("books.json?v=" + Date.now());
    BOOKS = (await r.json()).books || [];
  } catch (e) { BOOKS = []; }
  renderLibrary();
}

function renderLibrary() {
  const t = libT();
  $("lib-back").textContent = T[lang].back;
  $("lib-title").textContent = t.title;
  $("lib-sub").textContent = t.sub;

  const chips = $("lib-chips");
  chips.innerHTML = "";
  ["all", "hsk1", "hsk2", "hsk3", "hsk4", "hsk5", "hsk6", "other"].forEach((k) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = k === "all" ? t.all : k === "other" ? t.other : "HSK " + k.slice(3);
    b.className = libLevel === k ? "on" : "";
    b.onclick = () => { libLevel = k; renderLibrary(); };
    chips.appendChild(b);
  });

  const info = $("lib-info");
  info.style.display = t.levels[libLevel] ? "block" : "none";
  info.textContent = t.levels[libLevel] ? `HSK ${libLevel.slice(3)}: ${t.levels[libLevel]}` : "";

  const list = $("lib-list");
  list.innerHTML = "";
  const books = BOOKS.filter((b) => libLevel === "all" || b.level === libLevel);
  if (!books.length) {
    const e = document.createElement("div");
    e.className = "note";
    e.style.padding = "24px 8px";
    e.textContent = t.empty;
    list.appendChild(e);
    return;
  }
  books.forEach((b) => {
    const el = document.createElement("div");
    el.className = "phrase";
    el.innerHTML = `<div class="ph-text"><div class="ph-mine"></div><div class="book-title"></div><div class="ph-mine book-desc"></div></div>
      <button type="button" class="book-get"></button>`;
    el.querySelector(".ph-mine").textContent = (b.level === "other" ? t.other : "HSK " + b.level.slice(3)) + (b.mb ? ` · ${b.mb} MB` : "");
    el.querySelector(".book-title").textContent = b.title;
    el.querySelector(".book-desc").textContent = b.desc || "";
    const btn = el.querySelector(".book-get");
    btn.textContent = t.get;
    btn.onclick = () => getBook(b.id);
    list.appendChild(el);
  });
}

function getBook(id) {
  if (IN_TG) tg.sendData(JSON.stringify({ type: "book", id, lang }));
  else if (confirm(libT().outside + "\n\n" + webT().openBot + "?")) window.open(BOT_LINK, "_blank");
}
