/* طمأنينة — بطاقة الآية
   لمس أي آية يفتح هذه البطاقة: التفسير، الاستماع للآية، مشاركتها كصورة،
   ووضع علامة للرجوع إليها. تعتمد على ما يوفره التطبيق: loadTafsir للشرح،
   وquranData لحساب رقم الآية في المصحف كله من أجل ملف الصوت. */

(function () {
  const AUDIO_BASE = "https://cdn.islamic.network/quran/audio/128/ar.alafasy/";
  const TAFSIR_API = "https://api.alquran.cloud/v1/ayah/";

  let sheet = null;
  let backdrop = null;
  let audio = null;
  let audioAyah = 0;
  let onClose = null;

  const tafsirCache = new Map();

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  /* أيقونات مرسومة بدل الرموز التعبيرية، فتظهر واحدة على كل جهاز */
  const ICONS = {
    listen:
      '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h3l4 4V5L7 9H4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18 6a8.5 8.5 0 0 1 0 12"/></svg>',
    tafsir:
      '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6.5C10.5 5.3 8.6 4.8 6 4.8v13c2.6 0 4.5.5 6 1.7 1.5-1.2 3.4-1.7 6-1.7v-13c-2.6 0-4.5.5-6 1.7z"/><path d="M12 6.5v13"/></svg>',
    share:
      '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="3.5" width="17" height="17" rx="3"/><circle cx="8.5" cy="8.5" r="1.4"/><path d="M20 15l-4.5-4.5L7 19"/></svg>',
    mark:
      '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 4h11a1 1 0 0 1 1 1v15l-6.5-4-6.5 4V5a1 1 0 0 1 1-1z"/></svg>',
  };

  function icon(name) {
    const span = document.createElement("span");
    span.className = "vs-ico";
    span.innerHTML = ICONS[name] || "";
    return span;
  }

  function arabicDigits(value) {
    return String(value).replace(/[0-9]/g, d => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);
  }

  function surahName(surahId) {
    const info = window.quranData && window.quranData[surahId - 1];
    if (info && info.name) return info.name;
    return "سورة " + surahId;
  }

  /* رقم الآية في المصحف كله، وهو ما تسميه ملفات الصوت */
  function globalAyahNumber(surahId, ayah) {
    const data = window.quranData;
    if (!Array.isArray(data)) return ayah;
    let total = 0;
    for (let i = 0; i < surahId - 1 && i < data.length; i++) {
      total += data[i].ayahs.length;
    }
    return total + ayah;
  }

  function toast(message) {
    let node = document.querySelector(".vs-toast");
    if (!node) {
      node = el("div", "vs-toast");
      document.body.append(node);
    }
    node.textContent = message;
    node.classList.add("show");
    clearTimeout(node._timer);
    node._timer = setTimeout(() => node.classList.remove("show"), 2400);
  }

  async function tafsirFor(surahId, ayah) {
    const key = surahId + ":" + ayah;
    if (tafsirCache.has(key)) return tafsirCache.get(key);
    const response = await fetch(TAFSIR_API + key + "/ar.muyassar", { mode: "cors" });
    if (!response.ok) throw new Error("tafsir " + response.status);
    const payload = await response.json();
    const text = payload && payload.data && payload.data.text;
    if (!text) throw new Error("empty tafsir");
    tafsirCache.set(key, text);
    return text;
  }

  /* ============ مشاركة الآية كصورة ============ */

  function wrapLines(ctx, text, maxWidth) {
    const words = text.split(/\s+/).filter(Boolean);
    const lines = [];
    let line = "";
    words.forEach(word => {
      const candidate = line ? line + " " + word : word;
      if (ctx.measureText(candidate).width > maxWidth && line) {
        lines.push(line);
        line = word;
      } else {
        line = candidate;
      }
    });
    if (line) lines.push(line);
    return lines;
  }

  async function verseImage(surahId, ayah, text) {
    const width = 1080;
    const height = 1350;
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");

    try {
      await document.fonts.load('40px "Amiri Quran"');
      await document.fonts.load('28px "Amiri"');
    } catch (_) {}

    /* الورق */
    const paper = ctx.createLinearGradient(0, 0, 0, height);
    paper.addColorStop(0, "#FCF8EE");
    paper.addColorStop(1, "#F3EBD6");
    ctx.fillStyle = paper;
    ctx.fillRect(0, 0, width, height);

    /* الإطار */
    ctx.strokeStyle = "rgba(139,106,42,0.75)";
    ctx.lineWidth = 3;
    ctx.strokeRect(34, 34, width - 68, height - 68);
    ctx.strokeStyle = "rgba(139,106,42,0.35)";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(48, 48, width - 96, height - 96);

    ctx.textAlign = "center";
    ctx.direction = "rtl";

    /* اسم السورة ورقم الآية */
    ctx.fillStyle = "#8B6A2A";
    ctx.font = '34px "Amiri", serif';
    ctx.fillText("سُورَة " + surahName(surahId), width / 2, 140);
    ctx.fillStyle = "#2B2419";
    ctx.font = '24px "Amiri", serif';
    ctx.fillText("الآية " + arabicDigits(ayah), width / 2, 182);

    /* الآية */
    ctx.fillStyle = "#2B2419";
    ctx.font = '40px "Amiri Quran", serif';
    ctx.textBaseline = "middle";
    const maxWidth = width - 200;
    const lines = wrapLines(ctx, text, maxWidth);
    const lineHeight = 74;
    const blockHeight = lines.length * lineHeight;
    let y = Math.max(300, (height - blockHeight) / 2);
    lines.forEach(line => {
      ctx.fillText(line, width / 2, y);
      y += lineHeight;
    });

    /* التوقيع */
    ctx.textBaseline = "alphabetic";
    ctx.fillStyle = "rgba(139,106,42,0.9)";
    ctx.font = '26px "Amiri", serif';
    ctx.fillText("طمأنينة", width / 2, height - 110);
    ctx.fillStyle = "rgba(43,36,25,0.45)";
    ctx.font = '20px "Amiri", serif';
    ctx.fillText("أذكارك معك، في كل وقت", width / 2, height - 74);

    return new Promise(resolve => canvas.toBlob(blob => resolve(blob), "image/png"));
  }

  async function shareVerse(surahId, ayah, text) {
    const blob = await verseImage(surahId, ayah, text);
    if (!blob) throw new Error("no image");
    const name = `ayah-${surahId}-${ayah}.png`;
    const file = new File([blob], name, { type: "image/png" });

    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({
        files: [file],
        title: "سورة " + surahName(surahId) + " — الآية " + ayah,
      });
      return "shared";
    }

    const url = URL.createObjectURL(blob);
    const link = el("a");
    link.href = url;
    link.download = name;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    return "downloaded";
  }

  /* ============ البطاقة ============ */

  function build() {
    backdrop = el("div", "vs-backdrop");
    backdrop.addEventListener("click", close);

    sheet = el("div", "vs-sheet");
    sheet.setAttribute("role", "dialog");
    sheet.setAttribute("aria-modal", "true");

    const head = el("div", "vs-head");
    const title = el("h3", "vs-title");
    const closeBtn = el("button", "vs-close", "✕");
    closeBtn.type = "button";
    closeBtn.setAttribute("aria-label", "إغلاق");
    closeBtn.addEventListener("click", close);
    head.append(title, closeBtn);

    const verse = el("p", "vs-verse");

    const actions = el("div", "vs-actions");
    const makeAction = (id, iconName, label) => {
      const button = el("button", "vs-action");
      button.type = "button";
      button.dataset.act = id;
      button.append(icon(iconName), el("span", "", label));
      actions.append(button);
      return button;
    };
    const listenBtn = makeAction("listen", "listen", "استماع");
    const tafsirBtn = makeAction("tafsir", "tafsir", "تفسير");
    const shareBtn = makeAction("share", "share", "مشاركة");
    const markBtn = makeAction("mark", "mark", "وضع علامة");

    const body = el("div", "vs-body");

    sheet.append(head, verse, actions, body);
    document.body.append(backdrop, sheet);

    listenBtn.addEventListener("click", () => toggleAudio(body, listenBtn));
    tafsirBtn.addEventListener("click", () => showTafsir(body, tafsirBtn));
    shareBtn.addEventListener("click", () => share(body, shareBtn));
    markBtn.addEventListener("click", () => mark(body, markBtn));

    return { title, verse, body, listenBtn, tafsirBtn, shareBtn, markBtn };
  }

  let current = null;
  let parts = null;
  let tafsirModal = null;

  /* نافذة التفسير: بطاقة فوق الصفحة، تُغلق بزر، والصفحة لا تتحرك تحتها */
  function tafsirDialog() {
    if (tafsirModal) return tafsirModal;

    const overlay = el("div", "vs-modal");
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");

    const card = el("div", "vs-modal-card");
    const head = el("div", "vs-modal-head");
    const title = el("h3", "vs-modal-title");
    const closeBtn = el("button", "vs-modal-close", "إغلاق");
    closeBtn.type = "button";
    head.append(title, closeBtn);

    const body = el("div", "vs-modal-body");
    card.append(head, body);
    overlay.append(card);
    document.body.append(overlay);

    const hide = () => {
      overlay.classList.remove("open");
      document.body.classList.remove("vs-modal-open");
    };
    closeBtn.addEventListener("click", hide);
    overlay.addEventListener("click", event => {
      if (event.target === overlay) hide();
    });

    tafsirModal = { overlay, title, body, hide };
    return tafsirModal;
  }

  async function openTafsirDialog(surahId, ayah) {
    const dialog = tafsirDialog();
    dialog.title.textContent = "تفسير سورة " + surahName(surahId) + " — الآية " + arabicDigits(ayah);
    dialog.body.replaceChildren(el("p", "vs-muted", "جارٍ تحميل التفسير…"));
    document.body.classList.add("vs-modal-open");
    dialog.overlay.classList.add("open");

    try {
      const text = await tafsirFor(surahId, ayah);
      dialog.body.replaceChildren(
        el("p", "vs-tafsir-text", text),
        el("p", "vs-muted", "تفسير الميسر — من واجهة AlQuran Cloud.")
      );
    } catch (_) {
      const retry = el("button", "vs-retry", "إعادة المحاولة");
      retry.type = "button";
      retry.addEventListener("click", () => openTafsirDialog(surahId, ayah));
      dialog.body.replaceChildren(el("p", "vs-muted", "تعذر تحميل التفسير."), retry);
    }
  }

  function open(surahId, ayah, text) {
    if (!parts) parts = build();
    current = { surahId, ayah, text };

    stopAudio();
    parts.title.textContent = "سورة " + surahName(surahId) + " — الآية " + arabicDigits(ayah);
    parts.verse.textContent = text;
    parts.body.replaceChildren();

    const marked = typeof window.quranMark === "function" && window.quranMark();
    const isMarked = marked && marked.surah === surahId && marked.ayah === ayah;
    parts.markBtn.classList.toggle("on", !!isMarked);
    parts.markBtn.setAttribute("aria-pressed", isMarked ? "true" : "false");
    parts.listenBtn.classList.remove("on");

    document.body.classList.add("vs-open");
    /* الإظهار فورًا بعد إجبار المتصفح على حساب الحالة الأولى، حتى تلعب الحركة
       ولا يبقى الكارت مخفيًا لو لم يأتِ إطار الرسم التالي (تبويب في الخلفية مثلًا) */
    void sheet.offsetWidth;
    backdrop.classList.add("open");
    sheet.classList.add("open");
  }

  function close() {
    if (!sheet) return;
    if (tafsirModal) tafsirModal.hide();
    stopAudio();
    sheet.classList.remove("open");
    backdrop.classList.remove("open");
    document.body.classList.remove("vs-open");
    if (onClose) onClose();
  }

  /* ============ الأفعال ============ */

  function stopAudio() {
    if (audio) {
      audio.pause();
      audio = null;
    }
    audioAyah = 0;
    if (parts && parts.listenBtn) parts.listenBtn.classList.remove("on");
  }

  function toggleAudio(body, button) {
    if (!current) return;
    if (audio && audioAyah === current.ayah && !audio.paused) {
      audio.pause();
      button.classList.remove("on");
      return;
    }

    if (!audio || audioAyah !== current.ayah) {
      stopAudio();
      const number = globalAyahNumber(current.surahId, current.ayah);
      audio = new Audio(AUDIO_BASE + number + ".mp3");
      audio.preload = "auto";
      audioAyah = current.ayah;
      audio.addEventListener("ended", () => {
        button.classList.remove("on");
      });
      audio.addEventListener("error", () => {
        button.classList.remove("on");
        toast("تعذر تحميل التلاوة، تحقق من الاتصال");
      });
    }

    const playing = audio.play();
    if (playing && playing.catch) {
      playing.catch(() => {
        button.classList.remove("on");
        toast("تعذر تشغيل التلاوة");
      });
    }
    button.classList.add("on");

    if (!body.querySelector(".vs-audio")) {
      const bar = el("div", "vs-audio");
      bar.append(
        el("span", "", "تلاوة مشاري راشد العفاسي"),
        el("span", "vs-muted", "الآية " + arabicDigits(current.ayah))
      );
      body.append(bar);
    }
  }

  function showTafsir(body, button) {
    if (!current) return;
    button.classList.add("on");
    openTafsirDialog(current.surahId, current.ayah);
    setTimeout(() => button.classList.remove("on"), 400);
  }

  async function share(body, button) {
    if (!current) return;
    button.classList.add("on");
    try {
      const result = await shareVerse(current.surahId, current.ayah, current.text);
      if (result === "downloaded") toast("تم تنزيل صورة الآية");
    } catch (error) {
      if (error && error.name === "AbortError") {
        /* المستخدم أغلق نافذة المشاركة */
      } else {
        toast("تعذر تجهيز الصورة");
      }
    } finally {
      button.classList.remove("on");
    }
  }

  function mark(body, button) {
    if (!current) return;
    if (typeof window.saveQuranMark === "function") {
      window.saveQuranMark(current.surahId, current.ayah);
    }
    button.classList.add("on");
    button.setAttribute("aria-pressed", "true");
    toast("تم وضع العلامة عند " + surahName(current.surahId) + " — الآية " + arabicDigits(current.ayah));
    if (body) body.replaceChildren();
  }

  window.VerseSheet = { open, close };
})();
