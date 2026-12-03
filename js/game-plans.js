// Game plans: what to aim for once the opening moves are played, plus each opening's strong and
// weak points. Keyed by opening id (every opening in openings.js needs one; the validator checks).
// Shown from the "Game plan" button on the home page cards (gamePlanDialog in views/game-plan.js).

export const GAME_PLANS = {
  // ---------------- White ----------------
  italian: {
    plan: 'Develop fast with Nf3, Bc4 and castling, then build a slow, sturdy centre with c3 and d3. The classic regrouping is Re1, Nbd2–f1–g3 and h3 (so ...Bg4 and ...Ng4 never bother you), with Bb3–c2 to keep the bishop safe from ...Na5. Gain queenside space with a4 if Black plays ...b5, and push d3–d4 only once your pieces are ready to support it; then the knights on g3 and f3 and the Bc2 point at the kingside. Against the sharper lines (c3+d4 at once, the Evans Gambit, 4.Ng5) open the centre quickly and use your lead in development. Remember 3...Nd4: never grab e5 with Nxe5, which runs into ...Qg5.',
    strengths: [
      'Natural development that teaches the basics: centre, castling, active pieces.',
      'The bishop on c4 eyes f7, the weakest point in Black\'s camp, so tactics come easily.',
      'You choose the pace: slow manoeuvring with d3, or sharp play with d4, b4 or Ng5.',
    ],
    weaknesses: [
      'Slow lines let Black equalise with an early ...d5 if you dawdle.',
      'The c4 bishop is a target for ...Na5 and ...d5, so you spend tempi keeping it.',
      'The 4.Ng5 lines cost a pawn after ...Na5, and Black gets fast development for it.',
    ],
  },
  'ruy-lopez': {
    plan: 'Bb5 attacks the knight that defends e5, building pressure rather than threatening anything at once (Bxc6 and Nxe5 early only drops a pawn back to ...Qd4). Castle, then put the rook on e1, play c3 and h3, and set up the ideal centre with d4. The bishop retreats Ba4–b3 and later c2, and the queen\'s knight goes Nbd2–f1–g3 towards the kingside. If Black closes the centre, play a4 against ...b5 on the queenside or Nf5 and Bg5 on the kingside. In the Berlin endgame, use your kingside pawn majority and keep the king safe; against the Marshall, accept the pawn and defend calmly with g3, Be3 and Qd3.',
    strengths: [
      'Lasting, low-risk pressure on e5 that Black never fully shakes off.',
      'Rich middlegames that reward understanding over memorising tricks.',
      'Sound at every level, the main battlefield of top-level chess for a century.',
    ],
    weaknesses: [
      'A lot of theory: the Berlin, the Marshall and the Open lines each need study.',
      'Slow; if you play aimlessly Black frees their game with ...d5 or ...f5.',
      'The Berlin endgame is quiet and hard to win unless you know its plans.',
    ],
  },
  scotch: {
    plan: 'Open the centre straight away with 3.d4 and recapture with the knight, so your pieces come out quickly and your e4 pawn gives you more space. Develop with Nc3, Be3 or Bd3 and castle, and stop Black\'s freeing ...d5 where you can. In the Mieses line (4...Nf6 5.Nxc6 bxc6 6.e5) push e5, kick the d5 knight with c4, and aim at Black\'s split queenside pawns in the long run. Against 4...Bc5 and 4...Qh4, play the exact moves you learned: Black\'s threats on f2 and e4 are real, but once you are developed Black\'s queen and bishop become targets.',
    strengths: [
      'Little theory and clear plans: develop, castle, play in the open centre.',
      'In the main lines Black gets doubled c-pawns you can target later.',
      'Rewards active piece play, a good habit for improving players.',
    ],
    weaknesses: [
      'The early exchange on d4 releases the tension, so Black equalises with accurate moves.',
      'The d4 knight is exposed and Black gains time attacking it.',
      'Sharp lines like 4...Qh4 need precise answers or you lose material.',
    ],
  },
  'queens-gambit': {
    plan: 'Offer the c-pawn with 2.c4 to pull Black\'s d-pawn away from the centre. If Black takes (the QGA), develop with Nf3 and e3 and win it back with Bxc4; you usually end up with an isolated d-pawn, which means pieces aimed at the kingside and the d4–d5 break. If Black declines, develop Nc3, Nf3, Bg5 (pinning the f6 knight), e3, Bd3 and castle. In the Exchange structure the plan is the minority attack: Rb1, b4–b5 against Black\'s c6 pawn to leave Black a weak pawn on the queenside. Otherwise prepare e3–e4 to take over the centre. Know the sidelines too: the Albin, the Chigorin and the Tarrasch each have their own antidote in the lines.',
    strengths: [
      'Sound, principled and good for a lifetime, at every level.',
      'Black\'s light-squared bishop often stays shut in behind ...e6.',
      'Clear long-term plans like the minority attack and the e4 break.',
    ],
    weaknesses: [
      'Black has several rock-solid defences (QGD, Slav) that are hard to crack.',
      'Positional rather than tactical, so quick wins are rare.',
      'You need to understand pawn structures, not just moves.',
    ],
  },
  london: {
    plan: 'Play the same setup against nearly everything: d4, Bf4, e3, Nf3, c3, Bd3, Nbd2, h3 (so ...Nh5 can\'t trade off your bishop for free) and castle. Then choose a plan by Black\'s setup: put a knight on e5 and push f4 for a kingside attack, or break with e3–e4 once Black has committed their pieces. Against an early ...c5 and ...Qb6 don\'t just drop b2; meet it with Qb3 or the Nc3–b5 ideas from your lines. Against ...g6 setups you can go for the Jobava with Nc3 and h4–h5, which hits Black\'s castled king directly.',
    strengths: [
      'One system against almost everything, so little theory to learn.',
      'A safe king and a solid pawn chain; hard to lose quickly.',
      'Clear attacking plans with Ne5, f4 and the Bd3 aiming at h7.',
    ],
    weaknesses: [
      'Can become passive and predictable if you play it on autopilot.',
      'An early ...c5 and ...Qb6 puts awkward pressure on b2 and d4.',
      'With correct play Black equalises comfortably; you have to win the game later.',
    ],
  },
  english: {
    plan: 'Start with 1.c4 to control d5 from the side, then build Nc3, g3, Bg2, Nf3 and castle. Against 1...e5 it is a Sicilian with colours reversed and an extra tempo: expand on the queenside with Rb1, a3, b4 and b5, while the g2 bishop sweeps the long diagonal. Against the symmetrical lines, look for the d4 or b4 breaks. Against King\'s Indian setups take some central space with d4 or e4 at the right moment, and when Black plays ...e6 and ...d5 be ready to transpose to queen\'s pawn structures. The Mikenas (e4 against ...e6) gives you a sharper option.',
    strengths: [
      'Flexible: you can steer towards positions you know through transpositions.',
      'The extra tempo of a reversed Sicilian, and a powerful bishop on g2.',
      'Less forcing theory than 1.e4 or 1.d4 main lines.',
    ],
    weaknesses: [
      'Black can grab the centre with ...e5 or ...d5 and get comfortable easily.',
      'Plans are slower and need understanding rather than direct threats.',
      'Transpositions mean you must also know some 1.d4 structures.',
    ],
  },
  vienna: {
    plan: 'Play 2.Nc3 to support e4 and prepare an early f4. In the Vienna Gambit (3.f4 d5 4.fxe5 Nxe4 5.Nf3) your e5 pawn gives you space; kick the e4 knight with d3, develop Be2 or Be3, castle, and attack down the half-open f-file. Against 2...Nc6, go Bc4, d3, and push f4 later when it\'s safe. Against the copycat 3.Bc4 Nxe4, use the Qh5 trick from your lines. Keep an eye on the a7–g1 diagonal and ...Qh4+ checks: f4 weakens your own king too.',
    strengths: [
      'Aggressive and full of traps for club players who don\'t know it.',
      'The half-open f-file and the e5 pawn give a ready-made kingside attack.',
      'Less theory than the Ruy López or the Italian main lines.',
    ],
    weaknesses: [
      'Playing f4 weakens your own king, especially against ...Qh4+ and ...Bc5.',
      'An early ...d5 lets a well-prepared Black equalise.',
      'If the attack stalls, the loosened pawns become targets in the endgame.',
    ],
  },
  'alapin-sicilian': {
    plan: 'Answer 1...c5 with 2.c3 so you can play d4 and keep a full pawn centre. After 2...d5 exd5 Qxd5 d4, develop with Nf3, Be2 or Bd3 and castle, and chase Black\'s queen with Nc3 or Be3 for tempo. When you end up with an isolated d-pawn, use the space it gives: knight to e5, bishop on d3, queen and rooks on the kingside, and the d4–d5 break. After 2...Nf6 3.e5 Nd5 4.d4, keep your space, hit the knight with Bc4 and play for a kingside attack. Avoid trading into an endgame where your isolated pawn is just weak.',
    strengths: [
      'Avoids the huge Open Sicilian theory and Black\'s favourite set-ups.',
      'Clear, central plans: build the d4 + e4 centre, develop, attack.',
      'Rapid development, with Black\'s queen often a target.',
    ],
    weaknesses: [
      'c3 takes away your queen\'s knight\'s best square.',
      'Black equalises with accurate ...d5 or ...Nf6 play.',
      'The isolated d-pawn can be a long-term weakness in the endgame.',
    ],
  },
  'advance-french-caro': {
    plan: 'Push e4–e5 to grab space and cramp Black. Support the d4 pawn with c3 and Nf3, since Black will hit it with ...c5, ...Nc6, ...Qb6 and ...Nf5. Against the French, castle, play Bd3 or Be2, and if Black closes the queenside with ...c4, expand with a3 and b4 and turn to the kingside. Against the Caro-Kann, use the Short system (Nf3, Be2, O-O) or harass the f5 bishop with h4 or g4 ideas. Keep the e5 point strong: if Black plays ...f6, be ready to take and use the e-file and the weakened e6 square.',
    strengths: [
      'A real space advantage, so Black\'s pieces are often cramped.',
      'Kingside attacking chances behind the e5 pawn.',
      'Against the French, Black\'s c8 bishop stays bad for a long time.',
    ],
    weaknesses: [
      'The d4 pawn is a constant target for ...c5, ...Qb6 and ...Nf5.',
      'If you over-extend, Black\'s ...f6 or ...c5 breaks open the centre on Black\'s terms.',
      'Against the Caro-Kann, Black\'s light bishop gets outside the chain first.',
    ],
  },
  catalan: {
    plan: 'Play d4 and c4 like a Queen\'s Gambit, but fianchetto with g3 and Bg2 so the bishop presses down the long diagonal against d5 and b7. In the Open Catalan Black takes on c4: don\'t rush, castle, then win the pawn back with Qc2 or Qa4+ or Ne5, and use the long-term pressure on Black\'s queenside. In the Closed Catalan, play Qc2, Nbd2, b3 and Bb2, and prepare e2–e4. The endgames often favour you because of the g2 bishop and your queenside pressure.',
    strengths: [
      'Long-term, low-risk pressure; the g2 bishop is a monster.',
      'Endgames tend to favour White, so slow play suits you.',
      'Black rarely gets the counter-attack they want.',
    ],
    weaknesses: [
      'You often give the c4 pawn and must know how to win it back.',
      'Black can sometimes hold the pawn with ...b5 and ...c6.',
      'A patient opening that needs both theory and understanding.',
    ],
  },
  'alien-gambit': {
    plan: 'After 1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Nf6, play 5.Ng5 and sacrifice the knight on f7 to drag Black\'s king out. Then develop as fast as you can with Bc4+ (or Nf3 first, as in your lines), castle, put a rook on e1 and look for Ne5 and Qf3 or Qh5 checks. Keep the attack going every move: if Black gets a moment to regroup you are just a piece down. Against the best defence (7.Bc4+ Be6) know your line exactly, and against 5...Bf5 or 5...c5 don\'t sacrifice; play the normal moves from your lines instead.',
    strengths: [
      'A huge surprise; most Caro-Kann players have never seen it.',
      'Black\'s king is dragged out early and natural moves can lose at once.',
      'Plenty of traps that win quickly at club level.',
    ],
    weaknesses: [
      'Objectively unsound: you give a piece for a pawn and the initiative.',
      'Against accurate defence you can end up simply lost.',
      'Only works when Black plays 4...Nf6; other moves need a normal plan.',
    ],
  },

  // ---------------- Black ----------------
  'sicilian-najdorf': {
    plan: 'After 5...a6, which keeps White\'s pieces off b5 and prepares ...b5, choose between ...e5 (grab central space, with ...Be7, ...Be6 and castling) and ...e6 (a flexible Scheveningen-style setup), depending on White\'s 6th move. Your counterplay is on the queenside: ...b5–b4 to kick the c3 knight, the half-open c-file for your rooks, and the typical exchange sacrifice ...Rxc3. In the centre the freeing break is ...d5; if you get it in safely you are usually fine. Watch the d5 hole after ...e5 (keep a piece able to cover it), and against White\'s kingside storm (g4–g5 in the English Attack) hit back in the centre or on the queenside quickly. Against anti-Sicilians play the set-ups from your lines.',
    strengths: [
      'Dynamic and unbalanced: real winning chances with Black.',
      'The half-open c-file and the ...b5 and ...d5 breaks give clear counterplay.',
      'Flexible; ...e5 or ...e6 lets you adapt to White\'s set-up.',
    ],
    weaknesses: [
      'A huge amount of sharp theory, and a slip can be fatal.',
      'The d5 hole and backward d6 pawn after ...e5 are long-term weaknesses.',
      'Your king can get caught in the centre if you neglect development.',
    ],
  },
  'sicilian-classical': {
    plan: 'Develop naturally with ...Nc6, ...d6 and ...Nf6, then ...e6, ...Be7 and castle, fighting for d4. Typical ideas are trading on d4 with ...Nxd4 to ease the pressure, ...a6 and ...b5 to gain queenside space, ...Rc8 on the half-open c-file, and ...Qb6 or ...Qa5 to hit White\'s pieces. The big freeing move is ...d5: when it works, Black is comfortable. Against the Richter-Rauzer (6.Bg5), accept that Bxf6 can double your f-pawns and use the bishop pair; against the Sozin (6.Bc4), hit the bishop with ...Qb6 or ...Na5.',
    strengths: [
      'Natural development with clear, principled plans.',
      'The ...d5 break and the c-file give Black reliable counterplay.',
      'Less forcing theory than the Najdorf or the Dragon.',
    ],
    weaknesses: [
      'The Richter-Rauzer can leave you with doubled f-pawns.',
      'The d6 pawn can be backward and weak.',
      'You can become passive if you never achieve ...d5 or ...b5.',
    ],
  },
  'accelerated-dragon': {
    plan: 'Play ...g6 and ...Bg7 before ...d6, so your bishop rakes the long diagonal and you can often break with ...d7–d5 in one move. Against 5.Nc3 and Bc4, castle and look for ...d5 or ...Qa5 ideas; against the Maroczy Bind (5.c4), White clamps d5, so be patient: trade a pair of knights with ...Nxd4, play ...d6, ...Be6, ...a5 or ...Qa5, and prepare ...b5 or ...f5 breaks. Your endgames are usually fine thanks to the strong g7 bishop and a sound structure, so trading pieces is often good for you.',
    strengths: [
      'Avoids the deadly Yugoslav Attack of the normal Dragon.',
      'The ...d5 break in one move frees your game.',
      'A sound structure and the long-diagonal bishop make endgames comfortable.',
    ],
    weaknesses: [
      'The Maroczy Bind can leave you cramped and passive.',
      'Fewer direct attacking chances than the real Dragon.',
      'Anti-Sicilians (Rossolimo, Alapin) need their own answers.',
    ],
  },
  'sicilian-dragon': {
    plan: 'Fianchetto with ...g6 and ...Bg7 so the Dragon bishop rakes the long diagonal towards White\'s queenside, castle kingside and attack where White castles long. Against the Yugoslav Attack it is a race: ...Rc8, ...Ne5–c4 to trade White\'s dark bishop, ...Qa5, ...b5 pawn storms and the classic exchange sacrifice ...Rxc3 to open White\'s king. Use ...h5 (the Soltis) to slow White\'s h4–h5 attack. Against quieter lines (6.Be2, 6.g3, 6.f4) develop with ...Be6, ...Qc7 and ...Rc8, and push ...d5 when it\'s safe.',
    strengths: [
      'The g7 bishop is a huge attacking piece on the long diagonal.',
      'Sharp, double-edged positions with real winning chances.',
      'Clear attacking patterns: ...Rxc3, ...Ne5–c4, the c-file.',
    ],
    weaknesses: [
      'The Yugoslav Attack (h4–h5 against your fianchettoed king) is very dangerous.',
      'One tempo lost in the race can mean getting mated.',
      'Heavy theory, and the d5 square is a long-term weakness.',
    ],
  },
  french: {
    plan: 'Play ...e6 and ...d5, then attack White\'s centre from the side with ...c5 and, later, ...f6. Against the Advance (e5), pile up on d4 with ...c5, ...Nc6, ...Qb6 and ...Nge7–f5. Against the Winawer (3.Nc3 Bb4), pin and double White\'s c-pawns, then play ...Ne7, ...Qc7 and the ...b6/...Ba6 idea. Your light-squared bishop on c8 is the French problem piece: get it out via ...Bd7–b5, ...b6 and ...Ba6, or trade it. In the Tarrasch and Exchange lines, develop actively and don\'t fear an isolated pawn.',
    strengths: [
      'Solid and counter-attacking, with clear pawn-break plans.',
      'White\'s centre often becomes a target for ...c5 and ...f6.',
      'Easy to learn the main ideas; positions are similar across lines.',
    ],
    weaknesses: [
      'The c8 bishop is often stuck behind the e6 pawn.',
      'After e5, White has space and kingside attacking chances.',
      'Your king can come under fire on the kingside (Bd3, Qg4, h4).',
    ],
  },
  'caro-kann': {
    plan: 'Play ...c6 and ...d5, and bring the light-squared bishop out to f5 or g4 before playing ...e6, so you get a French-like centre without its bad bishop. In the Classical, follow up with ...Bg6, ...Nd7, ...Ngf6, ...e6 and either castle short or play ...Qc7 and ...O-O-O. Against the Advance, play ...Bf5, ...e6 and break with ...c5, adding ...Nc6 and ...Qb6 to pressure d4. Against the Panov, blockade White\'s isolated pawn on d5 and trade pieces; in the Exchange, play actively with ...Nc6, ...Bg4 and ...Qc7. Your endgames are often better, so trading down is fine.',
    strengths: [
      'Rock-solid with a healthy pawn structure.',
      'The light bishop gets out before ...e6, unlike in the French.',
      'Good endgames; it is hard for White to win by force.',
    ],
    weaknesses: [
      'Fewer winning chances; positions can be passive.',
      '...c6 takes your queen\'s knight\'s best square and slows development.',
      'Aggressive Advance lines (h4, g4) take a lot of space and need accuracy.',
    ],
  },
  scandinavian: {
    plan: 'Hit e4 at once with 1...d5 and take back with the queen. After 3.Nc3 retreat to a5 or d6, then develop with ...Nf6, ...c6, ...Bf5 or ...Bg4, ...e6 and ...Nbd7. That gives a solid Caro-Kann-like structure with active pieces. Keep the queen safe from tricks like Bd2 with Nd5, or b4. In the 3.Nf3 lines you can go ...Bg4, ...Nc6 and castle long for active play against d4.',
    strengths: [
      'Forcing from move one: White has to play your opening.',
      'Simple, repeatable set-up and little theory.',
      'A solid pawn structure with easy development.',
    ],
    weaknesses: [
      'The queen comes out early and you lose time when it\'s chased.',
      'White gets a lead in development and more space.',
      'Can turn passive against accurate play, with few winning chances.',
    ],
  },
  'open-game-black': {
    plan: 'Answer 1.e4 with 1...e5 to take your fair share of the centre, then develop with ...Nc6, ...Nf6 or ...Bc5 and castle. Against the Italian play the slow lines with ...d6, ...a6, ...Ba7, ...h6 and ...Re8, and aim for ...d5 when White plays d4. Against the Ruy López the Berlin gives a solid endgame. Against the Scotch, play ...Nf6 and the Mieses ideas (...Qe7, ...Nd5, ...Ba6). Against gambits (King\'s Gambit, Scotch Gambit, Vienna), a well-timed ...d5 usually equalises. Always watch your f7 square in the opening.',
    strengths: [
      'Principled and classical: equal share of the centre and fast development.',
      'Teaches open-game skills that help in every opening.',
      'Very solid; the main lines are respected at every level.',
    ],
    weaknesses: [
      'White has many choices (Italian, Ruy, Scotch, gambits) to prepare for.',
      'f7 is a target early on, especially at club level.',
      'Symmetrical structures give fewer winning chances.',
    ],
  },
  'kings-indian': {
    plan: 'Let White build a big pawn centre with ...Nf6, ...g6, ...Bg7, ...d6 and castling, then hit back with ...e5 (sometimes ...c5). If White closes the centre with d5, play the Mar del Plata plan: ...Ne8 or ...Nd7, then ...f5, ...f4 and ...g5–g4 in a kingside pawn storm against White\'s king, while White attacks your queenside with c5. Every tempo counts in that race. Against the Sämisch and Four Pawns, strike with ...c5 or ...e6 to open lines before White\'s centre rolls forward. In the Exchange variation (dxe5 dxe5 Qxd8) you get a balanced endgame; aim your knight at d4.',
    strengths: [
      'Dynamic and full of winning chances with Black.',
      'A powerful kingside attack in the main lines.',
      'The g7 bishop wakes up as soon as the centre opens.',
    ],
    weaknesses: [
      'You give White space; if your counterplay stalls you get squeezed.',
      'White\'s queenside attack often comes first if you are slow.',
      'Lots of theory against each White system.',
    ],
  },
  nimzo: {
    plan: 'After 3.Nc3, pin the knight with ...Bb4 and fight for e4 with pieces rather than pawns. You will often give the bishop for the knight with ...Bxc3+ to double White\'s c-pawns, then attack the weak c4 pawn with ...b6, ...Ba6, ...Nc6–a5 and ...c5, and use knights on blocked positions. Against 4.Qc2 (no doubled pawns), play ...O-O and ...d5 or ...c5. Against 4.e3, develop ...O-O, ...d5 and ...c5 for free piece play. Keep the position closed when White has the bishop pair. Against 3.Nf3 or 3.g3, use the Queen\'s Indian and Catalan answers from your lines.',
    strengths: [
      'Flexible and respected: solid but with active piece play.',
      'Structural targets like doubled c-pawns for the long game.',
      'Many set-ups, so you can choose your style.',
    ],
    weaknesses: [
      'You often give up the bishop pair, which hurts if the position opens.',
      'Requires real understanding of structures and when to keep things closed.',
      'Needs separate answers to 3.Nf3 and 3.g3.',
    ],
  },
  slav: {
    plan: 'Support d5 with ...c6 instead of ...e6, so your light-squared bishop can come out to f5 or g4 before you close it in. In the main line, take on c4 and develop ...Bf5, ...e6, ...Bb4, ...Nbd7 and castle; the bishop on b4 and pressure on e4 keep White from building a big centre. Against e3 lines, play ...Bf5, ...e6 and ...Nbd7. Against the Exchange Slav, develop symmetrically with ...Nc6 and ...Bf5 and avoid falling behind. Freeing breaks later are ...c5 or ...e5.',
    strengths: [
      'Rock-solid centre with an active light-squared bishop.',
      'Sound structure that is hard for White to attack.',
      'Clear development scheme that works against most systems.',
    ],
    weaknesses: [
      '...c6 takes away your queen\'s knight\'s best square.',
      'The Exchange Slav is symmetrical and hard to win.',
      'Lines with ...dxc4 need precise knowledge.',
    ],
  },
  qgd: {
    plan: 'Hold the centre with ...d5 and ...e6, develop ...Nf6, ...Be7 and castle, then free your game with the ...c5 or ...e5 breaks. In the Tartakower (...h6 and ...b6), develop the problem c8 bishop to b7. In the Exchange variation, White will play the minority attack with b4–b5; meet it with ...Bd6, ...Re8, ...Nf8–g6 or ...Ne4 and play on the kingside. Against the Catalan, London and Colle, use the set-ups from your lines. Know the Elephant Trap: if White grabs the d5 pawn with Nxd5, ...Nxd5! wins a piece, because Bxd8 runs into ...Bb4+.',
    strengths: [
      'Extremely solid and reliable; a classical defence for a century.',
      'Easy development and clear freeing breaks.',
      'Hard for White to get a real attack.',
    ],
    weaknesses: [
      'Can be passive, and the c8 bishop is a problem piece.',
      'The minority attack can leave you with a weak c-pawn.',
      'Few winning chances against careful opponents.',
    ],
  },
  'dutch-stonewall': {
    plan: 'Put pawns on c6, d5, e6 and f5 (the Stonewall) and develop ...Nf6, ...Bd6, ...O-O and ...Qe7 or ...Qe8. Your knight wants the e4 outpost, and your queen can swing to h5 for a kingside attack, sometimes with ...g5. Your light-squared bishop is stuck behind e6, so bring it out via ...b6 and ...Ba6 or ...Bd7–e8–h5. The weakness is the e5 square: don\'t let a White knight settle there for free. Against Staunton Gambit and early Bg5 lines, play the exact moves you learned.',
    strengths: [
      'An easy, fixed set-up you can play against most White moves.',
      'A strong knight outpost on e4 and kingside attacking chances.',
      'Unbalanced: good for playing for a win with Black.',
    ],
    weaknesses: [
      'The e5 square is a permanent hole.',
      'The c8 bishop is bad until you find it a job.',
      'The early ...f5 weakens your king, which White can exploit with sharp gambits.',
    ],
  },
};
