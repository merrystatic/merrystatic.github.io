/* Chill Sort — sitedeki tarayıcı sürümü için ayarlar.
   1) Tarayıcıda gerçek ödeme olmadığından paket (satın alma) sekmesi gizlenir.
   2) H5 reklamları hazırsa ödüllü ve bölüm arası reklamlar Google'dan gelir;
      hazır değilse oyunun kendi davranışı aynen sürer. */
(function () {
  "use strict";
  if (window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()) return;
  var st = document.createElement("style");
  st.textContent = "#tabPack{display:none!important}";
  document.head.appendChild(st);
  /* "reklam ve satın alma var" notu tarayıcı sürümüne uymuyor (satın alma yok): gösterilmez */
  try { showNote = function (key, cb) { if (typeof cb === "function") cb(); }; } catch (e) {}
  try {
    var openShop0 = openShop;
    openShop = function () { if (shopTab === "pack") shopTab = "ball"; return openShop0.apply(this, arguments); };
  } catch (e) {}
  window.addEventListener("msh5:pause", function () { try { musicStop(); } catch (e) {} });
  window.addEventListener("msh5:resume", function () { try { if (save.music) musicStart(); } catch (e) {} });
  try {
    var reward0 = rewardedAd;
    rewardedAd = function (done) {
      if (!(window.MSH5 && MSH5.on()) || navigator.onLine === false) return reward0(done);
      try { lastRew = Date.now(); } catch (e) {}
      MSH5.reward("chill-sort-reward", function (ok, status) {
        if (ok) done();
        else if (status === "dismissed") toast("Ödül için reklamı sonuna kadar izlemelisin");
        else toast("Reklam şu an yüklenemedi, biraz sonra tekrar dene");
      });
    };
  } catch (e) {}
  var inter0 = window.__interNative;
  window.__interNative = function (done) {
    if (window.MSH5 && MSH5.on()) MSH5.inter("chill-sort-next", function () { done(); });
    else if (inter0) inter0(done); else done();
  };
})();
