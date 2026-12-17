/* geomag.js — انحراف الشمال المغناطيسي عن الشمال الحقيقي (WMM-2025)
   نموذج NOAA World Magnetic Model 2025-2030، بدرجة 12.
   البوصلة في الهاتف تشير إلى الشمال المغناطيسي، والقبلة تُحسب من الشمال
   الحقيقي، فالفارق بينهما هو الانحراف (declination) المحسوب هنا.
   الخوارزمية والمعاملات من مكتبة geomagnetism (MIT) المبنية على WMM. */
(function (root) {
  "use strict";

  var G = [
  0.0, -29351.8, -1410.8, -2556.6, 2951.1, 1649.3, 1361.0, -2404.1, 1243.8,
  453.6, 895.0, 799.5, 55.7, -281.1, 12.1, -233.2, 368.9, 187.2,
  -138.7, -142.0, 20.9, 64.4, 63.8, 76.9, -115.7, -40.9, 14.9,
  -60.7, 79.5, -77.0, -8.8, 59.3, 15.8, 2.5, -11.1, 14.2,
  23.2, 10.8, -17.5, 2.0, -21.7, 16.9, 15.0, -16.8, 0.9,
  4.6, 7.8, 3.0, -0.2, -2.5, -13.1, 2.4, 8.6, -8.7,
  -12.9, -1.3, -6.4, 0.2, 2.0, -1.0, -0.6, -0.9, 1.5,
  0.9, -2.7, -3.9, 2.9, -1.5, -2.5, 2.4, -0.6, -0.1,
  -0.6, -0.1, 1.1, -1.0, -0.2, 2.6, -2.0, -0.2, 0.3,
  1.2, -1.3, 0.6, 0.6, 0.5, -0.1, -0.4, -0.2, -1.3,
  -0.7
];
  var H = [
  0.0, 0.0, 4545.4, 0.0, -3133.6, -815.1, 0.0, -56.6, 237.5,
  -549.5, 0.0, 278.6, -133.9, 212.0, -375.6, 0.0, 45.4, 220.2,
  -122.9, 43.0, 106.1, 0.0, -18.4, 16.8, 48.8, -59.8, 10.9,
  72.7, 0.0, -48.9, -14.4, -1.0, 23.4, -7.4, -25.1, -2.3,
  0.0, 7.1, -12.6, 11.4, -9.7, 12.7, 0.7, -5.2, 3.9,
  0.0, -24.8, 12.2, 8.3, -3.3, -5.2, 7.2, -0.6, 0.8,
  10.0, 0.0, 3.3, 0.0, 2.4, 5.3, -9.1, 0.4, -4.2,
  -3.8, 0.9, -9.1, 0.0, 0.0, 2.9, -0.6, 0.2, 0.5,
  -0.3, -1.2, -1.7, -2.9, -1.8, -2.3, 0.0, -1.3, 0.7,
  1.0, -1.4, 0.0, 0.6, -0.1, 0.8, 0.1, -1.0, 0.1,
  0.2
];
  var DG = [
  0.0, 12.0, 9.7, -11.6, -5.2, -8.0, -1.3, -4.2, 0.4,
  -15.6, -1.6, -2.4, -6.0, 5.6, -7.0, 0.6, 1.4, 0.0,
  0.6, 2.2, 0.9, -0.2, -0.4, 0.9, 1.2, -0.9, 0.3,
  0.9, 0.0, -0.1, -0.1, 0.5, -0.1, -0.8, -0.8, 0.8,
  -0.1, 0.2, 0.0, 0.5, -0.1, 0.3, 0.2, 0.0, 0.2,
  0.0, -0.1, 0.1, 0.3, -0.3, 0.0, 0.3, -0.1, 0.1,
  -0.1, 0.1, 0.0, 0.1, 0.1, 0.0, -0.3, 0.0, -0.1,
  -0.1, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, -0.1,
  0.0, 0.0, -0.1, -0.1, -0.1, -0.1, 0.0, 0.0, 0.0,
  0.0, 0.0, 0.0, 0.1, 0.0, 0.0, 0.0, -0.1, 0.0,
  -0.1
];
  var DH = [
  0.0, 0.0, -21.5, 0.0, -27.7, -12.1, 0.0, 4.0, -0.3,
  -4.1, 0.0, -1.1, 4.1, 1.6, -4.4, 0.0, -0.5, 2.2,
  0.4, 1.7, 1.9, 0.0, 0.3, -1.6, -0.4, 0.9, 0.7,
  0.9, 0.0, 0.6, 0.5, -0.8, 0.0, -1.0, 0.6, -0.2,
  0.0, -0.2, 0.5, -0.4, 0.4, -0.5, -0.6, 0.3, 0.2,
  0.0, -0.3, 0.3, -0.3, 0.3, 0.2, -0.1, -0.2, 0.4,
  0.1, 0.0, 0.0, 0.0, -0.2, 0.1, -0.1, 0.1, 0.0,
  -0.1, 0.2, 0.0, 0.0, 0.0, 0.1, 0.0, 0.1, 0.0,
  0.0, 0.1, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0,
  -0.1, 0.1, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0,
  -0.1
];
  var N_MAX = 12, N_MAX_SEC = 12, EPOCH = 2025;

  var A = 6378.137, B = 6356.7523142, RE = 6371.2;
  var EPSSQ = 1 - (B * B) / (A * A);

  function yearsSince(dateMs) {
    var t = new Date(dateMs);
    var y = t.getUTCFullYear();
    var frac = (t.valueOf() - Date.UTC(y)) / (1000 * 3600 * 24 * 365);
    return y + frac - EPOCH;
  }

  function coeffs(dyear) {
    var g = G.slice(), h = H.slice();
    var a = N_MAX_SEC, b = a * (a + 1) / 2 + a;
    for (var n = 1; n <= N_MAX; n++) {
      for (var m = 0; m <= n; m++) {
        var i = n * (n + 1) / 2 + m;
        if (i <= b) {
          g[i] = G[i] + dyear * DG[i];
          h[i] = H[i] + dyear * DH[i];
        }
      }
    }
    return { g: g, h: h };
  }

  function legendre(phig, nMax) {
    var x = Math.sin(phig * Math.PI / 180);
    var z = Math.sqrt((1 - x) * (1 + x));
    var pcup = [1.0], dpcup = [0.0], sn = [1.0];
    var n, m, i, i1, i2, k;
    for (n = 1; n <= nMax; n++) {
      for (m = 0; m <= n; m++) {
        i = n * (n + 1) / 2 + m;
        if (n === m) {
          i1 = (n - 1) * n / 2 + m - 1;
          pcup[i] = z * pcup[i1];
          dpcup[i] = z * dpcup[i1] + x * pcup[i1];
        } else if (n === 1 && m === 0) {
          i1 = (n - 1) * n / 2 + m;
          pcup[i] = x * pcup[i1];
          dpcup[i] = x * dpcup[i1] - z * pcup[i1];
        } else if (n > 1 && n !== m) {
          i1 = (n - 2) * (n - 1) / 2 + m;
          i2 = (n - 1) * n / 2 + m;
          if (m > n - 2) {
            pcup[i] = x * pcup[i2];
            dpcup[i] = x * dpcup[i2] - z * pcup[i2];
          } else {
            k = ((n - 1) * (n - 1) - m * m) / ((2 * n - 1) * (2 * n - 3));
            pcup[i] = x * pcup[i2] - k * pcup[i1];
            dpcup[i] = x * dpcup[i2] - z * pcup[i2] - k * dpcup[i1];
          }
        }
      }
    }
    for (n = 1; n <= nMax; n++) {
      i = n * (n + 1) / 2;
      i1 = (n - 1) * n / 2;
      sn[i] = sn[i1] * (2 * n - 1) / n;
      for (m = 1; m <= n; m++) {
        i = n * (n + 1) / 2 + m;
        i1 = n * (n + 1) / 2 + m - 1;
        sn[i] = sn[i1] * Math.sqrt(((n - m + 1) * (m === 1 ? 2 : 1)) / (n + m));
      }
    }
    for (n = 1; n <= nMax; n++) {
      for (m = 0; m <= n; m++) {
        i = n * (n + 1) / 2 + m;
        pcup[i] *= sn[i];
        dpcup[i] *= -sn[i];
      }
    }
    return { pcup: pcup, dpcup: dpcup };
  }

  /* الانحراف بالدرجات: موجب يعني أن الشمال المغناطيسي شرق الشمال الحقيقي */
  function declination(lat, lon, dateMs) {
    if (typeof lat !== "number" || typeof lon !== "number") return 0;
    if (typeof dateMs !== "number") dateMs = Date.now();
    var dyear = yearsSince(dateMs);
    var c = coeffs(dyear);

    var coslat = Math.cos(lat * Math.PI / 180);
    var sinlat = Math.sin(lat * Math.PI / 180);
    var rc = A / Math.sqrt(1 - EPSSQ * sinlat * sinlat);
    var xp = rc * coslat, zp = rc * (1 - EPSSQ) * sinlat;
    var r = Math.sqrt(xp * xp + zp * zp);
    var phig = 180 / Math.PI * Math.asin(zp / r);

    var leg = legendre(phig, N_MAX);
    var cosL = Math.cos(Math.PI / 180 * lon), sinL = Math.sin(Math.PI / 180 * lon);
    var cosM = [1.0, cosL], sinM = [0.0, sinL];
    var rp = [(RE / r) * (RE / r)];
    for (var n = 1; n <= N_MAX; n++) rp[n] = rp[n - 1] * (RE / r);
    for (var m = 2; m <= N_MAX; m++) {
      cosM[m] = cosM[m - 1] * cosL - sinM[m - 1] * sinL;
      sinM[m] = cosM[m - 1] * sinL + sinM[m - 1] * cosL;
    }

    var bx = 0, by = 0, bz = 0, i;
    for (n = 1; n <= N_MAX; n++) {
      for (m = 0; m <= n; m++) {
        i = n * (n + 1) / 2 + m;
        bz -= rp[n] * (c.g[i] * cosM[m] + c.h[i] * sinM[m]) * (n + 1) * leg.pcup[i];
        by += rp[n] * (c.g[i] * sinM[m] - c.h[i] * cosM[m]) * m * leg.pcup[i];
        bx -= rp[n] * (c.g[i] * cosM[m] + c.h[i] * sinM[m]) * leg.dpcup[i];
      }
    }
    var cosphi = Math.cos(Math.PI / 180 * phig);
    if (Math.abs(cosphi) > 1e-10) by = by / cosphi;

    var psi = Math.PI / 180 * (phig - lat);
    var bzr = bx * Math.sin(psi) + bz * Math.cos(psi);
    var bxr = bx * Math.cos(psi) - bz * Math.sin(psi);

    var decl = 180 / Math.PI * Math.atan2(by, bxr);
    return decl;
  }

  var api = { declination: declination };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.GeoMag = api;
})(typeof window !== "undefined" ? window : this);
