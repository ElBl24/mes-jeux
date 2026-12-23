/* Une saga :       # Titre;année;catégorie      (db, z, gt, super, daima, film = films et téléfilms, manga = suite du manga Super, heroes = Heroes et jeux ; année = première sortie au Japon)
   Un personnage :  Nom;genre;type;espèce;origine;transformation;rôles;groupes;notoriété     (rôles et groupes multiples : +)
   Rangé sous sa première apparition. genre : H, F, N autre    type : h héros, v méchant, a allié, n ambigu
   transformation : o s'il change de forme ou fusionne, n sinon
   rôles : gu guerrier, ma maître, sc scientifique, di divinité, ro souverain, so soldat, mg magie, fa famille, vo bandit, as assassin, me média, ci civil
   notoriété : 1 célèbre, 2 connu, 3 pointu */
const BASE = `
# DB : Pilaf;1986;db
Son Goku / Sangoku;H;h;Saiyan;Planète Vegeta;o;gu;Famille Son+Guerriers Z+École de la Tortue;1
Bulma;F;h;Humain;Terre;n;sc;Famille Brief+Capsule Corp;1
Oolong;H;a;Animal;Terre;o;ci;Entourage de Goku;1
Yamcha;H;h;Humain;Terre;n;gu+vo;Guerriers Z+École de la Tortue;1
Plume / Puar;N;a;Animal;Terre;o;ci;Entourage de Goku;1
Tortue Géniale / Kamé Sennin / Muten Roshi;H;a;Humain;Terre;o;ma+gu;École de la Tortue;1
Umigamé / La Tortue;H;a;Animal;Terre;n;ci;École de la Tortue;1
Chichi;F;a;Humain;Terre;n;gu+fa;Famille Son;1
Gyumao;H;a;Humain;Terre;n;ro+fa;Famille Son+École de la Tortue;1
Pilaf;H;n;Démon;Terre;n;ro;Bande de Pilaf;1
Shu;H;n;Animal;Terre;n;so;Bande de Pilaf;1
Mai;F;n;Humain;Terre;n;so;Bande de Pilaf;1
Shenron;H;a;Dragon;Terre;n;mg+di;Dragons sacrés;1
Grand-père Gohan;H;a;Humain;Terre;n;ma+fa;Famille Son+École de la Tortue;1
Le chef des lapins;H;v;Animal;Terre;n;vo+mg;Aucun;3
Pochawompa;F;a;Humain;Terre;n;fa;Village d'Aru;3
Sherman Priest;H;a;Humain;Terre;n;ci;Village d'Aru;3
# DB : 21e tournoi;1986;db
Krilin;H;h;Humain;Terre;n;gu;Guerriers Z+École de la Tortue;1
Lunch;F;a;Humain;Terre;o;vo+ci;Entourage de Goku;1
Nam;H;a;Humain;Terre;n;gu;Aucun;3
Giran;H;n;Animal;Terre;n;gu;Aucun;3
Bactérie;H;n;Humain;Terre;n;gu;Aucun;3
Ranfan;F;n;Humain;Terre;n;gu;Aucun;3
Le présentateur du tournoi;H;a;Humain;Terre;n;me;Aucun;3
# DB : Ruban Rouge;1986;db
Commandant Red;H;v;Humain;Terre;n;so+ro;Ruban Rouge;1
Adjudant Black;H;v;Humain;Terre;n;so;Ruban Rouge;3
Général Blue;H;v;Humain;Terre;n;so+gu;Ruban Rouge;1
Général White;H;v;Humain;Terre;n;so;Ruban Rouge;3
Colonel Silver;H;v;Humain;Terre;n;so;Ruban Rouge;3
Colonel Violet;F;v;Humain;Terre;n;so+vo;Ruban Rouge;3
Sergent Metallic;H;v;Cyborg;Terre;n;so;Ruban Rouge;3
Ninja Murasaki;H;v;Humain;Terre;n;so+as;Ruban Rouge;3
C-8 / Octave;H;a;Cyborg;Terre;n;gu;Ruban Rouge;1
Suno;F;a;Humain;Terre;n;ci;Village de Jingle;3
Aralé Norimaki;F;a;Cyborg;Terre;n;ci;Village Pingouin;2
Tao Pai Pai;H;v;Humain;Terre;n;as+gu;École de la Grue;1
Bora;H;a;Humain;Terre;n;gu+fa;Gardiens de la tour Karin;3
Upa;H;a;Humain;Terre;n;fa;Gardiens de la tour Karin;1
Maître Karin;H;a;Animal;Terre;n;ma+di;Gardiens de la tour Karin;1
Dr Brief;H;a;Humain;Terre;n;sc+fa;Famille Brief+Capsule Corp;1
Mme Brief;F;a;Humain;Terre;n;fa;Famille Brief;3
Capitaine Yellow;H;v;Animal;Terre;n;so;Ruban Rouge;3
Capitaine Dark;H;v;Humain;Terre;n;so;Ruban Rouge;3
Buyon;N;v;Alien;Terre;n;gu;Ruban Rouge;3
Hasky;F;v;Humain;Terre;n;vo;Ruban Rouge;3
Senbei Norimaki;H;a;Humain;Terre;o;sc;Village Pingouin;3
Gatchan;N;a;Ange;Terre;n;ci;Village Pingouin;3
Midori Yamabuki;F;a;Humain;Terre;n;ci;Village Pingouin;3
Taro Soramame;H;a;Humain;Terre;n;ci;Village Pingouin;3
# DB : Baba la voyante;1987;db
Baba la voyante;F;a;Humain;Terre;n;mg;Aucun;1
Dracula Man;H;n;Démon;Terre;o;gu;Combattants de Baba;3
L'homme invisible;H;n;Humain;Terre;n;gu;Combattants de Baba;3
La momie;H;n;Démon;Terre;n;gu;Combattants de Baba;3
Akkuman;H;n;Démon;Monde des démons;n;gu;Combattants de Baba;3
# DB : 22e tournoi;1987;db
Ten Shin Han;H;h;Humain;Terre;n;gu;Guerriers Z+École de la Grue;1
Chaozu;H;h;Humain;Terre;n;gu+mg;Guerriers Z+École de la Grue;1
Tsuru Sennin / Maître des Grues;H;v;Humain;Terre;n;ma+gu;École de la Grue;1
Pamput;H;n;Humain;Terre;n;gu;Aucun;3
L'homme-loup;H;n;Animal;Terre;o;gu;Aucun;3
Roi Chappa;H;n;Humain;Terre;n;gu;Aucun;3
InoShikaCho;N;n;Animal;Terre;n;vo;Aucun;3
# DB : Piccolo Daimao;1988;db
Piccolo Daimao;H;v;Namek;Terre;o;ro+gu;Clan de Piccolo;1
Tambourine;H;v;Démon;Terre;n;gu+as;Clan de Piccolo;1
Cymbal;H;v;Démon;Terre;n;gu;Clan de Piccolo;3
Drum;H;v;Démon;Terre;n;gu;Clan de Piccolo;3
Piano;H;v;Démon;Terre;n;ci;Clan de Piccolo;3
Yajirobé;H;a;Humain;Terre;n;gu;Entourage de Goku;1
Maître Mutaito;H;a;Humain;Terre;n;ma;École de Mutaito;3
Le roi de la Terre;H;a;Animal;Terre;n;ro;Aucun;3
Le Tout-Puissant / Kami;H;a;Namek;Namek;n;di+ma;Palais de Dieu;1
Mr. Popo;H;a;Divinité;Terre;n;di+ma;Palais de Dieu;1
# DB : 23e tournoi;1988;db
Piccolo / Petit Cœur;H;h;Namek;Terre;o;gu+ma;Guerriers Z+Clan de Piccolo;1
Annin;F;a;Divinité;Au-delà;n;di;Aucun;3
# DBZ : Saiyans;1989;z
Son Gohan / Sangohan;H;h;Hybride Saiyan;Terre;o;gu+fa;Famille Son+Guerriers Z;1
Raditz;H;v;Saiyan;Planète Vegeta;o;gu+so;Famille Son+Armée de Freezer;1
Nappa;H;v;Saiyan;Planète Vegeta;o;gu+so;Armée de Freezer;1
Vegeta;H;n;Saiyan;Planète Vegeta;o;gu+ro;Guerriers Z+Famille Brief+Armée de Freezer;1
Kaïo du Nord / Maître Kaïo;H;a;Divinité;Au-delà;n;di+ma;Kaïos;1
Bubbles;H;a;Animal;Au-delà;n;ci;Kaïos;1
Gregory;N;a;Animal;Au-delà;n;ci;Kaïos;3
Le roi Enma;H;a;Démon;Au-delà;n;di;Aucun;2
Saibaman;N;v;Alien;Inconnue;n;so;Armée de Freezer;1
Princesse Serpent;F;n;Démon;Au-delà;o;ro;Aucun;3
Le fermier au fusil;H;a;Humain;Terre;n;ci;Aucun;2
Pigero;H;a;Humain;Terre;n;vo;Aucun;3
Goz;H;a;Démon;Au-delà;n;ci;Gardiens des Enfers;3
Mez;H;a;Démon;Au-delà;n;ci;Gardiens des Enfers;3
Roi Moai;H;v;Alien;Planète Arlia;n;ro;Arliens;3
Atla;H;a;Alien;Planète Arlia;n;gu;Arliens;3
Yetti;H;v;Alien;Planète Arlia;n;so;Arliens;3
# DBZ : Namek;1990;z
Freezer;H;v;Race de Freezer;Inconnue;o;ro+gu;Armée de Freezer+Famille de Freezer;1
Cui;H;v;Alien;Inconnue;n;so+gu;Armée de Freezer;2
Dodoria;H;v;Alien;Inconnue;n;so+gu;Armée de Freezer;1
Zarbon;H;v;Alien;Inconnue;o;so+gu;Armée de Freezer;1
Appule;H;v;Alien;Inconnue;n;so;Armée de Freezer;3
Dendé;H;a;Namek;Namek;n;di+mg;Namekiens+Palais de Dieu;1
Cargo;H;a;Namek;Namek;n;fa;Namekiens;3
Moori;H;a;Namek;Namek;n;ro;Namekiens;3
Grand Chef des Nameks / Guru;H;a;Namek;Namek;n;ro+mg;Namekiens;1
Nail;H;a;Namek;Namek;n;gu;Namekiens;1
Porunga;H;a;Dragon;Namek;n;mg+di;Dragons sacrés;1
Raiti;H;n;Alien;Inconnue;o;ci;Faux Nameks;3
Zaacro;H;n;Alien;Inconnue;o;ci;Faux Nameks;3
Tsuno;H;a;Namek;Namek;n;ro;Namekiens;3
Raspberry;H;v;Alien;Inconnue;n;so;Armée de Freezer;3
Blueberry;H;v;Alien;Inconnue;n;so;Armée de Freezer;3
Orlen;H;v;Alien;Inconnue;n;so;Armée de Freezer;3
Navel;H;v;Alien;Inconnue;n;so;Armée de Freezer;3
Banan;H;v;Alien;Inconnue;n;so;Armée de Freezer;3
# DBZ : Garlic Junior;1991;z
Maron (ex de Krilin);F;a;Humain;Terre;n;ci;Entourage de Goku;2
Spice;H;v;Démon;Monde des démons;n;gu;Quatre Rois de Garlic;3
Vinegar;H;v;Démon;Monde des démons;n;gu;Quatre Rois de Garlic;3
Mustard;H;v;Démon;Monde des démons;n;gu;Quatre Rois de Garlic;3
Salt;H;v;Démon;Monde des démons;n;gu;Quatre Rois de Garlic;3
# DBZ : Commando Ginyu;1990;z
Commandant Ginyu;H;v;Alien;Inconnue;n;so+gu;Commando Ginyu+Armée de Freezer;1
Reecoom;H;v;Alien;Inconnue;n;so+gu;Commando Ginyu+Armée de Freezer;1
Barta;H;v;Alien;Inconnue;n;so+gu;Commando Ginyu+Armée de Freezer;1
Jeece;H;v;Alien;Inconnue;n;so+gu;Commando Ginyu+Armée de Freezer;1
Guldo;H;v;Alien;Inconnue;n;so+gu+mg;Commando Ginyu+Armée de Freezer;1
Roi Vegeta;H;n;Saiyan;Planète Vegeta;o;ro+gu;Famille royale saiyanne;1
# DBZ : Trunks du futur;1991;z
Roi Cold;H;v;Race de Freezer;Inconnue;n;ro+gu;Armée de Freezer+Famille de Freezer;1
Trunks du futur / Mirai Trunks;H;h;Hybride Saiyan;Futur alternatif;o;gu;Guerriers Z+Famille Brief;1
# DBZ : Cyborgs;1992;z
C-19;H;v;Cyborg;Terre;n;gu;Cyborgs du Dr Gero;1
C-20 / Dr Gero;H;v;Cyborg;Terre;n;sc;Cyborgs du Dr Gero+Ruban Rouge;1
C-17;H;n;Cyborg;Terre;n;gu;Cyborgs du Dr Gero+Équipe de l'univers 7;1
C-18;F;n;Cyborg;Terre;n;gu;Cyborgs du Dr Gero+Famille de Krilin+Équipe de l'univers 7;1
C-16;H;a;Cyborg;Terre;n;gu;Cyborgs du Dr Gero;1
Trunks;H;h;Hybride Saiyan;Terre;o;gu+fa;Guerriers Z+Famille Brief;1
# DBZ : Cell;1992;z
Cell;H;v;Bio-cyborg;Futur alternatif;o;gu;Cyborgs du Dr Gero;1
Mr. Satan / Hercule;H;a;Humain;Terre;n;gu+me;Famille de Satan;1
Caroni;H;n;Humain;Terre;n;gu;Élèves de Satan;3
Pirozhki;H;n;Humain;Terre;n;gu;Élèves de Satan;3
Cell Junior;N;v;Bio-cyborg;Terre;n;gu;Cyborgs du Dr Gero;1
Miss Piiza;F;a;Humain;Terre;n;me;Élèves de Satan;3
Jimmy Firecracker;H;a;Humain;Terre;n;me;Aucun;3
Lime;F;a;Humain;Terre;n;ci;Aucun;3
# DBZ : Tournoi de l'au-delà;1993;z
Paikuhan;H;a;Alien;Au-delà;n;gu;Combattants de l'au-delà;2
Grand Kaïo;H;a;Divinité;Au-delà;n;di+ma;Kaïos;3
Kaïo de l'Ouest;H;n;Divinité;Au-delà;n;di;Kaïos;3
Olibu;H;a;Humain;Terre;n;gu;Combattants de l'au-delà;3
Kaïo de l'Est;F;a;Divinité;Au-delà;n;di;Kaïos;3
Kaïo du Sud;H;n;Divinité;Au-delà;n;di;Kaïos;3
Caterpy;H;a;Animal;Au-delà;o;gu;Combattants de l'au-delà;3
Tapkar;H;a;Alien;Au-delà;n;gu;Combattants de l'au-delà;3
Arqua;H;a;Alien;Au-delà;n;gu;Combattants de l'au-delà;3
Maraikoh;H;a;Alien;Au-delà;n;gu;Combattants de l'au-delà;3
Torbie;H;a;Alien;Au-delà;n;gu;Combattants de l'au-delà;3
Froug;H;a;Alien;Au-delà;n;gu;Combattants de l'au-delà;3
# DBZ : Buu;1993;z
Son Goten / Sangoten;H;h;Hybride Saiyan;Terre;o;gu+fa;Famille Son+Guerriers Z;1
Videl;F;a;Humain;Terre;n;gu+fa;Famille de Satan+Famille Son;1
Marron;F;a;Humain;Terre;n;fa;Famille de Krilin;1
Shin / Kaïoshin de l'Est;H;a;Divinité;Planète des Kaïoshins;o;di;Kaïoshins;1
Kibito;H;a;Divinité;Planète des Kaïoshins;o;di+gu;Kaïoshins;1
Spopovitch;H;v;Humain;Terre;n;gu;Forces de Babidi;2
Yamu;H;v;Humain;Terre;n;gu;Forces de Babidi;3
Babidi;H;v;Magicien;Inconnue;n;mg;Forces de Babidi;1
Dabra;H;v;Démon;Monde des démons;n;ro+gu;Forces de Babidi;1
Pui Pui;H;v;Alien;Inconnue;n;gu;Forces de Babidi;3
Yakon;H;v;Alien;Inconnue;n;gu;Forces de Babidi;3
Sharpner;H;a;Humain;Terre;n;ci;Lycée Orange Star;3
Erasa;F;a;Humain;Terre;n;ci;Lycée Orange Star;3
Majin Buu / Gros Buu;H;n;Majin;Inconnue;o;gu+mg;Forces de Babidi+Famille de Satan;1
Bibidi;H;v;Magicien;Inconnue;n;mg;Forces de Babidi;2
Super Buu;H;v;Majin;Inconnue;o;gu+mg;Aucun;1
Kid Buu / Petit Buu;H;v;Majin;Inconnue;o;gu+mg;Aucun;1
Gotenks;H;h;Fusion;Terre;o;gu;Guerriers Z+Fusions;1
Vegeto;H;h;Fusion;Inconnue;o;gu;Guerriers Z+Fusions;1
Doyen des Kaïoshins;H;a;Divinité;Planète des Kaïoshins;o;di+mg;Kaïoshins;1
Bee;H;a;Animal;Terre;n;ci;Famille de Satan;3
Pan;F;h;Hybride Saiyan;Terre;n;gu+fa;Famille Son+Famille de Satan;1
Bra / Bulla;F;a;Hybride Saiyan;Terre;n;fa;Famille Brief;1
Oob / Uub;H;a;Humain;Terre;o;gu;Élèves de Goku;1
Killa;H;n;Humain;Terre;n;gu;Aucun;3
Jewel;H;n;Humain;Terre;n;gu;Aucun;3
Mighty Mask;H;n;Humain;Terre;n;gu;Aucun;3
Idasa;H;n;Humain;Terre;n;gu;Aucun;3
Ikosé;H;n;Humain;Terre;n;gu;Aucun;3
Angela;F;a;Humain;Terre;n;ci;Lycée Orange Star;3
Chobi;N;a;Animal;Terre;n;ci;Aucun;3
Musuka;H;v;Humain;Terre;n;vo;Aucun;3
Van Zant;H;v;Humain;Terre;n;as;Aucun;3
Smitty;H;v;Humain;Terre;n;as;Aucun;3
Grand Kaïoshin / Dai Kaïoshin;H;a;Divinité;Planète des Kaïoshins;n;di;Kaïoshins;2
Kaïoshin du Sud;H;a;Divinité;Planète des Kaïoshins;n;di+gu;Kaïoshins;3
Kaïoshin du Nord;H;a;Divinité;Planète des Kaïoshins;n;di;Kaïoshins;3
Kaïoshin de l'Ouest;F;a;Divinité;Planète des Kaïoshins;n;di;Kaïoshins;3
Otokosuki;H;n;Humain;Terre;n;gu;Aucun;3
Mou Kekko;H;n;Humain;Terre;n;gu;Aucun;3
Nok;H;n;Humain;Terre;n;gu;Aucun;3
Captain Chicken;H;n;Humain;Terre;n;gu;Aucun;3
# GT : Dragon Ball ultimes;1996;gt
Giru;N;a;Robot;Planète M-2;n;ci;Équipe de Goku (GT);1
Dr Myuu;H;v;Robot;Planète M-2;n;sc;Machines mutantes;3
Général Rild;H;v;Robot;Planète M-2;o;so+gu;Machines mutantes;3
Ledgic;H;n;Alien;Inconnue;n;as+gu;Aucun;3
Don Kee;H;v;Alien;Planète Imecka;n;ro;Aucun;3
Zoonama;H;n;Alien;Planète Gelbo;n;vo;Aucun;3
Luud;N;v;Robot;Inconnue;n;gu;Machines mutantes;3
Dolltaki;H;v;Alien;Inconnue;n;mg;Machines mutantes;3
Valese;F;a;Humain;Terre;n;ci;Entourage de Goku;3
Gale;H;v;Alien;Planète Imecka;n;so;Gardes de Don Kee;3
Sheela;F;v;Alien;Planète Imecka;n;so;Gardes de Don Kee;3
Doma;H;a;Alien;Planète Gelbo;n;ci;Aucun;3
Leena;F;a;Alien;Planète Gelbo;n;ci;Aucun;3
Bon Para;H;n;Alien;Planète Beehay;n;vo;Frères Para;3
Don Para;H;n;Alien;Planète Beehay;n;vo;Frères Para;3
Son Para;H;n;Alien;Planète Beehay;n;vo;Frères Para;3
Cardinal Mutchy;H;v;Alien;Inconnue;o;gu;Machines mutantes;3
Nezi;H;v;Robot;Planète M-2;o;gu;Force Sigma+Machines mutantes;3
Bizu;F;v;Robot;Planète M-2;o;gu;Force Sigma+Machines mutantes;3
Ribet;H;v;Robot;Planète M-2;o;gu;Force Sigma+Machines mutantes;3
Natt;H;v;Robot;Planète M-2;o;gu;Force Sigma+Machines mutantes;3
Sugoro;H;v;Alien;Autre dimension;o;vo;Aucun;3
Shusugoro;H;v;Alien;Autre dimension;o;vo;Aucun;3
# GT : Baby;1996;gt
Baby;H;v;Tuffle;Planète Vegeta;o;gu+ro;Machines mutantes;1
# GT : Super C-17;1997;gt
Super C-17;H;v;Cyborg;Terre;o;gu;Cyborgs du Dr Gero;2
# GT : Dragons maléfiques;1997;gt
Li Shenron / Yi Xing Long;H;v;Dragon;Terre;o;gu;Dragons maléfiques;2
Haze Shenron;H;v;Dragon;Terre;n;gu;Dragons maléfiques;3
Eis Shenron;H;v;Dragon;Terre;n;gu;Dragons maléfiques;3
Nuova Shenron;H;n;Dragon;Terre;o;gu;Dragons maléfiques;3
Rage Shenron;H;v;Dragon;Terre;o;gu;Dragons maléfiques;3
Oceanus Shenron;F;v;Dragon;Terre;o;gu;Dragons maléfiques;3
Naturon Shenron;H;v;Dragon;Terre;o;gu;Dragons maléfiques;3
Goku Junior;H;h;Hybride Saiyan;Terre;o;gu+fa;Famille Son;2
Vegeta Junior;H;n;Hybride Saiyan;Terre;o;gu+fa;Famille Brief;2
Puck;H;a;Humain;Terre;n;ci;Aucun;3
# Super : Univers 6;2016;super
Champa;H;n;Divinité;Univers 6;n;di;Dieux de la destruction;1
Vados;F;n;Ange;Univers 6;n;di+ma;Anges;1
Hit;H;n;Alien;Univers 6;n;as+gu;Équipe de l'univers 6;1
Cabba;H;a;Saiyan;Univers 6;o;gu;Équipe de l'univers 6;2
Frost;H;v;Race de Freezer;Univers 6;o;gu;Équipe de l'univers 6;2
Botamo;H;n;Animal;Univers 6;n;gu;Équipe de l'univers 6;3
Magetta;H;n;Robot;Univers 6;n;gu;Équipe de l'univers 6;3
Zuno;H;n;Alien;Inconnue;n;mg;Aucun;3
Monaka;H;a;Alien;Inconnue;n;ci;Entourage de Beerus;2
Zeno / Roi de Tout;H;n;Divinité;Palais de Zeno;n;di+ro;Entourage de Zeno;1
Super Shenron / Zalama;N;a;Dragon;Inconnue;n;mg+di;Dragons sacrés;3
Tights;F;a;Humain;Terre;n;me+fa;Famille Brief;2
Le Roi galactique;H;a;Alien;Inconnue;n;ro;Patrouille galactique;3
Fuwa;H;n;Divinité;Univers 6;n;di;Kaïoshins;3
# Super : Potaufeu;2016;super
Gryll;H;v;Alien;Planète Potaufeu;n;vo;Bande de Gryll;3
Potage;H;a;Alien;Planète Potaufeu;n;ci;Aucun;3
Commeson;N;v;Alien;Planète Potaufeu;o;gu;Aucun;3
# Super : Goku Black;2016;super
Goku Black;H;v;Divinité;Univers 10;o;gu+di;Kaïoshins;1
Zamasu;H;v;Divinité;Univers 10;o;di+gu;Kaïoshins;1
Gowasu;H;a;Divinité;Univers 10;n;di+ma;Kaïoshins;2
Mai du futur;F;a;Humain;Futur alternatif;n;so;Résistance du futur;2
Haru;H;a;Humain;Futur alternatif;n;ci;Résistance du futur;3
Maki (enfant du futur);F;a;Humain;Futur alternatif;n;ci;Résistance du futur;3
Zeno du futur;H;n;Divinité;Futur alternatif;n;di+ro;Entourage de Zeno;2
Rumsshi;H;n;Divinité;Univers 10;n;di;Dieux de la destruction;3
Cus;F;n;Ange;Univers 10;n;di;Anges;3
Barry Kahn;H;n;Humain;Terre;o;me;Aucun;3
Watagash;N;v;Alien;Inconnue;o;gu;Aucun;3
# Super : Tournoi du pouvoir;2017;super
Grand Prêtre;H;n;Ange;Palais de Zeno;n;di;Anges+Entourage de Zeno;1
Jiren;H;n;Alien;Univers 11;n;gu;Pride Troopers;1
Toppo;H;n;Alien;Univers 11;o;gu;Pride Troopers;1
Dyspo;H;n;Animal;Univers 11;o;gu;Pride Troopers;2
Kunshi;H;n;Alien;Univers 11;n;gu;Pride Troopers;3
Belmod;H;n;Divinité;Univers 11;n;di;Dieux de la destruction;3
Kefla;F;n;Fusion;Univers 6;o;gu;Équipe de l'univers 6+Fusions;1
Kale;F;n;Saiyan;Univers 6;o;gu;Équipe de l'univers 6;1
Caulifla;F;n;Saiyan;Univers 6;o;gu+vo;Équipe de l'univers 6;1
Saonel;H;n;Namek;Univers 6;o;gu;Équipe de l'univers 6;3
Pirina;H;n;Namek;Univers 6;o;gu;Équipe de l'univers 6;3
Dr Rota;H;n;Animal;Univers 6;n;gu;Équipe de l'univers 6;3
Ribrianne;F;n;Humain;Univers 2;o;gu;Équipe de l'univers 2;2
Rozie;F;n;Humain;Univers 2;o;gu;Équipe de l'univers 2;3
Kakunsa;F;n;Humain;Univers 2;o;gu;Équipe de l'univers 2;3
Heles;F;n;Divinité;Univers 2;n;di;Dieux de la destruction;3
Quitela;H;n;Divinité;Univers 4;n;di;Dieux de la destruction;3
Ganos;H;n;Alien;Univers 4;o;gu;Équipe de l'univers 4;3
Bergamo;H;n;Animal;Univers 9;n;gu;Équipe de l'univers 9;2
Lavender;H;n;Animal;Univers 9;n;gu;Équipe de l'univers 9;3
Basil;H;n;Animal;Univers 9;o;gu;Équipe de l'univers 9;3
Sidra;H;n;Divinité;Univers 9;n;di;Dieux de la destruction;3
Aniraza;N;n;Robot;Univers 3;o;gu;Équipe de l'univers 3;3
Yurin;F;n;Humain;Terre;n;mg+gu;École de la Grue;3
Jimeze;H;n;Humain;Univers 2;n;gu;Équipe de l'univers 2;3
Vikal;F;n;Humain;Univers 2;n;gu;Équipe de l'univers 2;3
Zarbuto;H;n;Alien;Univers 2;n;gu;Équipe de l'univers 2;3
Rabanra;H;n;Alien;Univers 2;n;gu;Équipe de l'univers 2;3
Zirloin;H;n;Alien;Univers 2;n;gu;Équipe de l'univers 2;3
Hermila;H;n;Alien;Univers 2;n;gu;Équipe de l'univers 2;3
Prum;H;n;Alien;Univers 2;n;gu;Équipe de l'univers 2;3
Sour;H;n;Ange;Univers 2;n;di;Anges;3
Pell;H;n;Divinité;Univers 2;n;di;Kaïoshins;3
Dr Paparoni;H;n;Alien;Univers 3;o;sc;Équipe de l'univers 3;3
Koitsukai;H;n;Robot;Univers 3;o;gu;Équipe de l'univers 3;3
Panchia;H;n;Robot;Univers 3;o;gu;Équipe de l'univers 3;3
Bollarator;H;n;Robot;Univers 3;o;gu;Équipe de l'univers 3;3
Koichiarator;H;n;Robot;Univers 3;o;gu;Équipe de l'univers 3+Fusions;3
Narirama;H;n;Robot;Univers 3;n;gu;Équipe de l'univers 3;3
Nigrissi;H;n;Cyborg;Univers 3;n;gu;Équipe de l'univers 3;3
Katopesla;H;n;Humain;Univers 3;o;gu;Équipe de l'univers 3;3
Maji Kayo;H;n;Alien;Univers 3;o;gu;Équipe de l'univers 3;3
The Preecho;H;n;Alien;Univers 3;n;gu;Équipe de l'univers 3;3
Viara;H;n;Cyborg;Univers 3;n;gu;Équipe de l'univers 3;3
Mosco / Mule;H;n;Divinité;Univers 3;n;di;Dieux de la destruction;3
Campari;H;n;Ange;Univers 3;n;di;Anges;3
Ea;H;n;Divinité;Univers 3;n;di;Kaïoshins;3
Caway;F;n;Humain;Univers 4;n;gu;Équipe de l'univers 4;3
Dercori;F;n;Humain;Univers 4;n;gu+mg;Équipe de l'univers 4;3
Shosa;H;n;Animal;Univers 4;n;gu;Équipe de l'univers 4;3
Majora;H;n;Animal;Univers 4;n;gu;Équipe de l'univers 4;3
Nink;H;n;Alien;Univers 4;n;gu;Équipe de l'univers 4;3
Monna;F;n;Alien;Univers 4;n;gu;Équipe de l'univers 4;3
Gamisalas;H;n;Alien;Univers 4;n;gu+as;Équipe de l'univers 4;3
Damom;H;n;Alien;Univers 4;n;gu;Équipe de l'univers 4;3
Cognac;H;n;Ange;Univers 4;n;di;Anges;3
Kuru;H;n;Divinité;Univers 4;n;di;Kaïoshins;3
Oregano;H;n;Animal;Univers 9;n;gu;Équipe de l'univers 9;3
Chappil;H;n;Robot;Univers 9;n;gu;Équipe de l'univers 9;3
Comfrey;H;n;Alien;Univers 9;n;gu;Équipe de l'univers 9;3
Hopp;F;n;Animal;Univers 9;n;gu;Équipe de l'univers 9;3
Roselle;H;n;Alien;Univers 9;n;gu;Équipe de l'univers 9;3
Sorrel;F;n;Animal;Univers 9;n;gu;Équipe de l'univers 9;3
Hyssop;H;n;Alien;Univers 9;n;gu;Équipe de l'univers 9;3
Mojito;H;n;Ange;Univers 9;n;di;Anges;3
Roh;H;n;Divinité;Univers 9;n;di;Kaïoshins;3
Murichim;H;n;Alien;Univers 10;n;gu;Équipe de l'univers 10;3
Obuni;H;n;Alien;Univers 10;n;gu+fa;Équipe de l'univers 10;3
Rubalt;H;n;Alien;Univers 10;n;gu;Équipe de l'univers 10;3
Lilibeu;F;n;Alien;Univers 10;n;gu;Équipe de l'univers 10;3
Napapa;H;n;Animal;Univers 10;n;gu;Équipe de l'univers 10;3
Methiop;H;n;Alien;Univers 10;n;gu;Équipe de l'univers 10;3
Murisarm;H;n;Alien;Univers 10;n;gu;Équipe de l'univers 10;3
Jirasen;H;n;Alien;Univers 10;n;gu;Équipe de l'univers 10;3
Dium;H;n;Alien;Univers 10;n;gu;Équipe de l'univers 10;3
Jium;H;n;Alien;Univers 10;n;gu;Équipe de l'univers 10;3
Kahseral;H;n;Alien;Univers 11;n;gu;Pride Troopers;3
Tupper;H;n;Alien;Univers 11;o;gu;Pride Troopers;3
Zoiray;H;n;Alien;Univers 11;n;gu;Pride Troopers;3
Cocotte;F;n;Alien;Univers 11;n;gu;Pride Troopers;3
Vuon;H;n;Alien;Univers 11;n;gu;Pride Troopers;3
Kettol;H;n;Alien;Univers 11;n;gu;Pride Troopers;3
Marcarita;F;n;Ange;Univers 11;n;di;Anges;2
Kai (univers 11);H;n;Divinité;Univers 11;n;di;Kaïoshins;3
Iwan;H;n;Divinité;Univers 1;n;di;Dieux de la destruction;3
Awamo;H;n;Ange;Univers 1;n;di;Anges;3
Anato;H;n;Divinité;Univers 1;n;di;Kaïoshins;3
Arack;H;n;Divinité;Univers 5;n;di;Dieux de la destruction;3
Cukatail;H;n;Ange;Univers 5;n;di;Anges;3
Ogma;H;n;Divinité;Univers 5;n;di;Kaïoshins;3
Liquiir;H;n;Divinité;Univers 8;n;di;Dieux de la destruction;3
Korn;H;n;Ange;Univers 8;n;di;Anges;3
Iru;H;n;Divinité;Univers 8;n;di;Kaïoshins;3
Geene;H;n;Divinité;Univers 12;n;di;Dieux de la destruction;3
Martinu;F;n;Ange;Univers 12;n;di;Anges;3
Agu;H;n;Divinité;Univers 12;n;di;Kaïoshins;3
# Daima;2024;daima
Glorio;H;a;Démon;Monde des démons;n;gu;Équipe de Goku (Daima);1
Panzy;F;a;Démon;Monde des démons;n;sc;Équipe de Goku (Daima);1
Roi Gomah;H;v;Démon;Monde des démons;o;ro;Royaume des démons;1
Degesu;H;v;Démon;Monde des démons;n;ro;Royaume des démons+Kaïoshins;2
Dr Arinsu;F;n;Démon;Monde des démons;n;sc;Royaume des démons+Kaïoshins;2
Neva;H;a;Namek;Monde des démons;n;mg;Royaume des démons;2
Hybis;H;a;Alien;Monde des démons;n;ci;Équipe de Goku (Daima);3
Majin Kuu;H;n;Majin;Monde des démons;n;gu;Majins d'Arinsu;2
Majin Duu;H;n;Majin;Monde des démons;n;gu;Majins d'Arinsu;2
Marba;F;n;Démon;Monde des démons;n;mg;Aucun;3
Nahare;H;n;Démon;Monde des démons;n;di;Kaïoshins;3
Roi Abura;H;v;Démon;Monde des démons;n;ro+fa;Royaume des démons;3
Tamagami numéro 1;N;n;Robot;Monde des démons;n;gu;Tamagamis;2
Tamagami numéro 2;N;n;Robot;Monde des démons;n;gu;Tamagamis;3
Tamagami numéro 3;N;n;Robot;Monde des démons;n;gu;Tamagamis;3
# Manga : Moro;2018;manga
Moro;H;v;Magicien;Inconnue;o;mg+gu;Gang de Moro;1
Merus;H;a;Ange;Univers 7;n;gu+so+di;Patrouille galactique+Anges;1
Esca;H;a;Namek;Nouvelle Namek;n;fa;Namekiens;3
Cranberry;H;v;Alien;Inconnue;n;so;Gang de Moro+Armée de Freezer;3
Saganbo;H;v;Alien;Inconnue;n;gu+vo;Gang de Moro;3
Seven-Three / OG-73-I;H;v;Cyborg;Inconnue;n;gu;Gang de Moro+Patrouille galactique;2
Shimorekka;H;v;Alien;Inconnue;n;gu;Gang de Moro;3
Yuzun;F;v;Alien;Inconnue;n;gu;Gang de Moro;3
Zauyogi;H;v;Alien;Inconnue;n;gu;Gang de Moro;3
Irico;H;a;Alien;Inconnue;n;so;Patrouille galactique;3
Pybara;H;a;Alien;Planète Yardrat;n;ma;Yardrats;3
# Manga : Granolah;2020;manga
Granolah;H;n;Alien;Planète Cereal;n;gu+vo;Céréaliens;1
Muezli;F;a;Alien;Planète Cereal;n;fa;Céréaliens;3
Oatmeel;N;a;Robot;Planète Cereal;n;ci;Céréaliens;3
Monaito;H;a;Namek;Planète Cereal;n;ma;Namekiens;2
Toronbo;H;a;Dragon;Planète Cereal;n;mg+di;Dragons sacrés;3
Elec;H;v;Alien;Inconnue;n;vo+gu;Heeters;2
Gas;H;v;Alien;Inconnue;o;gu+vo;Heeters;2
Oil;H;v;Alien;Inconnue;n;vo+gu;Heeters;3
Maki (Heeter);F;v;Alien;Inconnue;n;vo;Heeters;3
# Dragon Ball Online (jeu);2010;heroes
Chronoa / Kaïoshin du Temps;F;a;Divinité;Nid du temps;o;di;Patrouille du temps+Kaïoshins;2
Towa;F;v;Démon;Monde des démons;n;sc+mg;Démons de Towa;2
Mira;H;v;Démon;Monde des démons;o;gu;Démons de Towa;2
# Dragon Ball Xenoverse (jeu);2015;heroes
Demigra;H;v;Démon;Monde des démons;o;mg;Démons du temps;2
Tokitoki;N;a;Animal;Nid du temps;n;di;Patrouille du temps;3
Fu;H;n;Démon;Monde des démons;o;sc+gu;Démons de Towa;1
# Dragon Ball FighterZ (jeu);2018;heroes
C-21;F;n;Bio-cyborg;Terre;o;sc+gu;Ruban Rouge;1
# Dragon Ball Legends (jeu);2018;heroes
Shallot;H;h;Saiyan;Planète Sadala;o;gu;Anciens Saiyans;2
Giblet;H;n;Saiyan;Planète Sadala;o;gu;Anciens Saiyans;3
Zahha;H;n;Alien;Inconnue;n;gu;Aucun;3
# Super Dragon Ball Heroes;2018;heroes
Cumber;H;v;Saiyan;Inconnue;o;gu;Anciens Saiyans;1
Hearts;H;v;Alien;Inconnue;o;gu;Équipe de Hearts;2
Lagss;F;v;Alien;Inconnue;n;gu+mg;Équipe de Hearts;3
Kamin;F;v;Tuffle;Inconnue;o;gu;Équipe de Hearts;3
Oren;H;v;Tuffle;Inconnue;o;gu;Équipe de Hearts;3
Kamioren;N;v;Fusion;Inconnue;o;gu;Équipe de Hearts+Fusions;3
# Dragon Ball Z : Kakarot (jeu);2020;heroes
Bonyu;F;n;Alien;Inconnue;n;gu+so;Commando Ginyu;3
# La Légende de Shenron;1986;film
Roi Gurumes;H;v;Alien;Terre;o;ro;Royaume de Gurumes;3
Pansy;F;a;Humain;Terre;n;ci;Royaume de Gurumes;3
Bongo;H;v;Humain;Terre;n;so;Royaume de Gurumes;3
Pasta;F;v;Humain;Terre;n;so;Royaume de Gurumes;3
# Le Château du démon;1987;film
Lucifer;H;v;Démon;Terre;n;ro;Aucun;3
# À la poursuite de Garlic;1989;film
Garlic Junior;H;v;Démon;Monde des démons;o;ro+gu;Aucun;2
Ginger;H;v;Démon;Monde des démons;o;gu;Sbires de Garlic;3
Nicky;H;v;Démon;Monde des démons;o;gu;Sbires de Garlic;3
Sansho;H;v;Démon;Monde des démons;o;gu;Sbires de Garlic;3
Garlic (père);H;v;Démon;Monde des démons;n;ro+fa;Aucun;3
Icare / Petit dragon;H;a;Dragon;Terre;n;ci;Entourage de Goku;2
# Bardock, le père de Goku;1990;film
Bardock;H;h;Saiyan;Planète Vegeta;o;gu+so+fa;Famille Son+Équipe de Bardock;1
Toma;H;a;Saiyan;Planète Vegeta;o;gu+so;Équipe de Bardock;3
Seripa / Fasha;F;a;Saiyan;Planète Vegeta;o;gu+so;Équipe de Bardock;3
Totépo / Borgos;H;a;Saiyan;Planète Vegeta;o;gu+so;Équipe de Bardock;3
Panboukin / Shugesh;H;a;Saiyan;Planète Vegeta;o;gu+so;Équipe de Bardock;3
Toolo;H;n;Alien;Planète Kanassa;n;gu;Aucun;3
# Le Robot des glaces;1990;film
Dr Wheelo;H;v;Cyborg;Terre;n;sc;Équipe du Dr Wheelo;3
Dr Kochin;H;v;Cyborg;Terre;n;sc;Équipe du Dr Wheelo;3
Kishime;H;v;Bio-cyborg;Terre;n;gu;Équipe du Dr Wheelo;3
Misokatsun;H;v;Bio-cyborg;Terre;n;gu;Équipe du Dr Wheelo;3
Ebifurya;H;v;Bio-cyborg;Terre;n;gu;Équipe du Dr Wheelo;3
# Le Combat fratricide;1990;film
Thalès / Turles;H;v;Saiyan;Planète Vegeta;o;gu+vo;Pirates de Thalès;2
Amond;H;v;Alien;Inconnue;n;gu+vo;Pirates de Thalès;3
Daiz;H;v;Alien;Inconnue;n;gu+vo;Pirates de Thalès;3
Cacao;H;v;Cyborg;Inconnue;n;gu+vo;Pirates de Thalès;3
Rasin;H;v;Alien;Inconnue;n;gu+vo;Pirates de Thalès;3
Lakasei;H;v;Alien;Inconnue;n;gu+vo;Pirates de Thalès;3
# La Menace de Namek;1991;film
Slug;H;v;Namek;Namek;o;ro+gu;Armée de Slug;2
Angila;H;v;Alien;Inconnue;n;so+gu;Armée de Slug;3
Medamatcha;H;v;Alien;Inconnue;n;so+gu;Armée de Slug;3
Wings;H;v;Alien;Inconnue;n;so+gu;Armée de Slug;3
Dorodabo;H;v;Alien;Inconnue;n;so+gu;Armée de Slug;3
Gyoshu;H;v;Alien;Inconnue;n;sc;Armée de Slug;3
Kakuja;H;v;Alien;Inconnue;n;sc;Armée de Slug;3
# La Revanche de Cooler;1991;film
Cooler;H;v;Race de Freezer;Inconnue;o;ro+gu;Famille de Freezer+Armée de Cooler;1
Sauzer;H;v;Alien;Inconnue;n;so+gu;Armée de Cooler;3
Doore;H;v;Alien;Inconnue;n;so+gu;Armée de Cooler;3
Neiz;H;v;Alien;Inconnue;n;so+gu;Armée de Cooler;3
# Les Mercenaires de l'espace (Bojack);1993;film
Bojack;H;v;Alien;Inconnue;o;vo+gu;Pirates de Bojack;2
Zangya;F;v;Alien;Inconnue;n;vo+gu;Pirates de Bojack;3
Bujin;H;v;Alien;Inconnue;o;vo+gu+mg;Pirates de Bojack;3
Bido;H;v;Alien;Inconnue;o;vo+gu;Pirates de Bojack;3
Gokua;H;v;Alien;Inconnue;o;vo+gu;Pirates de Bojack;3
Gyosan Money;H;a;Humain;Terre;n;me;Aucun;3
# L'Offensive des cyborgs;1992;film
C-13;H;v;Cyborg;Terre;o;gu;Cyborgs du Dr Gero;2
C-14;H;v;Cyborg;Terre;n;gu;Cyborgs du Dr Gero;3
C-15;H;v;Cyborg;Terre;n;gu;Cyborgs du Dr Gero;3
# Broly, le super guerrier;1993;film
Broly (Z);H;v;Saiyan;Planète Vegeta;o;gu;Famille de Broly;1
Paragus (Z);H;v;Saiyan;Planète Vegeta;n;gu+fa;Famille de Broly;2
Moa;H;v;Alien;Inconnue;n;so;Famille de Broly;3
Shamo;H;a;Alien;Planète Shamo;n;ci;Aucun;3
# Rivaux dangereux;1994;film
Maloja;H;n;Humain;Terre;n;mg;Village de Natadé;3
Coco;F;a;Humain;Terre;n;ci;Village de Natadé;3
# Attaque Super Warriors (Bio-Broly);1994;film
Jaguar Bada;H;v;Humain;Terre;n;ro;Équipe de Jaguar;3
Dr Collie;H;n;Humain;Terre;n;sc;Équipe de Jaguar;3
Bio-Broly;H;v;Bio-cyborg;Terre;o;gu;Équipe de Jaguar;2
# Fusions;1995;film
Janemba;H;v;Démon;Au-delà;o;gu+mg;Aucun;1
Gogeta;H;h;Fusion;Au-delà;o;gu;Guerriers Z+Fusions;1
Veku;H;a;Fusion;Au-delà;n;gu;Fusions;3
# L'Attaque du dragon;1995;film
Tapion;H;a;Alien;Planète Konats;n;gu;Héros de Konats;2
Minosha;H;a;Alien;Planète Konats;n;fa;Héros de Konats;3
Hoï;H;v;Magicien;Inconnue;n;mg;Aucun;3
Hildegarn;N;v;Démon;Planète Konats;o;gu;Aucun;2
# Le Retour de Goku et ses amis;2008;film
Tarble;H;a;Saiyan;Planète Vegeta;n;gu+fa;Famille royale saiyanne;2
Gure;F;a;Alien;Inconnue;n;fa;Famille royale saiyanne;3
Abo;H;v;Alien;Inconnue;o;so+gu;Armée de Freezer;3
Kado;H;v;Alien;Inconnue;o;so+gu;Armée de Freezer;3
# Le Plan d'anéantissement des Super Saiyans;2010;film
Dr Raichi;H;v;Tuffle;Planète Vegeta;n;sc;Machines des Tuffles;3
Hatchiyack;H;v;Robot;Planète Vegeta;o;gu;Machines des Tuffles;3
# Épisode de Bardock;2011;film
Chilled;H;v;Race de Freezer;Inconnue;n;vo+gu;Famille de Freezer;3
Berry;H;a;Alien;Planète Vegeta;n;fa;Aucun;3
Ipana;H;a;Alien;Planète Vegeta;n;sc+fa;Aucun;3
# Battle of Gods;2013;film
Beerus;H;n;Divinité;Univers 7;n;di+gu;Dieux de la destruction+Entourage de Beerus;1
Whis;H;a;Ange;Univers 7;n;di+ma;Anges+Entourage de Beerus;1
L'Oracle de Beerus;N;a;Animal;Univers 7;n;mg;Entourage de Beerus;3
# La Résurrection de F;2015;film
Jaco;H;a;Alien;Inconnue;n;so;Patrouille galactique;2
Sorbet;H;v;Alien;Inconnue;n;so;Armée de Freezer;3
Tagoma;H;v;Alien;Inconnue;n;so+gu;Armée de Freezer;3
Shisami;H;v;Alien;Inconnue;n;so+gu;Armée de Freezer;3
# Dragon Ball Super : Broly;2018;film
Broly (Super);H;n;Saiyan;Planète Vegeta;o;gu;Famille de Broly+Armée de Freezer;1
Paragus (Super);H;n;Saiyan;Planète Vegeta;n;gu+fa;Famille de Broly+Armée de Freezer;2
Cheelai;F;a;Alien;Inconnue;n;so+vo;Armée de Freezer;1
Lemo;H;a;Alien;Inconnue;n;so;Armée de Freezer;2
Gine;F;a;Saiyan;Planète Vegeta;n;fa;Famille Son;2
Kikono;H;v;Alien;Inconnue;n;sc;Armée de Freezer;3
Berryblue;F;v;Alien;Inconnue;n;ci;Armée de Freezer;3
Beets;H;n;Saiyan;Planète Vegeta;n;so;Famille de Broly;3
Leek;H;n;Saiyan;Planète Vegeta;n;so;Aucun;3
# Super Hero;2022;film
Gamma 1;H;n;Cyborg;Terre;n;gu;Ruban Rouge+Gammas;1
Gamma 2;H;n;Cyborg;Terre;n;gu;Ruban Rouge+Gammas;1
Dr Hedo;H;n;Humain;Terre;n;sc;Ruban Rouge+Capsule Corp;1
Magenta;H;v;Humain;Terre;n;ro;Ruban Rouge;2
Carmine;H;v;Humain;Terre;n;so;Ruban Rouge;3
Cell Max;N;v;Bio-cyborg;Terre;n;gu;Ruban Rouge;2
`;
