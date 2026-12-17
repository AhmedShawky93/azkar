/* =========================================================
   طمأنينة — v4
   التثبيت على الشاشة الرئيسية، الأذان والتنبيهات، اتجاه القبلة،
   صوت القرآن، والتفسير.
   ملف مستقل يعتمد على الدوال العامة المعرّفة في main.js،
   ويستخدم مفاتيح تخزين خاصة به حتى لا يمس بيانات المستخدم.
   ========================================================= */
"use strict";

(function () {
  /* ===================== ثوابت ===================== */

  const K_ADHAN = "azkar:adhanSettings";
  const K_TIMINGS = "azkar:timingsCache";
  const K_POS = "azkar:quranAudioPos";
  const K_FIRED = "azkar:adhanFired";
  const K_INSTALL = "azkar:installDismissed";
  const K_PT = "azkar:prayerTimesSettings";

  const PRAYERS = [
    ["Fajr", "الفجر"],
    ["Dhuhr", "الظهر"],
    ["Asr", "العصر"],
    ["Maghrib", "المغرب"],
    ["Isha", "العشاء"]
  ];

  const ADHAN_URL = "https://www.islamcan.com/audio/adhan/azan1.mp3";
  const AUDIO_BASE = "https://cdn.islamic.network/quran/audio-surah/128/ar.alafasy/";
  const RECITER = "مشاري راشد العفاسي";
  const TAFSIR_API = "https://api.alquran.cloud/v1/ayah/";
  const KAABA = { lat: 21.4225, lng: 39.8262 };

  /* ===================== أدوات صغيرة ===================== */

  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const value = JSON.parse(raw);
      return value && typeof value === "object" ? value : fallback;
    } catch {
      return fallback;
    }
  }

  function writeJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* التخزين غير متاح */
    }
  }

  function dayStamp(date) {
    const d = date || new Date();
    return [
      d.getFullYear(),
      String(d.getMonth() + 1).padStart(2, "0"),
      String(d.getDate()).padStart(2, "0")
    ].join("-");
  }

  function clock(seconds) {
    const total = Math.max(0, Math.round(Number(seconds) || 0));
    const m = Math.floor(total / 60);
    const s = total % 60;
    return arabicDigits(m + ":" + String(s).padStart(2, "0"));
  }

  function km(value) {
    return arabicDigits(Math.round(value).toLocaleString("en-US"));
  }

  function field(label, control, hint) {
    const wrap = element("div", "v4-field");
    wrap.append(element("span", "v4-field-label", label), control);
    if (hint) wrap.append(element("small", "muted", hint));
    return wrap;
  }

  function switchRow(label, sub, checked, onChange) {
    const row = element("div", "v4-row");
    const text = element("div", "v4-row-text");
    text.append(element("strong", "", label));
    if (sub) text.append(element("small", "muted", sub));

    const control = element("button", "v4-switch");
    control.type = "button";
    control.setAttribute("role", "switch");
    control.setAttribute("aria-checked", String(!!checked));
    control.setAttribute("aria-label", label);
    control.append(element("span", "v4-knob"));
    control.addEventListener("click", () => {
      const next = control.getAttribute("aria-checked") !== "true";
      control.setAttribute("aria-checked", String(next));
      onChange(next);
    });

    row.append(text, control);
    return row;
  }

  /* ===================== إعدادات الأذان ===================== */

  function adhanSettings() {
    const raw = readJSON(K_ADHAN, {});
    const enabled = {};
    PRAYERS.forEach(([key]) => {
      enabled[key] = raw.enabled && typeof raw.enabled === "object"
        ? raw.enabled[key] !== false
        : true;
    });
    return {
      enabled,
      notify: raw.notify === true,
      volume: typeof raw.volume === "number"
        ? Math.min(1, Math.max(0, raw.volume))
        : 0.9
    };
  }

  function saveAdhanSettings(next) {
    writeJSON(K_ADHAN, next);
  }

  /* ===================== مواقيت الصلاة ===================== */

  function prayerSettings() {
    return readJSON(K_PT, {});
  }

  let timingsPromise = null;

  function fetchTimings(force) {
    if (timingsPromise && !force) return timingsPromise;

    timingsPromise = (async () => {
      const settings = prayerSettings();
      const method = Number(settings.method) || 5;
      const coords = settings.coords && Number(settings.coords.lat)
        ? { lat: Number(settings.coords.lat), lng: Number(settings.coords.lng) }
        : null;
      const city = typeof settings.city === "string" ? settings.city.trim() : "";
      const country = typeof settings.country === "string" ? settings.country.trim() : "";

      const stamp = [
        dayStamp(),
        method,
        coords ? coords.lat + "," + coords.lng : city + "/" + country
      ].join("|");

      const cache = readJSON(K_TIMINGS, {});
      if (!force && cache.stamp === stamp && cache.timings) return cache.timings;

      let url = "";
      if (coords) {
        url = "https://api.aladhan.com/v1/timings?latitude=" + coords.lat +
          "&longitude=" + coords.lng + "&method=" + method;
      } else if (city && country) {
        url = "https://api.aladhan.com/v1/timingsByCity?city=" +
          encodeURIComponent(city) + "&country=" + encodeURIComponent(country) +
          "&method=" + method;
      } else {
        return null;
      }

      try {
        const response = await fetch(url);
        if (!response.ok) throw new Error("http " + response.status);
        const payload = await response.json();
        const raw = payload && payload.data && payload.data.timings;
        if (!raw) throw new Error("empty");

        const timings = {};
        PRAYERS.forEach(([key]) => {
          timings[key] = String(raw[key] || "").split(" ")[0];
        });
        timings.Sunrise = String(raw.Sunrise || "").split(" ")[0];

        writeJSON(K_TIMINGS, { stamp, timings, savedAt: new Date().toISOString() });
        return timings;
      } catch {
        // لو فشل الاتصال نستخدم آخر مواقيت محفوظة لنفس اليوم إن وُجدت
        if (cache.timings && cache.stamp && cache.stamp.split("|")[0] === dayStamp()) {
          return cache.timings;
        }
        return null;
      }
    })();

    return timingsPromise;
  }

  /* أوقات الصلاة تُعرض بأرقام لاتينية مثل ويدجت المواقيت في الرئيسية،
     لأن ٥ و٠ متشابهتان في بعض الخطوط العربية عند الأحجام الصغيرة. */
  function minutesToClock(value) {
    const parts = String(value || "").split(":");
    if (parts.length < 2) return "";
    const h = Number(parts[0]);
    const m = Number(parts[1]);
    if (!Number.isFinite(h) || !Number.isFinite(m)) return "";
    return (h % 12 === 0 ? 12 : h % 12) + ":" + String(m).padStart(2, "0") +
      (h >= 12 ? " م" : " ص");
  }

  function nextPrayer(timings) {
    if (!timings) return null;
    const now = new Date();
    for (const [key, label] of PRAYERS) {
      const value = timings[key];
      if (!value) continue;
      const [h, m] = value.split(":").map(Number);
      const at = new Date(now);
      at.setHours(h, m, 0, 0);
      const diff = at.getTime() - now.getTime();
      if (diff >= 0) return { key, label, at, diff };
    }
    return null;
  }

  /* ===================== صوت الأذان ===================== */

  let adhanAudio = null;
  let adhanUnlocked = false;

  function adhanElement() {
    if (!adhanAudio) {
      adhanAudio = new Audio(ADHAN_URL);
      adhanAudio.preload = "none";
      adhanAudio.className = "v4-audio";
      adhanAudio.setAttribute("playsinline", "");
      adhanAudio.setAttribute("data-role", "adhan");
      document.body.append(adhanAudio);
    }
    return adhanAudio;
  }

  function playAdhan(quiet) {
    const audio = adhanElement();
    audio.volume = adhanSettings().volume;
    try {
      audio.currentTime = 0;
    } catch {
      /* الملف لم يُحمَّل بعد */
    }
    const attempt = audio.play();
    if (attempt && attempt.catch) {
      attempt.catch(() => {
        if (!quiet) {
          toast("المتصفح منع التشغيل التلقائي. اضغط «جرّب الأذان» مرة واحدة لتفعيل الصوت.");
        }
      });
    }
  }

  function unlockAdhan() {
    if (adhanUnlocked) return;
    adhanUnlocked = true;
    try {
      const audio = adhanElement();
      audio.muted = true;
      const attempt = audio.play();
      if (attempt && attempt.then) {
        attempt.then(() => {
          audio.pause();
          audio.currentTime = 0;
          audio.muted = false;
        }).catch(() => {
          audio.muted = false;
        });
      } else {
        audio.muted = false;
      }
    } catch {
      /* تجاهل */
    }
  }

  /* ===================== جدولة التنبيه ===================== */

  let schedulerStarted = false;

  async function checkAdhan() {
    const settings = adhanSettings();
    const anyEnabled = PRAYERS.some(([key]) => settings.enabled[key]);
    if (!anyEnabled) return;

    const timings = await fetchTimings(false);
    if (!timings) return;

    const now = new Date();
    const fired = readJSON(K_FIRED, {});

    for (const [key, label] of PRAYERS) {
      if (!settings.enabled[key]) continue;
      const value = timings[key];
      if (!value) continue;

      const [h, m] = value.split(":").map(Number);
      const at = new Date(now);
      at.setHours(h, m, 0, 0);
      const diff = now.getTime() - at.getTime();

      // نافذة دقيقتين بعد دخول الوقت
      if (diff < 0 || diff > 120000) continue;

      const token = dayStamp() + ":" + key;
      if (fired[token]) continue;
      fired[token] = Date.now();
      writeJSON(K_FIRED, fired);

      playAdhan(true);

      // الإشعار يعمل والتطبيق مفتوح أمام المستخدم فقط
      if (
        settings.notify &&
        document.visibilityState === "visible" &&
        "Notification" in window &&
        Notification.permission === "granted"
      ) {
        try {
          new Notification("حان وقت صلاة " + label, {
            body: "الله أكبر، حان وقت صلاة " + label + " (" + minutesToClock(value) + ").",
            icon: "icon-192.png",
            badge: "favicon-32.png",
            tag: "tamanina-prayer-" + key,
            lang: "ar",
            dir: "rtl"
          });
        } catch {
          /* بعض المتصفحات ترفض إنشاء الإشعار */
        }
      }
    }
  }

  function startScheduler() {
    if (schedulerStarted) return;
    schedulerStarted = true;
    setTimeout(() => { checkAdhan(); }, 4000);
    setInterval(() => { checkAdhan(); }, 30000);
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") checkAdhan();
    });
  }

  /* ===================== صفحة الأذان ===================== */

  function renderAdhanPage() {
    const view = $("view");
    const settings = adhanSettings();

    view.append(heading("الأذان والتنبيهات",
      "تشغيل الأذان عند دخول وقت الصلاة، وتنبيه من المتصفح."));

    const limits = element("section", "box v4-warn");
    limits.append(
      element("h3", "", "ما يعمل فعلًا وما لا يعمل"),
      element("p", "",
        "التنبيه هنا يعمل والتطبيق مفتوح أمامك على الشاشة فقط. " +
        "لا يصلك شيء والتطبيق مغلق، ولا والشاشة مقفولة، ولا بعد الخروج منه. " +
        "هذا ليس منبهًا في نظام الهاتف، ولا يبعت إشعارات من سيرفر."),
      element("p", "muted",
        "لو محتاج تنبيهًا مضمونًا في كل الأحوال، استخدم منبه الصلاة في نظام الموبايل نفسه.")
    );
    view.append(limits);

    /* التنبيهات */
    const notifyBox = element("section", "box");
    notifyBox.append(element("h2", "", "تنبيهات المتصفح"));

    const permission = ("Notification" in window) ? Notification.permission : "unsupported";
    const status = element("p", "muted", "");
    const actions = element("div", "row");

    function paintPermission() {
      if (permission === "unsupported") {
        status.textContent = "المتصفح لا يدعم التنبيهات.";
        return;
      }
      if (Notification.permission === "granted") {
        status.textContent = settings.notify
          ? "التنبيهات مفعّلة، وتعمل والتطبيق مفتوح أمامك."
          : "الإذن ممنوح، والتنبيهات متوقفة. فعّلها من المفتاح.";
      } else if (Notification.permission === "denied") {
        status.textContent = "التنبيهات مرفوضة من إعدادات المتصفح لهذا الموقع.";
      } else {
        status.textContent = "لم يُطلب الإذن بعد.";
      }
    }

    if (permission !== "unsupported" && Notification.permission !== "granted") {
      actions.append(button("السماح بالتنبيهات", async () => {
        try {
          await Notification.requestPermission();
        } catch {
          /* تجاهل */
        }
        paintPermission();
        render();
      }, "primary"));
    }

    notifyBox.append(
      switchRow("تنبيه عند دخول الوقت",
        "إشعار من المتصفح، والتطبيق مفتوح فقط.",
        settings.notify,
        value => {
          const next = adhanSettings();
          next.notify = value;
          saveAdhanSettings(next);
          paintPermission();
          if (value && "Notification" in window && Notification.permission === "default") {
            Notification.requestPermission().then(() => { paintPermission(); }).catch(() => {});
          }
        }),
      status,
      actions
    );
    paintPermission();
    view.append(notifyBox);

    /* الأذان لكل صلاة */
    const adhanBox = element("section", "box");
    adhanBox.append(
      element("h2", "", "الأذان لكل صلاة"),
      element("p", "muted", "اختر الصلوات التي يُشغَّل لها الأذان والتذكير.")
    );

    PRAYERS.forEach(([key, label]) => {
      adhanBox.append(switchRow(label, "", settings.enabled[key], value => {
        const next = adhanSettings();
        next.enabled[key] = value;
        saveAdhanSettings(next);
      }));
    });

    const volume = element("input", "v4-range");
    volume.type = "range";
    volume.min = "0";
    volume.max = "100";
    volume.step = "5";
    volume.value = String(Math.round(settings.volume * 100));
    volume.setAttribute("aria-label", "مستوى صوت الأذان");
    volume.addEventListener("input", () => {
      const next = adhanSettings();
      next.volume = Number(volume.value) / 100;
      saveAdhanSettings(next);
    });
    adhanBox.append(field("مستوى الصوت", volume));

    const testRow = element("div", "row");
    testRow.append(
      button("جرّب الأذان", () => { unlockAdhan(); playAdhan(false); }, "primary")
    );
    adhanBox.append(testRow);
    adhanBox.append(element("p", "muted v4-src",
      "ملف الأذان من أرشيف islamcan.com، ويُحمَّل من الإنترنت عند التشغيل."));
    view.append(adhanBox);

    /* مواقيت اليوم */
    const timesBox = element("section", "box");
    timesBox.append(element("h2", "", "مواقيت اليوم"));
    const timesBody = element("div", "v4-times");
    timesBody.append(element("p", "muted", "جارٍ تحميل المواقيت…"));
    timesBox.append(timesBody);
    view.append(timesBox);

    const place = prayerSettings();
    if (!(place.city && place.country) && !(place.coords && place.coords.lat)) {
      timesBody.replaceChildren(
        element("p", "muted",
          "لم تُضبط المدينة بعد. اضبط الدولة والمدينة في قسم مواقيت الصلاة بالرئيسية، ثم عد إلى هنا."),
        button("اذهب إلى الرئيسية", () => navigate("home"), "primary")
      );
    } else {
      fetchTimings(false).then(timings => {
        if (!timings) {
          timesBody.replaceChildren(element("p", "muted",
            "تعذر جلب المواقيت الآن. تحقق من الاتصال ثم أعد المحاولة."));
          return;
        }
        const grid = element("div", "v4-times-grid");
        PRAYERS.forEach(([key, label]) => {
          const cell = element("div", "v4-time-cell");
          cell.append(
            element("span", "v4-time-label", label),
            element("strong", "", minutesToClock(timings[key]))
          );
          if (settings.enabled[key]) cell.classList.add("on");
          grid.append(cell);
        });
        const up = nextPrayer(timings);
        const line = element("p", "muted");
        if (up) {
          const mins = Math.round(up.diff / 60000);
          const hours = Math.floor(mins / 60);
          const rest = mins % 60;
          line.textContent = "الصلاة القادمة: " + up.label + " — بعد " +
            (hours > 0 ? hours + " ساعة و" : "") + rest + " دقيقة.";
        } else {
          line.textContent = "انتهت مواقيت اليوم.";
        }
        timesBody.replaceChildren(grid, line);
      });
    }

    view.append(element("p", "note",
      "المواقيت محسوبة من واجهة AlAdhan بالطريقة التي اخترتها في الرئيسية، وقد تختلف دقائق عن مسجدك. " +
      "هي للاسترشاد، والأصل الأذان المسموع في بلدك."));
  }

  /* ===================== اتجاه القبلة ===================== */

  /* الزاوية من الشمال الحقيقي إلى الكعبة (دائرة عظمى). */
  function qiblaBearing(lat, lng) {
    const toRad = deg => deg * Math.PI / 180;
    const p1 = toRad(lat);
    const p2 = toRad(KAABA.lat);
    const dl = toRad(KAABA.lng - lng);
    const y = Math.sin(dl) * Math.cos(p2);
    const x = Math.cos(p1) * Math.sin(p2) - Math.sin(p1) * Math.cos(p2) * Math.cos(dl);
    return (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
  }

  function haversine(lat1, lng1, lat2, lng2) {
    const R = 6371;
    const toRad = deg => deg * Math.PI / 180;
    const dLat = toRad(lat2 - lat1);
    const dLng = toRad(lng2 - lng1);
    const a = Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(a));
  }

  function cardinal(deg) {
    const names = [
      "الشمال", "الشمال الشرقي", "الشرق", "الجنوب الشرقي",
      "الجنوب", "الجنوب الغربي", "الغرب", "الشمال الغربي"
    ];
    return names[Math.round(((deg % 360) + 360) % 360 / 45) % 8];
  }

  /* الوردة تدور مع اتجاه الجهاز، وعلامة القبلة مثبّتة عليها عند زاوية القبلة،
     فتشير دائمًا إلى القبلة في العالم. المؤشر في الأعلى هو اتجاه الهاتف. */
  const COMPASS_MARKUP = (() => {
    let ticks = "";
    for (let i = 0; i < 72; i++) {
      const angle = i * 5;
      const major = angle % 45 === 0;
      const r1 = major ? 78 : 88;
      const rad = (angle - 90) * Math.PI / 180;
      const x1 = (110 + r1 * Math.cos(rad)).toFixed(2);
      const y1 = (110 + r1 * Math.sin(rad)).toFixed(2);
      const x2 = (110 + 96 * Math.cos(rad)).toFixed(2);
      const y2 = (110 + 96 * Math.sin(rad)).toFixed(2);
      ticks += '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 +
        '" class="' + (major ? "v4-tick major" : "v4-tick") + '"/>';
    }
    return '<svg viewBox="0 0 220 220" class="v4-compass-svg" aria-hidden="true">' +
      '<circle cx="110" cy="110" r="102" class="v4-ring"/>' +
      '<g class="v4-rose">' +
      ticks +
      '<text x="110" y="30" class="v4-dir">ش</text>' +
      '<text x="110" y="200" class="v4-dir">ج</text>' +
      '<text x="18" y="116" class="v4-dir">غ</text>' +
      '<text x="196" y="116" class="v4-dir">ق</text>' +
      '<g class="v4-qibla-mark">' +
      '<rect x="103" y="14" width="14" height="14" rx="2" class="v4-kaaba"/>' +
      '<path d="M110 32 L121 106 L110 118 L99 106 Z" class="v4-arrow"/>' +
      '</g>' +
      '</g>' +
      '<path d="M110 2 L103 -6 L117 -6 Z" class="v4-index"/>' +
      '<circle cx="110" cy="110" r="7" class="v4-hub"/>' +
      '</svg>';
  })();

  function renderQiblaPage() {
    const view = $("view");
    view.append(heading("اتجاه القبلة",
      "الزاوية من الشمال الحقيقي إلى الكعبة، مع بوصلة تدور مع الجهاز."));

    const box = element("section", "box v4-qibla");
    const compass = element("div", "v4-compass");
    compass.innerHTML = COMPASS_MARKUP;
    const rose = compass.querySelector(".v4-rose");
    const mark = compass.querySelector(".v4-qibla-mark");

    const bearingValue = element("strong", "v4-bearing", "—");
    const bearingNote = element("p", "muted v4-bearing-note",
      "اضغط «حدد موقعي» لحساب الزاوية من مكانك.");
    const readout = element("div", "v4-readout");
    readout.append(bearingValue, bearingNote);

    const status = element("p", "v4-status muted", "");
    const actions = element("div", "row");
    const startBtn = button("حدد موقعي والبوصلة", start, "primary");
    actions.append(startBtn);

    box.append(compass, readout, actions, status);
    view.append(box);

    view.append(element("p", "note",
      "الزاوية تُحسب رياضيًا من إحداثياتك إلى الكعبة، من الشمال الحقيقي. " +
      "بوصلة الهاتف تقيس الشمال المغناطيسي، والتطبيق يصحّح الفرق (الانحراف المغناطيسي) " +
      "حسب مكانك. لو ضعفت القراءة، حرّك الهاتف على شكل ∞ بعيدًا عن المعادن."));

    let position = null;
    let locationAccuracy = null;
    let declination = 0;
    let magneticHeading = null;
    let listening = false;
    let gotReading = false;
    let started = false;
    let lastPaintedHeading = null;
    let roseAngle = 0;
    let markAngle = 0;
    let weakAccuracy = false;

    const reduceMotion = window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* أقصر طريق بين زاويتين، حتى لا تدور الوردة دورة كاملة عند عبور ٣٦٠°. */
    function turnTo(current, target) {
      const delta = ((target - current) % 360 + 540) % 360 - 180;
      return current + delta;
    }

    function screenAngle() {
      const a = (window.screen && window.screen.orientation &&
        typeof window.screen.orientation.angle === "number")
        ? window.screen.orientation.angle
        : (typeof window.orientation === "number" ? window.orientation : 0);
      return ((a % 360) + 360) % 360;
    }

    function trueHeading() {
      if (magneticHeading === null) return null;
      return (magneticHeading + declination + screenAngle() + 720) % 360;
    }

    function setTransform(el, angle) {
      el.style.transform = "rotate(" + angle.toFixed(1) + "deg)";
    }

    /* الرسم مباشرة عند كل قراءة، مع تجاهل التغيّرات الأصغر من ثلث درجة
       حتى لا يهتز السهم مع ضجيج المستشعر. */
    function queuePaint() {
      const heading = trueHeading();
      if (heading !== null && lastPaintedHeading !== null &&
        Math.abs(((heading - lastPaintedHeading) % 360 + 540) % 360 - 180) < 0.3) {
        return;
      }
      lastPaintedHeading = heading;
      paint();
    }

    function paint() {
      if (!position) return;
      const bearing = qiblaBearing(position.lat, position.lng);
      bearingValue.textContent = arabicDigits(bearing.toFixed(0)) + "°";

      const distance = haversine(position.lat, position.lng, KAABA.lat, KAABA.lng);
      let note = "من " + cardinal(bearing) + " — المسافة إلى الكعبة نحو " + km(distance) + " كم.";
      if (locationAccuracy !== null) {
        note += locationAccuracy > 2000
          ? " الموقع تقريبي (± " + km(locationAccuracy / 1000) + " كم)، فاحتمل انحرافًا في الزاوية."
          : " دقة الموقع ± " + arabicDigits(Math.round(locationAccuracy)) + " م.";
      }
      bearingNote.textContent = note;

      markAngle = turnTo(markAngle, bearing);
      setTransform(mark, markAngle);

      const heading = trueHeading();
      if (heading === null) {
        roseAngle = turnTo(roseAngle, 0);
        setTransform(rose, roseAngle);
        return;
      }
      roseAngle = turnTo(roseAngle, -heading);
      setTransform(rose, roseAngle);

      const diff = ((bearing - heading) % 360 + 540) % 360 - 180;
      let line = "اتجاه الجهاز الآن " + arabicDigits(Math.round(heading)) + "° من الشمال الحقيقي";
      if (Math.abs(diff) < 4) {
        line += " — أنت تواجه القبلة.";
      } else {
        line += " — لفّ الهاتف " + (diff > 0 ? "يمينًا" : "يسارًا") + " " +
          arabicDigits(Math.round(Math.abs(diff))) + "° حتى تصل العلامة إلى المؤشر.";
      }
      if (weakAccuracy) line += " المعايرة ضعيفة: حرّك الهاتف على شكل ∞.";
      status.textContent = line;
    }

    function onOrientation(event) {
      let value = null;
      if (typeof event.webkitCompassHeading === "number" &&
        !Number.isNaN(event.webkitCompassHeading)) {
        value = event.webkitCompassHeading;
        weakAccuracy = typeof event.webkitCompassAccuracy === "number" &&
          event.webkitCompassAccuracy > 25;
      } else if (event.type === "deviceorientationabsolute" || event.absolute === true) {
        if (typeof event.alpha === "number" && !Number.isNaN(event.alpha)) {
          value = (360 - event.alpha) % 360;
        }
      }
      if (value === null) return;
      magneticHeading = value;
      gotReading = true;
      queuePaint();
    }

    function listen() {
      if (listening) return;
      listening = true;
      window.addEventListener("deviceorientationabsolute", onOrientation, true);
      window.addEventListener("deviceorientation", onOrientation, true);
      window.addEventListener("orientationchange", queuePaint);
      setTimeout(() => {
        if (gotReading) return;
        const fallback = position
          ? "استخدم الزاوية " + arabicDigits(qiblaBearing(position.lat, position.lng).toFixed(0)) +
            "° من الشمال الحقيقي مع بوصلة عادية."
          : "استخدم بوصلة عادية مع الزاوية الرقمية.";
        status.textContent = "لا توجد قراءة من بوصلة الجهاز. " + fallback;
        roseAngle = turnTo(roseAngle, 0);
        setTransform(rose, roseAngle);
      }, 2500);
    }

    function requestLocation() {
      if (!navigator.geolocation) {
        status.textContent = "المتصفح لا يدعم تحديد الموقع، والزاوية تحتاج موقعك.";
        return;
      }
      status.textContent = "جارٍ تحديد موقعك…";
      navigator.geolocation.getCurrentPosition(
        pos => {
          position = { lat: pos.coords.latitude, lng: pos.coords.longitude };
          locationAccuracy = typeof pos.coords.accuracy === "number" ? pos.coords.accuracy : null;
          declination = window.GeoMag
            ? window.GeoMag.declination(position.lat, position.lng, Date.now())
            : 0;
          status.textContent = gotReading
            ? "البوصلة تعمل."
            : "تم تحديد موقعك، وجارٍ قراءة البوصلة…";
          paint();
        },
        () => {
          status.textContent = "تعذر الوصول إلى موقعك. فعّل صلاحية الموقع في المتصفح ثم أعد المحاولة.";
          startBtn.disabled = false;
        },
        { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 }
      );
    }

    /* iOS يطلب إذن البوصلة داخل لمسة المستخدم، فيُطلب أولًا ثم الموقع. */
    async function start() {
      if (started) {
        requestLocation();
        return;
      }
      started = true;
      startBtn.disabled = true;
      status.textContent = "جارٍ تشغيل البوصلة…";
      const DOE = window.DeviceOrientationEvent;
      let granted = false;
      if (DOE) {
        try {
          if (typeof DOE.requestPermission === "function") {
            const answer = await Promise.race([
              DOE.requestPermission(),
              new Promise(resolve => setTimeout(() => resolve("timeout"), 4000))
            ]);
            granted = answer === "granted" || answer === "timeout";
          } else {
            granted = true;
          }
        } catch {
          granted = true;
        }
      }
      if (granted) {
        listen();
        startBtn.textContent = "تحديث الموقع";
        startBtn.disabled = false;
      } else {
        status.textContent = "لم يُسمح باستخدام البوصلة. استخدم الزاوية الرقمية مع بوصلة عادية.";
      }
      requestLocation();
    }

    if (!("DeviceOrientationEvent" in window)) {
      status.textContent = "هذا الجهاز لا يوفّر بوصلة، والزاوية الرقمية أعلاه هي البديل.";
      startBtn.textContent = "حدد موقعي";
    } else {
      status.textContent = "اضغط الزر لتشغيل البوصلة وتحديد موقعك.";
    }

    if (reduceMotion) {
      rose.style.transition = "none";
      mark.style.transition = "none";
    }
  }
  /* ===================== التفسير ===================== */

  let dbPromise = null;

  function v4db() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve, reject) => {
      if (!("indexedDB" in window)) {
        reject(new Error("no-idb"));
        return;
      }
      const request = indexedDB.open("tamanina-v4", 1);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains("tafsir")) db.createObjectStore("tafsir");
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    }).catch(() => null);
    return dbPromise;
  }

  async function tafsirCacheGet(key) {
    const db = await v4db();
    if (!db) return null;
    return new Promise(resolve => {
      try {
        const tx = db.transaction("tafsir", "readonly");
        const get = tx.objectStore("tafsir").get(key);
        get.onsuccess = () => resolve(typeof get.result === "string" ? get.result : null);
        get.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
  }

  async function tafsirCachePut(key, text) {
    const db = await v4db();
    if (!db) return;
    try {
      const tx = db.transaction("tafsir", "readwrite");
      tx.objectStore("tafsir").put(text, key);
    } catch {
      /* تجاهل */
    }
  }

  async function loadTafsir(surah, ayah) {
    const key = surah + ":" + ayah;
    const cached = await tafsirCacheGet(key);
    if (cached) return cached;

    const response = await fetch(TAFSIR_API + key + "/ar.muyassar");
    if (!response.ok) throw new Error("http " + response.status);
    const payload = await response.json();
    const text = payload && payload.data && payload.data.text;
    if (!text) throw new Error("empty");
    tafsirCachePut(key, text);
    return text;
  }

  function decorateTafsir(article, surah) {
    /* في الصفحة المتصلة يفتح التفسير من بطاقة الآية، فلا زر ولا لوحة
       داخل النص (كانت اللوحة تُضاف آخر الصفحة فتنط الشاشة عند فتحها) */
    if (article.querySelector(".ayahs.flow")) return;
    const verses = Array.from(article.querySelectorAll(".ayah"));

    verses.forEach(node => {
      const ayah = Number(node.dataset.ayah) || 0;
      if (!ayah) return;

      const panel = element("div", "v4-tafsir");
      panel.hidden = true;

      const trigger = element("button", "v4-tafsir-btn");
      trigger.type = "button";
      trigger.textContent = "تفسير";
      trigger.setAttribute("aria-expanded", "false");
      trigger.addEventListener("click", event => {
        event.stopPropagation();
        const opening = panel.hidden;
        panel.hidden = !opening;
        trigger.setAttribute("aria-expanded", String(opening));
        if (opening) {
          fill(panel, surah, ayah);
          panel.scrollIntoView({ block: "nearest", behavior: "smooth" });
        }
      });

      node.append(trigger);
      node.after(panel);
    });
  }

  async function fill(panel, surah, ayah) {
    if (panel.dataset.loaded === "1" || panel.dataset.loading === "1") return;
    panel.dataset.loading = "1";
    panel.replaceChildren(element("p", "muted", "جارٍ تحميل التفسير…"));

    try {
      const text = await loadTafsir(surah, ayah);
      panel.dataset.loaded = "1";
      panel.dataset.loading = "";
      const body = element("div", "");
      body.append(
        element("p", "v4-tafsir-text", text),
        element("p", "muted v4-tafsir-src", "تفسير الميسر — من واجهة AlQuran Cloud.")
      );
      panel.replaceChildren(body);
    } catch {
      panel.dataset.loading = "";
      const retry = button("إعادة المحاولة", () => {
        panel.dataset.loaded = "";
        fill(panel, surah, ayah);
      });
      panel.replaceChildren(
        element("p", "muted", "تعذر تحميل التفسير الآن. تحقق من الاتصال بالإنترنت."),
        retry
      );
    }
  }

  /* ===================== صوت القرآن ===================== */

  let quranAudio = null;
  let audioSaveTimer = 0;

  function audioPositions() {
    return readJSON(K_POS, {});
  }

  function saveAudioPosition(surah, time) {
    if (!surah) return;
    const all = audioPositions();
    if (!time || time < 3) {
      if (all[surah]) {
        delete all[surah];
        writeJSON(K_POS, all);
      }
      return;
    }
    all[surah] = Math.round(time);
    writeJSON(K_POS, all);
  }

  function buildPlayer(surah) {
    const info = surahInfo(surah);
    const saved = Number(audioPositions()[surah]) || 0;

    const box = element("section", "v4-player");
    const head = element("div", "v4-player-head");
    const meta = element("div", "");
    meta.append(
      element("strong", "", "تلاوة سورة " + info.name),
      element("small", "muted", RECITER)
    );

    const audio = new Audio();
    audio.preload = "metadata";
    audio.src = AUDIO_BASE + surah + ".mp3";
    audio.className = "v4-audio v4-quran-audio";
    audio.setAttribute("data-role", "quran");
    quranAudio = audio;

    const playBtn = element("button", "primary v4-play", "▶ تشغيل");
    playBtn.type = "button";
    playBtn.setAttribute("aria-label", "تشغيل أو إيقاف التلاوة");

    const nextBtn = button("التالية ›", () => {
      if (surah < 114) navigate("surah", String(surah + 1));
    });
    nextBtn.disabled = surah >= 114;

    const controls = element("div", "v4-player-controls");
    controls.append(playBtn, nextBtn);
    head.append(meta, controls);

    const seek = element("input", "v4-seek");
    seek.type = "range";
    seek.min = "0";
    seek.max = "1000";
    seek.step = "1";
    seek.value = "0";
    seek.setAttribute("aria-label", "موضع التلاوة");

    const times = element("div", "v4-player-times");
    const current = element("span", "", "٠:٠٠");
    const total = element("span", "", "—:—");
    times.append(current, element("span", "v4-sep", "/"), total);

    const status = element("p", "v4-player-status muted",
      saved > 5 ? "الموضع المحفوظ " + clock(saved) + " — سيبدأ من هناك." : "التلاوة تبدأ بضغطة.");

    box.append(head, seek, times, status, audio);

    playBtn.addEventListener("click", () => {
      if (audio.paused) {
        const attempt = audio.play();
        if (attempt && attempt.catch) {
          attempt.catch(() => {
            status.textContent = "تعذر تشغيل التلاوة. تحقق من الاتصال بالإنترنت.";
          });
        }
      } else {
        audio.pause();
      }
    });

    seek.addEventListener("input", () => {
      if (!audio.duration) return;
      audio.currentTime = (Number(seek.value) / 1000) * audio.duration;
    });

    audio.addEventListener("loadedmetadata", () => {
      total.textContent = clock(audio.duration);
      if (saved > 5 && saved < audio.duration - 8) {
        try {
          audio.currentTime = saved;
        } catch {
          /* تجاهل */
        }
        current.textContent = clock(saved);
        seek.value = String(Math.round((saved / audio.duration) * 1000));
      }
    });

    audio.addEventListener("timeupdate", () => {
      if (!audio.duration) return;
      current.textContent = clock(audio.currentTime);
      if (document.activeElement !== seek) {
        seek.value = String(Math.round((audio.currentTime / audio.duration) * 1000));
      }
      const now = Date.now();
      if (now - audioSaveTimer > 4000) {
        audioSaveTimer = now;
        saveAudioPosition(surah, audio.currentTime);
      }
    });

    audio.addEventListener("play", () => {
      playBtn.textContent = "⏸ إيقاف";
      playBtn.classList.add("playing");
      status.textContent = "جارٍ التشغيل…";
    });

    audio.addEventListener("pause", () => {
      playBtn.textContent = "▶ تشغيل";
      playBtn.classList.remove("playing");
      saveAudioPosition(surah, audio.currentTime);
      if (audio.currentTime > 0 && !audio.ended) {
        status.textContent = "توقفت عند " + clock(audio.currentTime) + " — الموضع محفوظ.";
      }
    });

    audio.addEventListener("ended", () => {
      status.textContent = "انتهت السورة.";
      saveAudioPosition(surah, 0);
    });

    audio.addEventListener("error", () => {
      status.textContent = "تعذر تحميل التلاوة. تحقق من الاتصال بالإنترنت.";
    });

    window.addEventListener("pagehide", () => {
      if (!audio.paused) saveAudioPosition(surah, audio.currentTime);
    });

    return box;
  }

  function decorateSurah(article, surah) {
    if (!article || !surah) return;
    if (quranAudio) {
      try {
        quranAudio.pause();
      } catch {
        /* تجاهل */
      }
      quranAudio = null;
    }

    const player = buildPlayer(surah);
    const head = article.querySelector(".surah-head");
    if (head) {
      head.after(player);
    } else {
      article.prepend(player);
    }

    decorateTafsir(article, surah);
  }

  function watchView() {
    const view = $("view");
    if (!view || !("MutationObserver" in window)) return;
    new MutationObserver(() => {
      if (quranAudio && !document.body.contains(quranAudio)) {
        try {
          quranAudio.pause();
        } catch {
          /* تجاهل */
        }
        quranAudio = null;
      }
    }).observe(view, { childList: true });
  }

  /* ===================== التثبيت على الشاشة ===================== */

  let installPrompt = null;

  function setupInstall() {
    const bar = $("installBar");
    const textEl = $("installText");
    const actionBtn = $("installAction");
    const dismiss = $("installDismiss");
    if (!bar || !textEl || !actionBtn || !dismiss) return;

    const standalone = window.matchMedia("(display-mode: standalone)").matches ||
      window.navigator.standalone === true;

    function hide() {
      bar.hidden = true;
    }

    dismiss.addEventListener("click", () => {
      hide();
      writeJSON(K_INSTALL, { dismissed: Date.now() });
    });

    window.addEventListener("beforeinstallprompt", event => {
      event.preventDefault();
      installPrompt = event;
      if (standalone) return;
      textEl.textContent = "ثبّت طمأنينة على شاشتك الرئيسية لتعمل زي أي تطبيق.";
      actionBtn.textContent = "تثبيت";
      actionBtn.hidden = false;
      // لا نغطّي أول شاشة: يظهر بعد استخدام قصير
      setTimeout(() => {
        if (installPrompt && readJSON(K_INSTALL, {}).dismissed === undefined) {
          bar.hidden = false;
        }
      }, 12000);
    });

    actionBtn.addEventListener("click", async () => {
      if (!installPrompt) return;
      installPrompt.prompt();
      try {
        await installPrompt.userChoice;
      } catch {
        /* تجاهل */
      }
      installPrompt = null;
      hide();
    });

    const ua = navigator.userAgent || "";
    const isIOS = /iPad|iPhone|iPod/.test(ua) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const dismissed = readJSON(K_INSTALL, {}).dismissed;

    if (isIOS && !standalone && !dismissed) {
      textEl.textContent = "للتثبيت على الآيفون: اضغط زر المشاركة ⤴ ثم «إضافة إلى الشاشة الرئيسية».";
      actionBtn.hidden = true;
      bar.hidden = false;
    }
  }

  /* ===================== عامل الخدمة ===================== */

  function setupServiceWorker() {
    if (!("serviceWorker" in navigator)) return;
    const secure = location.protocol === "https:" ||
      location.hostname === "localhost" || location.hostname === "127.0.0.1";
    if (!secure) return;

    const hadController = !!navigator.serviceWorker.controller;
    let reloading = false;

    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (!hadController || reloading) return;
      reloading = true;
      location.reload();
    });

    window.addEventListener("load", async () => {
      try {
        const registration = await navigator.serviceWorker.register("sw.js", { scope: "./" });
        registration.addEventListener("updatefound", () => {
          const installing = registration.installing;
          if (!installing) return;
          installing.addEventListener("statechange", () => {
            if (installing.state === "installed" && navigator.serviceWorker.controller) {
              toast("تم تنزيل تحديث جديد. سيُحمَّل الآن.");
            }
          });
        });
        document.addEventListener("visibilitychange", () => {
          if (document.visibilityState === "visible" && navigator.onLine) {
            registration.update().catch(() => {});
          }
        });
      } catch {
        /* التسجيل غير متاح */
      }
    });
  }

  /* ===================== التوجيه من اختصارات التطبيق ===================== */

  const ROUTABLE = [
    "home", "library", "routine", "favorites", "tasbih", "stats",
    "settings", "quran", "asma", "adhan", "qibla"
  ];

  function applyRoute() {
    try {
      const params = new URLSearchParams(location.search);
      const page = params.get("page");
      if (!page || ROUTABLE.indexOf(page) === -1) return;
      const cat = params.get("cat") || "";
      navigate(page, cat);
    } catch {
      /* تجاهل */
    }
  }

  /* ===================== التشغيل ===================== */

  window.V4 = {
    pages: {
      adhan: renderAdhanPage,
      qibla: renderQiblaPage
    },
    decorateSurah: decorateSurah,
    version: "4.0.0"
  };

  watchView();
  setupInstall();
  setupServiceWorker();
  startScheduler();
  applyRoute();

  document.addEventListener("pointerdown", function unlockOnce() {
    const settings = adhanSettings();
    if (PRAYERS.some(([key]) => settings.enabled[key])) unlockAdhan();
  }, { once: true, passive: true });
})();
