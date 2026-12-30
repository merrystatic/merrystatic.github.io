# -*- coding: utf-8 -*-
"""Builds play/<id>/index.html for the four browser games.

Run from the site folder:  python3 tools/build_game_pages.py
Text lives in tools/game_pages_content.py. Each page has the playable game
and, next to or under it, the game's own guide, so the page carries real
content of its own and does not depend on JavaScript to show it.
"""
import html, json, os, sys

sys.path.insert(0, os.path.dirname(__file__))
from game_pages_content import GAMES  # noqa: E402

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = "https://merrystatic.github.io/"
E = html.escape
IDS = tuple(g["id"] for g in GAMES)


def page(g):
    gid, name = g["id"], g["name"]
    title = f"{name}: {g['subtitle']} | Play free in your browser | Merry Static"
    store = g["store"]
    store_html = (f'<a class="gp-store" href="{E(store[1])}" target="_blank" rel="noopener noreferrer">{E(store[0])} ↗</a>'
                  if store else "")
    facts = "".join(f"<div><dt>{E(k)}</dt><dd>{E(v)}</dd></div>" for k, v in g["facts"])
    shots = "".join(
        f'<figure><img src="../../assets/shots/{f}" alt="{E(a)}" width="390" height="780" loading="lazy"><figcaption>{E(a)}</figcaption></figure>'
        for f, a in g["shots"])
    faq = "".join(f"<details><summary>{E(q)}</summary><p>{E(a)}</p></details>" for q, a in g["faq"])
    also = " · ".join(f'<a href="{E(u)}" target="_blank" rel="noopener noreferrer">{E(n)}</a>' for n, u in g["also"])
    others = "".join(
        f'<li><a href="../{o["id"]}/"><img src="../../assets/{"chill-sort-1024.webp?v=ates-buz-20261229" if o["id"]=="chill-sort" else o["id"]+".webp"}" alt="" width="56" height="56" loading="lazy"><span><strong>{E(o["name"])}</strong><small>{E(o["subtitle"])}</small></span></a></li>'
        for o in GAMES if o["id"] != gid)
    ld = {
        "@context": "https://schema.org", "@type": "VideoGame", "name": name,
        "alternateName": f"{name}: {g['subtitle']}", "url": f"{SITE}play/{gid}/",
        "description": g["desc"], "genre": g["genre"], "gamePlatform": ["Web browser"],
        "applicationCategory": "Game", "operatingSystem": "Any",
        "inLanguage": ["en", "tr", "es", "pt", "de", "fr", "ru", "id"],
        "image": f"{SITE}assets/shots/{g['shots'][0][0]}",
        "offers": {"@type": "Offer", "price": "0", "priceCurrency": "USD"},
        "publisher": {"@type": "Organization", "name": "Merry Static Games Studio", "url": SITE},
    }
    faq_ld = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
        {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in g["faq"]]}
    store_track = (f'var s=document.querySelector(".gp-store");if(s)s.addEventListener("click",function(){{if(window.msTrack)msTrack("store_click",{{game_id:"{gid}",store:"{store[2]}"}});}});'
                   if store else "")
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#12264d">
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7539709231971473" crossorigin="anonymous"></script>
<title>{E(title)}</title>
<meta name="description" content="{E(g['desc'])}">
<link rel="canonical" href="{SITE}play/{gid}/">
<meta property="og:title" content="{E(name)}: {E(g['subtitle'])}">
<meta property="og:description" content="{E(g['desc'])}">
<meta property="og:type" content="website">
<meta property="og:image" content="{SITE}assets/shots/{g['shots'][0][0]}">
<link rel="icon" type="image/webp" href="../../assets/chill-sort.webp?v=ates-buz-20261229">
<link rel="stylesheet" href="../game-page.css?v=guide-20261230">
<script src="../config.js?v=ads-20261221"></script>
<script src="../../analytics.js"></script>
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>
<script type="application/ld+json">{json.dumps(faq_ld, ensure_ascii=False)}</script>
</head>
<body>
<header class="gp-bar">
  <a class="gp-home" href="../../" aria-label="Merry Static home"><span>✦</span> MERRY STATIC</a>
  <nav class="gp-nav" aria-label="Site">
    <a href="../../#games">Games</a><a href="../../about/">About</a><a href="../../contact/">Contact</a>
  </nav>
  <div class="gp-actions"><a class="gp-guide-link" href="#guide">How to play ↓</a>{store_html}</div>
</header>
<div class="gp-layout">
  <section class="gp-stage" aria-label="Play {E(name)}">
    <iframe id="game" class="gp-game" src="game/index.html" title="{E(name)} game" allow="autoplay; fullscreen; gamepad" allowfullscreen></iframe>
    <noscript><p class="gp-noscript">{E(name)} needs JavaScript to run. You can still read the guide below.</p></noscript>
  </section>
  <article class="gp-article" id="guide">
    <nav class="gp-crumbs" aria-label="Breadcrumb"><a href="../../">Home</a> › <a href="../../#games">Games</a> › <span>{E(name)}</span></nav>
    <p class="gp-kicker">{E(g['genre'])} · A Merry Static game</p>
    <h1>{E(name)} <span>{E(g["subtitle"])}</span></h1>
    <p class="gp-byline">Browser version on this site since December 2026. Playable on phones and computers.</p>
    <dl class="gp-facts">{facts}</dl>
{g['body'].strip()}
    <h2>Screenshots</h2>
    <div class="gp-shots">{shots}</div>
    <h2>Questions and answers</h2>
    <div class="gp-faq">{faq}</div>
    <h2>Also available on</h2>
    <p class="gp-also">{also}</p>
    <h2>More games from Merry Static</h2>
    <ul class="gp-more">{others}</ul>
    <footer class="gp-foot">
      <p><a href="../../">Home</a> · <a href="../../about/">About us</a> · <a href="../../contact/">Contact</a> · <a href="../../seffaflik/">Transparency</a> · <a href="https://sweet-dolphin-e7f8bc.netlify.app/" target="_blank" rel="noopener noreferrer">Privacy policy</a></p>
      <p>© 2026 Merry Static Games Studio. {E(name)} is made and published by Merry Static.</p>
    </footer>
  </article>
</div>
<script>
(function () {{
  if (window.msTrack) msTrack("game_open", {{ game_id: "{gid}", game_name: "{E(name)}" }});
  window.addEventListener("message", function (e) {{
    if (e.origin !== location.origin || !e.data || e.data.ms !== "ad") return;
    if (window.msTrack) msTrack("game_ad", {{ game_id: "{gid}", ad_kind: String(e.data.kind), ad_status: String(e.data.status) }});
  }});
  {store_track}
  try {{ document.getElementById("game").focus({{ preventScroll: true }}); }} catch (e) {{}}
}})();
</script>
</body>
</html>
"""


def main():
    for g in GAMES:
        out = os.path.join(ROOT, "play", g["id"], "index.html")
        with open(out, "w", encoding="utf-8") as f:
            f.write(page(g))
        print("wrote", os.path.relpath(out, ROOT))


if __name__ == "__main__":
    main()
