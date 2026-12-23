/* Un arc :         # Titre;année;catégorie      (année = début de l'arc dans le manga, ou sortie du film ou de l'épisode)
   Un personnage :  Nom;genre;village;rang;natures;pouvoirs;statut;clan;groupes;notoriété     (natures, pouvoirs et groupes multiples : +)
   Rangé sous sa première apparition. genre : H, F, N autre
   village : K Konoha, S Suna, I Kiri, N Kumo, W Iwa, A Ame, O Oto, T Taki, G Kusa, Y Yu, U Uzushio, F pays du Fer, C clan Ôtsutsuki, - aucun, ou texte libre
   rang (le plus haut connu) : k Kage, j jônin, c chûnin, g genin, a Anbu, n déserteur, e élève, v civil, d noble, s samouraï, y moine, b démon ou animal, x divinité, m ninja sans rang connu
   natures : F feu, V vent, E eau, T terre, R foudre, Y yin ou yang, vide non précisée    pouvoirs : codes dans index.html, vide aucun
   statut (à la fin de l'histoire) : vide vivant, m mort, i inconnu    clan : vide aucun ou inconnu
   notoriété : 1 célèbre, 2 connu, 3 pointu */
const BASE = `
# Prologue;1999;de
Suzume (enseignante);F;K;c;;;;;Académie de Konoha;3
Funeno Daikoku;H;K;c;;;;;Académie de Konoha;3
Naruto Uzumaki;H;K;k;V+F+E+T+R+Y;ji+se;;Uzumaki;Équipe 7;1
Sasuke Uchiha;H;K;n;R+F+V+E+T+Y;sh+ri;;Uchiha;Équipe 7+Taka;1
Sakura Haruno;F;K;j;T+E+Y;me+ta;;;Équipe 7;1
Kakashi Hatake;H;K;k;R+E+T+F+V+Y;sh+ch;;Hatake;Équipe 7+Équipe Minato;1
Iruka Umino;H;K;c;;;;;Académie de Konoha;1
Mizuki;H;K;c;;;;;Académie de Konoha;2
Hiruzen Sarutobi;H;K;k;F+V+E+T+R+Y;iv;m;Sarutobi;Hokage;1
Konohamaru Sarutobi;H;K;j;F+V;iv;;Sarutobi;Équipe Ebisu+Équipe Konohamaru;1
Ebisu;H;K;j;F;;;;Équipe Ebisu;2
Kurama;H;-;b;V+F+Y;bi;m;;Démons à queue;1
Teuchi;H;K;v;;;;;Ichiraku;2
Ayame;F;K;v;;;;;Ichiraku;3
# Pays des Vagues;1999;de
Zabuza Momochi;H;I;n;E;ep;m;;Sept Épéistes de Kiri;1
Haku;H;I;n;E+V;gl;m;Yuki;Aucun;1
Tazuna;H;Pays des Vagues;v;;;;;Aucun;2
Tsunami;F;Pays des Vagues;v;;;;;Aucun;3
Inari;H;Pays des Vagues;v;;;;;Aucun;2
Kaiza;H;Pays des Vagues;v;;;m;;Aucun;3
Gatô;H;-;v;;;m;;Gatô Company;2
Zôri;H;-;v;;ep;i;;Gatô Company;3
Waraji;H;-;v;;ep;i;;Gatô Company;3
Gôzu;H;I;n;E;;i;;Frères démons;3
Meizu;H;I;n;E;;i;;Frères démons;3
Pakkun;H;K;b;T;dt;;;Chiens de Kakashi;1
# Examen Chûnin;2000;de
Gaara;H;S;k;V+T+R;ji+sa;;Famille du Kazekage;Trio de Suna;1
Temari;F;S;j;V;iv;;Nara;Trio de Suna;1
Kankurô;H;S;j;;ma;;Famille du Kazekage;Trio de Suna;1
Rock Lee;H;K;j;;ta;;;Équipe Gaï;1
Neji Hyûga;H;K;j;F+T+E;by+ta;m;Hyûga;Équipe Gaï;1
Tenten;F;K;j;;ar;;;Équipe Gaï;1
Gaï Maito;H;K;j;F+R;ta+iv;;;Équipe Gaï;1
Hinata Hyûga;F;K;c;F+R;by+ta;;Hyûga;Équipe 8;1
Kiba Inuzuka;H;K;c;T;ch+dt;;Inuzuka;Équipe 8;1
Akamaru;H;K;b;;ch+dt;;Inuzuka;Équipe 8;1
Shino Aburame;H;K;j;F+T;in;;Aburame;Équipe 8+Académie de Konoha;1
Kurenaï Yûhi;F;K;j;;ge;;;Équipe 8;1
Shikamaru Nara;H;K;j;F+T;om;;Nara;Équipe 10;1
Ino Yamanaka;F;K;c;E+T+Y;tr+me;;Yamanaka;Équipe 10;1
Chôji Akimichi;H;K;c;F+T;ak;;Akimichi;Équipe 10;1
Asuma Sarutobi;H;K;j;V+F;ep;m;Sarutobi;Équipe 10+Douze Gardiens Ninjas;1
Orochimaru;H;K;n;V+F+E+T+R+Y;iv+tr+ep;;;Trois Sannin+Akatsuki;1
Kabuto Yakushi;H;K;n;E+T+V+Y;me+se;;;Subordonnés d’Orochimaru+Orphelinat de Konoha;1
Anko Mitarashi;F;K;j;F;iv;;;Subordonnés d’Orochimaru+Académie de Konoha;1
Ibiki Morino;H;K;j;;ge;;;Unité de torture;1
Zaku Abumi;H;O;g;V;so;m;;Trio d’Oto;2
Dosu Kinuta;H;O;g;;so;m;;Trio d’Oto;2
Kin Tsuchi;F;O;g;;so+ge;m;;Trio d’Oto;2
Yoroi Akadô;H;K;g;;ab;m;;Subordonnés d’Orochimaru;3
Misumi Tsurugi;H;K;g;;;m;;Subordonnés d’Orochimaru;3
Hayate Gekkô;H;K;j;;ep;m;;Aucun;2
Genma Shiranui;H;K;j;F;ar;;;Garde du Hokage;2
Raidô Namiashi;H;K;j;F;ep;;;Garde du Hokage;3
Iwashi Tatami;H;K;c;;;;;Garde du Hokage;3
Izumo Kamizuki;H;K;c;E;;;;Portiers de Konoha;2
Kotetsu Hagane;H;K;c;;ar;;;Portiers de Konoha;2
Shigure;H;A;g;;ar;m;;Équipe d’Ame;3
Baiu;H;A;g;;;m;;Équipe d’Ame;3
Midare;H;A;g;;;m;;Équipe d’Ame;3
Oboro;H;A;g;;ge;i;;Équipe d’Ame;3
Mubi;H;A;g;;ge;i;;Équipe d’Ame;3
Kagari;H;A;g;;ge;i;;Équipe d’Ame;3
Baki;H;S;j;V;;;;Trio de Suna;2
Shukaku;H;-;b;V+T;bi+sa;;;Démons à queue;1
Jiraya;H;K;j;F+E+T+V+Y;se+iv;m;;Trois Sannin;1
Gamabunta;H;Mont Myôboku;b;E;ep;;;Crapauds;1
Gamakichi;H;Mont Myôboku;b;E;;;;Crapauds;2
Gamatatsu;H;Mont Myôboku;b;V+E;;;;Crapauds;2
Hiashi Hyûga;H;K;j;F;by+ta;;Hyûga;Aucun;2
Hizashi Hyûga;H;K;j;;by+ta;m;Hyûga;Aucun;2
Hanabi Hyûga;F;K;j;;by+ta;;Hyûga;Aucun;2
Shikaku Nara;H;K;j;Y;om;m;Nara;Ino-Shika-Chô;1
Inoichi Yamanaka;H;K;j;Y;tr+dt;m;Yamanaka;Ino-Shika-Chô+Unité de torture;2
Chôza Akimichi;H;K;j;Y;ak;;Akimichi;Ino-Shika-Chô;2
Yûgao Uzuki;F;K;a;;ep;;;Aucun;3
Moegi Kazamatsuri;F;K;j;T+E;mo;i;;Équipe Ebisu+Équipe 10 (Boruto);2
Udon Ise;H;K;j;;;;;Équipe Ebisu+Équipe 5;3
Aoba Yamashiro;H;K;j;F;tr+iv;;;Aucun;3
Tonbo Tobitake;H;K;c;;;;;Unité de torture;3
Kosuke Maruboshi;H;K;g;E;;;;Aucun;3
Manda;H;Grotte Ryûchi;b;;;m;;Serpents;2
Enma;H;K;b;;;;;Singes;3
# Invasion de Konoha;2001;de
Hashirama Senju;H;K;k;E+T+V+F+R+Y;mo+se;m;Senju;Hokage;1
Tobirama Senju;H;K;k;E+F+V+T+R+Y;es+dt;m;Senju;Hokage;1
Minato Namikaze;H;K;k;V+F+R+Y;ji+es+fu;m;;Équipe Minato+Hokage;1
Rasa;H;S;k;V;sa;m;Famille du Kazekage;Kazekage;2
Itachi Uchiha;H;K;n;F+E+V+Y;sh+ge;m;Uchiha;Akatsuki;1
Kisame Hoshigaki;H;I;n;E+T;ep;m;;Akatsuki+Sept Épéistes de Kiri;1
Homura Mitokado;H;K;j;;;;;Conseil de Konoha;3
Koharu Utatane;F;K;j;;;;;Conseil de Konoha;3
Dan Katô;H;K;j;;tr;m;Katô;Aucun;2
Nawaki;H;K;g;;;m;Senju;Aucun;3
Tsunade;F;K;k;T+E+F+R+Y;me+ta+iv;;Senju;Trois Sannin+Hokage;1
Shizune;F;K;j;;me+ar;;Katô;Aucun;1
Tonton;F;K;b;;;;;Aucun;2
Katsuyu;F;Forêt Shikkotsu;b;;me;;;Limaces;2
Fugaku Uchiha;H;K;j;F;sh;m;Uchiha;Police de Konoha;1
Mikoto Uchiha;F;K;j;;sh;m;Uchiha;Aucun;2
Shisui Uchiha;H;K;j;F;sh+ge+es;m;Uchiha;Aucun;1
Idate Morino;H;K;g;;;;;Aucun;3
Rokushô Aoi;H;A;j;R;ep;i;;Aucun;3
# Sasuke quitte Konoha;2002;de
Jirôbô;H;O;m;T;ab;m;;Quatre du Son;1
Kidômaru;H;O;m;;ar+iv;m;;Quatre du Son;1
Tayuya;F;O;m;;so+ge;m;;Quatre du Son;1
Sakon;H;O;m;;fs;m;;Quatre du Son;1
Ukon;H;O;m;;fs;m;;Quatre du Son;2
Kimimaro;H;O;m;;os;m;Kaguya;Quatre du Son;1
Hana Inuzuka;F;K;c;;ch+me;;Inuzuka;Aucun;3
Tsume Inuzuka;F;K;j;;ch;;Inuzuka;Aucun;3
Kuromaru;H;K;b;;ch;;Inuzuka;Aucun;3
Shibi Aburame;H;K;j;;in;;Aburame;Aucun;3
Yoshino Nara;F;K;c;;;;Nara;Aucun;3
Uruchi Uchiha;F;K;v;;;m;Uchiha;Aucun;3
Teyaki Uchiha;H;K;v;;;m;Uchiha;Aucun;3
Urushi (ninken);H;K;b;;ch;;;Chiens de Kakashi;3
Bull;H;K;b;;ch;;;Chiens de Kakashi;3
Uhei;H;K;b;;ch;;;Chiens de Kakashi;3
Shiba;H;K;b;;ch;;;Chiens de Kakashi;3
Bisuke;H;K;b;;ch;;;Chiens de Kakashi;3
Akino;H;K;b;;ch;;;Chiens de Kakashi;3
Guruko;H;K;b;;ch;;;Chiens de Kakashi;3
Kamatari;H;S;b;V;;;;Aucun;3
# Kakashi Gaiden;2004;ka
Obito Uchiha / Tobi;H;K;n;F+T+Y;sh+ri+ji+es+mo;m;Uchiha;Équipe Minato+Akatsuki;1
Rin Nohara;F;K;c;E;me+ji;m;;Équipe Minato;1
Kakkô;H;W;j;T;;m;;Aucun;3
Mahiru;H;W;c;;;m;;Aucun;3
Taiseki;H;W;j;T;;m;;Aucun;3
Sakumo Hatake / Croc Blanc;H;K;j;;ep;m;Hatake;Aucun;1
# Sauvetage du Kazekage;2005;ka
Deidara;H;W;n;T;ex;m;;Akatsuki+Corps des explosifs;1
Sasori;H;S;n;;ma;m;;Akatsuki+Brigade des marionnettistes;1
Zetsu;H;-;n;T+E+Y;mo+dt;m;;Akatsuki;1
Chiyo;F;S;j;;ma+me;m;;Brigade des marionnettistes+Conseil de Suna;1
Ebizô;H;S;j;;;i;;Conseil de Suna;3
Matsuri;F;S;c;;ar;;;Élèves de Gaara;2
Sari;F;S;c;;;;;Élèves de Gaara;3
Yura;H;S;j;;;m;;Conseil de Suna;3
Sandaime Kazekage;H;S;k;V;sa+ma;m;;Kazekage;2
Komushi;H;S;m;;ma;m;;Brigade des marionnettistes;3
Karura;F;S;v;;;m;Famille du Kazekage;Aucun;2
Yashamaru;H;S;a;;me;m;Famille du Kazekage;Aucun;2
Pain / Yahiko;H;A;n;F+V+E+T+R+Y;ri;m;;Akatsuki+Orphelins d’Ame;1
# Pont Tenchi;2005;ka
Saï;H;K;a;T+E+Y;en;;Yamanaka;Racine+Équipe 7;1
Yamato / Tenzô;H;K;a;E+T;mo;;;Équipe 7+Racine;1
Danzô Shimura;H;K;k;V+Y;sh+mo;m;Shimura;Racine+Hokage+Conseil de Konoha;1
Shin (Racine);H;K;a;;;m;;Racine;3
# Hidan et Kakuzu;2006;ka
Hidan;H;Y;n;;im;i;;Akatsuki;1
Kakuzu;H;T;n;T+E+F+V+R;im;m;;Akatsuki;1
Yugito Nii;F;N;m;F;ji;m;;Jinchûriki;1
Matatabi;F;-;b;F;bi;;;Démons à queue;2
Chiriku;H;Temple du Feu;y;;ta;m;;Douze Gardiens Ninjas;2
Kitsuchi;H;W;j;T;;;;Aucun;2
Sora;H;Temple du Feu;y;V;ji;;;Aucun;2
# À la recherche d'Itachi;2007;ka
Suigetsu Hôzuki;H;I;n;E+R;hy+ep;;Hôzuki;Taka;1
Karin;F;G;n;;dt+me+fu;;Uzumaki;Taka+Subordonnés d’Orochimaru;1
Jûgo;H;-;n;;se;;;Taka;1
Mangetsu Hôzuki;H;I;m;E;hy+ep;m;Hôzuki;Sept Épéistes de Kiri;2
Konan;F;A;n;V+E+F+T+Y;pa;m;;Akatsuki+Orphelins d’Ame;1
Madara Uchiha;H;K;n;F+V+E+T+R+Y;sh+ri+ji+mo;m;Uchiha;Aucun;1
Izuna Uchiha;H;-;m;F;sh+ep;m;Uchiha;Aucun;2
Denka;H;Sora-Ku;b;;;;;Chats ninjas;3
Hina;F;Sora-Ku;b;;;;;Chats ninjas;3
Neko Baa;F;Sora-Ku;v;;;;;Chats ninjas;3
Tamaki;F;K;v;;;;Inuzuka;Chats ninjas;3
Garuda;H;-;b;;;;;Aucun;3
Aoda;H;Grotte Ryûchi;b;;;;;Serpents;3
# Jiraya et Pain;2008;pa
Nagato;H;A;n;F+V+E+T+R+Y;ri;m;Uzumaki;Akatsuki+Orphelins d’Ame;1
Hanzô la Salamandre;H;A;m;F;iv+ar;m;;Aucun;1
Ibuse;H;A;b;;po;i;;Aucun;3
Fukasaku;H;Mont Myôboku;b;V+E+F;se+ge;;;Crapauds;1
Shima;F;Mont Myôboku;b;V+F;se+ge;;;Crapauds;2
Gerotora;H;Mont Myôboku;b;;fu;;;Crapauds;3
Gamaken;H;Mont Myôboku;b;;ar;;;Crapauds;3
Gamahiro;H;Mont Myôboku;b;;ep;;;Crapauds;3
Grand Ancêtre Crapaud / Gamamaru;H;Mont Myôboku;b;;se;;;Crapauds;2
Gyûki;H;-;b;E+R;bi;;;Démons à queue;1
Killer Bee;H;N;j;R;ji+ep;;;Jinchûriki;1
Ay (Quatrième Raikage);H;N;k;R+E;ta+es;;;Raikage;1
Mabui;F;N;j;;es;m;;Aucun;2
Darui;H;N;k;R+E;te+ep;;;Raikage;1
Cee;H;N;j;R;me+ge+dt;;;Garde du Raikage;2
Samui;F;N;j;F;ep;;;Équipe Samui;2
Karui;F;N;c;;ep;;Akimichi;Équipe Samui;2
Omoi;H;N;c;R;ep;;;Équipe Samui;2
Atsui;H;N;c;F;ep;;;Aucun;3
Dodai;H;N;j;;ca;;;Conseil de Kumo;3
Kushina Uzumaki;F;U;j;V+E+Y;ji+fu;m;Uzumaki;Jinchûriki;1
Mebuki Haruno;F;K;g;;;;;Aucun;3
Kizashi Haruno;H;K;g;;;;;Aucun;3
Fû Yamanaka;H;K;a;;tr+dt;m;Yamanaka;Racine;3
Torune Aburame;H;K;a;;in+po;m;Aburame;Racine;3
Muta Aburame;H;K;j;;in;m;Aburame;Aucun;3
Tokuma Hyûga;H;K;j;;by;;Hyûga;Aucun;3
Ensui Nara;H;K;j;;om;;Nara;Aucun;3
Santa Yamanaka;H;K;c;;tr;;Yamanaka;Aucun;3
Mawashi Dokuraku;H;K;c;;;m;;Aucun;3
# Conseil des cinq Kage;2009;pa
Mei Terumî;F;I;k;F+E+T;lv+bo;;Terumî;Mizukage;1
Ônoki;H;W;k;T+F+V;ps;m;;Tsuchikage;1
Ao;H;I;j;;by+dt;m;;Garde du Mizukage;2
Chôjûrô;H;I;k;E;ep;;;Sept Épéistes de Kiri+Mizukage;1
Kurotsuchi;F;W;k;T+F+E;lv;;;Tsuchikage;1
Akatsuchi;H;W;j;T;;;;Garde du Tsuchikage;2
Mifune;H;F;s;;ep;;;Samouraïs du Fer;1
Urakaku;H;F;s;;ep;;;Samouraïs du Fer;3
Okisuke;H;F;s;;ep;;;Samouraïs du Fer;3
Daimyo du Feu;H;Pays du Feu;d;;;i;;Daimyos;3
Madame Shijimi;F;Pays du Feu;d;;;i;;Daimyos;2
Tora;F;K;b;;;;;Aucun;2
# Avant la guerre;2010;pa
Motoi;H;N;c;;;;;Aucun;3
Isobu;N;-;b;E;bi;;;Démons à queue;2
Son Goku;H;-;b;F+T;bi+lv;;;Démons à queue;2
Kokuô;N;-;b;;bi+va;;;Démons à queue;2
Saiken;N;-;b;E;bi+po;;;Démons à queue;2
Chômei;H;-;b;;bi+in;;;Démons à queue;2
Yagura Karatachi;H;I;k;E;ji;m;Karatachi;Mizukage+Jinchûriki;1
Rôshi;H;W;m;F+T;ji+lv;m;;Jinchûriki;2
Han;H;W;m;;ji+va;m;;Jinchûriki;2
Utakata;H;I;n;E;ji+po;m;;Jinchûriki;2
Fû (Taki);F;T;m;V;ji+in;m;;Jinchûriki;2
Samehada;N;I;b;;ab;;;Épées vivantes;2
Mito Uzumaki;F;U;m;;ji+fu;m;Uzumaki;Jinchûriki;2
# Quatrième Grande Guerre;2011;gu
Shinku Yûhi;H;K;j;;;i;;Aucun;3
Biwako Sarutobi;F;K;m;;me;m;Sarutobi;Aucun;3
Reto;H;S;k;;;m;;Kazekage;3
Shamon;H;S;k;;ma;m;;Kazekage;3
Byakuren;H;I;k;;;m;;Mizukage;3
Ishikawa;H;W;k;T;ps;m;;Tsuchikage;3
Ay (Premier Raikage);H;N;k;;;m;;Raikage;3
Ay (Deuxième Raikage);H;N;k;;;m;;Raikage;3
Fusô;F;A;v;;;m;Uzumaki;Aucun;3
Ise;H;A;v;;;m;;Aucun;3
Zaji;H;K;c;;dt;;;Alliance Shinobi;3
Zetsu Noir;H;-;b;T+Y;mo;i;;Akatsuki;1
Zetsu Blanc;H;-;b;T;mo;m;;Akatsuki;2
Guruguru;H;-;b;V+T+E+F;mo;m;;Akatsuki;3
Pakura;F;S;j;F+V;br;m;;Réincarnés de Kabuto;2
Gari;H;W;m;T;ex;m;;Corps des explosifs+Réincarnés de Kabuto;3
Chûkichi;H;I;m;E;dt;m;;Réincarnés de Kabuto;3
Kinkaku;H;N;m;;ar;m;;Frères d’or et d’argent;2
Ginkaku;H;N;m;;ar;m;;Frères d’or et d’argent;2
Toroi;H;N;m;;sa+ar;m;;Réincarnés de Kabuto;3
Mû;H;W;k;T+F+V;ps+dt;m;;Tsuchikage;1
Gengetsu Hôzuki;H;I;k;E;hy+ge;m;Hôzuki;Mizukage;1
Ay (Troisième Raikage);H;N;k;R;ta;m;;Raikage;2
Jinpachi Munashi;H;I;m;;ep+ex;m;;Sept Épéistes de Kiri;3
Kushimaru Kuriarare;H;I;m;;ep;m;;Sept Épéistes de Kiri;3
Ameyuri Ringo;F;I;m;R;ep;m;;Sept Épéistes de Kiri;3
Jinin Akebino;H;I;m;;ep;m;;Sept Épéistes de Kiri;3
Fuguki Suikazan;H;I;m;;ep+ar;m;;Sept Épéistes de Kiri;3
Maki;F;S;j;;;;;Alliance Shinobi;3
Hôheto Hyûga;H;K;c;;by;;Hyûga;Alliance Shinobi;3
Kô Hyûga;H;K;c;;by;;Hyûga;Aucun;3
Iroha Hyûga;H;K;c;;by;m;Hyûga;Aucun;3
Tango;H;K;c;;;i;;Alliance Shinobi;3
Shibuki;H;T;m;E;;;;Aucun;3
Ittan;H;W;c;T;;;;Alliance Shinobi;3
Nurui;H;N;m;;;i;;Alliance Shinobi;3
Kyûsuke;H;-;m;;;m;;Orphelins d’Ame+Akatsuki;3
Daibutsu;H;-;m;;;m;;Orphelins d’Ame+Akatsuki;3
Nono Yakushi;F;K;m;;me;m;;Racine+Orphelinat de Konoha;2
Urushi (Orphelinat);H;K;v;;;;;Orphelinat de Konoha;3
Naori Uchiha;F;-;m;;sh;m;Uchiha;Aucun;3
Naka Uchiha;H;-;m;;sh;m;Uchiha;Aucun;3
Hikaku Uchiha;H;K;m;;sh;m;Uchiha;Aucun;3
Tajima Uchiha;H;-;m;;sh;m;Uchiha;Aucun;3
Butsuma Senju;H;-;m;;;m;Senju;Aucun;3
Itama Senju;H;-;m;;;m;Senju;Aucun;3
Kawarama Senju;H;-;m;;;m;Senju;Aucun;3
Tôka Senju;F;K;m;;ge;m;Senju;Aucun;3
Kagami Uchiha;H;K;m;;sh;m;Uchiha;Équipe Tobirama;3
Torifu Akimichi;H;K;m;;ak;m;Akimichi;Équipe Tobirama;3
Bunpuku;H;S;y;;ji;m;;Jinchûriki;3
Dai Maito;H;K;g;;ta;m;;Aucun;1
Ningame;H;-;b;;;;;Tortues;3
Hagoromo Ôtsutsuki / Sage des Six Chemins;H;C;x;F+V+E+T+R+Y;ri+sh+ji;m;Ôtsutsuki;Aucun;1
Kaguya Ôtsutsuki;F;C;x;F+V+E+T+R+Y;by+ri+sh+es+os;m;Ôtsutsuki;Aucun;1
Hamura Ôtsutsuki;H;C;x;;by;m;Ôtsutsuki;Aucun;2
Indra Ôtsutsuki;H;C;m;F+R+Y;sh;m;Ôtsutsuki;Aucun;1
Ashura Ôtsutsuki;H;C;m;V+Y;mo+se;m;Ôtsutsuki;Aucun;1
Jûbi;N;C;b;;bi;m;Ôtsutsuki;Démons à queue;1
Tenji;H;-;d;;;m;;Aucun;3
Aino;F;-;v;;;m;;Aucun;3
Ashina Uzumaki;H;U;m;;fu;m;Uzumaki;Aucun;3
Yashiro Uchiha;H;K;j;;sh;m;Uchiha;Police de Konoha;3
Inabi Uchiha;H;K;j;;sh;m;Uchiha;Police de Konoha;3
Tekka Uchiha;H;K;j;;sh;m;Uchiha;Police de Konoha;3
Izumi Uchiha;F;K;c;;sh;m;Uchiha;Aucun;2
# Épilogue;2014;gu
Boruto Uzumaki;H;K;n;V+R+E+F;jo+ka;;Uzumaki;Équipe Konohamaru;1
Himawari Uzumaki;F;K;g;;by+bi;;Uzumaki;Équipe 10 (Boruto);1
Sarada Uchiha;F;K;c;F+R+T+V;sh+ta;;Uchiha;Équipe Konohamaru;1
Shikadai Nara;H;K;c;V;om;;Nara;Équipe 10 (Boruto);1
Inojin Yamanaka;H;K;c;F;en+tr;;Yamanaka;Équipe 10 (Boruto);1
Chôchô Akimichi;F;K;c;R;ak;;Akimichi;Équipe 10 (Boruto);1
Metal Lee;H;K;g;;ta;;;Équipe 5;2
Mitsuki;H;K;g;V+R;se;;;Équipe Konohamaru;1
Mirai Sarutobi;F;K;c;F;ep+ge;;Sarutobi;Garde du Hokage;2
# Gaiden : le mandarin écarlate;2015;bo
Shin Uchiha;H;-;n;;sh+sa;m;;Aucun;2
Momoshiki Ôtsutsuki;H;C;x;F+V+E+T+R;by+ri+ka+ab;i;Ôtsutsuki;Aucun;1
Kinshiki Ôtsutsuki;H;C;x;;by+ar;m;Ôtsutsuki;Aucun;1
Katasuke Tôno;H;K;v;;tc;;;Équipe scientifique ninja;2
Shinki;H;S;g;;sa;i;Famille du Kazekage;Trio de Suna (Boruto);2
Araya;H;S;g;;ma+ep;;;Trio de Suna (Boruto);3
Yodo;F;S;g;;so;;;Trio de Suna (Boruto);3
Yurui;H;N;g;;ex;;;Équipe de Kumo;3
Tarui;F;N;g;;;;;Équipe de Kumo;3
Tôroi (Boruto);H;N;g;;sa;;;Équipe de Kumo;3
# Boruto : manga;2016;bo
Kawaki;H;K;n;F;ka+tc;;;Kara+Équipe Konohamaru;1
Jigen;H;-;x;;ka;m;;Kara;1
Isshiki Ôtsutsuki;H;C;x;;ka+by;m;Ôtsutsuki;Kara;1
Kashin Koji;H;-;m;F+V+T;se+iv;;;Kara;1
Amado Sanzu;H;K;v;;tc;;;Kara+Équipe scientifique ninja;1
Code;H;-;m;;ka+tc+es;;;Kara;1
Delta;F;-;m;;tc+ab;;;Kara;1
Boro;H;-;m;;tc+po;m;;Kara;1
Victor;H;-;m;;tc;m;;Kara;2
Deepa;H;-;m;T;tc;m;;Kara;2
Garô;H;-;m;;tc;m;;Kara;3
Bug;H;-;m;;tc;i;;Kara;3
Eida;F;K;m;;ge+tc;;;Kara;1
Daemon;H;K;m;;tc;;;Kara;1
Akebi Sanzu;F;-;v;;;m;;Aucun;3
Kokatsu;H;-;v;;;i;;Aucun;3
Sumire Kakei / Déléguée;F;K;c;E;iv+tc;;;Équipe 15+Équipe scientifique ninja;1
Wasabi Izuno;F;K;g;;iv;;;Équipe 15;2
Namida Suzumeno;F;K;g;;so;;;Équipe 15;2
Akita Inuzuka;F;K;v;;tc+ch;;Inuzuka;Équipe scientifique ninja;3
Chamaru;H;K;b;;ch;;;Équipe scientifique ninja;3
Mugino;H;K;c;T;;m;;Aucun;2
Tentô Madoka;H;Pays du Feu;d;;ar;;Madoka;Aucun;2
Ikkyû Madoka;H;Pays du Feu;d;;;;Madoka;Daimyos;3
Shojoji;H;-;n;;tr;i;;Bandits Mujina;2
# Boruto : anime;2017;bo
Denki Kaminarimon;H;K;g;;tc;;Kaminarimon;Équipe 5;2
Iwabee Yuino;H;K;g;T;;;;Équipe 5;2
Hako Kuroi;F;K;g;;ma+me;;;Équipe 25;3
Renga Kokubo;H;K;g;;;;;Équipe 25;3
Hôki Taketori;H;K;g;;;;;Équipe 25;3
Tsubaki Kurogane;F;F;s;;ep+gl;;;Équipe 15;2
Kagura Karatachi;H;I;c;E;ep;m;Karatachi;Sept Épéistes de Kiri (Boruto);2
Shizuma Hoshigaki;H;I;n;E;ep;i;;Sept Épéistes de Kiri (Boruto);3
Buntan Kurosuki;F;I;m;R;ep;;;Sept Épéistes de Kiri (Boruto);3
Hassaku Onomichi;H;I;m;;ep;;;Sept Épéistes de Kiri (Boruto);3
Kyohô Fuefuki;H;I;m;;ep;;;Sept Épéistes de Kiri (Boruto);3
Ichirôta Oniyuzu;H;I;g;;;;;Aucun;3
Urashiki Ôtsutsuki;H;C;x;F+V+E+T;by+ri+ab;m;Ôtsutsuki;Aucun;1
Toneri Ôtsutsuki;H;Lune;x;;by+ma;;Ôtsutsuki;Aucun;1
Nue;F;K;b;;ab;;;Aucun;3
Tanuki Shigaraki;H;K;m;;;m;;Racine;3
Garaga;H;Grotte Ryûchi;b;;;;;Serpents;3
Sage Serpent Blanc;F;Grotte Ryûchi;b;;se;;;Serpents;3
Log;H;O;m;;se;;;Subordonnés d’Orochimaru;3
Kû;H;W;m;T;;m;;Fabrications;3
Kokuyô;F;W;m;T;;m;;Fabrications;3
Kirara;F;W;m;;ge;m;;Fabrications;3
Kakô;H;W;m;T;;m;;Fabrications;3
Sekiei;H;W;m;T;ex;m;;Fabrications;3
Ryôgi;H;-;m;;gl;;;Aucun;3
Magire Kakuremino;H;K;e;;;;;Académie de Konoha;3
Yuina Itomaki;F;K;e;;;;;Académie de Konoha;3
Funato Araumi;H;Îles Dotô;m;E;;m;Funato;Clan des pirates;3
Funato Ikada;H;Îles Dotô;m;E;;;Funato;Clan des pirates;3
Funato Seiren;F;Îles Dotô;m;E;;m;Funato;Clan des pirates;3
Kae Yukiwari;F;Pays du Bambou;d;;;;Yukiwari;Académie de Konoha;3
# Two Blue Vortex;2023;bo
Jura;H;-;x;;bi;;;Arbres divins;1
Hidari;H;-;x;R;sh;;;Arbres divins;1
Matsuri (Arbre divin);F;-;x;;mo;m;;Arbres divins;2
Mamushi;H;-;x;;cl;;;Arbres divins;2
Ryû;H;-;x;;sa;m;;Arbres divins;2
# Films Naruto;2004;fi
Koyuki Kazahana / Yukie Fujikaze;F;Pays de la Neige;d;;;;Kazahana;Aucun;2
Dotô Kazahana;H;Pays de la Neige;d;;tc;m;Kazahana;Ninjas de Yuki;3
Nadare Rôga;H;Yukigakure;j;E+V;gl;m;;Ninjas de Yuki;3
Fubuki Kakuyoku;F;Yukigakure;j;;gl;m;;Ninjas de Yuki;3
Mizore Fuyukuma;H;Yukigakure;j;;gl;m;;Ninjas de Yuki;3
Sandayû Asama;H;Pays de la Neige;v;;;m;;Aucun;3
Haido;H;-;v;;;m;;Aucun;3
Temujin;H;-;m;;ep;;;Aucun;3
Kahiko;H;-;v;;;;;Aucun;3
Michiru Tsuki;H;Pays de la Lune;d;;;;Tsuki;Aucun;3
Hikaru Tsuki;H;Pays de la Lune;d;;ar;;Tsuki;Aucun;3
Ishidate;H;-;m;;pt;m;;Aucun;3
# Films Shippuden;2007;fi
Shion;F;Pays des Démons;y;;fu;;;Aucun;2
Taruho;H;Pays des Démons;v;;;m;;Aucun;3
Môryô;H;-;x;;;m;;Aucun;3
Yomi;H;-;n;;me;m;;Aucun;3
Hiruko;H;K;n;;ab;m;;Aucun;2
Amaru;F;Village de l’Aube;v;;me;;;Aucun;3
Shinnô;H;Sora;n;;me+ab;m;;Aucun;3
Mukade;H;S;n;;ma;m;;Aucun;3
Sâra;F;Rôran;d;;;;;Aucun;3
Mui;H;G;m;F;ge;m;;Prison du Sang;3
Ryûzetsu;F;G;m;F;;;;Prison du Sang;3
Muku;H;G;m;;;m;;Prison du Sang;3
Menma Uzumaki;H;K;m;;ji;i;Uzumaki;Monde alternatif;1
# Épisodes de l'anime;2003;fi
Yakumo Kurama;F;K;g;;ge;;Kurama (clan);Aucun;3
Raiga Kurosuki;H;I;n;R;ep;m;;Sept Épéistes de Kiri;2
Ranmaru;H;-;v;;dt+ge;;;Aucun;3
Sanshô;F;-;v;;;;;Aucun;3
Suzumebachi Kamizuru;F;W;m;;in;;Kamizuru;Aucun;3
Jibachi Kamizuru;H;W;m;;in;;Kamizuru;Aucun;3
Kurobachi Kamizuru;H;W;m;;in;;Kamizuru;Aucun;3
Isaribi;F;-;v;E;;;;Aucun;3
Amachi;H;O;m;E;;;;Subordonnés d’Orochimaru;3
Fûma Arashi;H;O;m;;;m;Fûma;Aucun;3
Fûma Sasame;F;O;g;;;;Fûma;Aucun;3
Fûma Kagerô;F;O;m;T;;m;Fûma;Aucun;3
Sumaru;H;Hoshigakure;g;;;;;Aucun;3
Akahoshi;H;Hoshigakure;m;;;i;;Aucun;3
Natsuhi;F;Hoshigakure;m;;;m;;Aucun;3
Guren;F;O;m;;cr;;;Subordonnés d’Orochimaru;2
Yûkimaru;H;O;v;;dt;;;Subordonnés d’Orochimaru;2
Gozu (Guren);H;O;m;T;;m;;Subordonnés d’Orochimaru;3
Rinji;H;O;m;;so;m;;Subordonnés d’Orochimaru;3
Fudô;H;-;n;T;;m;;Aucun;3
Fuka;F;-;n;F+E+T+R+V;ab;m;;Aucun;3
Fuen;F;-;n;T;;m;;Aucun;3
Hotaru Tsuchigumo;F;Pays de l’Eau;m;;fu;;Tsuchigumo;Aucun;3
Shiranami;H;-;n;;;m;;Aucun;3
Mecha-Naruto;N;-;m;;tc+ta;i;;Aucun;2
En no Gyôja;H;-;m;;ge;m;;Aucun;3
Gen'yûmaru;H;O;m;;;m;;Subordonnés d’Orochimaru;3
`;
