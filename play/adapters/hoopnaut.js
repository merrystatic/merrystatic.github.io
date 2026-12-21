/* HOOPNAUT — sitedeki tarayıcı sürümü. Oyunun web modu (paket/VIP/satın alma yok) aynen çalışır;
   Y8 SDK'sı yerine H5 reklamları hazır olunca "2 katı al" ve oyun sonu reklamı Google'dan gelir. */
(function () {
  "use strict";
  if (!window.MSH5) return;
  MSH5.whenReady(function () { if (window.__msSiteAds) window.__msSiteAds(MSH5.raw); });
})();
