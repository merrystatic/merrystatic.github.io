#!/usr/bin/env python3
"""Bir oyunun web dosyalarından sitedeki tarayıcı sürümünü üretir.

Kullanım:
  python3 tools/build_play.py chill-sort  /yol/chill-sort-ios/www
  python3 tools/build_play.py blockbop    /yol/tessera/www

Ne yapar:
  play/<oyun>/game/  -> oyunun web dosyaları (portal SDK'ları kapatılır) + reklam/ayar betikleri
  play/<oyun>/index.html -> sitenin oyun sayfası (üst şerit + oyun çerçevesi + GA4)
"""
import json, pathlib, shutil, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent

GAMES = {
    "chill-sort": {
        "name": "Chill Sort",
        "icon": "chill-sort.webp",
        "googlePlay": "https://play.google.com/store/apps/details?id=com.merrystatic.chillsort",
        # tarayıcıda olmayan Cordova dosyası istenmesin (404)
        "patches": [('<script src="cordova.js"></script>\n', "")],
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
    '<script src="../../config.js"></script>\n'
    '<script src="../../ms-h5ads.js"></script>\n'
    '<script src="../../adapters/{id}.js"></script>\n'
)

WRAPPER = """<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#12264d">
<title>{name} | Play in browser | MERRY STATIC</title>
<meta name="description" content="Play {name} free in your browser. A Merry Static game.">
<link rel="icon" type="image/webp" href="../../assets/{icon}">
<link rel="stylesheet" href="../play.css">
<script src="../config.js"></script>
<script src="../../analytics.js"></script>
</head>
<body>
<header class="ms-bar">
  <a class="ms-back" href="../../#games" data-t="back">← Oyunlar</a>
  <strong class="ms-title">{name}</strong>
  <a class="ms-store" href="{googlePlay}" target="_blank" rel="noopener noreferrer" data-t="store">Google Play ↗</a>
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
  document.querySelector('[data-t="store"]').textContent = w[1];
  if (window.msTrack) msTrack("game_open", {{ game_id: "{id}", game_name: "{name}" }});
  window.addEventListener("message", function (e) {{
    if (e.origin !== location.origin || !e.data || e.data.ms !== "ad") return;
    if (window.msTrack) msTrack("game_ad", {{ game_id: "{id}", ad_kind: String(e.data.kind), ad_status: String(e.data.status) }});
  }});
  document.querySelector(".ms-store").addEventListener("click", function () {{ if (window.msTrack) msTrack("store_click", {{ game_id: "{id}", store: "google_play" }}); }});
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
    (out / "index.html").write_text(WRAPPER.format(id=gid, name=g["name"], icon=g["icon"], googlePlay=g["googlePlay"]), encoding="utf-8")
    print("tamam:", out.relative_to(ROOT), sum(1 for _ in game.rglob("*") if _.is_file()), "dosya")


if __name__ == "__main__":
    main()
