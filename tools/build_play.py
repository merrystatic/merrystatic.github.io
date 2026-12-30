#!/usr/bin/env python3
"""Bir oyunun web dosyalarından sitedeki tarayıcı sürümünü üretir.

Kullanım:
  python3 tools/build_play.py chill-sort  /yol/chill-sort-ios/www
  python3 tools/build_play.py blockbop    /yol/tessera/www
  python3 tools/build_play.py hoopnaut    /yol/hoopnaut/index.html
  python3 tools/build_play.py mirrolux    /yol/mirrolux-web-generic/index.html   (Mirrolux genel web derlemesi)

Ne yapar:
  play/<oyun>/game/  -> oyunun web dosyaları (portal SDK'ları kapatılır) + reklam/ayar betikleri
  play/<oyun>/index.html -> sitenin oyun sayfası (üst şerit + oyun çerçevesi + GA4)
"""
import json, pathlib, shutil, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent

GAMES = {
    "chill-sort": {
        "name": "Chill Sort",
        "icon": "chill-sort.webp?v=ates-buz-20261229",
        "googlePlay": "https://play.google.com/store/apps/details?id=com.merrystatic.chillsort",
        # tarayıcıda olmayan Cordova dosyası istenmesin (404)
        "patches": [('<script src="cordova.js"></script>\n', "")],
    },
    "hoopnaut": {
        "name": "HOOPNAUT",
        "icon": "hoopnaut.webp",
        "googlePlay": "",
        # Y8 SDK'sı yerine sitenin H5 reklam köprüsü; sıralamada Y8 girişi anlatılmasın
        "patches": [
            ("const sc=document.createElement('script');sc.async=true;sc.src='https://cdn.y8.com/minimal-sdk/2-0/y8.min.js';\n sc.onload=function(){if(window.y8&&window.y8.emitReadyEvent)window.y8.emitReadyEvent()};\n document.head.appendChild(sc);",
             "window.__msSiteAds=function(showAd){sdk={showAd:showAd};adsReady()};"),
            ("(gs!=='x'?'<span class=hn-lbsrc>'", "(LB_PLAT==='w'&&gs==='x'?'':gs!=='x'?'<span class=hn-lbsrc>'"),
            ("LB_PLAT==='w'?'Sonsuz modda tek uçuşta en çok basket. Haftalık sıralama her pazartesi sıfırlanır. Telefon ve tarayıcı oyuncuları aynı listede: Y8 hesabınla girersen Y8 adın görünür, girmezsen sana bir pilot numarası verilir.':", ""),
        ],
    },
    "mirrolux": {
        "name": "Mirrolux",
        "icon": "mirrolux.webp",
        "googlePlay": "",
        # genel (portalsız) derleme: Y8 SDK'sı yok; reklamlar sitenin H5 köprüsüne bağlanır
        "patches": [
            ("  if(!Y8_APP_ID||!Y8_GAME_ID)return;\n  let sdk=null;",
             "  let sdk=null;\n  window.__msSiteAds=function(showAd){sdk={showAd:showAd};adsReady()};\n  if(!Y8_APP_ID||!Y8_GAME_ID)return;"),
        ],
    },
    "blockbop": {
        "name": "BlockBop",
        "icon": "blockbop.webp",
        "googlePlay": "https://play.google.com/store/apps/details?id=com.merrystatic.tessera",
        # Y8 dışında Y8 girişi/SDK'sı yüklenmesin
        "patches": [("var Y8_APP_ID = '6b2286cdacabcdf453700d48'", "var Y8_APP_ID = ''")],
    },
}

INJECT = (
    '<script src="../../config.js?v=ads-20261221"></script>\n'
    '<script src="../../ms-h5ads.js?v=ads-20261221"></script>\n'
    '<script src="../../adapters/{id}.js"></script>\n'
)

STORE = '  <a class="ms-store" href="{url}" target="_blank" rel="noopener noreferrer" data-t="store">Google Play ↗</a>'

