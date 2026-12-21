/* MERRY STATIC — Google H5 Games Ads (Ad Placement API) köprüsü.
   Oyun belgesinin içinde çalışır (Google'ın kuralı: reklam etiketi ve oyun aynı belgede olmalı).
   play/config.js içinde adsClient boşsa hiçbir şey yüklemez; oyun reklamsız açılır.
   Oyunlar şu çağrıları kullanır:
     MSH5.on()                       -> reklamlar hazır mı
     MSH5.whenReady(fn)              -> hazır olunca fn çalışır
     MSH5.reward(ad, cb)             -> ödüllü reklam; cb(izlendiMi, durum)
     MSH5.inter(ad, cb)              -> bölüm arası reklam; cb(durum)
     MSH5.raw(adBreakNesnesi)        -> oyunun kendi hazırladığı adBreak çağrısı
   Reklam başlarken "msh5:pause", bitince "msh5:resume" olayı gönderilir (oyun sesi kesilsin diye). */
(function () {
  "use strict";
  var C = window.MS_PLAY_CONFIG || {}, client = String(C.adsClient || ""), ready = false, waiters = [];
  window.adsbygoogle = window.adsbygoogle || [];
  window.adBreak = window.adConfig = function (o) { window.adsbygoogle.push(o); };
  function emit(on) {
    try { window.dispatchEvent(new CustomEvent(on ? "msh5:pause" : "msh5:resume")); } catch (e) {}
  }
  function tell(kind, status) {
    try { if (window.parent && window.parent !== window) window.parent.postMessage({ ms: "ad", kind: kind, status: status }, location.origin); } catch (e) {}
  }
  var api = window.MSH5 = {
    on: function () { return ready; },
    whenReady: function (fn) { if (ready) { try { fn(); } catch (e) {} } else waiters.push(fn); },
    reward: function (name, cb) {
      var granted = false, done = false;
      function fin(status) { if (done) return; done = true; emit(false); tell("reward", status); try { cb(granted, status); } catch (e) {} }
      try {
        window.adBreak({
          type: "reward", name: name,
          beforeAd: function () { emit(true); },
          afterAd: function () { emit(false); },
          beforeReward: function (showAdFn) { showAdFn(); },
          adDismissed: function () {},
          adViewed: function () { granted = true; },
          adBreakDone: function (info) { fin((info && info.breakStatus) || "other"); }
        });
      } catch (e) { fin("error"); }
    },
    /* Oyunun kendi reklam kodu adBreak biçiminde çağırıyorsa (Hoopnaut, Mirrolux): olduğu gibi iletir, sonucu sayar */
    raw: function (o) {
      var d = o && o.adBreakDone;
      o.adBreakDone = function (info) { tell(o.type, (info && info.breakStatus) || "other"); if (d) d(info); };
      window.adBreak(o);
    },
    inter: function (name, cb) {
      var done = false;
      function fin(status) { if (done) return; done = true; emit(false); tell("next", status); try { cb(status); } catch (e) {} }
      try {
        window.adBreak({
          type: "next", name: name,
          beforeAd: function () { emit(true); },
          afterAd: function () { emit(false); },
          adBreakDone: function (info) { fin((info && info.breakStatus) || "other"); }
        });
      } catch (e) { fin("error"); }
    }
  };
  if (C.adsOn !== true || !/^ca-pub-\d{10,20}$/.test(client)) return;
  var s = document.createElement("script");
  s.async = true; s.crossOrigin = "anonymous";
  s.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + client;
  s.setAttribute("data-ad-frequency-hint", "60s");
  if (C.adsTest !== false) s.setAttribute("data-adbreak-test", "on");
  document.head.appendChild(s);
  window.adConfig({
    preloadAdBreaks: "on",
    sound: "on",
    onReady: function () {
      ready = true;
      var list = waiters.splice(0);
      for (var i = 0; i < list.length; i++) { try { list[i](); } catch (e) {} }
    }
  });
})();
