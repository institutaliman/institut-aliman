// ============================================================
// CONTENU.JS — Institut Al-Imân
// ============================================================
// C'est ici que tu modifies tout le contenu de ta plateforme.
// Tu peux changer les titres, descriptions, lettres, quiz...
// NE TOUCHE PAS à index.html — seulement ce fichier.
//
// STRUCTURE D'UNE SÉANCE :
//   id       → numéro de la séance (1 à 12)
//   week     → numéro de la semaine
//   month    → numéro du mois (1, 2 ou 3)
//   title    → titre affiché sur la carte et en haut de séance
//   obj      → objectif affiché sous le titre
//   time     → durée estimée (ex: "20-25 min")
//   level    → niveau affiché (ex: "Fondation")
//   ar       → texte arabe décoratif dans l'en-tête
//   celebration → true si séance spéciale (fin de mois)
//   hadith   → { a: texte arabe, f: traduction, s: source }
//   letters  → tableau des éléments du jour (lettres, mots, versets)
//              { ar: caractère arabe, name: nom, tr: translittération, tip: astuce }
//   modules  → ressources plateforme { i: emoji, t: titre, s: sous-titre }
//   trace    → lettres proposées dans l'exercice de tracé
//   quiz     → questions { q: question, ar: arabe (ou null), opts: [choix], a: index bonne réponse }
// ============================================================

