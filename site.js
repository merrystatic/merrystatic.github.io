(function(){
  "use strict";
  const data = Array.isArray(window.MERRY_STATIC_GAMES) ? window.MERRY_STATIC_GAMES : [];
  const translations = window.MERRY_STATIC_TRANSLATIONS || {};
  const live = data.filter(game=>game.status==="live");
  const soon = data.filter(game=>game.status!=="live");
  const escapeHtml = (value)=>String(value ?? "").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[ch]));
  const safeLink = (url)=>/^https:\/\/(?:play\.google\.com|apps\.apple\.com|merry-static-games-studio\.itch\.io|gamejolt\.com|(?:www\.)?y8\.com|playgama\.com)\//.test(url||"") ? url : "";
  const selector = document.getElementById("language");
  // Default: the visitor's browser language if we have it, otherwise English
  // (the text in index.html is English, so crawlers see the same language).
  let lang = "en";
  try { const nav=String((navigator.languages&&navigator.languages[0])||navigator.language||"").slice(0,2).toLowerCase(); if(translations[nav]) lang=nav; } catch (_) {}
  try { const stored=localStorage.getItem("merry-static-language"); if(translations[stored]) lang=stored; } catch (_) {}
  selector.value=lang;
  // Platform catalog: only configured live links are displayed. Priority: Google Play, App Store, itch.io, then others.
  const platformCatalog=[
    {field:"googlePlay",label:"Google Play",theme:"google",icon:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#32d96e" d="M3 2.5v19l10-9.5Z"/><path fill="#4db5ff" d="m3 2.5 12.6 7.6-2.6 2.1Z"/><path fill="#ffd54a" d="m13 12 2.6-2 5 3-5 3Z"/><path fill="#ff6b60" d="m3 21.5 12.6-7.5-2.6-2Z"/></svg>'},
    {field:"appStore",label:"App Store",theme:"apple",icon:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4 4 20M15 4l5 16M5 16h14M8 6h8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>'},
    {field:"itch",label:"itch.io",theme:"itch",icon:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 4h16l2 6v4a3 3 0 0 1-3 3h-1v4H6v-4H5a3 3 0 0 1-3-3v-4Zm2 6v4a1 1 0 0 0 2 0v-4h3v4a1 1 0 0 0 2 0v-4h3v4a1 1 0 0 0 2 0v-4ZM9 19h6v-3H9Z"/></svg>'},
    {field:"gameJolt",label:"Game Jolt",theme:"jolt",icon:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M14 1 5 13h6l-2 10 11-14h-7Z"/></svg>'},
    {field:"y8",label:"Y8",theme:"y8",icon:'<img class="platform-y8-logo" src="assets/y8-logo.png" alt="" aria-hidden="true" width="25" height="18" />'},
    {field:"playgama",label:"Playgama",theme:"playgama",icon:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="7" width="20" height="11" rx="5.5" fill="currentColor"/><path d="M7 10.2v4.6M4.7 12.5h4.6" stroke="#fff" stroke-width="2" stroke-linecap="round"/><circle cx="16" cy="11.2" r="1.3" fill="#fff"/><circle cx="18.3" cy="13.6" r="1.3" fill="#fff"/></svg>'}
  ];
  const platformCopy={
    tr:{play:"Tarayıcıda oyna",other:"Diğer Platformlar",soon:"Henüz yayınlanmadı",published:"Yayında",released:"Yayındaki oyunlar",upcoming:"Geliştirme aşamasında",rateIntro:"Oyunlarımızı oynadığın platformda değerlendirebilir, yorumlarınla gelişimimize destek olabilirsin.",follow:"Bizi Takip Et!",followDesc:"Yeni oyun ve güncellemelerden haberdar ol."},
    en:{play:"Play in browser",other:"Other Platforms",soon:"Not released yet",published:"Available",released:"Released games",upcoming:"In development",rateIntro:"Find our games on your favorite platforms and support us with your feedback.",follow:"Follow Us!",followDesc:"Discover new games and updates."},
    fr:{play:"Jouer dans le navigateur",other:"Autres plateformes",soon:"Pas encore publié",published:"Disponible",released:"Jeux disponibles",upcoming:"En développement",rateIntro:"Découvrez nos jeux et soutenez-nous avec vos avis.",follow:"Suivez-nous !",followDesc:"Nouveautés et mises à jour."},
    de:{play:"Im Browser spielen",other:"Weitere Plattformen",soon:"Noch nicht veröffentlicht",published:"Verfügbar",released:"Veröffentlichte Spiele",upcoming:"In Entwicklung",rateIntro:"Entdecke unsere Spiele und unterstütze uns mit deinem Feedback.",follow:"Folge uns!",followDesc:"Neue Spiele und Updates."},
    es:{play:"Jugar en el navegador",other:"Otras plataformas",soon:"Aún no publicado",published:"Disponible",released:"Juegos publicados",upcoming:"En desarrollo",rateIntro:"Descubre nuestros juegos y apóyanos con tus reseñas.",follow:"¡Síguenos!",followDesc:"Nuevos juegos y novedades."},
    pt:{play:"Jogar no navegador",other:"Outras plataformas",soon:"Ainda não lançado",published:"Disponível",released:"Jogos lançados",upcoming:"Em desenvolvimento",rateIntro:"Conheça nossos jogos e nos apoie com seus comentários.",follow:"Siga-nos!",followDesc:"Novos jogos e atualizações."},
    id:{play:"Main di browser",other:"Platform Lainnya",soon:"Belum dirilis",published:"Tersedia",released:"Game yang dirilis",upcoming:"Dalam pengembangan",rateIntro:"Temukan game kami dan dukung kami dengan ulasan Anda.",follow:"Ikuti Kami!",followDesc:"Game baru dan pembaruan."},
    ru:{play:"Играть в браузере",other:"Другие платформы",soon:"Ещё не выпущено",published:"Доступно",released:"Выпущенные игры",upcoming:"В разработке",rateIntro:"Играйте на удобной платформе и поддержите нас отзывом.",follow:"Подписывайтесь!",followDesc:"Новые игры и обновления."}
  };
  const availablePlatforms=(game)=>platformCatalog.filter(p=>safeLink(game[p.field]));
  const platformButton=(game,p)=>'<a class="platform-btn platform-'+p.theme+'" href="'+escapeHtml(game[p.field])+'" target="_blank" rel="noopener noreferrer" aria-label="'+escapeHtml(game.name+' — '+p.label)+'"><span class="platform-icon">'+p.icon+'</span><span class="platform-name">'+escapeHtml(p.label)+'</span><span class="platform-arrow" aria-hidden="true">↗</span></a>';
  const platformActions=(game,group="game")=>{
    const links=availablePlatforms(game), wording=platformCopy[lang]||platformCopy.en;
    const web=group==="game"&&/^play\/[a-z0-9-]+\/$/.test(game.web||"")?'<a class="play-web-btn" href="'+escapeHtml(game.web)+'" data-game="'+escapeHtml(game.id)+'"><span aria-hidden="true">▶</span> '+escapeHtml(wording.play||platformCopy.en.play)+'</a>':"";
    if(!links.length)return web||'<span class="platform-unreleased">'+escapeHtml(wording.soon)+'</span>';
    const primary=links.slice(0,2).map(p=>platformButton(game,p)).join("");
    const secondary=links.slice(2);
    const more=secondary.length?'<details class="platform-more"><summary aria-label="'+escapeHtml(wording.other)+'">'+escapeHtml(wording.other)+' <span aria-hidden="true">＋</span></summary><div class="platform-more-panel">'+secondary.map(p=>platformButton(game,p)).join("")+'</div></details>':"";
    return web+'<div class="platform-actions platform-actions-'+group+'">'+primary+more+'</div>';
  };

  const playIntro={"tr": ["Oyunlarımızı tarayıcıda oyna", "<p>Yayındaki dört oyunumuzun hepsi bu sitede, telefonda ya da bilgisayarda, hiçbir şey yüklemeden ve hesap açmadan oynanır. Her oyunun kendi sayfası var: oyunun kendisi ve yanında rehberi; kurallar, kontroller, ilerledikçe neyin değiştiği ve bizden birkaç ipucu. Rehberler şimdilik İngilizce.</p><ul><li><a href=\"play/chill-sort/\"><strong>Chill Sort</strong></a>: renkli topları tüplere sırala, donmuş topları erit, ateş toplarını doğru ana sakla. 500 bölüm.</li><li><a href=\"play/blockbop/\"><strong>BlockBop</strong></a>: her temizlenen sıranın bir nota çaldığı, her oyunun kısa bir şarkıyla bittiği 8x8 blok bulmacası.</li><li><a href=\"play/hoopnaut/\"><strong>Hoopnaut</strong></a>: basketbol topunun yanına dokun, onu gökyüzünden uzayın derinliklerine potalardan geçir. Klasik ve Sonsuz mod.</li><li><a href=\"play/mirrolux/\"><strong>Mirrolux</strong></a>: aynaları döndür ve taşı, tek lazer ışını bombalara değmeden bütün kristallere ulaşsın.</li></ul><p>İlerlemen o cihazdaki tarayıcında saklanır. Oyunları kimin yaptığını merak ediyorsan <a href=\"about/\">stüdyomuzu</a> oku ya da oyunların ne kazandırıp ne harcattığını gösteren <a href=\"seffaflik/\">açık defterimize</a> bak.</p>"], "fr": ["Jouez à nos jeux dans votre navigateur", "<p>Nos quatre jeux sortis se jouent directement sur ce site, sur téléphone ou sur ordinateur, sans rien installer et sans compte. Chaque jeu a sa propre page avec le jeu lui-même et un guide à côté : les règles, les commandes, ce qui change au fil des niveaux et quelques conseils de notre part. Les guides sont pour l’instant en anglais.</p><ul><li><a href=\"play/chill-sort/\"><strong>Chill Sort</strong></a>: triez les boules de couleur dans les tubes, faites fondre les boules gelées et gardez les boules de feu pour le bon moment. 500 niveaux.</li><li><a href=\"play/blockbop/\"><strong>BlockBop</strong></a>: un puzzle de blocs 8 x 8 où chaque ligne effacée joue une note et chaque partie se termine en une courte chanson.</li><li><a href=\"play/hoopnaut/\"><strong>Hoopnaut</strong></a>: touchez à côté du ballon de basket pour le faire passer dans des paniers, du ciel jusqu’au fond de l’espace. Modes Classique et Infini.</li><li><a href=\"play/mirrolux/\"><strong>Mirrolux</strong></a>: tournez et déplacez des miroirs pour qu’un seul rayon laser atteigne chaque cristal sans toucher les bombes.</li></ul><p>Votre progression est enregistrée dans le navigateur de cet appareil. Pour savoir qui crée ces jeux, lisez <a href=\"about/\">la page du studio</a> (en anglais).</p>"], "de": ["Spiele unsere Games im Browser", "<p>Alle vier veröffentlichten Spiele laufen direkt auf dieser Seite, am Handy oder am Computer, ohne Installation und ohne Konto. Jedes Spiel hat eine eigene Seite mit dem Spiel selbst und einer Anleitung daneben: Regeln, Steuerung, was sich im Lauf des Spiels ändert, und ein paar Tipps von uns. Die Anleitungen gibt es vorerst auf Englisch.</p><ul><li><a href=\"play/chill-sort/\"><strong>Chill Sort</strong></a>: sortiere farbige Kugeln in Röhren, taue gefrorene Kugeln auf und spare Feuerkugeln für den richtigen Moment. 500 Level.</li><li><a href=\"play/blockbop/\"><strong>BlockBop</strong></a>: ein 8x8-Blockpuzzle, bei dem jede geräumte Reihe einen Ton spielt und jede Runde als kurzes Lied endet.</li><li><a href=\"play/hoopnaut/\"><strong>Hoopnaut</strong></a>: tippe neben den Basketball und lenke ihn durch Körbe vom Himmel bis tief ins All. Klassik- und Endlos-Modus.</li><li><a href=\"play/mirrolux/\"><strong>Mirrolux</strong></a>: drehe und verschiebe Spiegel, damit ein einziger Laserstrahl jeden Kristall erreicht, ohne die Bomben zu berühren.</li></ul><p>Dein Fortschritt wird im Browser dieses Geräts gespeichert. Wer hinter den Spielen steckt, steht auf unserer <a href=\"about/\">Studioseite</a> (auf Englisch).</p>"], "es": ["Juega a nuestros juegos en el navegador", "<p>Nuestros cuatro juegos publicados se juegan aquí mismo, en el móvil o en el ordenador, sin instalar nada y sin cuenta. Cada juego tiene su propia página con el juego y una guía al lado: las reglas, los controles, lo que cambia a medida que avanzas y algunos consejos nuestros. Por ahora las guías están en inglés.</p><ul><li><a href=\"play/chill-sort/\"><strong>Chill Sort</strong></a>: ordena bolas de colores en tubos, derrite las bolas congeladas y guarda las bolas de fuego para el momento justo. 500 niveles.</li><li><a href=\"play/blockbop/\"><strong>BlockBop</strong></a>: un puzle de bloques de 8x8 en el que cada línea despejada toca una nota y cada partida termina en una canción corta.</li><li><a href=\"play/hoopnaut/\"><strong>Hoopnaut</strong></a>: toca junto al balón de baloncesto para llevarlo por los aros desde el cielo hasta el espacio profundo. Modos Clásico e Infinito.</li><li><a href=\"play/mirrolux/\"><strong>Mirrolux</strong></a>: gira y mueve espejos para que un solo rayo láser llegue a cada cristal sin tocar las bombas.</li></ul><p>Tu progreso se guarda en el navegador de ese dispositivo. Para saber quién hace estos juegos, lee <a href=\"about/\">sobre el estudio</a> (en inglés).</p>"], "pt": ["Jogue nossos jogos no navegador", "<p>Nossos quatro jogos lançados rodam aqui mesmo no site, no celular ou no computador, sem instalar nada e sem conta. Cada jogo tem sua própria página com o jogo e um guia ao lado: as regras, os controles, o que muda conforme você avança e algumas dicas nossas. Por enquanto, os guias estão em inglês.</p><ul><li><a href=\"play/chill-sort/\"><strong>Chill Sort</strong></a>: separe bolas coloridas em tubos, derreta as bolas congeladas e guarde as bolas de fogo para a hora certa. 500 fases.</li><li><a href=\"play/blockbop/\"><strong>BlockBop</strong></a>: um quebra-cabeça de blocos 8x8 em que cada linha limpa toca uma nota e cada partida termina em uma música curta.</li><li><a href=\"play/hoopnaut/\"><strong>Hoopnaut</strong></a>: toque ao lado da bola de basquete para levá-la pelas cestas, do céu até o espaço profundo. Modos Clássico e Infinito.</li><li><a href=\"play/mirrolux/\"><strong>Mirrolux</strong></a>: gire e mova espelhos para que um único raio laser alcance todos os cristais sem tocar nas bombas.</li></ul><p>Seu progresso fica salvo no navegador desse aparelho. Quer saber quem faz estes jogos? Leia <a href=\"about/\">sobre o estúdio</a> (em inglês).</p>"], "id": ["Mainkan game kami di browser", "<p>Keempat game kami yang sudah rilis bisa dimainkan langsung di situs ini, di ponsel atau komputer, tanpa memasang apa pun dan tanpa akun. Setiap game punya halaman sendiri berisi game-nya dan panduan di sampingnya: aturan, kontrol, apa yang berubah saat kamu makin jauh, dan beberapa tips dari kami. Untuk sementara panduannya berbahasa Inggris.</p><ul><li><a href=\"play/chill-sort/\"><strong>Chill Sort</strong></a>: susun bola warna ke dalam tabung, cairkan bola beku, dan simpan bola api untuk saat yang tepat. 500 level.</li><li><a href=\"play/blockbop/\"><strong>BlockBop</strong></a>: puzzle balok 8x8 di mana setiap baris yang dibersihkan memainkan nada dan setiap permainan berakhir menjadi lagu pendek.</li><li><a href=\"play/hoopnaut/\"><strong>Hoopnaut</strong></a>: ketuk di samping bola basket untuk membawanya melewati ring dari langit sampai ke luar angkasa. Mode Klasik dan Tanpa batas.</li><li><a href=\"play/mirrolux/\"><strong>Mirrolux</strong></a>: putar dan pindahkan cermin agar satu sinar laser mencapai setiap kristal tanpa menyentuh bom.</li></ul><p>Progresmu disimpan di browser perangkat itu. Ingin tahu siapa pembuat game ini? Baca <a href=\"about/\">tentang studio</a> (dalam bahasa Inggris).</p>"], "ru": ["Играйте в наши игры в браузере", "<p>Все четыре наши вышедшие игры запускаются прямо на этом сайте, на телефоне или компьютере, без установки и без аккаунта. У каждой игры своя страница: сама игра и рядом руководство с правилами, управлением, тем, что меняется по ходу игры, и нашими советами. Пока руководства только на английском.</p><ul><li><a href=\"play/chill-sort/\"><strong>Chill Sort</strong></a>: раскладывайте цветные шары по колбам, растапливайте замёрзшие шары и берегите огненные для нужного момента. 500 уровней.</li><li><a href=\"play/blockbop/\"><strong>BlockBop</strong></a>: головоломка с блоками на поле 8x8, где каждая убранная линия звучит нотой, а каждая партия превращается в короткую песню.</li><li><a href=\"play/hoopnaut/\"><strong>Hoopnaut</strong></a>: касайтесь рядом с баскетбольным мячом и проводите его через кольца от неба до глубокого космоса. Режимы «Классика» и «Бесконечный».</li><li><a href=\"play/mirrolux/\"><strong>Mirrolux</strong></a>: поворачивайте и двигайте зеркала, чтобы один лазерный луч дошёл до каждого кристалла, не задев бомбы.</li></ul><p>Прогресс сохраняется в браузере этого устройства. Кто делает эти игры, читайте на <a href=\"about/\">странице студии</a> (на английском).</p>"]};
  const navLabels={
    tr:["Hakkımızda","Oyunlar","Uygulamalar","Bizi Puanla","İletişim"],
    en:["About","Games","Apps","Rate Us","Contact"],
    fr:["À propos","Jeux","Applications","Évaluez-nous","Contact"],
    de:["Über uns","Spiele","Apps","Bewerten","Kontakt"],
    es:["Nosotros","Juegos","Aplicaciones","Valóranos","Contacto"],
    pt:["Sobre nós","Jogos","Aplicativos","Avalie-nos","Contato"],
    id:["Tentang Kami","Game","Aplikasi","Beri Nilai","Kontak"],
    ru:["О нас","Игры","Приложения","Оценить","Контакты"]
  };
  const labels={
    tr:["Çok yakında","Bizi Puanla","Yayınlanan oyunlarımızı mağazalarda değerlendirebilirsiniz.","İletişim","Bize görüş ve önerilerini ilet.","Tür","Oyun / Uygulama","Konu","Mesajın","Mesajı Gönder ↗","Mesajın doğrudan stüdyomuza iletilir; e-posta uygulaması açılmaz.","Oyun","Uygulama","Şikâyet / Hata","Öneri","Görüş","Diğer","Uygulama adı","Henüz yayınlanmadı","Mesajınızı yazın..."],
    en:["Coming soon","Rate Us","Rate our released games in the app stores.","Contact","Send us your feedback and suggestions.","Type","Game / App","Topic","Your message","Send Message ↗","Your message is sent to our studio without opening an email app.","Game","App","Complaint / Issue","Suggestion","Feedback","Other","App name","Not yet released","Write your message..."],
    fr:["Bientôt","Évaluez-nous","Évaluez nos jeux disponibles.","Contact","Envoyez vos suggestions et commentaires.","Type","Jeu / App","Sujet","Votre message","Ouvrir le brouillon ↗","Vous confirmerez l’envoi dans votre messagerie.","Jeu","Application","Problème","Suggestion","Avis","Autre","Nom de l’application","Pas encore disponible","Écrivez votre message..."],
    de:["Demnächst","Bewerten","Bewerte unsere veröffentlichten Spiele.","Kontakt","Sende uns Vorschläge und Feedback.","Typ","Spiel / App","Thema","Deine Nachricht","E-Mail öffnen ↗","Du bestätigst den Versand.","Spiel","App","Problem","Vorschlag","Feedback","Sonstiges","App-Name","Noch nicht verfügbar","Schreibe deine Nachricht..."],
    es:["Muy pronto","Valóranos","Valora nuestros juegos publicados.","Contacto","Envíanos tus sugerencias y comentarios.","Tipo","Juego / App","Tema","Tu mensaje","Abrir correo ↗","Confirma el envío en tu correo.","Juego","Aplicación","Problema","Sugerencia","Opinión","Otro","Nombre de app","Aún no disponible","Escribe tu mensaje..."],
    pt:["Em breve","Avalie-nos","Avalie nossos jogos publicados.","Contato","Envie sugestões e comentários.","Tipo","Jogo / App","Assunto","Sua mensagem","Abrir e-mail ↗","Confirme o envio no seu e-mail.","Jogo","Aplicativo","Problema","Sugestão","Comentário","Outro","Nome do aplicativo","Ainda não disponível","Escreva sua mensagem..."],
    id:["Segera hadir","Beri Nilai","Beri ulasan pada game yang sudah dirilis.","Kontak","Kirim masukan dan saran Anda.","Jenis","Game / Aplikasi","Topik","Pesan Anda","Buka email ↗","Konfirmasi pengiriman di aplikasi email.","Game","Aplikasi","Keluhan / Masalah","Saran","Masukan","Lainnya","Nama aplikasi","Belum dirilis","Tulis pesan Anda..."],
    ru:["Скоро","Оценить","Оцените выпущенные игры в магазинах.","Контакты","Отправьте предложения и отзывы.","Тип","Игра / Приложение","Тема","Ваше сообщение","Открыть письмо ↗","Подтвердите отправку в почте.","Игра","Приложение","Проблема","Предложение","Отзыв","Другое","Название приложения","Ещё не выпущено","Напишите сообщение..."]
  };
  const appText={
  "tr": {
    "kicker": "GÜNLÜK HAYATI KOLAYLAŞTIR",
    "title": "Uygulamalarımız",
    "intro": "Her gün işe yarayan sade ve akıllı çözümler.",
    "soon": "YAKINDA",
    "subtitle": "Akıllı Alışveriş Listesi & Fiyat Hafızası",
    "description": "Listen cebinde, alışverişin kontrol altında. Ürünlerini saniyeler içinde ekle; alışveriş geçmişini, son mağazayı ve birim fiyatları tek yerde hatırla.",
    "features": [
      "Hızlı liste",
      "Alışveriş geçmişi",
      "Fiyat hafızası",
      "Favoriler"
    ],
    "future": "Fiş tarama ve ortak aile listesi geliştirme planında.",
    "slogan": "Listen Cebinde!",
    "appSoon": "01 YAKINDA"
  },
  "en": {
    "kicker": "MAKE EVERYDAY EASIER",
    "title": "Our Apps",
    "intro": "Simple, smart tools for everyday life.",
    "soon": "COMING SOON",
    "subtitle": "Smart Shopping List & Price Memory",
    "description": "Your list, always at hand. Add items in seconds and keep your purchase history, last store, and unit prices in one simple place.",
    "features": [
      "Quick lists",
      "Purchase history",
      "Price memory",
      "Favorites"
    ],
    "future": "Receipt scanning and shared family lists are planned for future updates.",
    "slogan": "Your List, In Your Pocket!",
    "appSoon": "01 COMING SOON"
  },
  "fr": {
    "kicker": "SIMPLIFIEZ LE QUOTIDIEN",
    "title": "Nos Applications",
    "intro": "Des outils simples et pratiques au quotidien.",
    "soon": "BIENTÔT",
    "subtitle": "Liste de courses et mémoire des prix",
    "description": "Votre liste à portée de main. Ajoutez des articles en quelques secondes et retrouvez vos achats, magasins et prix unitaires.",
    "features": [
      "Liste rapide",
      "Historique des achats",
      "Mémoire des prix",
      "Favoris"
    ],
    "future": "La lecture des tickets et les listes familiales sont prévues.",
    "slogan": "Votre liste dans la poche !",
    "appSoon": "01 À VENIR"
  },
  "de": {
    "kicker": "ALLTAG EINFACHER MACHEN",
    "title": "Unsere Apps",
    "intro": "Einfache, clevere Helfer für jeden Tag.",
    "soon": "DEMNÄCHST",
    "subtitle": "Einkaufsliste & Preisgedächtnis",
    "description": "Deine Liste immer dabei. Füge Artikel in Sekunden hinzu und behalte Einkäufe, Geschäfte und Stückpreise im Blick.",
    "features": [
      "Schnelle Liste",
      "Einkaufsverlauf",
      "Preisgedächtnis",
      "Favoriten"
    ],
    "future": "Bon-Scan und gemeinsame Familienlisten sind geplant.",
    "slogan": "Deine Liste in der Tasche!",
    "appSoon": "01 DEMNÄCHST"
  },
  "es": {
    "kicker": "SIMPLIFICA TU DÍA",
    "title": "Nuestras Apps",
    "intro": "Herramientas sencillas e inteligentes para cada día.",
    "soon": "PRÓXIMAMENTE",
    "subtitle": "Lista de compras y memoria de precios",
    "description": "Tu lista siempre contigo. Añade productos en segundos y recuerda tus compras, tiendas y precios unitarios.",
    "features": [
      "Lista rápida",
      "Historial de compras",
      "Memoria de precios",
      "Favoritos"
    ],
    "future": "El escaneo de tickets y las listas familiares están previstos.",
    "slogan": "¡Tu lista en el bolsillo!",
    "appSoon": "01 PRÓXIMAMENTE"
  },
  "pt": {
    "kicker": "FACILITE SEU DIA",
    "title": "Nossos Apps",
    "intro": "Ferramentas simples e inteligentes para o dia a dia.",
    "soon": "EM BREVE",
    "subtitle": "Lista de compras e histórico de preços",
    "description": "Sua lista sempre por perto. Adicione itens em segundos e acompanhe compras, lojas e preços unitários.",
    "features": [
      "Lista rápida",
      "Histórico de compras",
      "Memória de preços",
      "Favoritos"
    ],
    "future": "Leitura de recibos e listas familiares compartilhadas estão planejadas.",
    "slogan": "Sua lista no bolso!",
    "appSoon": "01 EM BREVE"
  },
  "id": {
    "kicker": "PERMUDAH HARI-HARIMU",
    "title": "Aplikasi Kami",
    "intro": "Alat sederhana dan cerdas untuk sehari-hari.",
    "soon": "SEGERA HADIR",
    "subtitle": "Daftar Belanja & Riwayat Harga",
    "description": "Daftar belanja selalu di tangan. Tambahkan barang dalam hitungan detik dan ingat riwayat pembelian, toko, serta harga satuan.",
    "features": [
      "Daftar cepat",
      "Riwayat belanja",
      "Memori harga",
      "Favorit"
    ],
    "future": "Pemindaian struk dan daftar keluarga bersama direncanakan.",
    "slogan": "Daftarmu di Saku!",
    "appSoon": "01 SEGERA HADIR"
  },
  "ru": {
    "kicker": "УПРОСТИТЕ КАЖДЫЙ ДЕНЬ",
    "title": "Наши Приложения",
    "intro": "Простые и умные инструменты на каждый день.",
    "soon": "СКОРО",
    "subtitle": "Список покупок и память цен",
    "description": "Список покупок всегда под рукой. Добавляйте товары за секунды и сохраняйте историю, магазины и цены за единицу.",
    "features": [
      "Быстрый список",
      "История покупок",
      "Память цен",
      "Избранное"
    ],
    "future": "Сканирование чеков и семейные списки запланированы.",
    "slogan": "Ваш список в кармане!",
    "appSoon": "01 СКОРО"
  }
};
  const apps=[{id:"ms-listcep",name:"MS ListCep",image:"assets/ms-listcep-hd.svg",status:"soon",googlePlay:"",appStore:""}];
  const aboutText={
  "tr": {
    "kicker": "BAĞIMSIZ OYUN STÜDYOSU",
    "title": "MERRY STATIC'e Hoş Geldiniz",
    "lead": "Küçük fikirlerden büyük deneyimlere. Oyun oynarken eğlenmenizi, uygulama kullanırken hayatınızı kolaylaştırmayı hedefliyoruz.",
    "missionTitle": "Biz kimiz?",
    "mission": "MERRY STATIC Games Studio, hem keyifli mobil oyunlar hem de günlük hayatın küçük ihtiyaçlarına pratik çözümler sunan mobil uygulamalar geliştiren bağımsız bir oyun stüdyosudur. Her projemizde sadeliği, erişilebilirliği ve özenli bir kullanıcı deneyimini ön planda tutuyoruz.",
    "journeyTitle": "Perde arkasına davetlisin",
    "journey": "Bir fikrin ilk taslağından testlere, geliştirme sürecinden yayına kadar stüdyomuzun üretim yolculuğunu YouTube ve Instagram'da paylaşıyoruz. Yeni projelerimizi, geliştirme aşamalarını ve öğrendiklerimizi birlikte keşfedelim.",
    "projectsTitle": "Üzerinde çalıştığımız dünyalar",
    "projects": [
      [
        "Chill Sort: Ice Ball Puzzle",
        "Buzlu topları sıraladığın, çevrimdışı oynanabilen bulmaca oyunumuz. Google Play, itch.io ve başka oyun topluluklarında."
      ],
      [
        "BlockBop: Song Puzzle",
        "Müzik temalı bulmaca deneyimimiz. Google Play ve itch.io'da yayında."
      ],
      [
        "ROCKET RAID",
        "Yarış heyecanını roketler ve mücadeleyle birleştiren yeni oyunumuz. Geliştirme aşamasında."
      ],
      [
        "HOOPNAUT",
        "Parmağını ters yönde iterek basketbol topunu potalara ulaştırdığın uzay macerası. Klasik ve Sonsuz mod, gittikçe azalan yer çekimi, günlük kapsüller, dünya turu, MS ödülleri ve görevler. Playgama'da ve sitemizde yayında."
      ],
      [
        "Mirrolux",
        "Aynaları doğru açıya getirip ışığa yön verdiğin ayna ve lazer bulmacamız. Y8, Playgama ve sitemizde yayında."
      ],
      [
        "Roots in Orbit",
        "Kuraklıkla boğuşan Dünya için Ay'dan Mars'a su, yaşam ve yeni tohumlar aradığın uzay serası maceramız. Geliştirme aşamasında."
      ],
      [
        "MS ListCep",
        "Alışveriş listelerini, geçmişini ve birim fiyatlarını kolayca takip etmeye odaklanan mobil uygulamamız. Geliştirme aşamasında."
      ]
    ],
    "invite": "Geliştirme yolculuğumuza katıl, yeni yayınları kaçırma ve önerilerinle projelerimize yön ver. Birlikte büyüyelim, birlikte gelişelim!",
    "socialKicker": "BİZİ TAKİP ET",
    "socialTitle": "Stüdyonun mutfağından",
    "socialBody": "Yeni oyun duyuruları, geliştirme notları ve kamera arkası içerikleri için sosyal kanallarımızdayız.",
    "signoff": "Küçük Oyunlar. Büyük Eğlence."
  },
  "en": {
    "kicker": "INDEPENDENT GAME STUDIO",
    "title": "Welcome to MERRY STATIC",
    "lead": "From small ideas to memorable experiences. We build games that entertain and apps that make everyday life easier.",
    "missionTitle": "Who we are",
    "mission": "MERRY STATIC Games Studio is an independent game studio creating enjoyable mobile games and practical apps for everyday needs. We care about simplicity, accessibility, and thoughtful experiences.",
    "journeyTitle": "Behind the scenes",
    "journey": "Follow our creative process from the first idea through prototypes, testing, and release. We share development updates, upcoming projects, and behind-the-scenes stories on YouTube and Instagram.",
    "projectsTitle": "Our projects",
    "projects": [
      [
        "Chill Sort: Ice Ball Puzzle",
        "An offline-friendly ice-ball sorting puzzle, available on Google Play and itch.io."
      ],
      [
        "BlockBop: Song Puzzle",
        "Our music-themed puzzle experience, now available on Google Play and itch.io."
      ],
      [
        "ROCKET RAID",
        "An explosive mix of racing, rockets, and combat. In development."
      ],
      [
        "HOOPNAUT",
        "A cosmic basketball adventure: flick your ball through hoops from Earth into space. Classic and Endless modes, changing gravity, daily capsules, worlds to explore, MS rewards and missions. Now available on Playgama and on our site."
      ],
      [
        "Mirrolux",
        "Our mirror and laser puzzle: turn mirrors, bend beams, and light the way. Now available on Y8, Playgama, and our site."
      ],
      [
        "Roots in Orbit",
        "Our space greenhouse adventure: search from the Moon to Mars for water, life, and new seeds to save a drought-stricken Earth. In development."
      ],
      [
        "MS ListCep",
        "A simple mobile shopping list with purchase history and unit-price tracking. In development."
      ]
    ],
    "invite": "Join our journey, discover new releases, and help shape our projects with your ideas. Let's grow together!",
    "socialKicker": "FOLLOW ALONG",
    "socialTitle": "Inside the studio",
    "socialBody": "Find new releases, development updates, and behind-the-scenes stories on our channels.",
    "signoff": "Small Games. Big Fun."
  },
  "fr": {
    "kicker": "STUDIO DE JEUX INDÉPENDANT",
    "title": "Bienvenue chez MERRY STATIC",
    "lead": "De petites idées, de belles expériences : des jeux amusants et des applications utiles au quotidien.",
    "missionTitle": "Qui sommes-nous ?",
    "mission": "MERRY STATIC Games Studio est un studio indépendant qui développe des jeux mobiles et des applications pratiques, en privilégiant la simplicité et la qualité d'utilisation.",
    "journeyTitle": "Dans les coulisses",
    "journey": "Découvrez nos idées, prototypes, tests et lancements sur YouTube et Instagram. Nous partageons notre aventure créative avec transparence.",
    "projectsTitle": "Nos projets",
    "projects": [
      [
        "Chill Sort: Ice Ball Puzzle",
        "Un jeu de tri de boules glacées jouable hors ligne, disponible sur Google Play et itch.io."
      ],
      [
        "BlockBop: Song Puzzle",
        "Notre jeu de réflexion musical, disponible sur Google Play et itch.io."
      ],
      [
        "ROCKET RAID",
        "Courses, roquettes et combats explosifs. En développement."
      ],
      [
        "HOOPNAUT",
        "Une aventure de basket spatial : propulse le ballon dans les paniers de la Terre à l'espace. Modes Classique et Infini, gravité variable, capsules quotidiennes et missions. Disponible sur Playgama et sur notre site."
      ],
      [
        "Mirrolux",
        "Notre puzzle de miroirs et de lasers : orientez les miroirs et guidez la lumière. Disponible sur Y8, Playgama et notre site."
      ],
      [
        "Roots in Orbit",
        "Notre aventure de serres spatiales : cherchez l'eau, la vie et de nouvelles graines de la Lune à Mars pour sauver une Terre asséchée. En développement."
      ],
      [
        "MS ListCep",
        "Une liste de courses avec historique et suivi des prix unitaires. En développement."
      ]
    ],
    "invite": "Suivez notre aventure, découvrez les nouveautés et partagez vos idées. Grandissons ensemble !",
    "socialKicker": "SUIVEZ-NOUS",
    "socialTitle": "Dans le studio",
    "socialBody": "Nouveautés, étapes de développement et coulisses de la création.",
    "signoff": "Petits jeux. Grand plaisir."
  },
  "de": {
    "kicker": "UNABHÄNGIGES SPIELESTUDIO",
    "title": "Willkommen bei MERRY STATIC",
    "lead": "Kleine Ideen, große Erlebnisse: unterhaltsame Spiele und praktische Apps für jeden Tag.",
    "missionTitle": "Wer wir sind",
    "mission": "MERRY STATIC Games Studio entwickelt als unabhängiges Studio mobile Spiele und nützliche Alltags-Apps. Einfachheit und ein durchdachtes Nutzererlebnis stehen im Mittelpunkt.",
    "journeyTitle": "Blick hinter die Kulissen",
    "journey": "Auf YouTube und Instagram zeigen wir unsere Ideen, Prototypen, Tests und Veröffentlichungen und nehmen euch mit auf unsere Entwicklungsreise.",
    "projectsTitle": "Unsere Projekte",
    "projects": [
      [
        "Chill Sort: Ice Ball Puzzle",
        "Ein offline spielbares Eiskugel-Sortierspiel auf Google Play und itch.io."
      ],
      [
        "BlockBop: Song Puzzle",
        "Unser Musik-Puzzle, jetzt auf Google Play und itch.io erhältlich."
      ],
      [
        "ROCKET RAID",
        "Rennen, Raketen und actionreiche Gefechte. In Entwicklung."
      ],
      [
        "HOOPNAUT",
        "Ein Weltraum-Basketballabenteuer mit Körben von der Erde bis ins All. Klassik- und Endlosmodus, wechselnde Schwerkraft, tägliche Kapseln und Missionen. Jetzt auf Playgama und auf unserer Website spielbar."
      ],
      [
        "Mirrolux",
        "Unser Spiegel- und Laser-Puzzle: Drehe Spiegel und lenke das Licht ans Ziel. Jetzt auf Y8, Playgama und unserer Website spielbar."
      ],
      [
        "Roots in Orbit",
        "Unser Weltraum-Gewächshaus-Abenteuer: Suche vom Mond bis zum Mars nach Wasser, Leben und neuen Samen für die dürregeplagte Erde. In Entwicklung."
      ],
      [
        "MS ListCep",
        "Einkaufslisten, Verlauf und Stückpreisübersicht in einer App. In Entwicklung."
      ]
    ],
    "invite": "Begleite uns, entdecke neue Spiele und gestalte mit deinen Ideen unsere Projekte mit!",
    "socialKicker": "BLEIB DABEI",
    "socialTitle": "Einblicke ins Studio",
    "socialBody": "Neuigkeiten, Entwicklungsberichte und Einblicke hinter die Kulissen.",
    "signoff": "Kleine Spiele. Großer Spaß."
  },
  "es": {
    "kicker": "ESTUDIO INDEPENDIENTE DE JUEGOS",
    "title": "Bienvenido a MERRY STATIC",
    "lead": "De pequeñas ideas a grandes experiencias. Juegos divertidos y apps que facilitan tu día.",
    "missionTitle": "Quiénes somos",
    "mission": "MERRY STATIC Games Studio es un estudio independiente de juegos que crea juegos móviles entretenidos y aplicaciones prácticas, con especial atención a la sencillez y la experiencia de uso.",
    "journeyTitle": "Detrás de las cámaras",
    "journey": "Compartimos ideas, prototipos, pruebas y lanzamientos en YouTube e Instagram para mostrar cómo desarrollamos nuestros proyectos.",
    "projectsTitle": "Nuestros proyectos",
    "projects": [
      [
        "Chill Sort: Ice Ball Puzzle",
        "Rompecabezas de bolas heladas que puedes jugar sin conexión, disponible en Google Play e itch.io."
      ],
      [
        "BlockBop: Song Puzzle",
        "Nuestro rompecabezas musical, disponible en Google Play e itch.io."
      ],
      [
        "ROCKET RAID",
        "Carreras, cohetes y combate. En desarrollo."
      ],
      [
        "HOOPNAUT",
        "Una aventura de baloncesto desde la Tierra hasta el espacio. Modos Clásico e Infinito, gravedad cambiante, cápsulas diarias, recompensas y misiones. Disponible en Playgama y en nuestro sitio."
      ],
      [
        "Mirrolux",
        "Nuestro rompecabezas de espejos y láseres: gira los espejos y guía la luz. Disponible en Y8, Playgama y nuestro sitio."
      ],
      [
        "Roots in Orbit",
        "Nuestra aventura de invernaderos espaciales: busca agua, vida y nuevas semillas de la Luna a Marte para una Tierra azotada por la sequía. En desarrollo."
      ],
      [
        "MS ListCep",
        "Lista de compras con historial y seguimiento de precios unitarios. En desarrollo."
      ]
    ],
    "invite": "Únete a nuestro viaje, descubre novedades y comparte ideas para ayudarnos a mejorar.",
    "socialKicker": "SÍGUENOS",
    "socialTitle": "Dentro del estudio",
    "socialBody": "Nuevos lanzamientos, desarrollo y contenido entre bastidores.",
    "signoff": "Juegos pequeños. Diversión enorme."
  },
  "pt": {
    "kicker": "ESTÚDIO INDEPENDENTE DE JOGOS",
    "title": "Boas-vindas à MERRY STATIC",
    "lead": "De pequenas ideias a grandes experiências. Jogos divertidos e aplicativos úteis para o dia a dia.",
    "missionTitle": "Quem somos",
    "mission": "A MERRY STATIC Games Studio é um estúdio independente que desenvolve jogos mobile e aplicativos práticos com foco em simplicidade e boa experiência de uso.",
    "journeyTitle": "Nos bastidores",
    "journey": "Compartilhamos ideias, protótipos, testes e lançamentos no YouTube e Instagram, mostrando nossa jornada de desenvolvimento.",
    "projectsTitle": "Nossos projetos",
    "projects": [
      [
        "Chill Sort: Ice Ball Puzzle",
        "Quebra-cabeça de bolas geladas que funciona offline, disponível no Google Play e itch.io."
      ],
      [
        "BlockBop: Song Puzzle",
        "Nosso quebra-cabeça musical, disponível no Google Play e itch.io."
      ],
      [
        "ROCKET RAID",
        "Corridas, foguetes e combates explosivos. Em desenvolvimento."
      ],
      [
        "HOOPNAUT",
        "Uma aventura de basquete da Terra ao espaço. Modos Clássico e Infinito, gravidade variável, cápsulas diárias, recompensas e missões. Disponível no Playgama e no nosso site."
      ],
      [
        "Mirrolux",
        "Nosso quebra-cabeça de espelhos e lasers: gire os espelhos e guie a luz. Disponível no Y8, no Playgama e no nosso site."
      ],
      [
        "Roots in Orbit",
        "Nossa aventura de estufas espaciais: procure água, vida e novas sementes da Lua a Marte para uma Terra castigada pela seca. Em desenvolvimento."
      ],
      [
        "MS ListCep",
        "Lista de compras com histórico e acompanhamento de preços unitários. Em desenvolvimento."
      ]
    ],
    "invite": "Acompanhe nossa jornada, descubra lançamentos e contribua com suas ideias!",
    "socialKicker": "ACOMPANHE",
    "socialTitle": "Por dentro do estúdio",
    "socialBody": "Novidades, atualizações de desenvolvimento e bastidores.",
    "signoff": "Jogos pequenos. Diversão gigante."
  },
  "id": {
    "kicker": "STUDIO GAME INDEPENDEN",
    "title": "Selamat Datang di MERRY STATIC",
    "lead": "Dari ide kecil menjadi pengalaman seru. Game menghibur dan aplikasi praktis untuk keseharian.",
    "missionTitle": "Tentang kami",
    "mission": "MERRY STATIC Games Studio adalah studio independen yang mengembangkan game mobile dan aplikasi praktis, dengan fokus pada kemudahan dan pengalaman pengguna.",
    "journeyTitle": "Di balik layar",
    "journey": "Ikuti perjalanan ide, prototipe, pengujian, hingga rilis melalui YouTube dan Instagram. Kami membagikan proses pengembangan secara terbuka.",
    "projectsTitle": "Proyek kami",
    "projects": [
      [
        "Chill Sort: Ice Ball Puzzle",
        "Puzzle menyusun bola es yang bisa dimainkan offline, tersedia di Google Play dan itch.io."
      ],
      [
        "BlockBop: Song Puzzle",
        "Puzzle bertema musik kami, sudah tersedia di Google Play dan itch.io."
      ],
      [
        "ROCKET RAID",
        "Balapan cepat, roket, dan pertempuran seru. Dalam pengembangan."
      ],
      [
        "HOOPNAUT",
        "Petualangan bola basket dari Bumi ke luar angkasa. Mode Klasik dan Tanpa Akhir, gravitasi berubah, kapsul harian, hadiah, dan misi. Sudah tersedia di Playgama dan situs kami."
      ],
      [
        "Mirrolux",
        "Puzzle cermin dan laser kami: putar cermin dan arahkan cahaya. Sudah tersedia di Y8, Playgama, dan situs kami."
      ],
      [
        "Roots in Orbit",
        "Petualangan rumah kaca antariksa kami: cari air, kehidupan, dan benih baru dari Bulan hingga Mars demi Bumi yang dilanda kekeringan. Dalam pengembangan."
      ],
      [
        "MS ListCep",
        "Daftar belanja dengan riwayat dan catatan harga satuan. Dalam pengembangan."
      ]
    ],
    "invite": "Ikuti perjalanan kami, temukan rilis baru, dan bantu membentuk proyek dengan ide-ide Anda!",
    "socialKicker": "IKUTI KAMI",
    "socialTitle": "Di dalam studio",
    "socialBody": "Rilis baru, pembaruan pengembangan, dan cerita di balik layar.",
    "signoff": "Game Kecil. Seru Maksimal."
  },
  "ru": {
    "kicker": "НЕЗАВИСИМАЯ ИГРОВАЯ СТУДИЯ",
    "title": "Добро пожаловать в MERRY STATIC",
    "lead": "От маленьких идей к большим впечатлениям: увлекательные игры и полезные приложения.",
    "missionTitle": "Кто мы",
    "mission": "MERRY STATIC Games Studio — независимая студия, создающая мобильные игры и практичные приложения. Мы ценим простоту и удобство.",
    "journeyTitle": "За кулисами",
    "journey": "В YouTube и Instagram мы рассказываем о создании проектов: от идеи и прототипа до тестирования и выпуска.",
    "projectsTitle": "Наши проекты",
    "projects": [
      [
        "Chill Sort: Ice Ball Puzzle",
        "Головоломка с ледяными шарами без обязательного интернета, доступна в Google Play и itch.io."
      ],
      [
        "BlockBop: Song Puzzle",
        "Наша музыкальная головоломка уже в Google Play и itch.io."
      ],
      [
        "ROCKET RAID",
        "Гонки, ракеты и взрывные сражения. В разработке."
      ],
      [
        "HOOPNAUT",
        "Космический баскетбол от Земли до далёких планет. Классический и бесконечный режимы, меняющаяся гравитация, ежедневные капсулы, награды и задания. Уже доступно на Playgama и на нашем сайте."
      ],
      [
        "Mirrolux",
        "Наша головоломка с зеркалами и лазерами: поворачивайте зеркала и направляйте свет. Уже доступно на Y8, Playgama и на нашем сайте."
      ],
      [
        "Roots in Orbit",
        "Наше приключение о космических теплицах: ищите воду, жизнь и новые семена от Луны до Марса ради Земли, страдающей от засухи. В разработке."
      ],
      [
        "MS ListCep",
        "Список покупок с историей и учётом цен за единицу. В разработке."
      ]
    ],
    "invite": "Следите за нашей работой, узнавайте о новинках и делитесь идеями. Давайте расти вместе!",
    "socialKicker": "ПОДПИСЫВАЙТЕСЬ",
    "socialTitle": "Жизнь студии",
    "socialBody": "Анонсы, этапы разработки и закулисные истории.",
    "signoff": "Маленькие игры. Большое веселье."
  }
};
  const pages=["about","games","apps","rate","contact"];
  const menu=document.getElementById("studio-nav");
  const menuBtn=document.getElementById("studio-menu-btn");
  const product=document.getElementById("contact-product");
  const contactType=document.getElementById("contact-type");
  const appName=document.getElementById("contact-appname");
  const topic=document.getElementById("contact-topic");
  function showPage(){
    const page=pages.includes(location.hash.substring(1))?location.hash.substring(1):"games";
    pages.forEach(id=>{document.getElementById(id+"-page").hidden=id!==page;});
    document.body.classList.toggle("is-rate-page",page==="rate");
    document.querySelectorAll("[data-nav-link]").forEach(a=>{const active=a.dataset.navLink===page;a.classList.toggle("is-active",active);if(active)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");});
    menu.classList.remove("is-open");menuBtn.setAttribute("aria-expanded","false");
    if(page!=="games")window.scrollTo(0,0);
    else if(location.hash==="#games")requestAnimationFrame(()=>document.getElementById("games").scrollIntoView());
  }
  function changeContactType(){
    const isGame=contactType.value==="game";
    product.hidden=false;appName.hidden=true;appName.required=false;
    const choices=isGame?data:apps;
    const oldValue=product.value;
    product.innerHTML=choices.map(g=>'<option value="'+escapeHtml(g.name)+'">'+escapeHtml(g.name)+'</option>').join("");
    if(choices.some(g=>g.name===oldValue))product.value=oldValue;
  }
  function renderOther(){
    const t=labels[lang]||labels.en;
    const nav=navLabels[lang]||navLabels.en;
    pages.forEach((id,i)=>{document.querySelector('[data-nav-link="'+id+'"]').textContent=nav[i];});
    // About content is rendered by render() in the selected language.
    document.getElementById("rate-title").textContent=t[1];document.getElementById("rate-description").textContent=t[2];
    document.getElementById("contact-title").textContent=t[3];document.getElementById("contact-intro").textContent=t[4];
    ["label-type","label-product","label-topic","label-message","contact-submit","contact-hint"].forEach((id,i)=>{document.getElementById(id).textContent=t[5+i];});
    contactType.options[0].textContent=t[11];contactType.options[1].textContent=t[12];
    ["complaint","suggestion","feedback","other"].forEach((v,i)=>{topic.options[i].textContent=t[13+i];});
    appName.placeholder=t[17];document.getElementById("contact-message").placeholder=t[19];
    const wording=platformCopy[lang]||platformCopy.en;
    document.getElementById("rate-description").textContent=wording.rateIntro;
    const rateCard=(g)=>'<article class="rate-product"><div class="rate-product-info"><img class="rate-icon" src="'+escapeHtml(g.image)+'" alt="" loading="lazy"/><div class="rate-product-name"><strong>'+escapeHtml(g.name)+'</strong><span>'+escapeHtml(g.status==="live"?wording.published:wording.upcoming)+'</span></div></div><div class="rate-platforms">'+platformActions(g,"rate")+'</div></article>';
    const released=live.filter(g=>availablePlatforms(g).length).map(rateCard).join("");
    const unreleased=[...live.filter(g=>!availablePlatforms(g).length),...soon,...apps].map(g=>rateCard({...g,status:"soon"})).join("");
    document.getElementById("rate-list").innerHTML='<div class="rate-list-head"><span class="rate-section-dot"></span>'+escapeHtml(wording.released)+'</div><div class="rate-products">'+released+'</div><div class="rate-list-head rate-upcoming-head"><span class="rate-section-dot"></span>'+escapeHtml(wording.upcoming)+'</div><div class="rate-products rate-products-soon">'+unreleased+'</div><div class="rate-follow"><div><strong>'+escapeHtml(wording.follow)+'</strong><p>'+escapeHtml(wording.followDesc)+'</p></div><div class="rate-follow-links"><a href="https://www.youtube.com/channel/UCn2BWX-E-0_g5EwpcqCkIXA" target="_blank" rel="noopener noreferrer">▶ YouTube ↗</a><a href="https://www.instagram.com/merrystaticgamesstudio/" target="_blank" rel="noopener noreferrer">◎ Instagram ↗</a></div></div>';
  }
  menuBtn.addEventListener("click",()=>{const opened=!menu.classList.contains("is-open");menu.classList.toggle("is-open",opened);menuBtn.setAttribute("aria-expanded",String(opened));});
  window.addEventListener("hashchange",showPage);
  contactType.addEventListener("change",changeContactType);
  document.getElementById("studio-contact-form").addEventListener("submit",async e=>{
    e.preventDefault();
    const content=document.getElementById("contact-message").value.trim();
    const result=document.getElementById("contact-result");
    const send=document.getElementById("contact-submit");
    const spam=document.getElementById("contact-website");
    if(!content||spam.value)return;
    const isGame=contactType.value==="game";
    const productName=product.value;
    if(!productName)return;
    const selectedTopic=topic.options[topic.selectedIndex].textContent;
    const selectedKind=contactType.options[contactType.selectedIndex].textContent;
    const locale=lang;
    const tr=locale==="tr";
    result.hidden=false;result.className="";result.textContent=tr?"Mesaj gönderiliyor...":"Sending message...";
    send.disabled=true;
    const formData={
      _subject:"MERRY STATIC | "+selectedKind+" | "+productName+" | "+selectedTopic,
      _captcha:"true",
      _honey:"",
      origin:"https://merrystatic.github.io/",
      language:locale,
      category:selectedKind,
      product:productName,
      topic:selectedTopic,
      message:content
    };
    try{
      const response=await fetch("https://formsubmit.co/ajax/merrystaticgamesstudio@gmail.com",{
        method:"POST",
        headers:{"Content-Type":"application/json","Accept":"application/json"},
        body:JSON.stringify(formData)
      });
      const data=await response.json();
      const msg=String(data.message||"");
      if(/activat|confirm|verify|doğrula/i.test(msg)){
        result.className="contact-result-pending";
        result.textContent=tr?"E-posta teslimi için etkinleştirme gerekli. merrystaticgamesstudio@gmail.com gelen kutusuna gelen FormSubmit onay bağlantısı açılmalı.":"Email delivery requires activation. Please confirm the FormSubmit activation email sent to the studio inbox.";
      }else if(!response.ok || data.success===false || data.success==="false" || /error|fail/i.test(msg)){
        throw new Error(msg||"Delivery service rejected the request");
      }
      else if(data.success===true || data.success==="true"){
        result.className="contact-result-success";
        result.textContent=tr?"Mesajın form hizmetine iletildi. Teşekkür ederiz!":"Your message was submitted. Thank you!";
        document.getElementById("contact-message").value="";
      }else{
        result.className="contact-result-pending";
        result.textContent=tr?"İstek alındı; e-posta teslimi henüz doğrulanamadı. Lütfen daha sonra tekrar kontrol et.":"Request received, but email delivery could not be confirmed.";
      }
    }catch(error){
      result.className="contact-result-error";
      result.textContent=tr?"Mesaj gönderilemedi. İnternet bağlantını kontrol edip tekrar dene.":"Message could not be sent. Please check your connection and try again.";
    }finally{send.disabled=false;}
  });
  changeContactType();
  function render(){
    const t=translations[lang]||translations.tr;
    const htmlText = (selector,content) => { const node=document.querySelector(selector); if(node) node.innerHTML=content; };
    const plainText = (selector,content) => { const node=document.querySelector(selector); if(node) node.textContent=content; };
    document.documentElement.lang=lang;
    selector.value=lang;
    document.title="MERRY STATIC — Games Studios";
    plainText("#language-caption",t.langLabel);
    selector.setAttribute("aria-label",t.langLabel);
    plainText(".eyebrow",t.eyebrow+" ✦");
    htmlText(".hero h1",t.headline);
    plainText(".hero-description",t.description);
    htmlText(".hero-cta",escapeHtml(t.explore)+" <span aria-hidden='true'>↘</span>");
    plainText(".section-kicker",t.sectionKicker);
    htmlText(".section-heading h2",escapeHtml(t.ourGames)+"<span class='period'>.</span>");
    plainText(".coming-heading [data-en]",t.soon);
    plainText(".studio-note h2",t.noteTitle);
    plainText(".studio-note p",t.noteBody);
    plainText(".footer>span",t.footer);
    plainText("#game-count",`${String(live.length).padStart(2,"0")} ${t.liveShort} · ${String(soon.length).padStart(2,"0")} ${t.soon}`);
    plainText("#soon-count",`${String(soon.length).padStart(2,"0")} ${t.upcoming}`);
    renderOther();
    const ab=aboutText[lang]||aboutText.tr;
    plainText("#about-kicker",ab.kicker);
    htmlText("#about-title",escapeHtml(ab.title)+"<span class='period'>.</span>");
    plainText("#about-lead",ab.lead);
    plainText("#about-mission-title",ab.missionTitle);plainText("#about-mission-body",ab.mission);
    plainText("#about-journey-title",ab.journeyTitle);plainText("#about-journey-body",ab.journey);
    plainText("#about-projects-title",ab.projectsTitle);
    document.getElementById("about-projects").innerHTML=ab.projects.map(([name,description])=>'<div class="about-project"><span class="about-project-star">✦</span><div><strong>'+escapeHtml(name)+'</strong><p>'+escapeHtml(description)+'</p></div></div>').join("");
    plainText("#about-invite",ab.invite);
    plainText("#about-social-kicker",ab.socialKicker);plainText("#about-social-title",ab.socialTitle);
    plainText("#about-social-body",ab.socialBody);plainText("#about-signoff",ab.signoff);
    const at=appText[lang]||appText.tr;
    plainText("#apps-kicker",at.kicker);
    htmlText("#apps-title",escapeHtml(at.title)+"<span class='period'>.</span>");
    plainText("#apps-intro",at.intro);
    plainText("#apps-count",at.appSoon);
    document.getElementById("apps-list").innerHTML=apps.map(app=>'<article class="app-showcase"><div class="app-art"><img src="'+escapeHtml(app.image)+'" alt="'+escapeHtml(app.name)+'" loading="lazy" width="256" height="256"></div><div class="app-details"><span class="app-status">✦ '+escapeHtml(at.soon)+'</span><h2>'+escapeHtml(app.name)+'</h2><p class="app-subtitle">'+escapeHtml(at.subtitle)+'</p><p class="app-description">'+escapeHtml(at.description)+'</p><div class="app-chips">'+at.features.map(feature=>'<span>'+escapeHtml(feature)+'</span>').join("")+'</div><p class="app-roadmap">'+escapeHtml(at.future)+'</p><p class="app-slogan">MS ListCep — '+escapeHtml(at.slogan)+'</p></div></article>').join("");
    const intro=document.getElementById("play-intro-body");
    if(intro){ if(!intro.dataset.en) intro.dataset.en=intro.innerHTML; intro.innerHTML=(playIntro[lang]&&playIntro[lang][1])||intro.dataset.en; }
    const introTitle=document.getElementById("play-intro-title");
    if(introTitle){ if(!introTitle.dataset.en) introTitle.dataset.en=introTitle.textContent; introTitle.textContent=(playIntro[lang]&&playIntro[lang][0])||introTitle.dataset.en; }
    const fNav=navLabels[lang]||navLabels.en;
    const fAbout=document.getElementById("footer-about"), fContact=document.getElementById("footer-contact");
    if(fAbout) fAbout.textContent=fNav[0]; if(fContact) fContact.textContent=fNav[4];
    const fPriv=document.getElementById("footer-privacy"); if(fPriv) fPriv.textContent=({tr:"Gizlilik",fr:"Confidentialité",de:"Datenschutz",es:"Privacidad",pt:"Privacidade",id:"Privasi",ru:"Конфиденциальность"}[lang]||"Privacy")+" ↗";
    const gameText = g=>t.games?.[g.id] || [g.subtitle,g.description];
    document.getElementById("live-games").innerHTML=live.map(g=>{
      const [subtitle,description]=gameText(g);
      return `<article class="live-card"><img src="${escapeHtml(g.image)}" alt="${escapeHtml(g.name)}" loading="lazy"/><div class="card-content"><span class="live-pill"><i></i>${escapeHtml(t.live)}</span><h3>${/^play\/[a-z0-9-]+\/$/.test(g.web||"")?`<a href="${escapeHtml(g.web)}">${escapeHtml(g.name)}</a>`:escapeHtml(g.name)}</h3><p class="subtitle">${escapeHtml(subtitle)}</p><p class="desc">${escapeHtml(description)}</p><div class="store-buttons">${platformActions(g,"game")}</div></div><span class="corner-orb"></span></article>`;
    }).join("");
    document.getElementById("soon-games").innerHTML=soon.map(g=>{
      const [subtitle,description]=gameText(g);
      return `<article class="coming-card"><img src="${escapeHtml(g.image)}" alt="${escapeHtml(g.name)}" loading="lazy"/><div class="coming-meta"><div><h3>${escapeHtml(g.name)}</h3><p class="subtitle">${escapeHtml(subtitle)}</p></div><span class="soon-pill">✦ ${escapeHtml(t.soon)}</span></div><p class="desc">${escapeHtml(description)}</p></article>`;
    }).join("");
  }
  selector.addEventListener("change",()=>{
    if(translations[selector.value]){
      lang=selector.value;
      try{localStorage.setItem("merry-static-language",lang);}catch(_){}
      render();
    }
  });
  document.addEventListener("click",e=>{const a=e.target.closest&&e.target.closest(".play-web-btn");if(a&&window.msTrack)window.msTrack("play_click",{game_id:a.getAttribute("data-game")||""});});
  document.getElementById("year").textContent=new Date().getFullYear();
  render();
  showPage();
})();
