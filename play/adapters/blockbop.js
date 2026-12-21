/* BlockBop — sitedeki tarayıcı sürümü için ayarlar.
   Y8 girişi bu sürümde kapalıdır (oyun Y8 dışında). H5 reklamları hazır olunca
   oyunun reklam köprüsü (MSBridge) Google'ın reklamlarına bağlanır; hazır değilse
   reklam düğmeleri gizli kalır ve oyun reklamsız oynanır. */
(function () {
  "use strict";
  if (window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()) return;
  function pause(on) {
    window.BB_ADON = on;
    try { window.dispatchEvent(new CustomEvent("bbad", { detail: on })); } catch (e) {}
  }
  window.addEventListener("msh5:pause", function () { pause(true); });
  window.addEventListener("msh5:resume", function () { pause(false); });
  if (!window.MSH5) return;
  MSH5.whenReady(function () {
    var B = window.MSBridge = window.MSBridge || {};
    B.showRewarded = function (cb) {
      MSH5.reward("blockbop-reward", function (ok, status) { cb(ok, ok ? "" : (status === "dismissed" ? "closed" : "noad")); });
    };
    B.showInterstitial = function (cb) { MSH5.inter("blockbop-game-over", function () { cb(); }); };
    B.adReady = function () { return true; };
    window.BB_Y8AD = true;
    try { if (window.BB_WEB_ADTXT) window.BB_WEB_ADTXT(); } catch (e) {}
    document.documentElement.classList.add("y8ad");
  });
})();