const SESSIONS = [
{
  id:1,week:1,month:1,
  title:"Premières lettres : أ ب ت ث",
  obj:"Reconnaître et prononcer les 4 premières lettres arabes",
  time:"20–25 min",level:"Fondation",ar:"أ ب ت ث",
  hadith:{a:"خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ",f:"Le meilleur d'entre vous est celui qui apprend le Coran et l'enseigne.",s:"Sahih al-Bukhari"},
  letters:[
    {ar:"أ",name:"Alif",tr:"ā / '",tip:"Un trait vertical droit — la 1re lettre, fière comme un pilier. Selon sa voyelle : A, I ou OU."},
    {ar:"ب",name:"Bā'",tr:"B",tip:"Une barque avec 1 point EN-DESSOUS. Son identique au 'B' français. ⛵"},
    {ar:"ت",name:"Tā'",tr:"T",tip:"Même barque que Bā' mais 2 points AU-DESSUS. Comme deux yeux qui regardent le ciel. 👁"},
    {ar:"ث",name:"Thā'",tr:"Th (comme 'the' anglais)",tip:"Même barque, 3 points AU-DESSUS — la couronne des trois sœurs. Langue entre les dents pour le son Th. 👑"},
  ],
  modules:[
    {i:"📄",t:"Fiche PDF — Lettres أ à ث",s:"Formes isolées + guide de prononciation"},
    {i:"🎧",t:"Exercice audio — Écoute et répète",s:"5 min d'écoute active sur la plateforme"},
    {i:"✏️",t:"Quiz interactif 5 min",s:"Reconnaître les lettres — disponible sur la plateforme"},
  ],
  trace:["أ","ب","ت","ث"],
  quiz:[
    {q:"Quelle est cette lettre ?",ar:"أ",opts:["Alif","Bā'","Tā'","Thā'"],a:0},
    {q:"Quelle est cette lettre ?",ar:"ب",opts:["Alif","Thā'","Bā'","Tā'"],a:2},
    {q:"Quelle est cette lettre ?",ar:"ت",opts:["Bā'","Alif","Thā'","Tā'"],a:3},
    {q:"Quelle est cette lettre ?",ar:"ث",opts:["Tā'","Thā'","Alif","Bā'"],a:1},
    {q:"Combien de points a Thā' ?",ar:"ث",opts:["1 point","2 points","3 points","Aucun"],a:2},
    {q:"Où est le point de Bā' ?",ar:"ب",opts:["Au-dessus","En-dessous","À droite","Absent"],a:1},
  ]
},
{
  id:2,week:2,month:1,
  title:"Lettres ج ح خ د ذ",
  obj:"Distinguer ج/ح/خ et les prononcer sans hésiter",
  time:"15–20 min",level:"Fondation",ar:"ج ح خ",
  hadith:{a:"إِنَّ الَّذِي يَتَعَتَعُ فِي الْقُرْآنِ لَهُ أَجْرَانِ",f:"Celui qui a du mal à réciter le Coran a deux récompenses.",s:"Sahih al-Bukhari"},
  letters:[
    {ar:"ج",name:"Jīm",tr:"Dj (comme 'djinn')",tip:"Un crochet avec 1 point EN-DESSOUS. Son guttural doux. 🎵"},
    {ar:"ح",name:"Ḥā'",tr:"H aspiré (souffle chaud)",tip:"Même crochet SANS POINT. H doux comme souffler sur une vitre. 🌬️"},
    {ar:"خ",name:"Khā'",tr:"Kh (comme 'Bach' allemand)",tip:"Même crochet avec 1 point AU-DESSUS. Son rocailleux du fond de gorge. 🎶"},
    {ar:"د",name:"Dāl",tr:"D",tip:"Petite dent triangulaire orientée à droite. D net, identique au français. ⚡"},
    {ar:"ذ",name:"Dhāl",tr:"Dh vibrant (comme 'the' anglais dur)",tip:"Même dent que Dāl + 1 point AU-DESSUS. Son Dh vibrant — langue entre les dents. 🔊"},
  ],
  modules:[
    {i:"📄",t:"Fiche PDF — Lettres ج à ذ",s:"Formes + comparaison ج/ح/خ"},
    {i:"🎧",t:"Exercice audio — Discrimination des sons proches",s:"Comparaison ج/ح/خ en contexte"},
    {i:"✏️",t:"Quiz interactif 5 min",s:"5 questions sur la plateforme"},
  ],
  trace:["ج","ح","خ","د","ذ"],
  quiz:[
    {q:"Laquelle est Ḥā' (sans point) ?",ar:null,opts:["ج","ح","خ","ذ"],a:1},
    {q:"Quelle est cette lettre ?",ar:"خ",opts:["Jīm","Ḥā'","Khā'","Dāl"],a:2},
    {q:"Quelle est cette lettre ?",ar:"ج",opts:["Jīm","Ḥā'","Khā'","Dhāl"],a:0},
    {q:"Quelle est cette lettre ?",ar:"ذ",opts:["Dāl","Jīm","Dhāl","Khā'"],a:2},
    {q:"Quel son fait خ ?",ar:"خ",opts:["Dj","H souffle","Kh rocailleux","D"],a:2},
    {q:"Quel son fait ذ ?",ar:"ذ",opts:["D dur","Dh vibrant","Kh","Dj"],a:1},
  ]
},
{
  id:3,week:3,month:1,
  title:"Lettres ر ز س ش ص ض",
  obj:"Prononcer ص et ض correctement — premier grand défi",
  time:"20 min + enregistrement",level:"Fondation",ar:"ص ض",
  hadith:{a:"تَعَلَّمُوا الْعَرَبِيَّةَ فَإِنَّهَا مِنْ دِينِكُمْ",f:"Apprenez l'arabe car il fait partie de votre religion.",s:"Hadith"},
  letters:[
    {ar:"ر",name:"Rā'",tr:"R (légèrement roulé)",tip:"Petite queue qui penche à droite. R légèrement roulé, plus souple qu'en français. 🌀"},
    {ar:"ز",name:"Zāy",tr:"Z",tip:"Même queue que Rā' + 1 point AU-DESSUS. Z identique au français. ⚡"},
    {ar:"س",name:"Sīn",tr:"S",tip:"Trois petites dents sans point — comme 3 vagues. S net et clair. 🌊"},
    {ar:"ش",name:"Shīn",tr:"Ch (comme 'chat')",tip:"Mêmes 3 dents que Sīn + 3 points AU-DESSUS. Son Ch doux. 🐈"},
    {ar:"ص",name:"Ṣād",tr:"S emphatique (grave et sourd)",tip:"Cercle ouvert. S lourd qui vient du fond — langue entre les dents. Son emphatique. 💪"},
    {ar:"ض",name:"Ḍād",tr:"D emphatique (unique à l'arabe !)",tip:"Cercle + 1 point. Son absolument unique à l'arabe. L'arabe = la langue de Ḍād ! 👑"},
  ],
  modules:[
    {i:"📄",t:"Fiche PDF — Lettres ر à ض",s:"Formes + comparatif sons normaux/emphatiques"},
    {i:"🎬",t:"Vidéo 12 min — Les sons emphatiques expliqués",s:"Disponible sur la plateforme"},
    {i:"🎙️",t:"Exercice d'enregistrement personnel",s:"À déposer sur la plateforme pour feedback de l'enseignante"},
  ],
  trace:["ر","ز","س","ش","ص","ض"],
  quiz:[
    {q:"Quelle est cette lettre emphatique ?",ar:"ص",opts:["Sīn","Shīn","Ṣād","Ḍād"],a:2},
    {q:"Quelle est cette lettre ?",ar:"ش",opts:["Sīn","Shīn","Ṣād","Rā'"],a:1},
    {q:"Quelle lettre est unique à l'arabe ?",ar:null,opts:["Sīn","Rā'","Ḍād","Zāy"],a:2},
    {q:"Quelle est cette lettre ?",ar:"ز",opts:["Rā'","Zāy","Sīn","Ḍād"],a:1},
    {q:"Combien de dents a Sīn ?",ar:"س",opts:["1","2","3","4"],a:2},
    {q:"Quelle est cette lettre ?",ar:"ض",opts:["Ṣād","Ḍād","Shīn","Sīn"],a:1},
  ]
},
{
  id:4,week:4,month:1,
  title:"Alphabet complet : ط ظ ع غ ف ق ك ل م ن ه و ي 🎉",
  obj:"Reconnaître et prononcer les 28 lettres de l'alphabet arabe",
  time:"20–25 min",level:"Fondation",ar:"ع غ ق",
  celebration:true,badge:"⭐ Badge Nour Étoile",
  hadith:{a:"الْقُرْآنُ شَافِعٌ وَمُشَفَّعٌ",f:"Le Coran est un intercesseur dont l'intercession est agréée.",s:"Sahih Muslim"},
  letters:[
    {ar:"ط",name:"Ṭā'",tr:"T emphatique",tip:"Cercle avec une hampe droite. T lourd et profond — langue appuyée fort. 🏋"},
    {ar:"ظ",name:"Ẓā'",tr:"Dh emphatique",tip:"Même forme que Ṭā' + 1 point. Dh emphatique du fond de gorge. 🎙"},
    {ar:"ع",name:"'Ayn",tr:"' (guttural profond)",tip:"La lettre la plus emblématique. Son unique qui vient de la gorge comprimée. 💎"},
    {ar:"غ",name:"Ghayn",tr:"Gh (comme R parisien)",tip:"Même forme qu'Ayn + 1 point. Comme le R grasseyé parisien, du fond de gorge. 🥐"},
    {ar:"ف",name:"Fā'",tr:"F",tip:"Cercle avec 1 point AU-DESSUS et une queue. F identique au français. 🌿"},
    {ar:"ق",name:"Qāf",tr:"Q uvulaire (fond de bouche)",tip:"Cercle plus grand avec 2 points AU-DESSUS. Q du fond de la bouche — pas des lèvres ! 💫"},
    {ar:"ك",name:"Kāf",tr:"K",tip:"Forme angulaire. K identique au français, mais veille au Q vs K. ⚡"},
    {ar:"ل",name:"Lām",tr:"L",tip:"Belle hampe courbée qui descend. L clair et léger. 🌾"},
    {ar:"م",name:"Mīm",tr:"M",tip:"Petit cercle fermé avec une queue. M identique au français. ⭕"},
    {ar:"ن",name:"Nūn",tr:"N",tip:"Petite cuvette avec 1 point AU-DESSUS — comme un petit bol renversé. 🍵"},
    {ar:"ه",name:"Hā'",tr:"H doux (souffle léger)",tip:"Deux petits cercles imbriqués. H doux — plus léger que Ḥā'. 🌬"},
    {ar:"و",name:"Wāw",tr:"W / OU long",tip:"Tête ronde avec une queue. Donne le son W ou la voyelle longue OU. 🌙"},
    {ar:"ي",name:"Yā'",tr:"Y / Ī long",tip:"Deux points EN-DESSOUS + forme allongée. Son Y ou voyelle longue Ī. ✨"},
  ],
  modules:[
    {i:"📄",t:"Fiche récap complète — Les 28 lettres",s:"À garder précieusement ! Ton outil de révision permanent"},
    {i:"✏️",t:"Quiz alphabet complet (auto-évaluation)",s:"28 questions sur la plateforme"},
    {i:"🎬",t:"Vidéo récap 15 min — Tout l'alphabet en une fois",s:"Révision express avant le live"},
  ],
  trace:["ط","ع","غ","ق","ل","م","ن","و","ي"],
  quiz:[
    {q:"Quelle est cette lettre ?",ar:"ع",opts:["Ghayn","'Ayn","Qāf","Ṭā'"],a:1},
    {q:"Laquelle est Ghayn (point au-dessus) ?",ar:null,opts:["ع","غ","ق","ط"],a:1},
    {q:"Quelle est cette lettre ?",ar:"ق",opts:["Kāf","Qāf","Fā'","Mīm"],a:1},
    {q:"Combien de lettres compte l'alphabet arabe ?",ar:null,opts:["24","26","28","30"],a:2},
    {q:"Quelle lettre donne le son W ?",ar:null,opts:["يā'","Wāw","Nūn","Hā'"],a:1},
    {q:"Quelle est cette lettre ?",ar:"ن",opts:["Bā'","Tā'","Nūn","Mīm"],a:2},
    {q:"Quelle est cette lettre ?",ar:"ل",opts:["Kāf","Lām","Mīm","Nūn"],a:1},
    {q:"Quelle est cette lettre ?",ar:"ه",opts:["Ḥā'","Hā'","'Ayn","Mīm"],a:1},
  ]
},
{
  id:5,week:5,month:2,
  title:"Voyelles courtes — Fatḥa · Kasra · Ḍamma",
  obj:"Lire des syllabes simples avec les trois voyelles de base",
  time:"20 min",level:"Voyelles",ar:"بَ بِ بُ",
  hadith:{a:"اقْرَأْ وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا",f:"Récite le Coran lentement et distinctement.",s:"Coran 73:4"},
  letters:[
    {ar:"بَ",name:"Fatḥa",tr:"Son 'a' court",tip:"Petite barre AU-DESSUS de la lettre = son 'A'. بَ = 'ba'. La plus fréquente ! ☀️"},
    {ar:"بِ",name:"Kasra",tr:"Son 'i' court",tip:"Petite barre EN-DESSOUS de la lettre = son 'I'. بِ = 'bi'. 💧"},
    {ar:"بُ",name:"Ḍamma",tr:"Son 'ou' court",tip:"Petite virgule retournée AU-DESSUS = son 'OU'. بُ = 'bou'. 🌙"},
    {ar:"بْ",name:"Soukoun",tr:"Lettre sans voyelle (fermée)",tip:"Petit cercle = pas de voyelle. La lettre est 'muette'. رَبْ = 'rab'. ⭕"},
  ],
  modules:[
    {i:"📄",t:"Fiche PDF — Les trois voyelles + soukoun",s:"Fatḥa / Kasra / Ḍamma avec exemples"},
    {i:"🎧",t:"Audio comparatif — Lettre nue vs lettre voyellée",s:"Entraîne ton oreille"},
    {i:"✏️",t:"Exercice de lecture syllabique",s:"10 syllabes à lire à voix haute"},
  ],
  trace:["بَ","بِ","بُ","بْ"],
  quiz:[
    {q:"Quelle voyelle donne le son 'A' ?",ar:null,opts:["Kasra","Ḍamma","Fatḥa","Soukoun"],a:2},
    {q:"Comment se lit بِ ?",ar:"بِ",opts:["bou","bi","ba","b"],a:1},
    {q:"Quelle voyelle est EN-DESSOUS de la lettre ?",ar:null,opts:["Fatḥa","Ḍamma","Soukoun","Kasra"],a:3},
    {q:"Comment se lit بُ ?",ar:"بُ",opts:["ba","bi","bou","b"],a:2},
    {q:"Que signifie le soukoun ?",ar:"بْ",opts:["Son A","Son OU","Pas de voyelle","Son I"],a:2},
    {q:"Comment se lit بَ ?",ar:"بَ",opts:["bi","bou","ba","b"],a:2},
  ]
},
{
  id:6,week:6,month:2,
  title:"Voyelles longues — Alif · Wāw · Yā madd",
  obj:"Distinguer voyelle courte et longue à l'oreille et à la lecture",
  time:"15 min",level:"Voyelles",ar:"نور",
  hadith:{a:"مَثَلُ الَّذِي يَقْرَأُ الْقُرْآنَ كَالأُتْرُجَّةِ",f:"Celui qui lit le Coran est comme le cédrat — bon au goût et au parfum.",s:"Sahih al-Bukhari"},
  letters:[
    {ar:"آ",name:"Alif madd",tr:"Ā long (2 temps)",tip:"Le chapeau (madda) = étire le son 'A' sur 2 temps. نَار = nār (feu) 🔥"},
    {ar:"و",name:"Wāw madd",tr:"Ū long (2 temps)",tip:"Wāw après une Ḍamma = son 'OU' long. نُور = nūr (lumière) ✨"},
    {ar:"ي",name:"Yā madd",tr:"Ī long (2 temps)",tip:"Yā après une Kasra = son 'Ī' long. كِتَاب = kitāb (livre) 📚"},
  ],
  modules:[
    {i:"📄",t:"Fiche PDF — Les voyelles longues",s:"Comparatif bref/long avec exemples coraniques"},
    {i:"🎧",t:"Audio comparatif — Court vs long",s:"Entraîne ton oreille à l'étirement"},
    {i:"🎬",t:"Vidéo 10 min — L'étirement de la voix (madd de base)",s:"Sur la plateforme"},
  ],
  trace:["آ","و","ي"],
  quiz:[
    {q:"Combien de temps dure une voyelle longue ?",ar:null,opts:["1 temps","2 temps","3 temps","4 temps"],a:1},
    {q:"Comment se prononce نور ?",ar:"نور",opts:["nar","nur","nour","nir"],a:1},
    {q:"Quelle lettre crée un son 'Ā' long ?",ar:null,opts:["Wāw","Yā","Alif madd","Ḍamma"],a:2},
    {q:"Quelle est la différence court/long ?",ar:null,opts:["La couleur","Le nombre de temps","La taille","Le point"],a:1},
    {q:"نَار se prononce…",ar:"نَار",opts:["na","nar","nāaar (long)","ni"],a:1},
  ]
},
{
  id:7,week:7,month:2,
  title:"Soukoun · Chaddah — Les signes essentiels",
  obj:"Lire des mots coraniques avec soukoun et chaddah correctement",
  time:"20 min",level:"Voyelles",ar:"مكّة",
  hadith:{a:"رَتِّلِ الْقُرْآنَ تَرْتِيلًا",f:"Récite le Coran avec une belle récitation, posément.",s:"Coran 73:4"},
  letters:[
    {ar:"بْ",name:"Soukoun",tr:"0 voyelle — lettre fermée",tip:"Petit cercle = lettre sans son vocalique. Consonne pure. رَبْ = rab 🔇"},
    {ar:"بّ",name:"Chaddah",tr:"Lettre doublée (2× la consonne)",tip:"Petit W retourné = consonne prononcée DEUX fois. Appuie dessus ! رَبَّنَا = Rab-ba-nā 💪"},
    {ar:"مَكَّة",name:"Makka (la Mecque)",tr:"Le ك est doublé par la chaddah",tip:"Lis : mak-ka (deux K). Écoute bien la différence avec 'maka' ! 🕋"},
    {ar:"رَبَّنَا",name:"Rabbanā",tr:"Notre Seigneur",tip:"Le ب est doublé : rab-ba-nā. Mot coranique très fréquent. 🤲"},
  ],
  modules:[
    {i:"📄",t:"Fiche PDF — Soukoun et Chaddah",s:"Explication + exemples coraniques"},
    {i:"🎬",t:"Vidéo 12 min — Analyse de mots coraniques",s:"Décryptage lettre par lettre"},
    {i:"✏️",t:"Exercice — Repérer soukoun et chaddah dans 10 mots",s:"À compléter sur la plateforme"},
  ],
  trace:["ب","ك","ر","ن"],
  quiz:[
    {q:"Que signifie la chaddah ?",ar:"ّ",opts:["Voyelle courte","Lettre doublée","Lettre sans voyelle","Voyelle longue"],a:1},
    {q:"Que signifie le soukoun ?",ar:"ْ",opts:["Son A","Lettre doublée","Pas de voyelle","Son OU"],a:2},
    {q:"Comment prononce-t-on مَكَّة ?",ar:"مَكَّة",opts:["ma-ka","mak-ka","ma-kka","maka"],a:1},
    {q:"La chaddah ressemble à…",ar:null,opts:["Un cercle","Un W retourné","Une barre","Un point"],a:1},
    {q:"رَبَّنَا se prononce…",ar:"رَبَّنَا",opts:["ra-ba-na","rab-na","rab-ba-nā","ra-na"],a:2},
  ]
},
{
  id:8,week:8,month:2,
  title:"La Basmala complète 🌟",
  obj:"Lire la Basmala correctement — première phrase coranique maîtrisée",
  time:"20 min + enregistrement",level:"1re Lecture",ar:"بسم الله",
  celebration:true,badge:"📖 Badge Nour Lectrice",
  hadith:{a:"كُلُّ أَمْرٍ ذِي بَالٍ لَا يُبْدَأُ فِيهِ بِبِسْمِ اللَّهِ",f:"Toute affaire importante qui ne commence pas par Bismillah est coupée de la bénédiction.",s:"Hadith"},
  letters:[
    {ar:"بِسْمِ",name:"Bismi",tr:"Au nom de…",tip:"بِ (bi) + سْمِ (smi) = 'bisme'. Soukoun sur le sīn, kasra finale. 📝"},
    {ar:"اللَّهِ",name:"Allāhi",tr:"d'Allah",tip:"Le L est doublé (chaddah). On lit : AL-LĀ-HI. Fatḥa + Alif = Ā long. 💎"},
    {ar:"الرَّحْمَنِ",name:"Ar-Raḥmāni",tr:"le Tout Miséricordieux",tip:"Chaddah sur le Rā' : AR-RAḤ-MĀ-NI. Madd sur le Ā. 🌿"},
    {ar:"الرَّحِيمِ",name:"Ar-Raḥīmi",tr:"le Très Miséricordieux",tip:"Madd sur le Ī : AR-RA-ḤĪ-MI. Même racine que Raḥmān — la douceur d'Allah. 🌙"},
  ],
  modules:[
    {i:"🎬",t:"Vidéo récap 15 min — Tout le Mois 2",s:"Révision complète avant le live"},
    {i:"📄",t:"Fiche — La Basmala décomposée mot par mot",s:"Analyse lettre par lettre"},
    {i:"🎙️",t:"Enregistrement — Lire la Basmala 3 fois",s:"À déposer sur la plateforme → Feedback sous 48h"},
  ],
  trace:["ب","س","م","ل","ه"],
  quiz:[
    {q:"Que signifie Bismillah ?",ar:"بِسْمِ اللَّهِ",opts:["Gloire à Allah","Au nom d'Allah","Merci Allah","Dieu est grand"],a:1},
    {q:"Combien de mots compte la Basmala ?",ar:null,opts:["2","3","4","5"],a:2},
    {q:"Que signifie Ar-Raḥmān ?",ar:"الرَّحْمَنِ",opts:["Le Tout Puissant","Le Créateur","Le Tout Miséricordieux","Le Sage"],a:2},
    {q:"La Basmala commence par quelle lettre ?",ar:null,opts:["Alif","Bā'","Mīm","Rā'"],a:1},
    {q:"Ar-Raḥīm signifie…",ar:"الرَّحِيمِ",opts:["Le Roi","Le Très Miséricordieux","Le Guide","Le Créateur"],a:1},
  ]
},
{
  id:9,week:9,month:3,
  title:"Al-Fātiḥa — Versets 1 à 4",
  obj:"Lire et comprendre les 4 premiers versets d'Al-Fātiḥa",
  time:"25 min",level:"Sourates",ar:"الفاتحة",
  hadith:{a:"أُمُّ الْقُرْآنِ هِيَ السَّبْعُ الْمَثَانِي",f:"Al-Fātiḥa est la mère du Coran — les sept versets répétés.",s:"Hadith"},
  letters:[
    {ar:"بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ",name:"V.1 — La Basmala",tr:"Au nom d'Allah, le Tout Miséricordieux, le Très Miséricordieux",tip:"Déjà maîtrisée depuis la S8. C'est ta base, sœur. 🌟"},
    {ar:"الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",name:"V.2",tr:"Louange à Allah, Seigneur des mondes",tip:"Al-Ḥamdu = La Louange · Lillāhi = à Allah · Rabbil 'ālamīn = Seigneur des mondes. 🌍"},
    {ar:"الرَّحْمَنِ الرَّحِيمِ",name:"V.3",tr:"Le Tout Miséricordieux, le Très Miséricordieux",tip:"Ces deux noms tu les connais déjà ! Ils reviennent dans la Fātiḥa. 💚"},
    {ar:"مَالِكِ يَوْمِ الدِّينِ",name:"V.4",tr:"Maître du Jour de la Rétribution",tip:"Māliki = Maître · Yawmi d-Dīn = Jour du Jugement. Alif madd sur Mā. 📅"},
  ],
  modules:[
    {i:"📄",t:"Fiche — Al-Fātiḥa complète annotée",s:"Arabe + translittération + traduction"},
    {i:"🎧",t:"Audio de référence — Récitation lente",s:"Pour imitation et mémorisation"},
    {i:"✏️",t:"Exercice mémorisation — V.1 à 4",s:"Méthode J+1, J+3, J+7"},
  ],
  trace:["ح","م","د","ر","ب"],
  quiz:[
    {q:"Que signifie Al-Ḥamdu Lillāh ?",ar:"الْحَمْدُ لِلَّهِ",opts:["Allah est grand","Louange à Allah","Au nom d'Allah","Que la paix soit"],a:1},
    {q:"Al-Fātiḥa compte combien de versets ?",ar:null,opts:["5","6","7","8"],a:2},
    {q:"Que signifie Rabb al-'Ālamīn ?",ar:null,opts:["Maître du Jugement","Seigneur des mondes","Le Miséricordieux","Le Créateur"],a:1},
    {q:"Māliki signifie…",ar:"مَالِكِ",opts:["Seigneur","Miséricordieux","Maître/Propriétaire","Guidant"],a:2},
  ]
},
{
  id:10,week:10,month:3,
  title:"Al-Fātiḥa — Versets 5 à 7 + Récitation complète 🌟",
  obj:"Réciter Al-Fātiḥa complète de bout en bout",
  time:"25–30 min",level:"Sourates",ar:"الفاتحة",
  hadith:{a:"مَنْ لَمْ يَقْرَأْ بِفَاتِحَةِ الْكِتَابِ فَصَلَاتُهُ خِدَاجٌ",f:"Toute prière dans laquelle Al-Fātiḥa n'est pas récitée est imparfaite.",s:"Sahih Muslim"},
  letters:[
    {ar:"إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",name:"V.5",tr:"C'est Toi Seul que nous adorons, c'est Toi Seul dont nous implorons le secours",tip:"'Iyyāka = Toi seul. Le verset de l'adoration exclusive — le cœur de la Fātiḥa. 💎"},
    {ar:"اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ",name:"V.6",tr:"Guide-nous sur le droit chemin",tip:"Ihdina = Guide-nous. La plus belle supplication — répétée 17 fois par jour ! 🌟"},
    {ar:"صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ",name:"V.7a",tr:"Le chemin de ceux que Tu as comblés de bienfaits",tip:"Siṭāṭ = chemin · An'amta 'alayhim = Tu as bénis. Le chemin des prophètes. 🌿"},
    {ar:"غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ",name:"V.7b",tr:"Non pas de ceux qui ont encouru Ta colère, ni des égarés",tip:"La protection finale. On termine en cherchant refuge. Suivi de Āmīn. 🤲"},
  ],
  modules:[
    {i:"🎙️",t:"Défi — Enregistrement Al-Fātiḥa complet",s:"À soumettre → Feedback de l'enseignante sous 48h"},
    {i:"✏️",t:"Exercice mémorisation Al-Fātiḥa",s:"Méthode J+1, J+3, J+7"},
    {i:"📄",t:"Fiche Al-Fātiḥa complète annotée",s:"Découpage des mots + traduction"},
  ],
  trace:["ص","ر","ط"],
  quiz:[
    {q:"Que demande-t-on dans le verset 6 ?",ar:"اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ",opts:["La miséricorde","La guidance","Le pardon","La richesse"],a:1},
    {q:"Combien de fois récite-t-on Al-Fātiḥa dans la prière ?",ar:null,opts:["5 fois","10 fois","17 fois","21 fois"],a:2},
    {q:"Que signifie 'Iyyāka na'budu' ?",ar:"إِيَّاكَ نَعْبُدُ",opts:["Guide-nous","Seigneur des mondes","C'est Toi seul qu'on adore","Tout Miséricordieux"],a:2},
    {q:"Que dit-on après Al-Fātiḥa dans la prière ?",ar:null,opts:["Subḥānallah","Āmīn","Alhamdulillah","Allahu Akbar"],a:1},
  ]
},
{
  id:11,week:11,month:3,
  title:"An-Nās et Al-Falaq — Les Mu'awwidhatān",
  obj:"Lire An-Nās et Al-Falaq avec fluidité de base",
  time:"20–25 min",level:"Sourates",ar:"الناس",
  hadith:{a:"الْمُعَوِّذَتَانِ مَا تَعَوَّذَ بِهِمَا مِثْلُهُمَا",f:"On n'a jamais cherché refuge avec quelque chose de meilleur que ces deux sourates.",s:"Abu Dawud"},
  letters:[
    {ar:"قُلْ أَعُوذُ بِرَبِّ النَّاسِ",name:"An-Nās V.1",tr:"Dis : Je cherche refuge auprès du Seigneur des hommes",tip:"Qul = Dis · A'ūdhu = je cherche refuge. La demande de protection. 🛡"},
    {ar:"مَلِكِ النَّاسِ · إِلَهِ النَّاسِ",name:"An-Nās V.2–3",tr:"Le Roi des hommes · Le Dieu des hommes",tip:"3 noms d'Allah : Rabb, Malik, Ilāh. Allah est Seigneur, Roi et Dieu des hommes. 👑"},
    {ar:"قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ",name:"Al-Falaq V.1",tr:"Dis : Je cherche refuge auprès du Seigneur de l'aube",tip:"Al-Falaq = l'aube qui fend les ténèbres. La lumière qui brise la nuit. 🌅"},
    {ar:"مِنْ شَرِّ مَا خَلَقَ",name:"Al-Falaq V.2",tr:"Contre le mal de ce qu'Il a créé",tip:"Sharr = le mal · Khalaqa = Il a créé. Protection contre tout le mal. 🌿"},
  ],
  modules:[
    {i:"📄",t:"Fiche — An-Nās + Al-Falaq",s:"Arabe + translittération + traduction"},
    {i:"🎧",t:"Audio de référence pour imitation",s:"Récitation lente par un récitant"},
    {i:"🎬",t:"Vidéo 10 min — Sens et occasion de révélation",s:"L'histoire des deux sourates de protection"},
    {i:"✏️",t:"Exercice mémorisation assistée",s:"J+1, J+3, J+7 — mémorisation progressive"},
  ],
  trace:["ن","ا","س","ق","ل"],
  quiz:[
    {q:"Que signifie 'Al-Mu'awwidhatān' ?",ar:null,opts:["Les deux lumières","Les deux protections","Les deux guides","Les deux jardins"],a:1},
    {q:"An-Nās a combien de versets ?",ar:null,opts:["4","5","6","7"],a:2},
    {q:"Que signifie 'Al-Falaq' ?",ar:"الْفَلَقِ",opts:["La nuit","L'aube","Le soleil","La lune"],a:1},
    {q:"A'ūdhu signifie…",ar:null,opts:["Je loue","Je remercie","Je cherche refuge","Je demande"],a:2},
  ]
},
{
  id:12,week:12,month:3,
  title:"CERTIFICATION 🏆 — Séance Finale",
  obj:"Réciter les 3 textes du programme avec confiance et être FIÈRE",
  time:"Révision libre",level:"Certification",ar:"نور",
  celebration:true,badge:"🌙 Badge Nour Lune",
  hadith:{a:"الحمد لله الذي بنعمته تتم الصالحات",f:"Louange à Allah par la grâce de Qui les bonnes œuvres s'accomplissent.",s:"Dou'a"},
  letters:[
    {ar:"بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ",name:"Test 1 — La Basmala",tr:"Réciter avec justesse et fluidité",tip:"Maîtrisée depuis la S8. Souffle, inspire, et lance-toi ! ✨"},
    {ar:"الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ …",name:"Test 2 — Al-Fātiḥa (7 versets)",tr:"Réciter la sourate complète",tip:"Apprise sur 2 séances. Ce moment est pour toi. Sois fière. 🌟"},
    {ar:"قُلْ أَعُوذُ بِرَبِّ النَّاسِ …",name:"Test 3 — An-Nās ou Al-Falaq",tr:"Au choix — celle avec laquelle tu te sens le mieux",tip:"Tu choisis. Les deux sont belles. Āmīn. 💚"},
  ],
  modules:[
    {i:"🎬",t:"Vidéo récap final — Trimestre 1 (15 min)",s:"Toute ta progression en une vidéo"},
    {i:"📄",t:"Fiche bilan de progression personnelle",s:"Ton parcours depuis la Séance 1"},
    {i:"🎓",t:"Accès en avant-première au Trimestre 2",s:"Découvre ce qui t'attend !"},
    {i:"📝",t:"Quiz de satisfaction",s:"Tes retours nous sont précieux"},
  ],
  trace:["ا","ل","ف","ت","ح","ة"],
  quiz:[
    {q:"Combien de sourates as-tu apprises ce trimestre ?",ar:null,opts:["1","2","3","4"],a:2},
    {q:"Combien de lettres compte l'alphabet arabe ?",ar:null,opts:["24","26","28","30"],a:2},
    {q:"Que signifie Al-Ḥamdu Lillāh ?",ar:null,opts:["Allah est grand","Louange à Allah","Au nom d'Allah","Aide-moi"],a:1},
    {q:"Al-Fātiḥa est récitée combien de fois dans la prière ?",ar:null,opts:["7","10","17","21"],a:2},
  ]
},
];

// ============================================================
// CONFIG GÉNÉRALE — modifiable
// ============================================================
const CONFIG = {
  institutName: "Institut Al-Imân",
  institutArabic: "الإيمان",
  trimestre: "Trimestre 1",
  titre: "Mes Fondations Coraniques",
  sousTitre: "Alphabet · Voyelles · Sourates essentielles",
  adminPassword: "aliman2024", // mot de passe pour le mode admin
  months: {
    1: "Mois 1 — Les Fondations (Alphabet)",
    2: "Mois 2 — Voyelles & Lecture Syllabique",
    3: "Mois 3 — Sourates & Certification"
  }
};
