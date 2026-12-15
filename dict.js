// =====================================================================
// "🈶 Lug'at" (Tarjimon bo'limi ichida): HSK so'zlari — ro'yxat, qidiruv,
// ovoz va yodlash kartochkalari. hsk1.js … hsk4.js.
// =====================================================================

const DICT_T = {
  uz: { opt: ["🈶 HSK lug‘ati", "HSK 1–4 so‘zlari: pinyin, tarjima, ovoz, yodlash"], title: "🈶 HSK lug‘ati",
        sub: "So‘zni bosing — katta ko‘rsatiladi. 🔊 — talaffuz.", list: "📋 Ro‘yxat", cards: "🃏 Yodlash",
        search: "🔍 Qidirish: xitoycha, pinyin yoki tarjima", soon: "tez orada", none: "Hech narsa topilmadi",
        reveal: "👆 Ma’nosini ko‘rish uchun bosing", shuffle: "🔀 Aralashtirish", words: "so‘z" },
  ru: { opt: ["🈶 Словарь HSK", "Слова HSK 1–4: пиньинь, перевод, озвучка, карточки"], title: "🈶 Словарь HSK",
        sub: "Нажмите на слово — покажем крупно. 🔊 — произношение.", list: "📋 Список", cards: "🃏 Карточки",
        search: "🔍 Поиск: иероглиф, пиньинь или перевод", soon: "скоро", none: "Ничего не найдено",
        reveal: "👆 Нажмите, чтобы увидеть перевод", shuffle: "🔀 Перемешать", words: "слов" },
  en: { opt: ["🈶 HSK words", "HSK 1–4 words: pinyin, translation, pronunciation, flashcards"], title: "🈶 HSK words",
        sub: "Tap a word to show it large, 🔊 to hear it.", list: "📋 List", cards: "🃏 Flashcards",
        search: "🔍 Search: character, pinyin or translation", soon: "Coming soon", none: "Nothing found", reveal: "👆 Tap to see the meaning",
        shuffle: "🔀 Shuffle", words: "words" },
  zh: { opt: ["🈶 HSK 词汇", "HSK 1–4 词汇：拼音、翻译、发音、记忆卡"], title: "🈶 HSK 词汇",
        sub: "点击词语放大显示，🔊 发音。", list: "📋 列表", cards: "🃏 记忆卡",
        search: "🔍 搜索：汉字、拼音或翻译", soon: "即将推出", none: "未找到", reveal: "👆 点击查看释义",
        shuffle: "🔀 打乱", words: "词" },
};
const DICT_LEVELS = {
  hsk1: typeof HSK1 !== "undefined" ? HSK1 : [],
  hsk2: typeof HSK2 !== "undefined" ? HSK2 : [],
  hsk3: typeof HSK3 !== "undefined" ? HSK3 : [],
  hsk4: typeof HSK4 !== "undefined" ? HSK4 : [],
};

let dictLevel = "hsk1";
let dictMode = "list";
let dictQuery = "";
let deck = [];
let deckPos = 0;
let deckShown = false;

function dictT() { return DICT_T[lang] || DICT_T.uz; }
function meaning(w) { return lang === "ru" ? w[3] : lang === "uz" ? w[2] : `${w[2]} · ${w[3]}`; }
// tonsiz pinyin: "nǐ hǎo" -> "ni hao"
function plain(s) { return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); }

function renderDict() {
  const t = dictT();
  $("di-back").textContent = T[lang].back;
  $("di-title").textContent = t.title;
  $("di-sub").textContent = t.sub;
  $("di-search").placeholder = t.search;

  const chips = $("di-chips");
  chips.innerHTML = "";
  for (let i = 1; i <= 6; i++) {
    const k = "hsk" + i;
    const b = document.createElement("button");
    b.type = "button";
    const ready = DICT_LEVELS[k] && DICT_LEVELS[k].length;
    b.textContent = ready ? `HSK ${i} · ${DICT_LEVELS[k].length}` : `HSK ${i} · ${t.soon}`;
    b.className = dictLevel === k ? "on" : "";
    b.disabled = !ready;
    if (!ready) b.style.opacity = ".5";
    b.onclick = () => { dictLevel = k; deck = []; renderDict(); };
    chips.appendChild(b);
  }

  const modes = $("di-modes");
  modes.innerHTML = "";
  [["list", t.list], ["cards", t.cards]].forEach(([k, label]) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = label;
    b.className = dictMode === k ? "on" : "";
    b.onclick = () => { dictMode = k; renderDict(); };
    modes.appendChild(b);
  });

  $("di-listbox").style.display = dictMode === "list" ? "block" : "none";
  $("di-cardbox").style.display = dictMode === "cards" ? "block" : "none";
  if (dictMode === "list") renderDictList(); else renderCard();
}

function renderDictList() {
  const words = DICT_LEVELS[dictLevel] || [];
  const q = plain(dictQuery.trim()).replace(/\s+/g, "");
  const found = !q ? words : words.filter((w) =>
    w[0].includes(dictQuery.trim()) ||
    plain(w[1]).replace(/[\s']/g, "").includes(q) ||
    plain(w[2]).includes(plain(dictQuery.trim())) ||
    plain(w[3]).includes(plain(dictQuery.trim())));
  const list = $("di-list");
  list.innerHTML = "";
  if (!found.length) {
    list.innerHTML = `<div class="note" style="padding:24px 8px"></div>`;
    list.firstChild.textContent = dictT().none;
    return;
  }
  found.forEach((w) => {
    const el = document.createElement("div");
    el.className = "phrase";
    el.innerHTML = `<div class="word-zh"></div><div class="ph-text"><div class="ph-py"></div><div class="word-mean"></div></div>
      <button type="button" class="ph-say">🔊</button>`;
    el.querySelector(".word-zh").textContent = w[0];
    el.querySelector(".ph-py").textContent = w[1];
    el.querySelector(".word-mean").textContent = meaning(w);
    el.querySelector(".word-zh").onclick = el.querySelector(".ph-text").onclick = () => showPhrase(w[0], w[1], meaning(w));
    el.querySelector(".ph-say").onclick = () => sayChinese(w[0]);
    list.appendChild(el);
  });
}

function shuffleDeck() {
  deck = [...(DICT_LEVELS[dictLevel] || [])];
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  deckPos = 0;
  deckShown = false;
}

function renderCard() {
  const t = dictT();
  if (!deck.length) shuffleDeck();
  const w = deck[deckPos];
  $("fc-count").textContent = `${deckPos + 1} / ${deck.length}`;
  $("fc-zh").textContent = w[0];
  $("fc-py").textContent = deckShown ? w[1] : "";
  $("fc-mean").textContent = deckShown ? meaning(w) : t.reveal;
  $("fc-mean").style.color = deckShown ? "" : "var(--hint)";
  $("fc-shuffle").textContent = t.shuffle;
}

function cardStep(d) {
  deckPos = (deckPos + d + deck.length) % deck.length;
  deckShown = false;
  renderCard();
}
