/* Un arc :         # Titre;année;catégorie      (année = début de l'arc dans le manga, ou sortie du film)
   Un personnage :  Nom;genre;espèce;origine;fruit;prime;statut;rôles;groupes;notoriété     (rôles et groupes multiples : +)
   Rangé sous sa première apparition. genre : H, F, N autre
   espèce : vide humain, p homme-poisson, s sirène ou triton, g géant, m mink, c cyborg, a animal, t tontatta, l lunaria, k squelette, o objet vivant, n peuple du ciel, q longs membres, x autre
   origine : E East Blue, W West Blue, N North Blue, S South Blue, G Grand Line, M Nouveau Monde, C îles célestes, T Red Line, B Calm Belt, ? inconnue
   fruit : vide aucun, P Paramecia, Z Zoan, L Logia, A artificiel, ? inconnu    prime : en millions, 0 aucune, ? inconnue (dernière prime connue)
   statut : vide vivant, m mort, i inconnu    rôles et groupes : codes dans index.html, ou texte libre pour un groupe
   notoriété : 1 célèbre, 2 connu, 3 pointu */
const BASE = `
# Romance Dawn;1997;eb
Monkey D. Luffy;H;;E;Z;3000;;pi+ca+em;CP;1
Roronoa Zoro;H;;E;;1111;;pi+ep;CP;1
Nami;F;;E;;366;;pi+na;CP;1
Shanks le Roux;H;;W;;4048.9;;pi+ca+em+ep;RO+RD;1
Gol D. Roger;H;;E;;5564.8;m;pi+ca;RD;1
Kobby;H;;E;;500;;ma;MA+SWORD;1
Hermep;H;;E;;0;;ma+ep;MA+SWORD;1
Morgan le Bûcheron;H;;E;;0;i;ma;MA;1
Alvida;F;;E;P;5;;pi+ca;Équipage d'Alvida+BA;1
Makino;F;;E;;0;;ci;Village de Fuchsia;2
Woop Slap;H;;E;;0;;ci;Village de Fuchsia;3
Higuma;H;;E;;8;m;br;Bandits de Higuma;2
Lucky Roux;H;;S;;?;;pi+cu;RO;2
Yasopp;H;;E;;?;;pi+ti;RO;1
Benn Beckman;H;;N;;?;;pi;RO;1
Rika;F;;E;;0;;ci;Shells Town;3
Kuina;F;;E;;0;m;ep;Dojo de Shimotsuki;2
Koushirou;H;;E;;0;;ep+ci;Dojo de Shimotsuki;3
# Orange Town;1997;eb
Pandaman;H;x;?;;?;;ci;Aucun;3
Baggy le Clown;H;;G;P;3189;;pi+ca+em+cs;BA+RD+CG;1
Mohji;H;;E;;0;;pi;BA;2
Cabaji;H;;E;;0;;pi+ep;BA;2
Richie;H;a;E;;0;;pi;BA;3
Boodle;H;;E;;0;;ci;Orange Town;3
Chouchou;H;a;E;;0;;ci;Orange Town;3
Gaimon;H;;E;;0;;pi;Île aux animaux étranges;3
# Village de Sirop;1998;eb
Usopp;H;;E;;500;;pi+ti;CP;1
Kaya;F;;E;;0;;ci+me;Village de Sirop;1
Kuro;H;;E;;16;;pi+ca;Équipage du Chat Noir;1
Jango;H;;E;;9;;pi+ma;Équipage du Chat Noir+MA;2
Merry;H;;E;;0;;ci;Village de Sirop;3
Sham;H;;E;;7;;pi;Équipage du Chat Noir;3
Buchi;H;;E;;7;;pi;Équipage du Chat Noir;3
Oignon;H;;E;;0;;ci;Équipage d'Usopp;3
Carotte (enfant);H;;E;;0;;ci;Équipage d'Usopp;3
Piment;H;;E;;0;;ci;Équipage d'Usopp;3
Banchina;F;;E;;0;m;ci;Village de Sirop;3
Vogue Merry;N;o;E;;0;m;ba;CP;2
# Baratie;1998;eb
Sanji;H;;N;;1032;;pi+cu+ro;CP+FV+Baratie;1
Zeff aux Pieds Rouges;H;;E;;?;;cu+pi+ca;Baratie;1
Patty;H;;E;;0;;cu;Baratie;2
Carne;H;;E;;0;;cu;Baratie;3
Johnny;H;;E;;0;;ch;Chasseurs Johnny et Yosaku;2
Yosaku;H;;E;;0;;ch;Chasseurs Johnny et Yosaku;2
Don Krieg;H;;E;;17;;pi+ca;Équipage de Krieg;1
Gin;H;;E;;12;;pi;Équipage de Krieg;1
Pearl;H;;E;;?;;pi;Équipage de Krieg;2
Dracule Mihawk;H;;?;;3590;;pi+ep+cs;CG;1
Fullbody;H;;E;;0;;ma;MA;2
# Arlong Park;1998;eb
Arlong;H;p;G;;20;;pi+ca;AR+SO;1
Hatchan / Octo;H;p;G;;8;;pi+ep+cu;AR+SO;1
Kuroobi;H;p;G;;9;;pi;AR+SO;2
Smack;H;p;G;;5.5;;pi;AR+SO;3
Nojiko;F;;E;;0;;ci;Village de Cocoyashi;2
Bellemere;F;;E;;0;m;ma+ci;MA+Village de Cocoyashi;1
Genzo;H;;E;;0;;ci;Village de Cocoyashi;2
Nezumi;H;;E;;0;;ma;MA;2
Meuhmeuh / Mohmoo;H;a;G;;0;;pi;AR;3
# Loguetown;1999;eb
Smoker;H;;E;L;0;;ma;MA;1
Tashigi;F;;E;;0;;ma+ep;MA;1
Monkey D. Dragon;H;;E;?;?;;re+ca;RV;1
Ipponmatsu;H;;E;;0;;ci;Loguetown;3
# Whisky Peak;1999;al
Nefertari Vivi / Miss Wednesday;F;;G;;0;;ro;AL+BW;1
Igaram / Mr. 8;H;;G;;0;;so;AL+BW;2
Miss Monday;F;;G;;0;;ch;BW;3
Mr. 9;H;;G;;0;;ch;BW;3
Mr. 5 / Gem;H;;S;P;10;;ch;BW;2
Miss Valentine / Mikita;F;;W;P;7.5;;ch;BW;2
Nico Robin / Miss All Sunday;F;;W;P;930;;pi+sa;CP+BW+Ohara;1
Laboon;H;a;W;;0;;ba;Équipage du Rumbar;1
Crocus;H;;S;;0;;me+pi;RD;2
Karoo;H;a;G;;0;;so;AL;2
# Little Garden;1999;al
Dorry;H;g;M;;100;;pi+ca;EL+Pirates géants;1
Broggy;H;g;M;;100;;pi+ca;EL+Pirates géants;1
Mr. 3 / Galdino;H;;?;P;24;;pi+ch;BW+BA;1
Miss Goldenweek / Marianne;F;;?;;29;;ch;BW;2
Unluckies / Mr. 13;H;a;G;;0;;ch;BW;3
# Île de Drum;1999;al
Tony Tony Chopper;H;a;G;Z;0.001;;pi+me;CP+Royaume de Drum;1
Dr Kureha;F;;G;;0;;me;Royaume de Drum;1
Dr Hiluluk;H;;G;;0;m;me;Royaume de Drum;1
Wapol;H;;G;P;0;;ro+ca;Royaume de Drum;1
Dalton;H;;G;Z;0;;so+ro;Royaume de Drum;2
Chess;H;;G;;0;;so;Royaume de Drum;3
Kuromarimo;H;;G;;0;;so;Royaume de Drum;3
Lapahn;N;a;G;;0;;ba;Royaume de Drum;3
# Alabasta;2000;al
Miss Friday;F;a;G;;0;;ch;BW;3
Crocodile;H;;?;L;1965;;pi+ca+cs;BW+CG;1
Portgas D. Ace;H;;S;L;550;m;pi+ca;BB+Équipage des Piques;1
Bon Clay / Mr. 2;H;;?;P;32;;ch;BW+Kamabakka;1
Daz Bones / Mr. 1;H;;W;P;75;;ch;BW+CG;1
Miss Doublefinger / Paula;F;;?;P;35;;ch;BW;2
Mr. 4 / Babe;H;;?;;3.2;;ch;BW;3
Miss Merry Christmas / Drophy;F;;?;Z;14;;ch;BW;3
Lassoo;H;a;?;Z;0;;ch;BW;3
Mr. 7;H;;?;;0;;ch;BW;3
Miss Father's Day;F;;?;;0;;ch;BW;3
Nefertari Cobra;H;;G;;0;m;ro;AL;1
Chaka;H;;G;Z;0;;so;AL;2
Pell;H;;G;Z;0;;so;AL;1
Koza;H;;G;;0;;rb;Rebelles d'Alabasta;2
Toto;H;;G;;0;;ci;Yuba;3
Terracotta;F;;G;;0;;ci;AL;3
Nefertari Titi;F;;G;;0;m;ro;AL;3
Hina;F;;?;P;0;;ma;MA;2
# Jaya;2001;ci
Marshall D. Teach / Barbe Noire;H;;?;L;3996;;pi+ca+em+cs;BN+BB;1
Edward Newgate / Barbe Blanche;H;;M;P;5046;m;pi+ca+em;BB+RC;1
Bellamy la Hyène;H;;N;P;195;;pi+ca;Équipage de Bellamy+DD;1
Sarquiss;H;;N;;38;;pi;Équipage de Bellamy;3
Donquixote Doflamingo;H;;T;P;340;;pi+ca+cs+ro;DD+TD;1
Bartholomew Kuma;H;c;S;P;296;;pi+cs+re;RV+Royaume de Sorbet;1
Sengoku;H;;?;Z;0;;ma;MA;1
Mont Blanc Cricket;H;;N;;25;;pi+ca;Alliance des Singes;2
Mashira;H;;?;;23;;pi+ca;Alliance des Singes;3
Shoujou;H;;?;;36;;pi+ca;Alliance des Singes;3
Van Auger;H;;?;P;?;;pi+ti;BN;2
Jesus Burgess;H;;?;P;20;;pi;BN;1
Doc Q;H;;?;P;72;;pi+me;BN;2
Laffitte;H;;W;?;42.2;;pi+na;BN;2
Stronger;H;a;?;Z;0;;pi;BN;3
Tsuru;F;;?;P;0;;ma;MA;1
# Skypiea;2002;ci
McKinley;H;n;C;;0;;so;Skypiea;3
Hotori;H;n;C;;0;;pr;Clergé d'Ener;3
Kotori;H;n;C;;0;;pr;Clergé d'Ener;3
Ener;H;n;C;L;0;;di;Clergé d'Ener;1
Gan Fall;H;n;C;;0;;di+so;Skypiea;1
Conis;F;n;C;;0;;ci;Skypiea;1
Pagaya;H;n;C;;0;;ci+sc;Skypiea;2
Wiper;H;n;C;;0;;so;Shandia;1
Raki;F;n;C;;0;;so;Shandia;3
Aisa;F;n;C;;0;;ci;Shandia;2
Kamakiri;H;n;C;;0;;so;Shandia;3
Braham;H;n;C;;0;;so;Shandia;3
Genbo;H;n;C;;0;;so;Shandia;3
Satori;H;n;C;;0;;pr;Clergé d'Ener;2
Shura;H;n;C;;0;;pr;Clergé d'Ener;2
Gedatsu;H;n;C;;0;;pr;Clergé d'Ener;2
Ohm;H;n;C;;0;;pr+ep;Clergé d'Ener;2
Yama;H;n;C;;0;;so;Clergé d'Ener;3
Pierre;H;a;C;Z;0;;ba;Skypiea;2
Nola;N;a;C;;0;;ba;Shandia;3
Calgara;H;n;G;;0;m;so;Shandia;2
Mont Blanc Norland;H;;N;;0;m;sa;Royaume de Lvneel;2
# Davy Back Fight;2003;w7
Foxy le Renard Argenté;H;;?;P;24;;pi+ca;Équipage de Foxy;1
Porche;F;;?;;0;;pi;Équipage de Foxy;2
Hamburg;H;;?;;0;;pi;Équipage de Foxy;3
Tonjit;H;;G;;0;;ci;Long Ring Long Land;3
Kuzan / Aokiji;H;;S;L;0;;ma+pi;MA+BN;1
# Water 7;2004;w7
Wanze;H;;?;;0;;ag+cu;Cipher Pol 7;3
Corgi;H;;?;;0;;ag;Cipher Pol 5;3
Jerry;H;;?;;0;;ag;Cipher Pol 6;3
Franky / Cutty Flam;H;c;S;;394;;pi+ct;CP+FF+Tom's Workers;1
Iceburg;H;;G;;0;;ct;GL+Tom's Workers;1
Rob Lucci;H;;?;Z;0;;ag;C9+C0+GL;1
Kaku;H;;?;Z;0;;ag+ep;C9+C0+GL;1
Kalifa;F;;?;P;0;;ag;C9+GL;1
Blueno;H;;?;P;0;;ag;C9;2
Paulie;H;;G;;0;;ct;GL;1
Peepley Lulu;H;;G;;0;;ct;GL;3
Tilestone;H;;G;;0;;ct;GL;3
Kokoro;F;s;G;;0;;ci;Tom's Workers;2
Chimney;F;s;G;;0;;ci;Water 7;2
Gonbe;H;a;G;;0;;ci;Water 7;3
Tom;H;p;G;;0;m;ct;Tom's Workers;1
Yokozuna;H;a;G;;0;;ba;Tom's Workers;3
Mozu;F;;G;;0;;ct;FF;3
Kiwi;F;;G;;0;;ct;FF;3
Zambai;H;;G;;0;;ct;FF;3
Hattori;H;a;?;;0;;ag;C9+C0;2
Spandam;H;;?;;0;;ag;C9+C0;1
Spandine;H;;?;;0;;ag;C9;3
Nero;H;;?;;0;m;ag;C9;3
# Enies Lobby;2005;w7
Jabra;H;;?;Z;0;;ag;C9;1
Kumadori;H;;?;;0;;ag;C9;2
Fukurou;H;;?;;0;;ag;C9;2
Funkfreed;H;a;?;Z;0;;ag;C9;3
Oimo;H;g;M;;0;;so+pi;EL+Pirates géants;2
Kashii;H;g;M;;0;;so+pi;EL+Pirates géants;2
Sodom et Gomorrhe;H;a;G;;0;;ba;FF;3
Nico Olvia;F;;W;;79;m;sa;Ohara;1
Professeur Clover;H;;W;;0;m;sa;Ohara;2
Jaguar D. Saul;H;g;M;;0;;ma;MA+EL;1
Onigumo;H;;?;;0;;ma+ep;MA;3
Momonga;H;;?;;0;;ma+ep;MA;2
Doberman;H;;?;;0;;ma+ep;MA;3
Strawberry;H;;?;;0;;ma+ep;MA;3
Yamakaji;H;;?;;0;;ma;MA;3
T-Bone;H;;?;;0;m;ma+ep;MA;2
Very Good;H;;?;P;0;;ma;MA;3
Shu;H;;?;P;0;;ma;MA;3
Baskerville;H;x;?;;0;;go;Enies Lobby;3
Monkey D. Garp;H;;E;;3000;i;ma;MA;1
Curly Dadan;F;;E;;7.8;;br;Bandits de Dadan;1
# Thriller Bark;2006;w7
Inuppe;H;x;?;;0;m;ba;TB;3
Hildon;H;x;?;;0;m;ba;TB;3
Gyoro, Nin et Bao;N;;?;;0;;pi;Équipage de Rolling;3
Brook;H;k;W;P;383;;pi+mu+ep;CP+Équipage du Rumbar;1
Gecko Moria;H;;W;P;320;i;pi+ca+cs;TB;1
Perona;F;;?;P;0;;pi;TB;1
Absalom;H;;?;P;0;m;pi;TB;1
Dr Hogback;H;;?;;0;;me+sc;TB;1
Victoria Cindry;F;x;?;;0;m;ci;TB;2
Oars;H;g;M;;0;m;ba;TB;1
Ryuma;H;;M;;0;m;ep+sm;TB+Pays de Wano;1
Kumacy;H;o;?;;0;m;ba;TB;3
Lola (Risky Brothers);F;;M;;24;;pi+ca;Équipage de Rolling+FC;2
Jigoro;H;x;?;;0;m;ep;TB;3
Tararan;H;x;?;;0;m;ba;TB;3
Risky Brothers;H;;?;;0;;pi;Équipage de Rolling;3
Yorki;H;;W;;?;m;pi+ca+mu;Équipage du Rumbar;3
# Archipel Sabaody;2007;gs
Peterman;H;;?;;0;;br;Bande de ravisseurs;3
Macro;H;p;G;;0;;pi;Équipage de Macro+SO;3
Silvers Rayleigh;H;;?;;?;;pi+ep;RD;1
Shakky / Shakuyaku;F;;B;;?;;pi+ci;KU+Bar de l'arnaque;1
Trafalgar D. Water Law;H;;N;P;3000;;pi+ca+me+cs;HT+SN;1
Eustass Kid;H;;S;P;3000;i;pi+ca;KD+SN;1
Killer;H;;S;;200;i;pi+ep;KD+SN;1
Basil Hawkins;H;;N;P;320;m;pi+ca;Équipage de Hawkins+CK+SN;1
X Drake;H;;N;Z;222;i;pi+ca+ma;Équipage de Drake+CK+SWORD+SN;1
Scratchmen Apoo;H;q;G;P;350;;pi+ca+mu;Équipage On Air+CK+SN;1
Capone Bege;H;;W;P;350;;pi+ca;Fire Tank+BM+SN;1
Jewelry Bonney;F;;S;P;320;;pi+ca;Équipage de Bonney+Royaume de Sorbet+SN;1
Urouge;H;n;C;?;108;;pi+ca+pr;Moines déchus+SN;1
Bepo;H;m;M;;0.0005;;pi+na;HT+ME;1
Shachi;H;;N;;0;;pi;HT;3
Penguin;H;;N;;0;;pi;HT;3
Heat;H;;S;P;?;i;pi;KD;3
Wire;H;;S;;?;i;pi;KD;3
Keimi;F;s;G;;0;;ci;Criminal;1
Pappug;H;a;G;;0;;ci+af;Criminal;2
Duval;H;;?;;0;;br;Rosy Life Riders;2
Saint Charlos;H;;T;;0;;no;TD;1
Sainte Shalria;F;;T;;0;;no;TD;2
Saint Rosward;H;;T;;0;;no;TD;2
Disco;H;;?;;0;;af;Maison des ventes;3
Borsalino / Kizaru;H;;N;L;0;;ma;MA;1
Sentomaru;H;;?;;0;;ma;MA;1
Pacifista;H;c;?;;0;;ar;MA;2
# Amazon Lily;2008;gs
Boa Hancock;F;;B;P;1659;;pi+ca+ro+cs;KU;1
Boa Sandersonia;F;;B;Z;40;;pi;KU;2
Boa Marigold;F;;B;Z;40;;pi;KU;2
Marguerite;F;;B;;0;;pi;KU;2
Sweet Pea;F;;B;;0;;pi;KU;3
Aphelandra;F;;B;;0;;pi;KU;3
Gloriosa / Mamie Nyon;F;;B;;?;;ro;KU+RC;2
Salomé;F;a;B;;0;;pi;KU;3
Fisher Tiger;H;p;G;;230;m;pi+ca;SO;1
# Impel Down;2008;gs
Minokoala;H;a;?;Z;0;;gd;ID;3
Minorhinocéros;H;a;?;Z;0;;gd;ID;3
Minozebra;H;a;?;Z;0;;gd;ID;3
Magellan;H;;?;P;0;;gd;ID;1
Hannyabal;H;;?;;0;;gd;ID;2
Domino;F;;?;;0;;gd;ID;3
Sadie;F;;?;;0;;gd;ID;2
Saldeath;H;;?;;0;;gd;ID;3
Minotaure;H;a;?;Z;0;;gd;ID;3
Shiryu;H;;?;P;?;;pi+ep+gd;BN+ID;1
Jinbe;H;p;G;;1100;;pi+cs;CP+SO;1
Emporio Ivankov;H;;G;P;?;;re+ro;RV+Kamabakka;1
Inazuma;N;;?;P;?;;re;RV;2
Catarina Devon;F;;?;Z;?;;pi;BN;2
Vasco Shot;H;;?;P;?;;pi;BN;3
Avalo Pizarro;H;;N;P;?;;pi+ro;BN;2
Sanjuan Wolf;H;g;?;?;?;;pi;BN;2
# Marineford;2009;gs
Sakazuki / Akainu;H;;N;L;0;;ma;MA;1
Marco le Phénix;H;;?;Z;1374;;pi+me;BB;1
Joz;H;;?;P;?;;pi;BB;1
Vista;H;;?;;?;;pi+ep;BB;2
Thatch;H;;?;;?;m;pi+cu;BB;2
Izo;H;;M;;510;m;pi+ti+sm;BB+KO;1
Haruta;H;;?;;?;;pi+ep;BB;3
Atmos;H;;?;;?;;pi;BB;3
Namur;H;p;?;;?;;pi;BB;3
Blenheim;H;;?;;?;;pi;BB;3
Curiel;H;;?;;?;;pi;BB;3
Fossa;H;;?;;?;;pi+ep;BB;3
Blamenco;H;;?;P;?;;pi;BB;3
Rakuyo;H;;?;;?;;pi;BB;3
Speed Jil;H;;?;;?;;pi;BB;3
Kingdew;H;;?;;?;;pi;BB;3
Whitey Bay;F;;?;;?;;pi+ca;Alliés de Barbe Blanche;3
Squard;H;;?;;210;;pi+ca;Alliés de Barbe Blanche;2
Doma;H;;?;;?;;pi+ca;Alliés de Barbe Blanche;3
McGuy;H;;?;;?;;pi+ca;Alliés de Barbe Blanche;3
Little Oars Jr.;H;g;M;;550;i;pi+ca;Alliés de Barbe Blanche;2
Portgas D. Rouge;F;;S;;0;m;ci;Baterilla;1
Kong;H;;?;;0;;ma+go;MA+GV;2
Brannew;H;;?;;0;;ma;MA;3
John Giant;H;g;M;;0;;ma;MA;3
Lacroix;H;g;M;;0;;ma;MA;3
Dalmatian;H;;?;Z;0;;ma;MA;3
Stainless;H;;?;;0;;ma+ep;MA;3
# Après la guerre;2010;gs
Sabo;H;;E;L;602;;re+no;RV;1
Outlook III;H;;E;;0;;no;Royaume de Goa;3
Dogra;H;;E;;0;;br;Bandits de Dadan;3
Magra;H;;E;;0;;br;Bandits de Dadan;3
Bluejam;H;;E;;14.3;m;pi+ca;Équipage de Bluejam;3
Porchemy;H;;E;;3.4;m;pi;Équipage de Bluejam;3
Haredas;H;;C;;0;;sc;Weatheria;3
Heracles;H;;S;;0;;ci;Archipel Bowin;3
Belo Betty;F;;?;P;457;;re;RV;2
# Île des Hommes-Poissons;2010;dr
Shirahoshi;F;s;G;;0;;ro;RY;1
Neptune;H;s;G;;0;;ro;RY;1
Otohime;F;s;G;;0;m;ro;RY;1
Fukaboshi;H;s;G;;0;;ro+so;RY;2
Ryuboshi;H;s;G;;0;;ro+so;RY;3
Manboshi;H;s;G;;0;;ro+so;RY;3
Hody Jones;H;p;G;;0;;pi+ca;HP;1
Vander Decken IX;H;p;?;P;0;;pi+ca;Équipage du Hollandais Volant;1
Dosun;H;p;G;;0;;pi;HP;3
Zeo;H;p;G;;0;;pi;HP;3
Daruma;H;p;G;;0;;pi;HP;3
Ikaros Much;H;p;G;;0;;pi;HP;3
Hyouzou;H;s;G;;0;;pi+ep;HP;2
Surume;H;a;N;;0;;ba;CP;2
Madame Shyarly;F;s;G;;0;;vy;Mermaid Café;2
Den;H;s;G;;0;;ct;Île des Hommes-Poissons;3
Aladdin;H;s;G;;?;;pi+me;SO;2
Megalo;H;a;G;;0;;ba;RY;3
Ministre de la Droite;H;s;G;;0;;go;RY;3
Caribou;H;;?;L;210;;pi+ca;Équipage de Caribou+BN;2
Coribou;H;;?;;190;;pi;Équipage de Caribou;3
Charlotte Linlin / Big Mom;F;;M;P;4388;i;pi+ca+em;BM+FC+RC;1
Tamago;H;q;?;P;429;;pi+so;BM;2
Pekoms;H;m;M;Z;330;;pi;BM+ME;2
Joy Boy;H;;?;?;?;m;pi;Ancien Royaume;1
Poséidon;F;s;G;;0;m;ro;RY;3
# Punk Hazard;2012;dr
Caesar Clown;H;;?;L;300;;sc;NEO MADS;1
Monet;F;;?;L;0;m;ag;DD;1
Vergo;H;;N;;0;m;ma+pi;DD+MA;1
Brownbeard;H;x;?;;80;;pi+ca;Punk Hazard;3
Kin'emon;H;;M;P;0;;sm+ep;KO;1
Kanjuro;H;;M;P;0;m;sm;KO+Orochi;1
Kozuki Momonosuke;H;;M;A;0;;ro+sm;KO;1
Smiley;N;x;?;;0;m;ba;Punk Hazard;3
Mocha;F;;?;;0;;ci;Enfants de Punk Hazard;3
Sind;H;;?;;0;;ci;Enfants de Punk Hazard;3
Rock;H;x;?;;0;;ch;Punk Hazard;3
Scotch;H;x;?;;0;;ch;Punk Hazard;3
Dr Vegapunk;H;;G;P;0;m;sc;MADS+GV;1
Buffalo;H;;N;P;?;;pi;DD;2
Baby 5;F;;?;P;?;;pi;DD+FL;1
Kaido;H;x;M;Z;4611.1;i;pi+ca+em;CK+RC;1
# Dressrosa;2013;dr
Gatz;H;;M;;0;;ci;DR;3
Tank Lepanto;H;;M;;0;;so;DR;3
Moocy;F;;M;;0;;ci;DR;3
Esta;F;;M;;0;;ci;DR;3
Acilia;F;;?;;0;;ep;Colisée Corrida;3
Spartan;H;;?;;0;;ep;Colisée Corrida;3
Agyo;H;;?;;0;;ep;Colisée Corrida;3
Kelly Funk;H;;?;P;57;;ch;Funk Brothers;3
Bobby Funk;H;;?;;36;;ch;Funk Brothers;3
Wicka;F;t;M;;0;;so;TT;2
Rampo;H;t;M;;0;;so;TT;3
Bian;F;t;M;;0;;so;TT;3
Kabu;H;t;M;;0;;so;TT;3
Gambia;H;;E;;67;;pi;Barto Club+FL;3
Diez Barrels;H;;N;;?;m;pi+ca+ma;Équipage de Barrels;3
Fujitora / Issho;H;;?;P;0;;ma+ep;MA;1
Rebecca;F;;M;;0;;ro+ep;DR;1
Kyros / Soldat Unijambiste;H;;M;;0;;so+ep;DR;1
Viola / Violet;F;;M;P;0;;ro;DR+DD;1
Riku Doldo III;H;;M;;0;;ro;DR;2
Scarlett;F;;M;;0;m;ro;DR;2
Trebol;H;;N;P;99;;pi;DD;1
Diamante;H;;N;P;99;;pi+ep;DD;1
Pica;H;;N;P;99;;pi;DD;1
Corazon / Donquixote Rossinante;H;;T;P;0;m;ma+pi;DD+MA;1
Sugar;F;;?;P;?;;pi;DD;1
Senor Pink;H;;?;P;58;;pi;DD;1
Gladius;H;;?;P;31;;pi;DD;2
Lao G;H;;?;;61;;pi;DD;3
Machvise;H;;?;P;11;;pi;DD;3
Dellinger;H;p;?;;15;;pi;DD;2
Jora;F;;?;P;39;;pi;DD;2
Homing Donquixote;H;;T;;0;m;no;TD;3
Bartolomeo;H;;E;P;200;;pi+ca;FL;1
Cavendish;H;;?;;330;;pi+ca+ep;FL;1
Sai;H;;W;;210;;pi+ca;FL+Happo Navy;2
Boo (Happo);H;;W;;?;;pi;Happo Navy;3
Don Chinjao;H;;W;;542;;pi;Happo Navy;2
Ideo;H;q;?;;?;;pi;FL;3
Blue Gilly;H;q;?;;?;;pi;FL;3
Abdullah;H;;?;;?;;ch;FL;3
Jeet;H;;?;;?;;ch;FL;3
Leo;H;t;M;P;0;;so+pi;FL+TT;2
Mansherry;F;t;M;P;0;;ro;TT;2
Gancho;H;t;M;;0;;ro;TT;3
Hajrudin;H;g;M;;?;;pi+ca;FL+EL;2
Orlumbus;H;;?;;148;;pi+ca;FL;3
Farul;H;a;?;;0;;ba;FL;3
Suleiman;H;;?;;67;;pi+ep;FL;3
Elizabello II;H;;M;;0;;ro;Royaume de Prodence;3
Dagama;H;;M;;0;;so;Royaume de Prodence;3
Hakuba;H;;?;;?;;pi+ep;FL;3
Koala;F;;?;;?;;re;RV;1
Hack;H;p;?;;?;;re;RV;2
Bastille;H;;?;;0;;ma+ep;MA;3
Maynard;H;;?;;0;;ma;MA;3
Russian;F;;?;;0;m;ci;Aucun;3
Trafalgar Lami;F;;N;;0;m;ci;Flevance;3
Fighting Bull / Uushi;H;a;M;;0;;ba;Dressrosa;3
# Zou;2015;ew
Inuarashi;H;m;M;;0;;ro+ep;ME+KO;1
Nekomamushi;H;m;M;;0;;so;ME+KO;1
Carrot;F;m;M;;0;;so+ro;ME;1
Wanda;F;m;M;;0;;so;ME;2
Pedro;H;m;M;;382;m;so+pi;ME+Équipage de Nox;1
Raizo;H;;M;P;0;;ni;KO;1
Zunesha;N;a;M;;0;;ba;ME;1
Sicilien;H;m;M;;0;;so;ME;3
Tristan;F;m;M;;0;;me;ME;3
Miyagi;H;m;M;;0;;me;ME;3
Roddy;H;m;M;;0;;so;ME;3
Blackback;H;m;M;;0;;so;ME;3
BB;H;m;M;;0;;so;ME;3
Milky;F;m;M;;0;;me;ME;3
Jack la Sécheresse;H;p;?;Z;1000;i;pi;CK;1
Sheepshead;H;;?;A;?;;pi;CK;3
Ginrummy;F;;?;A;?;;pi;CK;3
Kozuki Oden;H;;M;;0;m;ro+sm+pi;KO+BB+RD;1
# Whole Cake Island;2016;ew
Charlotte Pudding;F;x;M;P;0;;pi+cu;FC;1
Charlotte Katakuri;H;;M;P;1057;;pi;BM+FC;1
Charlotte Cracker;H;;M;P;860;;pi+ep;BM+FC;1
Charlotte Smoothie;F;q;M;P;932;;pi+ep;BM+FC;1
Charlotte Perospero;H;;M;P;700;;pi;BM+FC;1
Charlotte Brûlée;F;;M;P;?;;pi;BM+FC;1
Charlotte Oven;H;;M;P;300;;pi;BM+FC;2
Charlotte Daifuku;H;;M;P;300;;pi;BM+FC;2
Charlotte Compote;F;;M;;?;;pi;BM+FC;3
Charlotte Mont-d'Or;H;;M;P;120;;pi;BM+FC;2
Charlotte Opera;H;;M;P;?;;pi;BM+FC;3
Charlotte Counter;H;;M;;?;;pi;BM+FC;3
Charlotte Cadenza;H;;M;;?;;pi;BM+FC;3
Charlotte Cabaletta;H;;M;;?;;pi;BM+FC;3
Charlotte Gala;H;;M;;?;;pi;BM+FC;3
Charlotte Amande;F;;M;;?;;pi+ep;BM+FC;3
Charlotte Custard;F;;M;;?;;pi;BM+FC;3
Charlotte Angel;F;;M;;?;;pi;BM+FC;3
Charlotte Praline;F;s;M;;?;;pi;FC+SO;2
Charlotte Chiffon;F;;M;;?;;pi;FC+Fire Tank;2
Charlotte Flampe;F;;M;;?;;pi;BM+FC;2
Charlotte Galette;F;;M;P;?;;pi;BM+FC;3
Charlotte Poire;F;;M;;?;;pi;BM+FC;3
Charlotte Snack;H;;M;;600;;pi;BM+FC;2
Charlotte Raisin;H;;M;;?;;pi;BM+FC;3
Charlotte Moscato;H;;M;;?;i;pi;BM+FC;3
Charlotte Mascarpone;H;;M;;?;;pi;BM+FC;3
Charlotte Joscarpone;H;;M;;?;;pi;BM+FC;3
Charlotte Bavarois;H;;M;;?;;pi;BM+FC;3
Charlotte Basskarte;H;;M;;?;;pi;BM+FC;3
Charlotte Dosmarche;H;;M;;?;;pi;BM+FC;3
Charlotte Dacquoise;H;;M;;?;;pi;BM+FC;3
Charlotte Nusstorte;H;;M;;?;;pi;BM+FC;3
Charlotte Zuccotto;H;;M;;?;;pi;BM+FC;3
Charlotte Tablet;H;;M;;?;;pi;BM+FC;3
Charlotte Saint-Marc;H;;M;;?;;pi;BM+FC;3
Charlotte Nougat;H;;M;;?;;pi;BM+FC;3
Charlotte Joconde;F;;M;;?;;pi;BM+FC;3
Charlotte Marnier;F;;M;;?;;pi;BM+FC;3
Charlotte Effilée;F;;M;;?;;pi;BM+FC;3
Charlotte Broyé;F;;M;;?;;pi;BM+FC;3
Charlotte Prim;F;;M;;?;;pi;BM+FC;3
Charlotte Myukuru;F;;M;;?;;pi;BM+FC;3
Charlotte Maple;F;;M;;?;;pi;BM+FC;3
Charlotte Cinnamon;F;;M;;?;;pi;BM+FC;3
Charlotte Citron;F;;M;;?;;pi;BM+FC;3
Charlotte Melise;F;;M;;?;;pi;BM+FC;3
Charlotte Normande;F;;M;;?;;pi;BM+FC;3
Charlotte Anana;F;;M;;?;;pi;BM+FC;3
Charlotte Dolce;H;;M;;?;;pi;BM+FC;3
Charlotte Dragée;H;;M;;?;;pi;BM+FC;3
Charlotte De-Chat;H;;M;;?;;pi;BM+FC;3
Pound;H;;?;;0;i;ci;FC;3
Capone Pez;H;;M;;0;;ci;Fire Tank+FC;3
Vito;H;;W;;95;;pi+ti;Fire Tank;3
Gotti;H;;W;;90;;pi;Fire Tank;3
Vinsmoke Judge;H;;N;;0;;ro+sc;FV+MADS;1
Vinsmoke Reiju;F;;N;;0;;ro;FV;1
Vinsmoke Ichiji;H;;N;;0;;ro;FV;1
Vinsmoke Niji;H;;N;;0;;ro;FV;1
Vinsmoke Yonji;H;;N;;0;;ro;FV;1
Vinsmoke Sora;F;;N;;0;m;ro;FV;2
Cosette;F;;N;;0;;cu;Germa 66;3
Streusen;H;;?;P;?;;pi+cu;BM;2
Bobbin;H;;?;;105.5;;pi;BM;3
Zeus;H;o;M;;0;;ba;BM+CP;1
Prometheus;H;o;M;;0;i;ba;BM;2
Napoleon;H;o;M;;0;i;ba;BM;2
Hera;F;o;M;;0;i;ba;BM;3
Pandore;F;o;M;;0;m;ba;BM;3
King Baum;H;o;M;;0;;ba;BM;3
Randolph;H;a;M;;0;;so;BM;3
Mère Caramel;F;;?;P;0;m;pr+af;Maison des agneaux;2
Jorul;H;g;M;;?;m;so;EL;3
Jarul;H;g;M;;?;;so;EL;2
Loki;H;g;M;Z;2600;;ro;EL;1
Morgans;H;;?;Z;0;;jo;Journal de l'économie mondiale;1
Stussy;F;x;?;?;0;;ag;C0+MADS;1
Du Feld;H;;?;;0;i;af;Empereurs de la pègre;3
Giberson;H;;?;;0;i;af;Empereurs de la pègre;3
Drug Piekro;H;;?;;0;m;af;Empereurs de la pègre;3
Umit;H;;?;;0;i;af;Empereurs de la pègre;3
Wadatsumi;H;p;G;;0;;pi;SO;3
Edward Weeble;H;;?;;480;;pi+cs;Famille de Weeble;2
Miss Bakkin / Buckingham Stussy;F;;?;;?;;pi+sc;Famille de Weeble+RC+MADS;2
# Rêverie;2018;ew
Jiron;H;;?;;?;;re;RV;3
Bunny Joe;F;;?;;?;;re;RV;3
Ahiru;F;;?;;?;;re;RV;3
Gambo;H;;?;;?;;re;RV;3
Im;N;;T;?;0;;ro+go;GV;1
Saturn;H;x;T;Z;0;m;go+sc;GE;1
Mars;H;x;T;Z;0;;go;GE;2
Warcury;H;x;T;Z;0;;go;GE;2
Nusjuro;H;x;T;Z;0;;go+ep;GE;2
Ju Peter;H;x;T;Z;0;;go;GE;2
Karasu;H;;N;L;400;;re;RV;2
Morley;H;g;?;P;293;;re;RV;2
Lindbergh;H;m;M;;316;;re+sc;RV;2
Ryokugyu / Aramaki;H;;?;L;0;;ma;MA;1
Saint Mjosgard;H;;T;;0;m;no;TD;2
Komane;F;;?;;0;m;ro;Royaume de Lulusia;3
Seki;H;;?;;0;m;ro;Royaume de Lulusia;3
Stelly;H;;E;;0;m;ro+no;Royaume de Goa;2
Sarie Nantokanette;F;;E;;0;;ro;Royaume de Goa;3
Rocks D. Xebec;H;;?;;?;m;pi+ca;RC;1
# Pays de Wano;2018;ew
Shimotsuki Kozaburo;H;;M;;0;m;ep+ci;Village de Shimotsuki;3
Zanki;H;g;?;Z;0;i;ar;CK;3
Goki;H;g;?;Z;0;i;ar;CK;3
Rokki;H;g;?;Z;0;i;ar;CK;3
Nangi;H;g;?;Z;0;i;ar;CK;3
Jaki;H;g;?;Z;0;i;ar;CK;3
Juki;H;g;?;Z;0;i;ar;CK;3
Fuga;H;g;?;Z;0;i;ar;CK;3
Nigou;H;g;?;Z;0;i;ar;CK;3
Bingo;H;;M;;0;;so;Orochi;3
Caimanlady;F;;?;A;?;;pi;CK;3
King / Alber;H;l;T;Z;1390;i;pi+ep;CK;1
Queen;H;c;?;Z;1320;i;pi+sc;CK+MADS;1
Yamato;F;x;?;Z;0;;ro+sm;CK+KO;1
Kozuki Hiyori / Komurasaki;F;;M;;0;;ro+mu;KO;1
Kurozumi Orochi;H;;M;Z;0;m;ro;Orochi;1
Kozuki Toki;F;;?;P;0;m;ro;KO;1
Kozuki Sukiyaki / Tenguyama Hitetsu;H;;M;;0;;ro+ci;KO;2
O-Kiku / Kikunojo;F;;M;;0;;sm+ep;KO;1
Denjiro / Kyoshiro;H;;M;;0;;sm+ep;KO+Orochi;1
Ashura Doji / Shutenmaru;H;;M;;0;m;sm+br;KO;1
Kawamatsu;H;p;M;;0;;sm+ep;KO;1
Shinobu;F;;M;P;0;;ni;KO;2
O-Tama;F;;M;P;0;;ci+ni;Pays de Wano;1
O-Tsuru;F;;M;;0;;ci;Pays de Wano;3
Komachiyo;H;a;M;;0;;ba;Pays de Wano;3
Hihimaru;H;a;M;;0;;ba;Pays de Wano;3
Onimaru / Gyukimaru;H;a;M;Z;0;;so;Pays de Wano;3
Hyogoro;H;;M;;0;;sm+ep;Yakuzas de Wano;2
Omasa;H;;M;;0;;sm;Yakuzas de Wano;3
Tsunagoro;H;;M;;0;;sm;Yakuzas de Wano;3
Yatappe;H;;M;;0;;sm;Yakuzas de Wano;3
O-Cho;F;;M;;0;;sm;Yakuzas de Wano;3
Shimotsuki Yasuie / Tonoyasu;H;;M;;0;m;sm+ro;Pays de Wano;2
Shimotsuki Ushimaru;H;;M;;0;m;sm+ro;Pays de Wano;3
O-Toko;F;;M;A;0;;ci;Pays de Wano;2
Kurozumi Higurashi;F;;M;P;?;m;ro;Famille Kurozumi+RC;2
Kurozumi Semimaru;H;;M;P;?;m;ro;Famille Kurozumi;3
Fukurokuju;H;;M;;0;m;ni;Orochi;2
Daikoku;H;;M;;0;;ni;Orochi;3
Fujin;H;;M;;0;;ni;Orochi;3
Raijin;H;;M;;0;;ni;Orochi;3
Hotei;H;;M;;0;;sm;Orochi;3
Page One;H;;?;Z;290;;pi;CK;2
Ulti;F;;?;Z;400;;pi;CK;1
Black Maria;F;;?;Z;480;;pi;CK;1
Sasaki;H;;?;Z;472;;pi;CK;2
Who's Who;H;;?;Z;546;;pi;CK+C9;2
Speed;F;;?;A;?;;pi;CK;2
Holdem;H;;?;A;?;;pi;CK;2
Babanuki;H;;?;A;?;;pi+gd;CK;3
Daifugo;H;;?;A;?;;pi+gd;CK;3
Solitaire;F;;?;A;?;;pi;CK;3
Dobon;H;;?;A;?;;pi+gd;CK;3
Bao Huang;F;;?;A;?;;pi;CK;3
Gazelleman;H;;?;A;?;;pi;CK;3
Mouseman;H;;?;A;?;;pi;CK;3
Briscola;H;;?;A;?;;pi;CK;3
Hamlet;H;;?;A;?;;pi;CK;3
Fourtricks;H;;?;A;?;;pi;CK;3
Poker;H;;?;A;?;;pi;CK;3
Mizerka;F;;?;A;?;;pi;CK;3
Urashima;H;;M;;0;;sm;Orochi;3
Inbi;H;x;?;Z;0;i;ar;CK;3
Hacha;H;g;?;Z;0;i;ar;CK;3
Scopper Gaban;H;;?;;?;;pi+ep;RD+EL;1
Guernica;H;;?;;0;;ag;C0;2
Maha;H;;?;;0;m;ag;C0;3
Joseph;H;;?;;0;i;ag;C0;3
Hongo;H;;?;;?;;pi+me;RO;3
Limejuice;H;;?;;?;;pi;RO;3
Bonk Punch;H;;?;;?;;pi+mu;RO;3
Monster;H;a;?;;?;;pi+mu;RO;3
Building Snake;H;;?;;?;;pi+na;RO;3
Howling Gab;H;;?;;?;;pi;RO;3
Rockstar;H;;?;;94;;pi;RO;3
Prince Grus;H;;?;P;0;;ma;MA+SWORD;2
Hibari;F;;?;;0;;ma+ti;MA+SWORD;3
Kujaku;F;;?;P;0;;ma;MA+SWORD;3
Tokikake;H;;?;;0;;ma;MA;3
Gion / Momousagi;F;;?;;0;;ma+ep;MA;2
# Egghead;2022;fi
S-Hawk;H;l;?;P;0;;ar;Seraphim;2
S-Snake;F;l;?;P;0;;ar;Seraphim;2
S-Shark;H;l;?;P;0;;ar;Seraphim;2
S-Bear;H;l;?;P;0;;ar;Seraphim;2
Shaka / Vegapunk 01;H;c;G;;0;m;sc;Satellites de Vegapunk;2
Lilith / Vegapunk 02;F;c;G;;0;;sc;Satellites de Vegapunk;1
Edison / Vegapunk 03;H;c;G;;0;m;sc;Satellites de Vegapunk;3
Pythagoras / Vegapunk 04;H;c;G;;0;m;sc;Satellites de Vegapunk;3
Atlas / Vegapunk 05;F;c;G;;0;m;sc;Satellites de Vegapunk;2
York / Vegapunk 06;F;c;G;;0;;sc;Satellites de Vegapunk;1
Vegaforce-01;H;o;G;;0;m;ba;Egghead;3
Emet;H;o;?;;0;m;ba;Ancien Royaume;1
Ginny;F;;S;;?;m;re;RV+Royaume de Sorbet;1
Clapp;H;x;S;;0;m;ci;Royaume de Sorbet;3
Conney;F;;S;;0;;ro;Royaume de Sorbet;3
Bekori;H;;S;;0;m;ro;Royaume de Sorbet;3
Alpha;F;;?;;0;;ag;Cipher Pol 8;3
Doll;F;;?;P;0;;ma;MA;2
Bluegrass;F;;?;P;0;;ma;MA;3
Pomsky;H;;?;Z;0;;ma;MA;3
Kujira;H;;?;;0;;ma;MA+SWORD;3
Santa Marmaduke;H;;?;P;0;;ma;MA;3
Tosa;H;;?;Z;0;;ma;MA;3
Hound;H;;?;Z;0;;ma;MA;3
Urban;H;;?;Z;0;;ma;MA;3
Vergeld;H;g;M;;?;;pi;Nouveaux pirates géants;3
Stansen;H;g;M;;?;;pi+ct;Nouveaux pirates géants;3
Road;H;g;M;;?;;pi;Nouveaux pirates géants;2
Goldberg;H;g;M;;?;;pi;Nouveaux pirates géants;3
Gerd;F;g;M;;?;;pi+me;Nouveaux pirates géants;2
Raideen;H;g;M;;?;;pi;Nouveaux pirates géants;3
# Elbaf;2024;fi
Gill Bastar;H;;?;;?;m;pi+ca;RC;3
Ganzui;H;;?;;?;m;pi;RC;3
Harald;H;g;M;;?;m;ro;EL;1
Ida;F;g;S;;0;m;ci;EL;2
Estrid;F;g;M;;0;m;ro;EL;3
Ripley;F;g;M;;0;;ci;EL;3
Colon;H;;M;;0;;ci;EL;2
Angerrud / Mosa;F;g;M;;0;;ci;EL;3
Hildr;F;g;M;;0;;ci;EL;3
Muginn;H;a;M;;0;;ba;EL;3
Figarland Shamrock;H;;T;?;0;;ep+no;CH+TD;1
Figarland Garling;H;;T;;0;;ep+no+go;CH+TD+GE;1
Shepherd Sommers;H;;T;P;0;;no+ep;CH+TD;2
Rimoshifu Killingham;H;;T;Z;0;;no;CH+TD;2
Manmayer Gunko / Shuri;F;;T;P;0;;no;CH+TD;1
Satchels Maffey;F;;T;;0;;no;CH+TD;3
Davy D. Jones;H;;?;;?;m;pi+ca;Aucun;2
# Strong World;2009;film
Shiki le Lion d'or;H;;?;P;?;;pi+ca;Équipage du Lion d'or+RC;1
Dr Indigo;H;;?;;?;;sc+pi;Équipage du Lion d'or;2
Scarlet le gorille;H;a;?;;0;;pi;Équipage du Lion d'or;3
Billy;H;a;G;;0;;ba;Merveille;3
Shao;F;;G;;0;;ci;Merveille;3
Xiao;F;;G;;0;;ci;Merveille;3
# Z;2012;film
Zephyr / Z;H;;?;;0;m;ma+ca;Neo Marine+MA;1
Ain;F;;?;P;0;;ma+ep;Neo Marine+MA;1
Binz;H;;?;P;0;;ma;Neo Marine+MA;2
Gari;H;;G;;0;;ci;Île Dock;3
Mobston;H;;G;;0;;ct;Île Dock;3
# Gold;2016;film
Gild Tesoro;H;;?;P;0;;af+mu;Gran Tesoro;1
Carina;F;;?;;0;;vo;Gran Tesoro;1
Baccarat;F;;?;P;0;;af;Gran Tesoro;2
Dice;H;;?;;0;;af;Gran Tesoro;3
Tanaka;H;;?;P;0;;gd;Gran Tesoro;3
Raise Max;H;;?;;0;;re+af;RV;3
Rikka;H;;?;;0;;ci;Gran Tesoro;3
Stella;F;;?;;0;m;ci;Aucun;3
# Stampede;2019;film
Douglas Bullet;H;;G;P;?;;pi;RD;1
Buena Festa;H;;?;;0;;af+pi;Pirates Fest;2
Donald Moderate;H;;?;;0;;jo;Pirates Fest;3
# Red;2022;film
Uta;F;;?;P;0;i;mu;RO+Elegia;1
Gordon;H;;G;;0;;ro+mu;Elegia;1
Sunny-kun;H;o;G;;0;;ba;CP;3
Romy;F;;G;;0;;ci;Fans d'Uta;3
Tot Musica;N;x;G;;0;i;ba;Elegia;2
# Anciens films et anime;2000;film
El Drago;H;;?;P;?;;pi+ca;Équipage d'El Drago;3
Woonan;H;;E;;60;m;pi+ca;Équipage de Woonan;3
Tobio;H;;E;;0;;ci;Aucun;3
Ganzo;H;;E;;0;;ci+cu;Aucun;3
Bear King;H;;?;P;11.6;;pi+ca;Équipage de Trump;3
Honey Queen;F;;?;L;7.8;;pi;Équipage de Trump;3
Boo Jack;H;;?;;?;;pi;Équipage de Trump;3
Pin Joker;H;;?;;?;;pi+ep;Équipage de Trump;3
Borodo;H;;E;;0;;vo;Île mécanique;3
Akisu;H;;E;;0;;vo;Île mécanique;3
Comte Butler;H;;?;Z;?;;ch;Île des animaux;3
Mobambi;H;;G;;0;;ci;Île des animaux;3
Gasparde;H;;?;L;95;;pi+ca;Équipage de Gasparde;2
Shuraiya Bascùd;H;;?;;0;;ch;Aucun;2
Adelle Bascùd / Anaguma;F;;?;;0;;ci;Aucun;3
Needles;H;;?;;?;;pi;Équipage de Gasparde;3
Saga;H;;E;;0;;ep;Dojo de Shimotsuki;3
Maya;F;;?;;0;;pr;Île d'Asuka;3
Baron Omatsuri;H;;?;;?;;pi+ca;Île d'Omatsuri;2
Lily Carnation;F;x;?;;0;;ba;Île d'Omatsuri;3
Ratchet;H;;?;;0;;ro+sc;Royaume mécanique;3
Musshuru;H;;?;P;0;;sc;Aucun;3
Apis;F;;E;P;0;;ci;Île Warship;2
Ryuji;H;a;E;;0;m;ba;Île Warship;3
Commandant Nelson;H;;E;;0;;ma;MA;3
Erik le Tourbillon;H;;E;P;0;;ch;Aucun;3
Zenny;H;;G;;0;;af;Île aux chèvres;3
Henzo;H;;G;;0;;sc;Île de Ruluka;3
Whetton;H;;G;;0;;ro;Île de Ruluka;3
Jonathan;H;;G;;0;;ma;MA;2
Drake (Navarone);H;;G;;0;;ma;MA;3
Don Accino;H;;?;P;0;;ch+ca;Famille Accino;2
Lil;F;;?;;0;;ch;Famille Accino;3
Phoenix;H;;?;;0;;ch;Aucun;3
Byrnndi World;H;;?;P;500;;pi+ca;Équipage de World;2
Byojack;H;;?;;?;;pi;Équipage de World;3
Sebastian;H;;?;;?;;pi+sc;Équipage de World;3
Nightin;F;;?;;?;;pi+me;Équipage de World;3
Gairam;H;g;?;;?;;pi;Équipage de World;3
Patrick Redfield;H;;?;Z;?;;pi;Aucun;3
Breed;H;;?;P;?;;pi+ca;Équipage de Breed;3
Panz Fry;H;g;M;;0;;cu;Aucun;3
Komei;H;;?;P;0;;ma;MA;3
Cidre;H;;?;;?;;ch+ca;Guilde de Cidre;3
`;
