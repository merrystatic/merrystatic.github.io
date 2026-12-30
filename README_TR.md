# MERRY STATIC Games Studios — GitHub Pages

## Siteyi yayınlama
1. GitHub hesabında https://github.com/new adresini aç.
2. Depo adını `merry-static-games` yap, Public seç ve Create repository tıkla.
3. ZIP içindeki dosyaların tamamını **deponun kök dizinine** yükle (ZIP dosyasını tek başına yükleme). `assets/` klasörü de yüklenmeli.
4. Commit changes ile kaydet.
5. Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: main / (root) → Save.
6. Yayın adresi: https://arslan147896.github.io/merry-static-games/ (yayın etkinleştirildikten sonra).

## Güncelleme
Yeni oyun için `games.js` içine bir kayıt ekle ve logoyu `assets/` klasörüne koy.
`status: "soon"` yakında, `status: "live"` yayında demek.
`googlePlay` veya `appStore` bağlantıları ilgili alanlara yazılır.
8 dilde yeni oyun açıklaması için `translations.js` içindeki 8 dilin `games` bölümüne oyunun kimliğine ait çevirileri ekle.

Varsayılan dil Türkçedir, kullanıcı dil seçimini cihazında saklar.

Not: GitHub Pages kaynakları herkese açık yayımlanır; özel veri, API anahtarı veya parolalar yüklemeyin.

## Tarayıcıda oynanan oyunlar (play/)
- `play/<oyun>/index.html` oyun sayfası, `play/<oyun>/game/` oyunun web dosyaları.
- Yeni sürüm koymak için: `python3 tools/build_play.py chill-sort <chill-sort-ios/www yolu>` ya da `python3 tools/build_play.py blockbop <tessera/www yolu>`.
- Oyun kartındaki "Tarayıcıda oyna" düğmesi `games.js` içindeki `web` alanından gelir.
- `play/config.js`: `ga4` (G-...), `adsClient` (ca-pub-...), `adsTest`. Boşken sayım ve reklam kapalıdır, oyunlar reklamsız çalışır.
- H5 Games Ads onayı gelince: `adsClient` yaz, önce `adsTest: true` ile dene, sonra `false` yap ve köke `ads.txt` ekle.

## Oyun sayfaları, Hakkımızda, İletişim (30 Ara 2026, AdSense içerik düzeltmesi)
- Her oyunun sayfası (play/<oyun>/index.html) oyunu ve yanında İngilizce rehberi taşır. Metni elle değiştirme: tools/game_pages_content.py dosyasını düzelt, sonra `python3 tools/build_game_pages.py` çalıştır. Mağaza açıklamasını kopyalama, her oyuna ayrı yeni metin yaz.
- Ekran görüntüleri assets/shots/ içinde (oyunların tarayıcı sürümünden alındı).
- about/ ve contact/ ayrı sayfalar (İngilizce, düz HTML). Ana sayfadaki gizli #about bölümü site.js'teki aboutText'ten gelir; Hakkımızda değişince about/index.html'i de güncelle.
- index.html'deki oyun kartları JavaScript kapalıyken de görünsün diye HTML'e yazıldı; games.js değişince kartları da güncelle (site.js açılınca zaten yeniden çizer).
- robots.txt, sitemap.xml, 404.html eklendi. Yeni sayfa eklenince sitemap.xml'e de ekle.
- Ana sayfanın varsayılan dili artık ziyaretçinin tarayıcı dili; yoksa İngilizce.
