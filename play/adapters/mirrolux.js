/* Mirrolux — sitedeki tarayıcı sürümü (genel web derlemesi: paket/satın alma yok, giriş ücreti yok).
   H5 reklamları hazır olunca ödüllü ve bölüm sonu reklamları Google'dan gelir; giriş ücreti de o zaman açılır. */
(function () {
  "use strict";
  /* "paket alarak destek ol" notu tarayıcı sürümüne uymuyor (satın alma yok): gösterilmez */
  try { studioNote = function (after) { if (typeof after === "function") after(); }; } catch (e) {}
  if (!window.MSH5) return;
  MSH5.whenReady(function () { if (window.__msSiteAds) window.__msSiteAds(MSH5.raw); });
})();
