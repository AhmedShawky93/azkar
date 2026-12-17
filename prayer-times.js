/**
 * ويدجت مواقيت الصلاة — طمأنينة
 * -------------------------------
 * وحدة مستقلة بدون أي مكتبات خارجية. تعتمد على واجهة AlAdhan العامة والمجانية
 * (لا تحتاج مفتاح API): https://aladhan.com/prayer-times-api
 *
 * طريقة الاستخدام:
 *   <div id="prayerTimes"></div>
 *   <script src="prayer-times.js"></script>
 *   <script>initPrayerTimes(document.getElementById('prayerTimes'));</script>
 *
 * تُخزَّن آخر دولة/مدينة (أو إحداثيات الموقع) وطريقة الحساب في localStorage
 * تحت المفتاح azkar:prayerTimesSettings، وتُستَرجع تلقائيًا في الزيارة التالية.
 */
(function () {
  'use strict';

  var API_BASE = 'https://api.aladhan.com/v1';
  var STORAGE_KEY = 'azkar:prayerTimesSettings';

  var PRAYER_LABELS = {
    Fajr: 'الفجر',
    Sunrise: 'الشروق',
    Dhuhr: 'الظهر',
    Asr: 'العصر',
    Maghrib: 'المغرب',
    Isha: 'العشاء'
  };
  var PRAYER_ORDER = ['Fajr', 'Sunrise', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];

  var METHODS = [
    { id: 5, label: 'الهيئة المصرية العامة للمساحة' },
    { id: 4, label: 'أم القرى - مكة المكرمة' },
    { id: 3, label: 'رابطة العالم الإسلامي' },
    { id: 2, label: 'الجمعية الإسلامية لأمريكا الشمالية (ISNA)' },
    { id: 1, label: 'جامعة العلوم الإسلامية - كراتشي' },
    { id: 8, label: 'الإمارات العربية المتحدة' },
    { id: 10, label: 'وزارة الأوقاف - قطر' },
    { id: 12, label: 'الاتحاد الإسلامي بفرنسا' },
    { id: 13, label: 'ديانت - تركيا' }
  ];

  function loadSettings() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch (e) {
      return {};
    }
  }

  function saveSettings(settings) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch (e) {
      /* تجاهل أخطاء التخزين (مثلاً وضع التصفح الخاص) */
    }
  }

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    attrs = attrs || {};
    Object.keys(attrs).forEach(function (key) {
      var value = attrs[key];
      if (key === 'class') node.className = value;
      else if (key === 'text') node.textContent = value;
      else node.setAttribute(key, value);
    });
    (children || []).forEach(function (child) {
      if (child) node.appendChild(child);
    });
    return node;
  }

  function to12h(time) {
    var parts = time.split(':');
    var h = parseInt(parts[0], 10);
    var m = parts[1];
    var period = h >= 12 ? 'م' : 'ص';
    var hour12 = h % 12 === 0 ? 12 : h % 12;
    return hour12 + ':' + m + ' ' + period;
  }

  function minutesFromNow(time) {
    var parts = time.split(':');
    var now = new Date();
    var target = new Date(now.getTime());
    target.setHours(parseInt(parts[0], 10), parseInt(parts[1], 10), 0, 0);
    return Math.round((target.getTime() - now.getTime()) / 60000);
  }

  function fetchJSON(url) {
    return fetch(url).then(function (res) {
      if (!res.ok) throw new Error('network');
      return res.json();
    });
  }

  function fetchByCity(city, country, method) {
    var url = API_BASE + '/timingsByCity?city=' + encodeURIComponent(city) +
      '&country=' + encodeURIComponent(country) + '&method=' + method;
    return fetchJSON(url).then(function (data) { return data.data; });
  }

  function fetchByCoords(lat, lng, method) {
    var url = API_BASE + '/timings?latitude=' + lat + '&longitude=' + lng + '&method=' + method;
    return fetchJSON(url).then(function (data) { return data.data; });
  }

  function reverseGeocode(lat, lng) {
    var url = 'https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=' + lat +
      '&longitude=' + lng + '&localityLanguage=ar';
    return fetchJSON(url).then(function (data) {
      var city = data.city || data.locality || data.principalSubdivision || '';
      var country = data.countryName || '';
      return { city: city, country: country };
    }).catch(function () {
      return { city: '', country: '' };
    });
  }

  function render(container) {
    container.innerHTML = '';
    container.classList.add('pt-widget');

    var settings = loadSettings();

    var form = el('form', { class: 'pt-form' });
    var countryInput = el('input', {
      type: 'text', name: 'country', autocomplete: 'off',
      placeholder: 'الدولة (مثلاً: مصر)', value: settings.country || ''
    });
    var cityInput = el('input', {
      type: 'text', name: 'city', autocomplete: 'off',
      placeholder: 'المدينة (مثلاً: القاهرة)', value: settings.city || ''
    });
    var methodSelect = el('select', { name: 'method', 'aria-label': 'طريقة الحساب' });
    METHODS.forEach(function (m) {
      var opt = el('option', { value: String(m.id), text: m.label });
      if (settings.method && Number(settings.method) === m.id) opt.selected = true;
      methodSelect.appendChild(opt);
    });
    var submitBtn = el('button', { class: 'primary', type: 'submit', text: 'عرض المواقيت' });
    var geoBtn = el('button', { class: 'pt-geo', type: 'button', text: 'موقعي الحالي' });
    if (window.Icons) geoBtn.insertAdjacentHTML('afterbegin', Icons.html('pin', 16));

    form.appendChild(countryInput);
    form.appendChild(cityInput);
    form.appendChild(methodSelect);
    form.appendChild(submitBtn);
    form.appendChild(geoBtn);

    var status = el('p', { class: 'muted pt-status' });
    var resultsWrap = el('div', { class: 'pt-results' });

    container.appendChild(form);
    container.appendChild(status);
    container.appendChild(resultsWrap);

    var countdownTimer = null;

    function renderTimings(timings, metaLabel) {
      resultsWrap.innerHTML = '';
      if (countdownTimer) clearInterval(countdownTimer);

      var card = el('div', { class: 'pt-card-outer' });

      var nextPill = el('div', { class: 'pt-next-pill' });
      card.appendChild(nextPill);

      var grid = el('div', { class: 'pt-grid' });
      PRAYER_ORDER.forEach(function (key) {
        var pcard = el('div', { class: 'pt-card', 'data-prayer': key }, [
          el('span', { class: 'pt-label', text: PRAYER_LABELS[key] }),
          el('span', { class: 'pt-time', text: to12h(timings[key]) })
        ]);
        grid.appendChild(pcard);
      });
      card.appendChild(grid);

      if (metaLabel) {
        card.appendChild(el('p', { class: 'pt-meta', text: metaLabel }));
      }

      resultsWrap.appendChild(card);

      function updateNext() {
        var upcoming = null;
        for (var i = 0; i < PRAYER_ORDER.length; i++) {
          var key = PRAYER_ORDER[i];
          var diff = minutesFromNow(timings[key]);
          if (diff >= 0) { upcoming = { key: key, diff: diff }; break; }
        }
        grid.querySelectorAll('.pt-card').forEach(function (pcard) {
          pcard.classList.toggle('pt-next', !!upcoming && pcard.getAttribute('data-prayer') === upcoming.key);
        });
        if (upcoming) {
          var hrs = Math.floor(upcoming.diff / 60);
          var mins = upcoming.diff % 60;
          var countdown = hrs > 0 ? (hrs + ' س و ' + mins + ' د') : (mins + ' د');
          nextPill.textContent = PRAYER_LABELS[upcoming.key] + ' بعد ' + countdown;
        } else {
          nextPill.textContent = 'فجر الغد ' + to12h(timings.Fajr);
        }
      }

      updateNext();
      countdownTimer = setInterval(updateNext, 60000);
    }

    function loadAndRender(source) {
      status.textContent = 'جارِ التحميل...';
      resultsWrap.innerHTML = '';

      var timingsPromise = source.type === 'coords'
        ? fetchByCoords(source.lat, source.lng, source.method)
        : fetchByCity(source.city, source.country, source.method);
      var placePromise = source.type === 'coords'
        ? reverseGeocode(source.lat, source.lng)
        : Promise.resolve({ city: source.city, country: source.country });

      Promise.all([timingsPromise, placePromise]).then(function (results) {
        var data = results[0];
        var place = results[1];
        status.textContent = '';
        var hijri = data.date && data.date.hijri;
        var hijriLabel = hijri ? (hijri.day + ' ' + hijri.month.ar + ' ' + hijri.year + ' هـ') : '';
        var locationLabel = place.city
          ? (place.country ? (place.city + '، ' + place.country) : place.city)
          : 'موقعك الحالي';
        var metaLabel = hijriLabel ? (locationLabel + ' — ' + hijriLabel) : locationLabel;
        renderTimings(data.timings, metaLabel);

        if (source.type === 'coords') {
          saveSettings({ method: source.method, coords: { lat: source.lat, lng: source.lng }, city: '', country: '' });
        } else {
          saveSettings({ method: source.method, country: source.country, city: source.city });
        }
      }).catch(function (err) {
        // اطبع الخطأ الحقيقي في الـ Console عشان يسهّل تشخيص السبب
        console.error('prayer-times:', err);
        if (window.location.protocol === 'file:') {
          status.textContent = 'الصفحة مفتوحة كملف محلي (file://)، والمتصفح بيمنع طلبات الشبكة في هذه الحالة. شغّل الموقع عبر سيرفر محلي (مثل Live Server) أو افتح الرابط المنشور فعليًا.';
        } else {
          status.textContent = 'تعذر جلب المواقيت، تحقّق من اسم الدولة/المدينة، من اتصال الإنترنت، أو افتح Console (F12) لمعرفة تفاصيل الخطأ.';
        }
      });
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var country = countryInput.value.trim();
      var city = cityInput.value.trim();
      var method = Number(methodSelect.value);
      if (!country || !city) {
        status.textContent = 'من فضلك أدخل الدولة والمدينة.';
        return;
      }
      loadAndRender({ type: 'city', country: country, city: city, method: method });
    });

    geoBtn.addEventListener('click', function () {
      if (!navigator.geolocation) {
        status.textContent = 'المتصفح لا يدعم تحديد الموقع.';
        return;
      }
      status.textContent = 'جارِ تحديد موقعك...';
      navigator.geolocation.getCurrentPosition(
        function (pos) {
          var method = Number(methodSelect.value);
          loadAndRender({ type: 'coords', lat: pos.coords.latitude, lng: pos.coords.longitude, method: method });
        },
        function () {
          status.textContent = 'تعذر الوصول إلى موقعك، فعّل صلاحية الموقع أو أدخل المدينة يدويًا.';
        }
      );
    });

    // تحميل تلقائي إذا كانت هناك إعدادات محفوظة من زيارة سابقة
    if (settings.city && settings.country) {
      loadAndRender({ type: 'city', country: settings.country, city: settings.city, method: Number(settings.method) || 5 });
    } else if (settings.coords) {
      loadAndRender({ type: 'coords', lat: settings.coords.lat, lng: settings.coords.lng, method: Number(settings.method) || 5 });
    }
  }

  window.initPrayerTimes = render;
})();