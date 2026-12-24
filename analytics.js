/* MERRY STATIC — Google Analytics 4 (yalnızca play/config.js içinde ga4 kimliği yazılıysa çalışır).
   AB/İngiltere/İsviçre/Türkiye (KVKK) ziyaretçileri için çerezler izin verilene kadar kapalı başlar (Consent Mode v2);
   AdSense'in "Gizlilik ve mesajlar" izin penceresi kurulunca izni o günceller. */
(function () {
  var C = window.MS_PLAY_CONFIG || {}, id = C.ga4 || "";
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.msTrack = function (name, params) { try { if (id) window.gtag("event", name, params || {}); } catch (e) {} };
  if (!/^G-[A-Z0-9]{4,16}$/.test(id)) return;
  var ASK = ["AT","BE","BG","HR","CY","CZ","DK","EE","FI","FR","DE","GR","HU","IS","IE","IT","LV","LI","LT","LU","MT","NL","NO","PL","PT","RO","SK","SI","ES","SE","GB","CH","TR"];
  gtag("consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "denied", region: ASK });
  gtag("consent", "default", { ad_storage: "granted", ad_user_data: "granted", ad_personalization: "granted", analytics_storage: "granted" });
  var s = document.createElement("script"); s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
  document.head.appendChild(s);
  gtag("js", new Date());
  gtag("config", id);
})();
