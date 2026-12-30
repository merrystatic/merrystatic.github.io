# -*- coding: utf-8 -*-
# Content of the four game pages (play/<id>/index.html).
# Facts come from the games themselves and the studio's own notes.
# Write new text here; do not paste store descriptions.

GAMES = [
  {
    "id": "chill-sort",
    "name": "Chill Sort",
    "subtitle": "Ice Ball Puzzle",
    "genre": "Puzzle",
    "desc": "Play Chill Sort free in your browser: a ball sort puzzle with frozen balls, fire balls and locked tubes across 200 levels. How to play, tips and answers.",
    "store": ("Google Play", "https://play.google.com/store/apps/details?id=com.merrystatic.chillsort", "google_play"),
    "also": [("Google Play", "https://play.google.com/store/apps/details?id=com.merrystatic.chillsort"), ("itch.io", "https://merry-static-games-studio.itch.io/chill-sort"), ("Game Jolt", "https://gamejolt.com/games/chill-sort/1125254"), ("Y8", "https://y8.com/games/chill_sort")],
    "shots": [("chill-sort-1.webp", "Chill Sort level 1: three colors of balls in five glass tubes, with Undo, Melt ice and Hint buttons"), ("chill-sort-2.webp", "The first How to play card in Chill Sort")],
    "facts": [("Genre", "Ball sort puzzle"), ("Levels", "200"), ("Controls", "Tap or click"), ("Languages", "8"), ("Price", "Free")],
    "body": """
<p class="gp-lead">Chill Sort is a calm color puzzle about glass tubes and colored balls. Your job is simple to say and fun to work out: move the balls until every tube holds one color only. What makes it ours is the ice. Some balls are frozen and hide their color, so every level asks you to plan around what you cannot see yet.</p>

<h2>How to play</h2>
<ol>
<li>Tap a tube to lift the balls on top of it.</li>
<li>Tap another tube to drop them there. A ball can land on an empty tube or on a ball of the same color.</li>
<li>Balls of the same color sitting together on top travel as a group, as many as the target tube has room for.</li>
<li>Finish the level by filling each tube with a single color. The counter at the top shows how many moves you have left.</li>
</ol>
<p>On a computer you play with the mouse in exactly the same way: click to lift, click to drop.</p>

<h2>Frozen balls, fire balls and locked tubes</h2>
<p>A frozen ball shows only ice. When it reaches the top of its tube you can tap it to melt the ice, which reveals the color and costs one move. Nothing can be stacked on a frozen ball and it cannot be carried, so a tube with ice on top is blocked until you deal with it. As you go deeper, more balls start frozen, and later levels show only the top ball of each tube.</p>
<p>A fire ball works the other way round. Tap it and it bursts, melting the ice in the tubes right next to it for a single move. Saving a fire ball for a row of frozen tubes is often the key to a tight level.</p>
<p>Some levels add a locked tube. Complete a tube in the color of the lock and it opens, giving you an extra empty tube to work with.</p>

<h2>Levels and rhythm</h2>
<p>The game has 200 levels on a level map. Every tenth level is a harder boss level with a bigger reward, and every fifth one is a lighter break so the pace never stays at full pressure for long. Finishing with moves to spare earns more MS, the coin you collect in all Merry Static games.</p>

<h2>Helpers</h2>
<ul>
<li><strong>Undo</strong> takes back your last move.</li>
<li><strong>Melt ice</strong> frees a frozen ball you choose.</li>
<li><strong>Hint</strong> shows a good next move when you are stuck.</li>
</ul>
<p>If a level seems unusually hard for you, the game offers a free hint. A move that leads straight into a dead end is also taken back for free.</p>

<h2>Tips from the studio</h2>
<ul>
<li>Keep one tube empty for as long as you can. An empty tube is the most valuable space on the board.</li>
<li>Melt ice early. Frozen balls deep in a tube are much harder to reach later.</li>
<li>Before you move a group, check that the target tube has room for all of it, or the rest stays behind.</li>
<li>Look at what lies under the top ball before you commit; the second color decides your next move.</li>
</ul>

<h2>Every day</h2>
<p>Chill Sort has a seven day login reward that grows each day, a free spin, a daily puzzle and a weekly event. You can also replay levels you have already finished. A color-blind mode is in the settings.</p>
""",
    "faq": [
      ("Is Chill Sort free?", "Yes. The browser version on this page is free to play, with no download or account."),
      ("Where is my progress saved?", "In your browser on this device. If you clear the site data or switch to another browser, the game starts again from level 1."),
      ("Can I play on my phone?", "Yes. This page works in phone and computer browsers. On Android you can also install the app from Google Play."),
      ("Which languages does it support?", "English, Turkish, Spanish, Portuguese, German, French, Russian and Indonesian."),
    ],
  },
  {
    "id": "blockbop",
    "name": "BlockBop",
    "subtitle": "Song Puzzle",
    "genre": "Puzzle",
    "desc": "Play BlockBop free in your browser: an 8x8 block puzzle where every cleared line plays a note and each game becomes a short song. Rules, combos and tips.",
    "store": ("Google Play", "https://play.google.com/store/apps/details?id=com.merrystatic.tessera", "google_play"),
    "also": [("Google Play", "https://play.google.com/store/apps/details?id=com.merrystatic.tessera"), ("itch.io", "https://merry-static-games-studio.itch.io/blockbop"), ("Game Jolt", "https://gamejolt.com/games/blockbop/1128516")],
    "shots": [("blockbop-1.webp", "An empty BlockBop board with three pieces waiting below it"), ("blockbop-2.webp", "The BlockBop start screen with Play, the daily puzzle and the world ranking")],
    "facts": [("Genre", "Block puzzle"), ("Board", "8 x 8"), ("Levels", "200"), ("Controls", "Drag"), ("Price", "Free")],
    "body": """
<p class="gp-lead">BlockBop is a block puzzle with a musical twist. You place pieces on an 8 by 8 board and clear full lines, and every clear plays a note that depends on where it happened. When the run ends, the notes you made are played back as a short song of your own. No existing music is used; the tune comes from your moves.</p>

<h2>How to play</h2>
<ol>
<li>Three pieces wait under the board. Drag one onto an empty spot. On a phone the piece floats a little above your finger so you can see where it lands.</li>
<li>When a whole row or a whole column is full, it clears and plays its note.</li>
<li>Place all three pieces and you get three new ones.</li>
<li>The game ends when none of the waiting pieces fits anywhere on the board.</li>
</ol>
<p>With a mouse, press on a piece, move it over the board and let go.</p>

<h2>Combos and bonuses</h2>
<p>Clear lines on consecutive placements to build a combo; the multiplier grows with every chain. Clearing the whole board at once gives a large bonus and switches the board to a new theme. If you get stuck, Last Breath takes back your final move and deals three fresh pieces.</p>

<h2>Levels, daily puzzle and ranking</h2>
<p>Level mode has 200 levels, each with a score goal, and every tenth level is a tougher finale. Finished levels can be replayed, and up to three replays a day pay a small MS bonus. The daily puzzle is the same for every player that day, and the world ranking shows your best results next to other players.</p>

<h2>Your song</h2>
<p>Because the note of each clear depends on its row or column, two games never sound the same. After a run you can listen to the result again.</p>

<h2>Tips from the studio</h2>
<ul>
<li>Keep one large open area for as long as possible, so the biggest pieces always have somewhere to go.</li>
<li>Do not fill the corners first. Pieces fit more easily against the edges than in tight middle gaps.</li>
<li>Before placing the first piece of a set, look at all three and make sure the other two will still fit.</li>
<li>Line up two almost full lines so one piece can clear both and start a combo.</li>
</ul>

<h2>Comfort settings</h2>
<p>The settings include a color-blind mode and a large text option. Block styles such as Jelly, Wood, Ice and Metal can be unlocked as you play.</p>
""",
    "faq": [
      ("Is BlockBop free?", "Yes. You can play it on this page for free, without installing anything or signing up."),
      ("Do I need sound?", "No, the puzzle works fine on mute. With sound on, each cleared line plays a note and the game turns your run into a song."),
      ("Where is my progress saved?", "In this browser on this device. Clearing the site data resets it."),
      ("Is there a mobile app?", "Yes, BlockBop: Song Puzzle is on Google Play for Android."),
    ],
  },
  {
    "id": "hoopnaut",
    "name": "Hoopnaut",
    "subtitle": "Cosmic Basketball Adventure",
    "genre": "Arcade",
    "desc": "Play Hoopnaut free in your browser: a one-tap space basketball game. Bounce the ball through floating hoops from the sky to deep space. Controls, modes and tips.",
    "store": None,
    "also": [("Playgama", "https://playgama.com/game/weyzi4kyxw2let")],
    "shots": [("hoopnaut-1.webp", "Hoopnaut first layer, the Troposphere, with the tutorial hint Tap next to the ball"), ("hoopnaut-2.webp", "The Hoopnaut home screen with route and mode choices and the Launch button")],
    "facts": [("Genre", "One-tap arcade"), ("Classic levels", "60"), ("Modes", "Classic, Endless"), ("Controls", "Tap, click or Space"), ("Price", "Free")],
    "body": """
<p class="gp-lead">Hoopnaut is a one-tap arcade game about a basketball that wants to reach space. You keep the ball in the air with quick taps and steer it through hoops that float higher and higher, up through the sky, past the Moon and Mars and on to the end of the universe.</p>

<h2>How to play</h2>
<ol>
<li>Tap next to the ball. Your finger pushes the ball from the side you tapped, so where you tap decides where it goes.</li>
<li>Drop the ball into the hoop from above to score. If it does not touch the rim, you get a swish. Each basket moves you further along the level.</li>
<li>If the ball falls, you lose one of your lives. Lose them all and the run is over.</li>
</ol>
<p>On a computer, click beside the ball, or press the Space bar to jump.</p>

<h2>Two modes, two routes</h2>
<p>Classic mode has 60 levels split over two routes. On the Up route you climb through layers of the sky, and on the Forward route you fly sideways through the levels. Endless mode has no finish line: you keep going until you miss, and chase your own best score.</p>

<h2>What gets in your way</h2>
<p>Every layer brings its own trouble. Low down there is wind and birds; higher up you meet kites, balloons and fog, then the jet stream with planes. In space the rules change: in low-gravity layers the ball floats longer, while others add heavy gravity, lightning, laser beams or asteroids. Learning how the ball moves in each layer is a big part of getting good.</p>

<h2>Hangar, capsules and missions</h2>
<p>Every hoop pays out MS. In the hangar you spend it on new balls and hoops and on permanent modules, such as one that lowers gravity a little with every level of upgrade or one that makes the hoop wider. A free cargo capsule arrives every day, missions fill up by themselves while you play, and a weekly cosmic event changes the rules for everyone for a few days. Coming back on consecutive days also gives you a starting shield, which forgives one mistake.</p>

<h2>Tips from the studio</h2>
<ul>
<li>Short, light taps work better than strong ones; you want to place the ball, not launch it.</li>
<li>Always enter the hoop from above, and try to miss the rim for a swish.</li>
<li>In windy layers, tap a little earlier and on the side the wind is pushing from.</li>
<li>Spend your first MS on a hoop or gravity module; it helps in every later level.</li>
</ul>
""",
    "faq": [
      ("Is Hoopnaut free?", "Yes. You can play the full game on this page for free, with no download."),
      ("Can I play with a keyboard?", "Yes. Press the Space bar to jump, or click next to the ball with the mouse."),
      ("Where is my progress saved?", "In this browser on this device. If you clear the site data, your levels and MS are reset."),
      ("Which languages does it support?", "English, Turkish, Spanish, Portuguese, German, French, Russian and Indonesian."),
    ],
  },
  {
    "id": "mirrolux",
    "name": "Mirrolux",
    "subtitle": "Mirror & Laser Puzzle",
    "genre": "Puzzle",
    "desc": "Play Mirrolux free in your browser: rotate and move mirrors to send one laser beam into every crystal. 200 levels with prisms, portals and bombs. Rules and tips.",
    "store": None,
    "also": [("Y8", "https://y8.com/games/mirrolux"), ("Playgama", "https://playgama.com/game/s6m34wmzjd4dhw")],
    "shots": [("mirrolux-1.webp", "A Mirrolux level: a laser beam leaves its source and passes a mirror on a dark grid"), ("mirrolux-2.webp", "The Mirrolux home screen with a prism splitting light into colors")],
    "facts": [("Genre", "Logic puzzle"), ("Levels", "200 in 10 rings"), ("Controls", "Tap and drag"), ("Languages", "8"), ("Price", "Free")],
    "body": """
<p class="gp-lead">Mirrolux is a quiet logic puzzle built around a single beam of light. Each level gives you a laser, a few mirrors and some crystals. Turn and move the mirrors so the beam bounces into every crystal before your moves run out. It is easy to start and becomes a real brain teaser once prisms, portals and bombs join the board.</p>

<h2>How to play</h2>
<ol>
<li>Tap a mirror to rotate it. Each turn changes where the beam goes next.</li>
<li>Drag a mirror to move it to another free square.</li>
<li>Light up every crystal on the board within the move limit shown at the top.</li>
<li>Use as few moves as you can: fewer moves earn more stars.</li>
</ol>
<p>On a computer, click to rotate and drag with the mouse to move.</p>

<h2>New pieces as you go</h2>
<p>The 200 levels are grouped in ten rings, and new pieces arrive one at a time so you can learn each before the next. A prism bends the light onto a crystal at a new angle. Portals send the beam out somewhere else on the board. A spark gives you one extra move if the beam passes through it. Bombs are the opposite: the beam must never touch one, so some solutions mean steering the light the long way round. Boss levels mix several of these pieces and test what you have learned.</p>

<h2>Daily challenges</h2>
<p>Besides the main levels there is a Daily Puzzle, a Light Calendar that reaches one more mirror each day, and a Crystal Hunt. Daily and weekly Focus puzzles add more to solve, the daily puzzle earns stars too, and the weekly star board resets every Monday. Quests, achievements and constellations track what you have done, and you can unlock new laser colors and backgrounds.</p>

<h2>When you are stuck</h2>
<p>Hint shows a useful next step, Undo takes back a move and Restart resets the level. Finished levels can be replayed at any time to improve your stars.</p>

<h2>Tips from the studio</h2>
<ul>
<li>Trace the beam backwards: start from the crystal that is hardest to reach and work out which mirror must feed it.</li>
<li>Work out the final angle of each mirror before you start; turning one back and forth wastes moves.</li>
<li>Mark the bombs in your head first; they decide which paths are possible at all.</li>
<li>If a spark is on the board, a route through it is often the intended one.</li>
</ul>
""",
    "faq": [
      ("Is Mirrolux free?", "Yes. All 200 levels can be played on this page for free, without an account."),
      ("Is there a time limit?", "No. Levels have a move limit, not a timer, so you can think as long as you like."),
      ("Where is my progress saved?", "In this browser on this device. Clearing the site data resets your levels and stars."),
      ("Which languages does it support?", "English, Turkish, Spanish, Portuguese, German, French, Russian and Indonesian."),
    ],
  },
]
