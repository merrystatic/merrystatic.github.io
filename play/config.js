/* MERRY STATIC — tarayıcıda oynanan oyunların ortak ayarları
   ga4       : Google Analytics 4 web ölçüm kimliği (G-XXXXXXXXXX). Boşsa sayım kapalı.
   adsClient : AdSense yayıncı kimliği (ca-pub-XXXXXXXXXXXXXXXX). Boşsa oyunlar reklamsız çalışır.
   adsOn     : false iken reklam kodu hiç yüklenmez (AdSense site onayı ve H5 Games Ads onayı gelene kadar).
   adsTest   : true iken Google'ın deneme (sahte) reklamları gösterilir, para kazanılmaz.
               Onay gelince önce adsOn: true + adsTest: true ile denenir, sonra adsTest: false yapılır. */
window.MS_PLAY_CONFIG = {
  ga4: "G-7GKEDBEWGD",
  adsClient: "ca-pub-7539709231971473",
  adsOn: false,
  adsTest: true
};