WRAPPER = """<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#12264d">
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7539709231971473" crossorigin="anonymous"></script>
<title>{name} | Play in browser | MERRY STATIC</title>
<meta name="description" content="Play {name} free in your browser. A Merry Static game.">
<link rel="icon" type="image/webp" href="../../assets/{icon}">
<link rel="stylesheet" href="../play.css">
<script src="../config.js?v=ads-20261221"></script>
<script src="../../analytics.js"></script>
</head>
<body>
<header class="ms-bar">
  <a class="ms-back" href="../../#games" data-t="back">← Oyunlar</a>
  <strong class="ms-title">{name}</strong>
{store}
</header>
<main class="ms-stage">
  <iframe id="game" class="ms-game" src="game/index.html" title="{name}" allow="autoplay; fullscreen; gamepad" allowfullscreen></iframe>
</main>
<script>
(function () {{
  var T = {{ tr: ["← Oyunlar", "Google Play'de indir ↗"], en: ["← Games", "Get it on Google Play ↗"], fr: ["← Jeux", "Google Play ↗"], de: ["← Spiele", "Google Play ↗"], es: ["← Juegos", "Google Play ↗"], pt: ["← Jogos", "Google Play ↗"], id: ["← Game", "Google Play ↗"], ru: ["← Игры", "Google Play ↗"] }};
  var l = "tr"; try {{ l = localStorage.getItem("merry-static-language") || "tr"; }} catch (e) {{}}
  var w = T[l] || T.en; document.documentElement.lang = l;
  document.querySelector('[data-t="back"]').textContent = w[0];
  var st = document.querySelector('[data-t="store"]'); if (st) st.textContent = w[1];
  if (window.msTrack) msTrack("game_open", {{ game_id: "{id}", game_name: "{name}" }});
  window.addEventListener("message", function (e) {{
    if (e.origin !== location.origin || !e.data || e.data.ms !== "ad") return;
    if (window.msTrack) msTrack("game_ad", {{ game_id: "{id}", ad_kind: String(e.data.kind), ad_status: String(e.data.status) }});
  }});
  if (st) st.addEventListener("click", function () {{ if (window.msTrack) msTrack("store_click", {{ game_id: "{id}", store: "google_play" }}); }});
  document.getElementById("game").focus();
}})();
</script>
</body>
</html>
"""


def main():
    if len(sys.argv) != 3 or sys.argv[1] not in GAMES:
        sys.exit("kullanım: build_play.py <" + "|".join(GAMES) + "> <www klasörü>")
    gid, src = sys.argv[1], pathlib.Path(sys.argv[2]).resolve()
    g = GAMES[gid]
    out = ROOT / "play" / gid
    game = out / "game"
    if game.exists():
        shutil.rmtree(game)
    if src.is_file():
        game.mkdir(parents=True)
        shutil.copyfile(src, game / "index.html")
    else:
        shutil.copytree(src, game)
    html_path = game / "index.html"
    html = html_path.read_text(encoding="utf-8")
    for a, b in g["patches"]:
        assert html.count(a) == 1, (gid, a, html.count(a))
        html = html.replace(a, b)
    assert html.count("</body>") >= 1, "no </body>"
    i = html.rfind("</body>")
    html = html[:i] + INJECT.format(id=gid) + html[i:]
    html_path.write_text(html, encoding="utf-8")
    # The page around the game (play/<id>/index.html) holds the game guide and is
    # built by tools/build_game_pages.py; rebuild it from there, not here.
    if gid in __import__("build_game_pages").__dict__.get("IDS", ()):
        __import__("build_game_pages").main()
    else:
        (out / "index.html").write_text(WRAPPER.format(id=gid, name=g["name"], icon=g["icon"], store=STORE.format(url=g["googlePlay"]) if g["googlePlay"] else '  <span class="ms-store-gap"></span>'), encoding="utf-8")
    print("tamam:", out.relative_to(ROOT), sum(1 for _ in game.rglob("*") if _.is_file()), "dosya")


if __name__ == "__main__":
    main()
