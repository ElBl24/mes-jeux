/* Base de personnages Marvel : MCU, X-Men (Fox), films Sony et autres films.
   Une œuvre :      # Titre;année;phase;type      (type : film, serie, ancienne, xmen, sony, autre ; phase 0 = hors MCU)
   Un personnage :  Nom;genre;espèce;type;groupes;pouvoirs;interprète;notoriété;origine
   Groupes et pouvoirs multiples : séparés par +
   Un personnage est rangé sous l'œuvre de sa PREMIÈRE apparition à l'écran.
   genre : H, F, N (autre)          type : h héros, v vilain, a allié, n ambigu
   espèce : hu, am (humain amélioré), mu, as, ou le nom en toutes lettres
   notoriété : 1 célèbre, 2 connu, 3 pointu
   pouvoirs : 0 aucun, te technologie, co combat, fo force, ma magie, en énergie, me mental,
     ta taille, vi vitesse, tr transformation, vo vol, re régénération, ag agilité, se sens,
     tp téléportation, il illusion, in invisible / intangible, vy voyance, gl glace,
     ve végétal, aq aquatique, gr gravité, mg magnétisme, ab absorption, so son, au autre */
const BASE = `
# Iron Man;2008;1;film
Tony Stark / Iron Man;H;hu;h;Avengers+Stark Industries;te+vo+en;Robert Downey Jr.;1;États-Unis
Pepper Potts;F;hu;a;Stark Industries;te;Gwyneth Paltrow;1;États-Unis
James Rhodes / War Machine;H;hu;h;Avengers+Armée américaine;te+vo;Terrence Howard, puis Don Cheadle;1;États-Unis
Obadiah Stane / Iron Monger;H;hu;v;Stark Industries;te+fo+vo;Jeff Bridges;1;États-Unis
Happy Hogan;H;hu;a;Stark Industries;0;Jon Favreau;1;États-Unis
J.A.R.V.I.S.;N;Intelligence artificielle;a;Stark Industries;te;Paul Bettany;2;États-Unis
Ho Yinsen;H;hu;a;Aucun;0;Shaun Toub;2;Afghanistan
Phil Coulson;H;hu;a;S.H.I.E.L.D.;co+te;Clark Gregg;1;États-Unis
Nick Fury;H;hu;a;S.H.I.E.L.D.;co;Samuel L. Jackson;1;États-Unis
Raza;H;hu;v;Dix Anneaux;0;Faran Tahir;3;Afghanistan
Christine Everhart;F;hu;n;Médias;0;Leslie Bibb;3;États-Unis
William Ginter Riva;H;hu;v;Stark Industries;te;Peter Billingsley;3;États-Unis
Abu Bakaar;H;hu;v;Dix Anneaux;0;Sayed Badreya;3;Afghanistan
Major Allen;H;hu;n;Armée américaine;0;Tim Guinee;3;États-Unis
# L'Incroyable Hulk;2008;1;film
Bruce Banner / Hulk;H;am;h;Avengers;fo+tr+re;Edward Norton, puis Mark Ruffalo;1;États-Unis
Betty Ross;F;hu;a;Université;0;Liv Tyler;2;États-Unis
Thaddeus Ross / Red Hulk;H;am;n;Armée américaine+Gouvernement américain;fo+tr+en;William Hurt, puis Harrison Ford;1;États-Unis
Emil Blonsky / Abomination;H;am;v;Armée américaine;fo+tr+re;Tim Roth;1;États-Unis
Samuel Sterns / Le Leader;H;am;v;Université;me;Tim Blake Nelson;2;États-Unis
Leonard Samson;H;hu;a;Université;0;Ty Burrell;3;États-Unis
Kathleen Sparr;F;hu;n;Armée américaine;0;Christina Cabot;3;États-Unis
Joe Greller;H;hu;n;Armée américaine;0;Peter Mensah;3;États-Unis
Stanley;H;hu;a;Aucun;0;Paul Soles;3;États-Unis
Martina;F;hu;a;Aucun;0;Débora Nascimento;3;Brésil
# Iron Man 2;2010;1;film
Natasha Romanoff / Black Widow;F;am;h;Avengers+S.H.I.E.L.D.;co+ag;Scarlett Johansson;1;Russie
Ivan Vanko / Whiplash;H;hu;v;Aucun;te+en;Mickey Rourke;1;Russie
Justin Hammer;H;hu;v;Hammer Industries;te;Sam Rockwell;1;États-Unis
Anton Vanko;H;hu;n;Aucun;te;Evgueni Lazarev;3;Russie
Howard Stark;H;hu;a;Stark Industries+S.H.I.E.L.D.;te;John Slattery / Dominic Cooper;1;États-Unis
Sénateur Stern;H;hu;v;Hydra+Gouvernement américain;0;Garry Shandling;3;États-Unis
# Thor;2011;1;film
Thor;H;as;h;Avengers+Asgard;en+fo+vo;Chris Hemsworth;1;Asgard
Loki;H;Géant des glaces;n;Asgard+Avengers+TVA;ma+il+tr;Tom Hiddleston;1;Jotunheim
Odin;H;as;a;Asgard;ma+en+fo;Anthony Hopkins;1;Asgard
Frigga;F;as;a;Asgard;ma+il;Rene Russo;2;Asgard
Jane Foster / Mighty Thor;F;hu;h;Scientifiques;en+fo+vo;Natalie Portman;1;États-Unis
Erik Selvig;H;hu;a;Scientifiques+S.H.I.E.L.D.;0;Stellan Skarsgård;2;Norvège
Darcy Lewis;F;hu;a;Scientifiques;0;Kat Dennings;2;États-Unis
Heimdall;H;as;h;Asgard;se+tp+co;Idris Elba;1;Asgard
Sif;F;as;h;Asgard;co+fo;Jaimie Alexander;2;Asgard
Volstagg;H;as;h;Asgard;co+fo;Ray Stevenson;2;Asgard
Fandral;H;as;h;Asgard;co+fo;Josh Dallas, puis Zachary Levi;2;Asgard
Hogun;H;as;h;Asgard;co+fo;Tadanobu Asano;2;Asgard
Laufey;H;Géant des glaces;v;Jotunheim;gl+fo;Colm Feore;2;Jotunheim
Clint Barton / Hawkeye;H;hu;h;Avengers+S.H.I.E.L.D.;co+ag;Jeremy Renner;1;États-Unis
Jasper Sitwell;H;hu;v;Hydra+S.H.I.E.L.D.;0;Maximiliano Hernández;2;États-Unis
Isabela Alvarez;F;hu;n;Aucun;0;Adriana Barraza;3;États-Unis
# Captain America : First Avenger;2011;1;film
Steve Rogers / Captain America;H;am;h;Avengers+Commandos Hurlants;fo+co+ag;Chris Evans;1;États-Unis
Bucky Barnes / Le Soldat de l'hiver;H;am;h;Commandos Hurlants+Thunderbolts;fo+co+te;Sebastian Stan;1;États-Unis
Peggy Carter;F;hu;h;S.S.R.+S.H.I.E.L.D.;co;Hayley Atwell;1;Royaume-Uni
Johann Schmidt / Crâne Rouge;H;am;v;Hydra;fo+co;Hugo Weaving, puis Ross Marquand;1;Allemagne
Arnim Zola;H;hu;v;Hydra;te;Toby Jones;2;Suisse
Abraham Erskine;H;hu;a;S.S.R.;0;Stanley Tucci;2;Allemagne
Colonel Chester Phillips;H;hu;a;S.S.R.+Armée américaine;0;Tommy Lee Jones;2;États-Unis
Dum Dum Dugan;H;hu;h;Commandos Hurlants;co;Neal McDonough;2;États-Unis
Gabe Jones;H;hu;h;Commandos Hurlants;co;Derek Luke;3;États-Unis
Jim Morita;H;hu;h;Commandos Hurlants;co;Kenneth Choi;3;États-Unis
James Montgomery Falsworth;H;hu;h;Commandos Hurlants;co;JJ Feild;3;Royaume-Uni
Jacques Dernier;H;hu;h;Commandos Hurlants;co;Bruno Ricci;3;France
Heinz Kruger;H;hu;v;Hydra;co;Richard Armitage;3;Allemagne
Gilmore Hodge;H;hu;n;Armée américaine;0;Lex Shrapnel;3;États-Unis
Sénateur Brandt;H;hu;n;Gouvernement américain;0;Michael Brandon;3;États-Unis
# Avengers;2012;1;film
Maria Hill;F;hu;a;S.H.I.E.L.D.;co;Cobie Smulders;1;États-Unis
Thanos;H;Titan;v;Ordre Noir;fo+en+co;Josh Brolin;1;Titan
L'Autre;H;Extraterrestre;v;Chitauris;me;Alexis Denisof;2;Chitauris (espace)
Gideon Malick;H;hu;v;Hydra+Conseil de sécurité mondial;0;Powers Boothe;3;États-Unis
Conseillère Hawley;F;hu;n;Conseil de sécurité mondial;0;Jenny Agutter;3;Royaume-Uni
Georgi Luchkov;H;hu;v;Aucun;0;Jerzy Skolimowski;3;Russie
# Iron Man 3;2013;2;film
Aldrich Killian;H;am;v;A.I.M.;en+re+fo;Guy Pearce;1;États-Unis
Trevor Slattery;H;hu;n;Dix Anneaux;0;Ben Kingsley;1;Royaume-Uni
Maya Hansen;F;hu;n;A.I.M.;0;Rebecca Hall;2;États-Unis
Harley Keener;H;hu;a;Aucun;0;Ty Simpkins;2;États-Unis
Eric Savin;H;am;v;A.I.M.;en+re;James Badge Dale;3;États-Unis
Ellen Brandt;F;am;v;A.I.M.;en+re;Stéphanie Szostak;3;États-Unis
Président Ellis;H;hu;n;Gouvernement américain;0;William Sadler;3;États-Unis
Vice-président Rodriguez;H;hu;v;Gouvernement américain;0;Miguel Ferrer;3;États-Unis
Jack Taggert;H;am;v;A.I.M.;en;Ashley Hamilton;3;États-Unis
Dr Wu;H;hu;a;Scientifiques;0;Wang Xueqi;3;Chine
# Thor : Le Monde des ténèbres;2013;2;film
Malekith;H;Elfe noir;v;Elfes noirs;en+ma;Christopher Eccleston;2;Svartalfheim
Algrim / Kurse;H;Elfe noir;v;Elfes noirs;fo+tr;Adewale Akinnuoye-Agbaje;3;Svartalfheim
Ian Boothby;H;hu;a;Scientifiques;0;Jonathan Howard;3;Royaume-Uni
Eir;F;as;a;Asgard;re;Alice Krige;3;Asgard
Richard;H;hu;n;Aucun;0;Chris O'Dowd;3;Royaume-Uni
Taneleer Tivan / Le Collectionneur;H;Ancien de l'Univers;n;Knowhere;0;Benicio del Toro;1;Knowhere
# Captain America : Le Soldat de l'hiver;2014;2;film
Sam Wilson / Le Faucon / Captain America;H;hu;h;Avengers+Armée américaine;te+vo+co;Anthony Mackie;1;États-Unis
Alexander Pierce;H;hu;v;Hydra+S.H.I.E.L.D.;0;Robert Redford;2;États-Unis
Brock Rumlow / Crossbones;H;hu;v;Hydra+S.H.I.E.L.D.;co;Frank Grillo;2;États-Unis
Sharon Carter / Agent 13;F;hu;n;S.H.I.E.L.D.+C.I.A.;co;Emily VanCamp;2;États-Unis
Georges Batroc;H;hu;v;Aucun;co;Georges St-Pierre;2;Algérie
Jack Rollins;H;hu;v;Hydra;co;Callan Mulvey;3;États-Unis
Baron Wolfgang von Strucker;H;hu;v;Hydra;0;Thomas Kretschmann;2;Allemagne
Dr List;H;hu;v;Hydra;0;Henry Goodman;3;Allemagne
Conseiller Singh;H;hu;n;Conseil de sécurité mondial;0;Bernard White;3;Inde
# Les Gardiens de la Galaxie;2014;2;film
Peter Quill / Star-Lord;H;Humain-Céleste;h;Gardiens de la Galaxie+Ravageurs;te+co+vo;Chris Pratt;1;États-Unis
Gamora;F;Zehobereï;h;Gardiens de la Galaxie+Ravageurs;co+fo+ag;Zoe Saldaña;1;Zen-Whoberi
Drax;H;Kylosien;h;Gardiens de la Galaxie;fo+co;Dave Bautista;1;Kylos
Rocket;H;Animal modifié;h;Gardiens de la Galaxie+Avengers;te+co;Bradley Cooper;1;Halfworld
Groot;H;Flora colossus;h;Gardiens de la Galaxie;ve+re+fo;Vin Diesel;1;Planète X
Nebula;F;Luphomoïde;h;Gardiens de la Galaxie+Avengers;te+co+re;Karen Gillan;1;Luphom
Ronan l'Accusateur;H;Kree;v;Empire Kree;en+fo;Lee Pace;1;Hala
Yondu Udonta;H;Centaurien;n;Ravageurs;te+me;Michael Rooker;1;Centauri-IV
Kraglin Obfonteri;H;Xandarien;a;Ravageurs+Gardiens de la Galaxie;te;Sean Gunn;2;Xandar
Korath;H;Kree;v;Empire Kree;te;Djimon Hounsou;2;Hala
Nova Prime Irani Rael;F;Xandarien;a;Nova Corps;0;Glenn Close;2;Xandar
Rhomann Dey;H;Xandarien;a;Nova Corps;co;John C. Reilly;2;Xandar
Garthan Saal;H;Xandarien;a;Nova Corps;co;Peter Serafinowicz;3;Xandar
Carina;F;Krylorien;n;Knowhere;0;Ophelia Lovibond;3;Krylor
Meredith Quill;F;hu;n;Aucun;0;Laura Haddock;2;États-Unis
Howard le Canard;H;Extraterrestre;n;Knowhere;0;Seth Green;2;Duckworld
Bereet;F;Krylorien;n;Aucun;0;Melia Kreiling;3;Krylor
Le Courtier;H;Xandarien;n;Aucun;0;Christopher Fairbank;3;Xandar
Horuz;H;Extraterrestre;n;Ravageurs;co;Ralph Ineson;3;Espace (inconnue)
# Avengers : L'Ère d'Ultron;2015;2;film
Wanda Maximoff / Scarlet Witch;F;am;n;Avengers;ma+me+vo;Elizabeth Olsen;1;Sokovie
Pietro Maximoff / Quicksilver;H;am;h;Avengers;vi;Aaron Taylor-Johnson;1;Sokovie
Ultron;H;Androïde;v;Aucun;te+vo+fo;James Spader;1;États-Unis
Vision;H;Androïde;h;Avengers;en+vo+in;Paul Bettany;1;États-Unis
F.R.I.D.A.Y.;F;Intelligence artificielle;a;Stark Industries;te;Kerry Condon;2;Irlande
Ulysses Klaue;H;hu;v;Aucun;te;Andy Serkis;1;Afrique du Sud
Helen Cho;F;hu;a;Scientifiques;0;Claudia Kim;2;Corée du Sud
Laura Barton;F;hu;a;Famille Barton;0;Linda Cardellini;2;États-Unis
Madame B.;F;hu;v;Chambre Rouge;0;Julie Delpy;3;Russie
Lila Barton;F;hu;a;Famille Barton;0;Ava Russo;3;États-Unis
Cooper Barton;H;hu;a;Famille Barton;0;Ben Sakamoto;3;États-Unis
# Ant-Man;2015;2;film
Scott Lang / Ant-Man;H;hu;h;Avengers+Famille Pym-Lang;ta+te+co;Paul Rudd;1;États-Unis
Hank Pym;H;hu;h;S.H.I.E.L.D.+Famille Pym-Lang;ta+te;Michael Douglas;1;États-Unis
Hope van Dyne / La Guêpe;F;hu;h;Avengers+Famille Pym-Lang;ta+vo+te;Evangeline Lilly;1;États-Unis
Darren Cross / Yellowjacket / M.O.D.O.K.;H;hu;v;Pym Technologies;ta+te+vo;Corey Stoll;1;États-Unis
Cassie Lang;F;hu;h;Famille Pym-Lang;ta+te;Abby Ryder Fortson, puis Kathryn Newton;1;États-Unis
Luis;H;hu;a;X-Con;0;Michael Peña;1;États-Unis
Kurt;H;hu;a;X-Con;te;David Dastmalchian;2;États-Unis
Dave;H;hu;a;X-Con;0;T.I.;2;États-Unis
Jim Paxton;H;hu;a;Police;0;Bobby Cannavale;2;États-Unis
Maggie Lang;F;hu;a;Famille Pym-Lang;0;Judy Greer;2;États-Unis
Mitchell Carson;H;hu;v;Hydra+S.H.I.E.L.D.;0;Martin Donovan;3;États-Unis
Gale;H;hu;a;Police;0;Wood Harris;3;États-Unis
Dale;H;hu;n;Aucun;0;Gregg Turkington;3;États-Unis
# Captain America : Civil War;2016;3;film
T'Challa / Black Panther;H;am;h;Wakanda+Avengers;fo+co+te;Chadwick Boseman;1;Wakanda
Peter Parker / Spider-Man;H;am;h;Avengers;fo+ag+se;Tom Holland;1;États-Unis
Helmut Zemo;H;hu;v;Sokovie;co;Daniel Brühl;1;Sokovie
May Parker;F;hu;a;Famille Parker;0;Marisa Tomei;1;États-Unis
Everett K. Ross;H;hu;a;C.I.A.;0;Martin Freeman;1;États-Unis
T'Chaka;H;am;a;Wakanda;fo;John Kani;2;Wakanda
Ayo;F;hu;h;Wakanda+Dora Milaje;co;Florence Kasumba;2;Wakanda
Miriam Sharpe;F;hu;n;Aucun;0;Alfre Woodard;3;États-Unis
Vasily Karpov;H;hu;v;Hydra;0;Gene Farber;3;Russie
Maria Stark;F;hu;n;Famille Stark;0;Hope Davis;3;États-Unis
# Doctor Strange;2016;3;film
Stephen Strange / Doctor Strange;H;hu;h;Maîtres des Arts Mystiques+Avengers;ma+tp+vo;Benedict Cumberbatch;1;États-Unis
Wong;H;hu;h;Maîtres des Arts Mystiques;ma+tp;Benedict Wong;1;Népal
L'Ancien;F;hu;h;Maîtres des Arts Mystiques;ma+tp;Tilda Swinton;1;Celtes (Europe)
Karl Mordo;H;hu;n;Maîtres des Arts Mystiques;ma+co;Chiwetel Ejiofor;1;Royaume-Uni
Christine Palmer;F;hu;a;Hôpital;0;Rachel McAdams;1;États-Unis
Kaecilius;H;hu;v;Zélotes;ma;Mads Mikkelsen;2;Danemark
Dormammu;H;Entité cosmique;v;Dimension Noire;ma+en;Benedict Cumberbatch;1;Dimension Noire
Nicodemus West;H;hu;n;Hôpital;0;Michael Stuhlbarg;2;États-Unis
Jonathan Pangborn;H;hu;n;Maîtres des Arts Mystiques;ma;Benjamin Bratt;3;États-Unis
Lucian;H;hu;v;Zélotes;ma;Scott Adkins;3;Royaume-Uni
Daniel Drumm;H;hu;a;Maîtres des Arts Mystiques;ma;Mark Anthony Brighton;3;Royaume-Uni
# Les Gardiens de la Galaxie Vol. 2;2017;3;film
Mantis;F;Humanoïde-Céleste;h;Gardiens de la Galaxie;me+se;Pom Klementieff;1;Planète d'Ego
Ego;H;Céleste;v;Aucun;tr+en+re;Kurt Russell;1;Planète d'Ego
Ayesha;F;Souverain;v;Souverains;0;Elizabeth Debicki;2;Monde des Souverains
Taserface;H;Extraterrestre;v;Ravageurs;co;Chris Sullivan;2;Espace (inconnue)
Stakar Ogord;H;Arcturien;n;Ravageurs;en+vo;Sylvester Stallone;2;Arcturus
Martinex;H;Pluvien;n;Ravageurs;gl;Michael Rosenbaum;3;Pluton
Aleta Ogord;F;Arcturien;n;Ravageurs;en;Michelle Yeoh;3;Arcturus
Charlie-27;H;Jovien;n;Ravageurs;fo;Ving Rhames;3;Jupiter
Mainframe;F;Androïde;n;Ravageurs;te;Miley Cyrus, puis Tara Strong;3;États-Unis
L'amiral souverain;H;Souverain;n;Souverains;0;Ben Browder;3;Monde des Souverains
# Spider-Man : Homecoming;2017;3;film
Ned Leeds;H;hu;a;Lycée Midtown;ma+tp;Jacob Batalon;1;États-Unis
Michelle Jones-Watson / MJ;F;hu;a;Lycée Midtown;0;Zendaya;1;États-Unis
Adrian Toomes / Le Vautour;H;hu;v;Équipe de Toomes;te+vo;Michael Keaton;1;États-Unis
Liz Allan;F;hu;a;Lycée Midtown;0;Laura Harrier;2;États-Unis
Flash Thompson;H;hu;n;Lycée Midtown;0;Tony Revolori;2;États-Unis
Herman Schultz / Shocker;H;hu;v;Équipe de Toomes;te;Bokeem Woodbine;2;États-Unis
Phineas Mason / Le Bricoleur;H;hu;v;Équipe de Toomes;te;Michael Chernus;3;États-Unis
Jackson Brice / Shocker;H;hu;v;Équipe de Toomes;te;Logan Marshall-Green;3;États-Unis
Mac Gargan;H;hu;v;Aucun;0;Michael Mando;2;États-Unis
Aaron Davis;H;hu;n;Aucun;0;Donald Glover;2;États-Unis
Betty Brant;F;hu;a;Lycée Midtown;0;Angourie Rice;2;États-Unis
Roger Harrington;H;hu;a;Lycée Midtown;0;Martin Starr;2;États-Unis
Karen;F;Intelligence artificielle;a;Stark Industries;te;Jennifer Connelly;2;États-Unis
Anne Marie Hoag;F;hu;n;Damage Control;0;Tyne Daly;3;États-Unis
Principal Morita;H;hu;n;Lycée Midtown;0;Kenneth Choi;3;États-Unis
Coach Wilson;H;hu;n;Lycée Midtown;0;Hannibal Buress;3;États-Unis
Abe Brown;H;hu;a;Lycée Midtown;0;Abraham Attah;3;États-Unis
Cindy Moon;F;hu;a;Lycée Midtown;0;Tiffany Espensen;3;États-Unis
M. Delmar;H;hu;a;Aucun;0;Hemky Madera;3;États-Unis
Doris Toomes;F;hu;n;Aucun;0;Garcelle Beauvais;3;États-Unis
# Thor : Ragnarok;2017;3;film
Hela;F;as;v;Asgard;ma+fo+re;Cate Blanchett;1;Asgard
Valkyrie;F;as;h;Asgard+Valkyries;fo+co;Tessa Thompson;1;Asgard
Le Grand Maître;H;Ancien de l'Univers;n;Sakaar;0;Jeff Goldblum;1;Sakaar
Korg;H;Kronan;h;Asgard+Sakaar;fo;Taika Waititi;1;Kronan
Skurge;H;as;n;Asgard;co;Karl Urban;2;Asgard
Surtur;H;Démon de feu;v;Muspelheim;en+fo;Clancy Brown;2;Muspelheim
Topaz;F;Extraterrestre;v;Sakaar;0;Rachel House;2;Sakaar
# Black Panther;2018;3;film
Erik Killmonger;H;am;v;Wakanda;fo+co;Michael B. Jordan;1;États-Unis
Shuri / Black Panther;F;am;h;Wakanda;te+fo+co;Letitia Wright;1;Wakanda
Okoye;F;hu;h;Wakanda+Dora Milaje;co;Danai Gurira;1;Wakanda
Nakia;F;hu;h;Wakanda;co;Lupita Nyong'o;1;Wakanda
M'Baku;H;hu;h;Wakanda+Jabari;co;Winston Duke;1;Wakanda
Ramonda;F;hu;a;Wakanda;0;Angela Bassett;1;Wakanda
W'Kabi;H;hu;n;Wakanda;co;Daniel Kaluuya;2;Wakanda
Zuri;H;hu;a;Wakanda;0;Forest Whitaker;2;Wakanda
N'Jobu;H;hu;n;Wakanda;0;Sterling K. Brown;2;Wakanda
Linda;F;hu;v;Aucun;co;Nabiyah Be;3;États-Unis
L'ancienne des Marchands;F;hu;n;Wakanda;0;Dorothy Steel;3;Wakanda
L'ancien de la Rivière;H;hu;n;Wakanda;0;Isaach de Bankolé;3;Wakanda
# Avengers : Infinity War;2018;3;film
Ebony Maw;H;Extraterrestre;v;Ordre Noir;me+ma;Tom Vaughan-Lawlor;1;Espace (inconnue)
Proxima Midnight;F;Extraterrestre;v;Ordre Noir;co;Carrie Coon;2;Espace (inconnue)
Corvus Glaive;H;Extraterrestre;v;Ordre Noir;co;Michael James Shaw;2;Espace (inconnue)
Eitri;H;Nain;a;Nidavellir;te;Peter Dinklage;2;Nidavellir
# Ant-Man et la Guêpe;2018;3;film
Ava Starr / Ghost;F;am;n;S.H.I.E.L.D.+Thunderbolts;in+co;Hannah John-Kamen;1;Argentine
Bill Foster;H;hu;a;Université+S.H.I.E.L.D.;0;Laurence Fishburne;2;États-Unis
Janet van Dyne;F;am;h;Famille Pym-Lang+S.H.I.E.L.D.;ta+en+vo;Michelle Pfeiffer;1;États-Unis
Sonny Burch;H;hu;v;Aucun;0;Walton Goggins;2;États-Unis
Jimmy Woo;H;hu;a;F.B.I.;0;Randall Park;1;États-Unis
Uzman;H;hu;v;Aucun;0;Divian Ladwa;3;États-Unis
Stoltz;H;hu;v;F.B.I.;0;Sean Kleier;3;États-Unis
Elihas Starr;H;hu;n;S.H.I.E.L.D.;0;Michael Cerveris;3;États-Unis
# Captain Marvel;2019;3;film
Carol Danvers / Captain Marvel;F;am;h;Avengers+Starforce;en+vo+fo;Brie Larson;1;États-Unis
Talos;H;Skrull;a;Skrulls;tr+co;Ben Mendelsohn;1;Skrullos
Maria Rambeau;F;hu;a;S.W.O.R.D.+Armée américaine;0;Lashana Lynch;2;États-Unis
Monica Rambeau;F;am;h;S.W.O.R.D.;en+in+vo;Akira Akbar, puis Teyonah Parris;1;États-Unis
Yon-Rogg;H;Kree;v;Starforce+Empire Kree;co;Jude Law;2;Hala
Mar-Vell / Wendy Lawson;F;Kree;a;Empire Kree;0;Annette Bening;2;Hala
L'Intelligence Suprême;N;Intelligence artificielle;v;Empire Kree;me;Annette Bening;3;Hala
Minn-Erva;F;Kree;v;Starforce;co;Gemma Chan;3;Hala
Att-Lass;H;Kree;v;Starforce;co;Algenis Perez Soto;3;Hala
Bron-Char;H;Kree;v;Starforce;co;Rune Temte;3;Hala
Soren;F;Skrull;a;Skrulls;tr;Sharon Blynn;3;Skrullos
G'iah;F;Skrull;h;Skrulls;tr+en+fo;Emilia Clarke;2;Skrullos
# Avengers : Endgame;2019;3;film
Morgan Stark;F;hu;a;Famille Stark;0;Lexi Rabe;2;États-Unis
Akihiko;H;hu;v;Yakuza;co;Hiroyuki Sanada;3;Japon
# Spider-Man : Far From Home;2019;3;film
Quentin Beck / Mysterio;H;hu;v;Anciens de Stark Industries;te+il;Jake Gyllenhaal;1;États-Unis
Brad Davis;H;hu;n;Lycée Midtown;0;Remy Hii;2;États-Unis
Julius Dell;H;hu;a;Lycée Midtown;0;J. B. Smoove;2;États-Unis
Dimitri;H;hu;a;S.H.I.E.L.D.;0;Numan Acar;3;États-Unis
E.D.I.T.H.;F;Intelligence artificielle;n;Stark Industries;te;Dawn Michelle King;2;États-Unis
Janice Lincoln;F;hu;v;Anciens de Stark Industries;te;Claire Rushbrook;3;Royaume-Uni
Guterman;H;hu;v;Anciens de Stark Industries;te;Nicholas Gleaves;3;Royaume-Uni
# WandaVision;2021;4;serie
Agatha Harkness;F;Sorcière;n;Coven d'Agatha+Coven de Salem;ma+vo;Kathryn Hahn;1;États-Unis
Billy Maximoff / Wiccan;H;Sorcière;h;Famille Maximoff+Coven d'Agatha;ma+me;Julian Hilliard, puis Joe Locke;1;États-Unis
Tommy Maximoff / Speed;H;am;h;Famille Maximoff;vi;Jett Klyne;2;États-Unis
Vision blanc;H;Androïde;n;S.W.O.R.D.;en+vo+in;Paul Bettany;2;États-Unis
Tyler Hayward;H;hu;v;S.W.O.R.D.;0;Josh Stamberg;2;États-Unis
Ralph Bohner;H;hu;n;Westview;0;Evan Peters;2;États-Unis
Dottie Jones / Sarah Proctor;F;hu;n;Westview;0;Emma Caulfield Ford;2;États-Unis
Mme Hart / Sharon Davis;F;hu;n;Westview;0;Debra Jo Rupp;2;États-Unis
Arthur Hart / Todd Davis;H;hu;n;Westview;0;Fred Melamed;3;États-Unis
Norm / Abhilash Tandon;H;hu;n;Westview;0;Asif Ali;3;États-Unis
Herb / John Collins;H;hu;n;Westview;0;David Payton;3;États-Unis
Beverly / Isabel Matsueida;F;hu;n;Westview;0;Jolene Purdy;3;États-Unis
Phil Jones / Harold Proctor;H;hu;n;Westview;0;David Lengel;3;États-Unis
Evanora Harkness;F;Sorcière;v;Coven de Salem;ma;Kate Forbes;3;États-Unis
# Falcon et le Soldat de l'hiver;2021;4;serie
John Walker / U.S. Agent;H;am;n;Armée américaine+Thunderbolts;fo+co;Wyatt Russell;1;États-Unis
Lemar Hoskins / Battlestar;H;hu;a;Armée américaine;co;Clé Bennett;2;États-Unis
Karli Morgenthau;F;am;v;Flag Smashers;fo;Erin Kellyman;2;États-Unis
Valentina Allegra de Fontaine;F;hu;v;C.I.A.;0;Julia Louis-Dreyfus;1;Italie
Joaquin Torres / Le Faucon;H;hu;h;Armée américaine;te+vo;Danny Ramirez;1;États-Unis
Isaiah Bradley;H;am;h;Armée américaine;fo;Carl Lumbly;2;États-Unis
Sarah Wilson;F;hu;a;Famille Wilson;0;Adepero Oduye;2;États-Unis
Eli Bradley;H;hu;a;Famille Bradley;0;Elijah Richardson;3;États-Unis
Dovich;H;am;v;Flag Smashers;fo;Desmond Chiam;3;États-Unis
Gigi;F;am;v;Flag Smashers;fo;Dani Deetté;3;États-Unis
Wilfred Nagel;H;hu;v;Madripoor;0;Olli Haaskivi;3;États-Unis
Selby;F;hu;v;Madripoor;0;Imelda Corcoran;3;Royaume-Uni
Christina Raynor;F;hu;n;Gouvernement américain;0;Amy Aquino;3;États-Unis
Yori Nakajima;H;hu;n;Aucun;0;Ken Takemoto;3;Japon
Leah;F;hu;n;Aucun;0;Miki Ishikawa;3;États-Unis
Olivia Walker;F;hu;a;Aucun;0;Gabrielle Byndloss;3;États-Unis
# Loki (série);2021;4;serie
Mobius M. Mobius;H;hu;a;TVA;0;Owen Wilson;1;TVA
Sylvie;F;Géant des glaces;n;Variants;ma+me+co;Sophia Di Martino;1;Jotunheim
Ravonna Renslayer;F;hu;v;TVA;0;Gugu Mbatha-Raw;1;TVA
Chasseuse B-15;F;hu;a;TVA;co;Wunmi Mosaku;2;TVA
Miss Minutes;F;Intelligence artificielle;v;TVA;te;Tara Strong;1;TVA
Celui qui demeure;H;hu;n;TVA+Kangs;te+vy;Jonathan Majors;1;TVA
Casey;H;hu;a;TVA;0;Eugene Cordero;2;TVA
Chasseuse C-20;F;hu;n;TVA;co;Sasha Lane;3;TVA
Loki classique;H;Géant des glaces;h;Variants;ma+il;Richard E. Grant;2;Jotunheim
Kid Loki;H;Géant des glaces;a;Variants;ma+il;Jack Veal;2;Jotunheim
Loki vantard;H;Géant des glaces;n;Variants;co;DeObia Oparei;3;Jotunheim
Président Loki;H;Géant des glaces;v;Variants;ma+il;Tom Hiddleston;2;Jotunheim
Ouroboros / O.B.;H;hu;a;TVA;te;Ke Huy Quan;1;TVA
Victor Timely;H;hu;n;Kangs;te;Jonathan Majors;2;États-Unis
Chasseur X-5 / Brad Wolfe;H;hu;n;TVA;co;Rafael Casal;2;TVA
Générale Dox;F;hu;v;TVA;co;Kate Dickie;3;TVA
Juge Gamble;F;hu;n;TVA;0;Liz Carr;3;TVA
# Black Widow;2021;4;film
Yelena Belova;F;hu;h;Chambre Rouge+Thunderbolts;co;Florence Pugh;1;Russie
Alexei Shostakov / Red Guardian;H;am;h;Thunderbolts;fo+co;David Harbour;1;Russie
Melina Vostokoff;F;hu;a;Chambre Rouge;co;Rachel Weisz;2;Russie
Général Dreykov;H;hu;v;Chambre Rouge;0;Ray Winstone;2;Russie
Antonia Dreykov / Taskmaster;F;am;n;Chambre Rouge+Thunderbolts;co;Olga Kurylenko;2;Russie
Rick Mason;H;hu;a;Aucun;0;O-T Fagbenle;2;États-Unis
Oksana;F;hu;n;Chambre Rouge;co;Michelle Lee;3;Russie
# What If...?;2021;4;serie
Uatu / Le Gardien;H;Gardien cosmique;a;Gardiens cosmiques;se+en;Jeffrey Wright;1;Espace (inconnue)
Captain Carter;F;am;h;Gardiens du Multivers;fo;Hayley Atwell;1;Royaume-Uni
Doctor Strange Suprême;H;hu;n;Gardiens du Multivers;ma;Benedict Cumberbatch;2;Univers alternatif
Kahhori;F;am;h;Gardiens du Multivers;en+tp+vo;Devery Jacobs;2;États-Unis
Infinity Ultron;H;Androïde;v;Aucun;en+vo+te;Ross Marquand;2;Univers alternatif
L'Éminence;H;Gardien cosmique;v;Gardiens cosmiques;se+en;Jason Isaacs;3;Espace (inconnue)
Byrdie;F;Hybride;h;Aucun;ag;Natasha Lyonne;3;États-Unis
# Shang-Chi et la Légende des Dix Anneaux;2021;4;film
Shang-Chi;H;am;h;Ta Lo;en+co;Simu Liu;1;Chine
Katy Chen;F;hu;a;Ta Lo;0;Awkwafina;1;États-Unis
Xu Wenwu / Le Mandarin;H;am;v;Dix Anneaux;en+co+re;Tony Leung Chiu-wai;1;Chine
Xu Xialing;F;hu;n;Dix Anneaux;co;Meng'er Zhang;2;Chine
Ying Li;F;am;a;Ta Lo;en;Fala Chen;2;Ta Lo
Ying Nan;F;hu;a;Ta Lo;co;Michelle Yeoh;2;Ta Lo
Razor Fist;H;hu;v;Dix Anneaux;te;Florian Munteanu;2;États-Unis
Jon Jon;H;hu;n;Golden Daggers;0;Ronny Chieng;3;États-Unis
Guang Bo;H;hu;a;Ta Lo;co;Yuen Wah;3;Ta Lo
La grand-mère de Katy;F;hu;a;Aucun;0;Tsai Chin;3;Chine
Klev;H;hu;n;Médias;0;Zach Cherry;3;États-Unis
Soo;F;hu;a;Aucun;0;Stephanie Hsu;3;États-Unis
John;H;hu;a;Aucun;0;Kunal Dudheker;3;États-Unis
# Les Éternels;2021;4;film
Sersi;F;Éternel;h;Éternels;tr;Gemma Chan;1;Olympia
Ikaris;H;Éternel;v;Éternels;en+vo+fo;Richard Madden;1;Olympia
Thena;F;Éternel;h;Éternels;co;Angelina Jolie;1;Olympia
Ajak;F;Éternel;h;Éternels;re;Salma Hayek;2;Olympia
Kingo;H;Éternel;h;Éternels;en;Kumail Nanjiani;1;Olympia
Sprite;F;Éternel;n;Éternels;il;Lia McHugh;2;Olympia
Phastos;H;Éternel;h;Éternels;te;Brian Tyree Henry;2;Olympia
Makkari;F;Éternel;h;Éternels;vi;Lauren Ridloff;2;Olympia
Druig;H;Éternel;h;Éternels;me;Barry Keoghan;1;Olympia
Gilgamesh;H;Éternel;h;Éternels;fo;Don Lee;2;Olympia
Dane Whitman;H;hu;a;Aucun;0;Kit Harington;2;Royaume-Uni
Karun Patel;H;hu;a;Aucun;0;Harish Patel;2;Inde
Kro;H;Déviant;v;Déviants;tr+fo;Bill Skarsgård;2;Espace (inconnue)
Arishem;H;Céleste;n;Célestes;en;David Kaye;2;Espace (inconnue)
Éros / Starfox;H;Éternel;n;Éternels;me;Harry Styles;2;Olympia
Pip le Troll;H;Troll;n;Aucun;ma;Patton Oswalt;2;Espace (inconnue)
Ben;H;hu;a;Aucun;0;Haaz Sleiman;3;États-Unis
Jack;H;hu;a;Aucun;0;Esai Daniel Cross;3;Royaume-Uni
Blade (voix, Mahershala Ali);H;Dhampire;h;Aucun;fo+co+re;Mahershala Ali;2;États-Unis
# Hawkeye;2021;4;serie
Kate Bishop / Hawkeye;F;hu;h;Aucun;co;Hailee Steinfeld;1;États-Unis
Eleanor Bishop;F;hu;v;Bishop Security;0;Vera Farmiga;2;États-Unis
Jack Duquesne / Swordsman;H;hu;a;Aucun;co;Tony Dalton;2;États-Unis
Maya Lopez / Echo;F;hu;n;Mafia des survêtements+Choctaws;co+ag;Alaqua Cox;1;États-Unis
Kazi Kazimierczak;H;hu;v;Mafia des survêtements;co;Fra Fee;2;États-Unis
Nathaniel Barton;H;hu;a;Famille Barton;0;Cade Woodward;3;États-Unis
Grills;H;hu;a;Rôlistes de New York;0;Clayton English;3;États-Unis
Wendy Conrad;F;hu;a;Rôlistes de New York;0;Adetinpo Thomas;3;États-Unis
Armand Duquesne III;H;hu;n;Aucun;0;Simon Callow;3;États-Unis
Ivan;H;hu;v;Mafia des survêtements;0;Aleks Paunovic;3;États-Unis
Tomas;H;hu;v;Mafia des survêtements;0;Piotr Adamczyk;3;États-Unis
William Lopez;H;hu;n;Mafia des survêtements+Choctaws;0;Zahn McClarnon;3;États-Unis
# Spider-Man : No Way Home;2021;4;film
Agent P. Cleary;H;hu;n;Damage Control;0;Arian Moayed;2;États-Unis
Vice-chancelière du MIT;F;hu;n;Université;0;Paula Newsome;3;États-Unis
# Moon Knight;2022;4;serie
Marc Spector / Moon Knight;H;am;h;Avatars des dieux égyptiens;fo+co+re;Oscar Isaac;1;États-Unis
Steven Grant / Mr. Knight;H;am;h;Avatars des dieux égyptiens;fo+co+re;Oscar Isaac;1;États-Unis
Jake Lockley;H;am;n;Avatars des dieux égyptiens;co;Oscar Isaac;2;États-Unis
Layla El-Faouly / Scarlet Scarab;F;am;h;Avatars des dieux égyptiens;te+co+vo;May Calamawy;2;Égypte
Arthur Harrow;H;hu;v;Disciples d'Ammit;ma;Ethan Hawke;1;États-Unis
Khonshu;H;Dieu;n;Dieux égyptiens;ma;F. Murray Abraham;1;Égypte
Taweret;F;Dieu;a;Dieux égyptiens;ma;Antonia Salib;2;Égypte
Ammit;F;Dieu;v;Dieux égyptiens;ma;Saba Mubarak;2;Égypte
Donna;F;hu;n;Musée;0;Lucy Thackeray;3;Royaume-Uni
Anton Mogart;H;hu;v;Aucun;0;Gaspard Ulliel;3;France
Wendy Spector;F;hu;v;Famille Spector;0;Fernanda Andrade;3;États-Unis
Elias Spector;H;hu;n;Famille Spector;0;Rey Lucas;3;États-Unis
Selim;H;hu;n;Avatars des dieux égyptiens;ma;Khalid Abdalla;3;Égypte
Yatzil;F;hu;a;Avatars des dieux égyptiens;ma;Diana Bermudez;3;Égypte
# Doctor Strange in the Multiverse of Madness;2022;4;film
America Chavez;F;am;h;Maîtres des Arts Mystiques;tp+fo;Xochitl Gomez;1;Utopian Parallel
Charles Xavier (Terre-838);H;mu;a;Illuminati;me;Patrick Stewart;1;Royaume-Uni
Reed Richards (Terre-838);H;am;h;Illuminati;tr;John Krasinski;1;États-Unis
Blackagar Boltagon (Terre-838);H;Inhumain;h;Illuminati;en;Anson Mount;2;États-Unis
Maria Rambeau / Captain Marvel (Terre-838);F;am;h;Illuminati;en;Lashana Lynch;2;États-Unis
Christine Palmer (Terre-838);F;hu;a;Illuminati;0;Rachel McAdams;2;Royaume-Uni
Clea;F;Extraterrestre;n;Dimension Noire;ma;Charlize Theron;2;Dimension Noire
Rintrah;H;R'Vaalien;a;Maîtres des Arts Mystiques;ma;Adam Hugill;3;R'Vaal
Sara;F;hu;a;Maîtres des Arts Mystiques;ma;Sheila Atim;3;Népal
Pizza Poppa;H;hu;n;Aucun;0;Bruce Campbell;2;États-Unis
Charlie;H;hu;n;Hôpital;0;Ako Mitchell;3;États-Unis
# Ms. Marvel;2022;4;serie
Kamala Khan / Ms. Marvel;F;mu;h;Famille Khan;en+tr;Iman Vellani;1;États-Unis
Bruno Carrelli;H;hu;a;Lycée Coles;te;Matt Lintz;2;États-Unis
Nakia Bahadir;F;hu;a;Lycée Coles;0;Yasmeen Fletcher;2;États-Unis
Muneeba Khan;F;hu;a;Famille Khan;0;Zenobia Shroff;2;Pakistan
Yusuf Khan;H;hu;a;Famille Khan;0;Mohan Kapur;2;Pakistan
Aamir Khan;H;hu;a;Famille Khan;0;Saagar Shaikh;2;États-Unis
Kamran;H;Djinn;n;Clandestins;en;Rish Shah;2;Dimension Noor
Najma;F;Djinn;v;Clandestins;co;Nimra Bucha;2;Dimension Noor
Sana;F;hu;a;Famille Khan;0;Samina Ahmed;3;Pakistan
Aisha;F;Djinn;a;Clandestins+Famille Khan;en;Mehwish Hayat;3;Pakistan
Hasan;H;hu;a;Famille Khan;0;Fawad Khan;3;Pakistan
Kareem;H;hu;h;Dagues Rouges;co;Aramis Knight;3;Pakistan
Waleed;H;hu;h;Dagues Rouges;co;Farhan Akhtar;3;Pakistan
Zoe Zimmer;F;hu;n;Lycée Coles;0;Laurel Marsden;3;États-Unis
Tyesha Hillman;F;hu;a;Famille Khan;0;Travina Springer;3;États-Unis
Agent Sadie Deever;F;hu;v;Damage Control;0;Alysia Reiner;3;États-Unis
Cheikh Abdullah;H;hu;a;Aucun;0;Laith Nakli;3;États-Unis
M. Wilson;H;hu;n;Lycée Coles;0;Jordan Firstman;3;États-Unis
# Thor : Love and Thunder;2022;4;film
Gorr le Boucher des dieux;H;Extraterrestre;v;Aucun;ma+co;Christian Bale;1;Espace (inconnue)
Zeus;H;Dieu;n;Olympe;en+fo;Russell Crowe;1;Olympe
Hercule;H;Dieu;v;Olympe;fo;Brett Goldstein;2;Olympe
Axl Heimdallson;H;as;a;Asgard;se;Kieron L. Dyer;2;Asgard
Love;F;Extraterrestre;h;Asgard;en+fo;India Rose Hemsworth;2;Espace (inconnue)
Rapu;H;Dieu;v;Aucun;ma;Jonathan Brugh;3;États-Unis
Roi Yakan;H;Extraterrestre;n;Indigarr;0;Stephen Curry;3;Indigarr
# She-Hulk : Avocate;2022;4;serie
Jennifer Walters / She-Hulk;F;am;h;GLK&H;fo+tr+re;Tatiana Maslany;1;États-Unis
Nikki Ramos;F;hu;a;GLK&H;0;Ginger Gonzaga;2;États-Unis
Augustus « Pug » Pugliese;H;hu;a;GLK&H;0;Josh Segarra;2;États-Unis
Titania;F;am;v;Aucun;fo;Jameela Jamil;2;États-Unis
Mallory Book;F;hu;n;GLK&H;0;Renée Elise Goldsberry;3;États-Unis
Holden Holliway;H;hu;n;GLK&H;0;Steve Coulter;3;États-Unis
Todd Phelps / HulkKing;H;hu;v;Intelligencia;0;Jon Bass;3;États-Unis
Madisynn King;F;hu;n;Aucun;0;Patty Guggenheim;2;États-Unis
Donny Blaze;H;hu;n;Aucun;ma;Rhys Coiro;3;États-Unis
Luke Jacobson;H;hu;n;Aucun;te;Griffin Matthews;3;États-Unis
Eugene Patilio / Leap-Frog;H;hu;n;Aucun;te;Brandon Stanley;3;États-Unis
Morris Walters;H;hu;a;Famille Walters;0;Mark Linn-Baker;3;États-Unis
Elaine Walters;F;hu;a;Famille Walters;0;Tess Malis Kincaid;3;États-Unis
Dennis Bukowski;H;hu;n;Aucun;0;Drew Matthews;3;États-Unis
Man-Bull;H;am;n;Retraite de Blonsky;tr;Nathan Hurd;3;États-Unis
El Águila;H;hu;n;Retraite de Blonsky;co;Joseph Castillo-Midyett;3;États-Unis
Porcupine;H;hu;n;Retraite de Blonsky;te;Jordan Aaron Ford;3;États-Unis
Saracen;H;Vampire;n;Retraite de Blonsky;fo+re;Terrence Clowe;3;États-Unis
Wrecker;H;hu;v;Wrecking Crew;fo;Nick Gomez;3;États-Unis
Runa;F;Elfe de lumière;v;Asgard;tr;Peg O'Keef;3;Alfheim
K.E.V.I.N.;N;Intelligence artificielle;n;Marvel Studios;te;Brian T. Delaney;2;États-Unis
# Werewolf by Night;2022;4;serie
Jack Russell / Werewolf by Night;H;Loup-garou;h;Aucun;tr+fo;Gael García Bernal;2;États-Unis
Elsa Bloodstone;F;hu;h;Famille Bloodstone;co;Laura Donnelly;2;États-Unis
Verussa Bloodstone;F;hu;v;Famille Bloodstone;ma;Harriet Sansom Harris;3;États-Unis
Ulysses Bloodstone;H;Mort-vivant;v;Famille Bloodstone;0;Richard Dixon;3;États-Unis
Azarel;F;hu;v;Chasseurs de monstres;co;Eugenie Bondurant;3;États-Unis
Liorn;H;hu;v;Chasseurs de monstres;co;Leonardo Nam;3;États-Unis
Jovan;H;hu;v;Chasseurs de monstres;co;Kirk R. Thatcher;3;États-Unis
Barasso;H;hu;v;Chasseurs de monstres;co;Daniel J. Watts;3;États-Unis
# Black Panther : Wakanda Forever;2022;4;film
Namor;H;mu;n;Talokan;fo+vo+aq;Tenoch Huerta;1;Talokan
Riri Williams / Ironheart;F;hu;h;Université;te+vo;Dominique Thorne;1;États-Unis
Namora;F;Talokanil;n;Talokan;fo+aq;Mabel Cadena;2;Talokan
Attuma;H;Talokanil;n;Talokan;fo+aq+co;Alex Livinalli;2;Talokan
Aneka;F;hu;h;Wakanda+Dora Milaje;co;Michaela Coel;2;Wakanda
Princesse Fen;F;Talokanil;n;Talokan;0;María Mercedes Coroy;3;Talokan
Griot;H;Intelligence artificielle;a;Wakanda;te;Trevor Noah;3;Wakanda
Toussaint;H;hu;a;Wakanda;0;Divine Love Konadu-Sun;2;Haïti
Dr Graham;F;hu;n;C.I.A.;0;Lake Bell;3;États-Unis
# Les Gardiens de la Galaxie : Joyeuses Fêtes;2022;4;serie
Kevin Bacon;H;hu;n;Hollywood;0;Kevin Bacon;2;États-Unis
Cosmo;F;Animal modifié;h;Gardiens de la Galaxie+Knowhere;me;Maria Bakalova;1;Russie
Bzermikitokolok;H;Extraterrestre;n;Knowhere;0;Rhett Miller;3;Knowhere
# Ant-Man et la Guêpe : Quantumania;2023;5;film
Kang le Conquérant;H;hu;v;Kangs;te+en;Jonathan Majors;1;TVA
Jentorra;F;Quantique;h;Rebelles quantiques;co;Katy O'Brian;2;Royaume quantique
Quaz;H;Quantique;h;Rebelles quantiques;me;William Jackson Harper;2;Royaume quantique
Veb;H;Quantique;h;Rebelles quantiques;tr;David Dastmalchian;2;Royaume quantique
Lord Krylar;H;Quantique;v;Axia;0;Bill Murray;2;Royaume quantique
Xolum;H;Quantique;h;Rebelles quantiques;en;James Cutler;3;Royaume quantique
Immortus;H;hu;v;Kangs;te;Jonathan Majors;3;TVA
Rama-Tut;H;hu;v;Kangs;te;Jonathan Majors;3;TVA
# Les Gardiens de la Galaxie Vol. 3;2023;5;film
Le Maître de l'Évolution;H;am;v;Orgocorp+Contre-Terre;me;Chukwudi Iwuji;1;Contre-Terre
Adam Warlock;H;Souverain;h;Souverains+Gardiens de la Galaxie;en+vo+fo;Will Poulter;1;Monde des Souverains
Lylla;F;Animal modifié;a;Lot 89;0;Linda Cardellini;1;Contre-Terre
Teefs;H;Animal modifié;a;Lot 89;0;Asim Chaudhry;2;Contre-Terre
Floor;F;Animal modifié;a;Lot 89;0;Mikaela Hoover;2;Contre-Terre
Phyla;F;Enfant des étoiles;h;Gardiens de la Galaxie;en;Kai Zen;2;Contre-Terre
Théel;H;hu;v;Orgocorp;0;Nico Santos;3;Contre-Terre
Vim;F;hu;v;Orgocorp;0;Miriam Shor;3;Contre-Terre
Ura;F;Extraterrestre;n;Orgocorp;0;Daniela Melchior;3;Espace (inconnue)
Karja;H;Extraterrestre;n;Orgocorp;0;Nathan Fillion;3;Espace (inconnue)
War Pig;F;Animal modifié;v;Contre-Terre;te;Judy Greer;3;Contre-Terre
# Secret Invasion;2023;5;serie
Gravik;H;Skrull;v;Skrulls;tr+fo;Kingsley Ben-Adir;2;Skrullos
Sonya Falsworth;F;hu;n;MI6;0;Olivia Colman;2;Royaume-Uni
Varra / Priscilla Davis;F;Skrull;a;Skrulls;tr;Charlayne Woodard;2;Skrullos
Pagon;H;Skrull;v;Skrulls;tr;Killian Scott;3;Skrullos
Beto;H;Skrull;n;Skrulls;tr;Samuel Adewunmi;3;Skrullos
Brogan;H;Skrull;v;Skrulls;tr;Ben Peel;3;Skrullos
Shirley Sagar;F;Skrull;n;Skrulls;tr;Seeta Indrani;3;Skrullos
Président Ritson;H;hu;n;Gouvernement américain;0;Dermot Mulroney;3;États-Unis
Rosa Dalton;F;Skrull;v;Skrulls;tr;Katie Finneran;3;Skrullos
# The Marvels;2023;5;film
Dar-Benn;F;Kree;v;Empire Kree;en+co;Zawe Ashton;2;Hala
Prince Yan;H;Extraterrestre;a;Aladna;co;Park Seo-joon;2;Aladna
Empereur Dro'ge;H;Skrull;n;Skrulls;tr;Gary Lewis;3;Skrullos
Ty-Rone;H;Kree;v;Empire Kree;0;Daniel Ings;3;Hala
Maria Rambeau / Binary;F;am;h;X-Men;en;Lashana Lynch;2;États-Unis
# Echo;2024;5;serie
Chula;F;hu;a;Choctaws;ma;Tantoo Cardinal;3;États-Unis
Henry Lopez;H;hu;a;Choctaws;0;Chaske Spencer;3;États-Unis
Bonnie;F;hu;a;Choctaws;0;Devery Jacobs;3;États-Unis
Biscuits;H;hu;a;Choctaws;0;Cody Lightning;3;États-Unis
Skully;H;hu;a;Choctaws;0;Graham Greene;3;États-Unis
Zane;H;hu;v;Pègre;co;Andrew Howard;3;États-Unis
# Deadpool & Wolverine;2024;5;film
Cassandra Nova;F;mu;v;Le Vide;me+in;Emma Corrin;1;Univers alternatif
M. Paradox;H;hu;v;TVA;0;Matthew Macfadyen;1;TVA
Remy LeBeau / Gambit;H;mu;h;Résistance du Vide;en+co;Channing Tatum;1;États-Unis
Nicepool;H;hu;h;Deadpool Corps;0;Ryan Reynolds;2;États-Unis
Headpool;H;Mort-vivant;v;Deadpool Corps;co;Nathan Fillion;3;États-Unis
Ladypool;F;mu;v;Deadpool Corps;co;Blake Lively;2;États-Unis
Kidpool;F;mu;v;Deadpool Corps;co;Inez Reynolds;3;États-Unis
Cowboypool;H;mu;v;Deadpool Corps;co;Matthew McConaughey;3;États-Unis
# Agatha All Along;2024;5;serie
Rio Vidal / La Mort;F;Entité cosmique;n;Coven d'Agatha;ma+tp;Aubrey Plaza;1;États-Unis
Lilia Calderu;F;Sorcière;a;Coven d'Agatha;ma+vy;Patti LuPone;2;Italie
Jennifer Kale;F;Sorcière;n;Coven d'Agatha;ma;Sasheer Zamata;2;États-Unis
Alice Wu-Gulliver;F;Sorcière;a;Coven d'Agatha;ma;Ali Ahn;2;États-Unis
Nicholas Scratch;H;Sorcière;n;Famille Harkness;ma;Abel Lysenko;3;États-Unis
Rebecca Kaplan;F;hu;a;Famille Kaplan;0;Maria Dizzia;3;États-Unis
Jeff Kaplan;H;hu;a;Famille Kaplan;0;Paul Adelstein;3;États-Unis
Eddie;H;hu;a;Aucun;0;Miles Gutierrez-Riley;3;États-Unis
Vertigo de Salem;F;Sorcière;v;Sept de Salem;ma;Okwui Okpokwasili;3;États-Unis
# Captain America : Brave New World;2025;5;film
Ruth Bat-Seraph;F;hu;n;Gouvernement américain+Chambre Rouge;co;Shira Haas;2;Israël
Seth Voelker / Sidewinder;H;hu;v;Serpent;co;Giancarlo Esposito;2;États-Unis
Leila Taylor;F;hu;n;Gouvernement américain;0;Xosha Roquemore;3;États-Unis
Copperhead;H;hu;v;Serpent;co;Jóhannes Haukur Jóhannesson;3;États-Unis
Premier ministre Ozaki;H;hu;n;Gouvernement japonais;0;Takehiro Hira;3;Japon
Dennis Dunphy;H;hu;n;Armée américaine;co;William Mark McCullough;3;États-Unis
# Daredevil : Born Again;2025;5;serie
Heather Glenn;F;hu;n;Aucun;0;Margarita Levieva;2;États-Unis
Bastian Cooper / Muse;H;hu;v;Aucun;co;Hunter Doohan;2;États-Unis
BB Urich;F;hu;a;Médias;0;Genneya Walton;3;États-Unis
Daniel Blake;H;hu;v;Mairie de New York;0;Michael Gandolfini;3;États-Unis
Buck Cashman;H;hu;v;Mairie de New York;co;Arty Froushan;3;États-Unis
Sheila Rivera;F;hu;n;Mairie de New York;0;Zabryna Guevara;3;États-Unis
Kirsten McDuffie;F;hu;a;Avocats;0;Nikki M. James;3;États-Unis
Cherry;H;hu;a;Avocats+Police;0;Clark Johnson;3;États-Unis
Hector Ayala / White Tiger;H;am;h;Aucun;co;Kamar de los Reyes;2;États-Unis
Angela del Toro;F;hu;a;Aucun;0;Camila Rodriguez;3;États-Unis
Soledad Ayala;F;hu;a;Aucun;0;Ashley Marie Ortiz;3;États-Unis
Luca;H;hu;v;Pègre;0;Patrick Murney;3;États-Unis
Gallo;H;hu;n;Police;0;Michael Gaston;3;États-Unis
# Thunderbolts*;2025;5;film
Robert Reynolds / Sentry / Void;H;am;n;Thunderbolts;fo+vo+me;Lewis Pullman;1;États-Unis
Mel;F;hu;a;C.I.A.;0;Geraldine Viswanathan;2;États-Unis
Député Gary;H;hu;n;Gouvernement américain;0;Wendell Pierce;3;États-Unis
Holt;H;hu;v;C.I.A.;0;Chris Bauer;3;États-Unis
# Ironheart;2025;5;serie
Parker Robbins / The Hood;H;am;v;Équipe de The Hood;ma+in;Anthony Ramos;2;États-Unis
Ezekiel Stane / Joe McGillicuddy;H;am;n;Famille Stane;te;Alden Ehrenreich;2;États-Unis
N.A.T.A.L.I.E.;F;Intelligence artificielle;a;Aucun;te;Lyric Ross;2;États-Unis
Natalie Washington;F;hu;a;Aucun;0;Lyric Ross;3;États-Unis
Ronnie Williams;F;hu;a;Famille de Riri;0;Anji White;3;États-Unis
Xavier Washington;H;hu;a;Aucun;0;Matthew Elam;3;États-Unis
John King;H;hu;v;Équipe de The Hood;co;Manny Montana;3;États-Unis
Slug;N;hu;v;Équipe de The Hood;te;Shea Couleé;3;États-Unis
Roz Blood;F;hu;v;Équipe de The Hood;co;Shakira Barrera;3;États-Unis
Jeri Blood;N;hu;v;Équipe de The Hood;co;Zoe Terakes;3;États-Unis
Clown;F;hu;v;Équipe de The Hood;co;Sonia Denis;3;États-Unis
Méphisto;H;Démon;v;Enfers;ma+me;Sacha Baron Cohen;1;Enfers
Zelma Stanton;F;hu;a;Aucun;ma;Regan Aliyah;3;États-Unis
Madeline Stanton;F;hu;a;Maîtres des Arts Mystiques;ma;Cree Summer;3;États-Unis
# Eyes of Wakanda;2025;6;serie
Noni;F;hu;h;Wakanda+Dora Milaje;co;Winnie Harlow;3;Wakanda
Le Lion;H;hu;v;Wakanda;co;Cress Williams;3;Wakanda
B'Kai;H;hu;h;Wakanda;co;Larry Herron;3;Wakanda
Memnon;H;hu;n;Grèce antique;co;Adam Gold;3;Grèce
Prince Tafari;H;hu;h;Wakanda;co;Zeke Alton;3;Wakanda
Basha;H;hu;h;Wakanda;co;Jacques Colimon;3;Wakanda
# Les 4 Fantastiques : Premiers pas;2025;6;film
Reed Richards / Mr. Fantastique;H;am;h;Quatre Fantastiques;tr;Pedro Pascal;1;États-Unis
Sue Storm / La Femme invisible;F;am;h;Quatre Fantastiques;in+en;Vanessa Kirby;1;États-Unis
Johnny Storm / La Torche humaine;H;am;h;Quatre Fantastiques;en+vo;Joseph Quinn;1;États-Unis
Ben Grimm / La Chose;H;am;h;Quatre Fantastiques;fo;Ebon Moss-Bachrach;1;États-Unis
Galactus;H;Entité cosmique;v;Aucun;en+ta+fo;Ralph Ineson;1;Taa (univers précédent)
Shalla-Bal / La Surfeuse d'argent;F;Zenn-Lavien;n;Hérauts de Galactus;en+vo;Julia Garner;1;Zenn-La
Harvey Elder / L'Homme-Taupe;H;hu;n;Subterranea;0;Paul Walter Hauser;2;États-Unis
Rachel Rozman;F;hu;a;Aucun;0;Natasha Lyonne;2;États-Unis
Ted Gilbert;H;hu;n;Médias;0;Mark Gatiss;3;États-Unis
Lynne Nichols;F;hu;a;Fondation du Futur;0;Sarah Niles;3;États-Unis
# Wonder Man;2026;6;serie
Simon Williams / Wonder Man;H;am;h;Hollywood;en+fo;Yahya Abdul-Mateen II;1;États-Unis
Von Kovak;H;hu;n;Hollywood;0;Zlatko Burić;3;États-Unis
Janelle Jackson;F;hu;a;Hollywood;0;X Mayo;3;États-Unis
Eric Williams;H;hu;n;Famille de Simon;0;Demetrius Grosse;3;États-Unis
DeMarr Davis / Doorman;H;am;n;Hollywood;tp;Byron Bowers;3;États-Unis
Vivian;F;hu;a;Aucun;0;Olivia Thirlby;3;États-Unis
# Agents of S.H.I.E.L.D.;2013;0;ancienne
Daisy Johnson / Quake;F;Inhumain;h;S.H.I.E.L.D.;en;Chloe Bennet;1;États-Unis
Melinda May;F;hu;h;S.H.I.E.L.D.;co;Ming-Na Wen;1;États-Unis
Leo Fitz;H;hu;h;S.H.I.E.L.D.;te;Iain De Caestecker;1;Écosse
Jemma Simmons;F;hu;h;S.H.I.E.L.D.;0;Elizabeth Henstridge;1;Royaume-Uni
Grant Ward;H;hu;v;Hydra+S.H.I.E.L.D.;co;Brett Dalton;1;États-Unis
Mike Peterson / Deathlok;H;am;a;S.H.I.E.L.D.;te+fo;J. August Richards;2;États-Unis
Antoine Triplett;H;hu;h;S.H.I.E.L.D.;co;B. J. Britt;2;États-Unis
John Garrett;H;hu;v;Hydra+S.H.I.E.L.D.;te;Bill Paxton;2;États-Unis
Raina;F;Inhumain;v;Hydra+Afterlife;vy;Ruth Negga;2;États-Unis
Victoria Hand;F;hu;a;S.H.I.E.L.D.;0;Saffron Burrows;3;États-Unis
Ian Quinn;H;hu;v;Cybertek;0;David Conrad;3;États-Unis
Eric Koenig;H;hu;a;S.H.I.E.L.D.;0;Patton Oswalt;3;États-Unis
Alphonso « Mack » Mackenzie;H;hu;h;S.H.I.E.L.D.;co;Henry Simmons;2;États-Unis
Lance Hunter;H;hu;h;S.H.I.E.L.D.;co;Nick Blood;2;Royaume-Uni
Bobbi Morse / Mockingbird;F;hu;h;S.H.I.E.L.D.;co;Adrianne Palicki;2;États-Unis
Robert Gonzales;H;hu;n;S.H.I.E.L.D.;0;Edward James Olmos;3;États-Unis
Calvin Zabo / Mister Hyde;H;am;n;Aucun;fo;Kyle MacLachlan;2;États-Unis
Jiaying;F;Inhumain;v;Afterlife;re+me;Dichen Lachman;2;États-Unis
Lincoln Campbell;H;Inhumain;h;S.H.I.E.L.D.+Afterlife;en;Luke Mitchell;2;États-Unis
Gordon;H;Inhumain;v;Afterlife;tp;Jamie Harris;3;États-Unis
Daniel Whitehall;H;hu;v;Hydra;0;Reed Diamond;3;Allemagne
Kara Palamas / Agent 33;F;hu;n;S.H.I.E.L.D.+Hydra;co;Maya Stojan;3;États-Unis
Carl Creel;H;am;n;Hydra;tr;Brian Patrick Wade;3;États-Unis
Rosalind Price;F;hu;a;A.T.C.U.;0;Constance Zimmer;3;États-Unis
Andrew Garner / Lash;H;Inhumain;n;S.H.I.E.L.D.;en;Blair Underwood;3;États-Unis
Elena « Yo-Yo » Rodriguez;F;Inhumain;h;S.H.I.E.L.D.;vi;Natalia Cordova-Buckley;2;États-Unis
Joey Gutierrez;H;Inhumain;h;S.H.I.E.L.D.;tr;Juan Pablo Raba;3;États-Unis
Hive;H;Inhumain;v;Hydra;me+tr;Brett Dalton;3;États-Unis
Holden Radcliffe;H;hu;n;S.H.I.E.L.D.;te;John Hannah;2;Écosse
Aida / Ophelia;F;Androïde;v;Hydra;te;Mallory Jansen;2;États-Unis
Robbie Reyes / Ghost Rider;H;am;n;Aucun;en+fo+re;Gabriel Luna;1;États-Unis
Eli Morrow;H;am;v;Aucun;tr;José Zúñiga;3;États-Unis
Jeffrey Mace;H;am;h;S.H.I.E.L.D.;fo;Jason O'Mara;3;États-Unis
Enoch;H;Chronicom;a;S.H.I.E.L.D.;te;Joel Stoffer;2;Chronyca-2
Deke Shaw;H;hu;h;S.H.I.E.L.D.;te;Jeff Ward;2;États-Unis
Kasius;H;Kree;v;Empire Kree;0;Dominic Rains;3;Hala
Sinara;F;Kree;v;Empire Kree;co;Florence Faivre;3;Hala
Générale Hale;F;hu;v;Hydra+Armée américaine;0;Catherine Dent;3;États-Unis
Ruby Hale;F;am;v;Hydra;co;Dove Cameron;3;États-Unis
Glenn Talbot / Graviton;H;am;n;Armée américaine;gr+fo;Adrian Pasdar;2;États-Unis
Sarge;H;Extraterrestre;n;Aucun;co;Clark Gregg;3;Espace (inconnue)
Snowflake;F;Extraterrestre;n;Aucun;co;Brooke Williams;3;Espace (inconnue)
Izel;F;Extraterrestre;v;Aucun;me;Karolina Wydra;3;Espace (inconnue)
Nathaniel Malick;H;hu;v;Hydra;en;Thomas E. Sullivan;3;États-Unis
Kora;F;Inhumain;n;Afterlife;en;Dianne Doan;3;États-Unis
# Agent Carter;2015;0;ancienne
Edwin Jarvis;H;hu;a;Stark Industries;0;James D'Arcy;1;Royaume-Uni
Daniel Sousa;H;hu;a;S.S.R.+S.H.I.E.L.D.;0;Enver Gjokaj;2;États-Unis
Jack Thompson;H;hu;n;S.S.R.;co;Chad Michael Murray;2;États-Unis
Roger Dooley;H;hu;n;S.S.R.;0;Shea Whigham;3;États-Unis
Dottie Underwood;F;hu;v;Chambre Rouge;co;Bridget Regan;2;Russie
Angie Martinelli;F;hu;a;Aucun;0;Lyndsy Fonseca;3;États-Unis
Johann Fennhoff;H;hu;v;Leviathan;me;Ralph Brown;3;Russie
Whitney Frost;F;am;v;Hollywood;en;Wynn Everett;2;États-Unis
Jason Wilkes;H;am;a;Scientifiques;in;Reggie Austin;3;États-Unis
Ana Jarvis;F;hu;a;Aucun;0;Lotte Verbeek;3;États-Unis
Rose Roberts;F;hu;a;S.S.R.;0;Lesley Boone;3;États-Unis
Vernon Masters;H;hu;v;Gouvernement américain;0;Kurtwood Smith;3;États-Unis
# Daredevil;2015;0;ancienne
Matt Murdock / Daredevil;H;am;h;Defenders+Avocats;se+co+ag;Charlie Cox;1;États-Unis
Wilson Fisk / Le Caïd;H;hu;v;Pègre+Mairie de New York;fo;Vincent D'Onofrio;1;États-Unis
Foggy Nelson;H;hu;a;Avocats;0;Elden Henson;1;États-Unis
Karen Page;F;hu;a;Avocats+Médias;0;Deborah Ann Woll;1;États-Unis
Claire Temple;F;hu;a;Hôpital;0;Rosario Dawson;1;États-Unis
Vanessa Marianna;F;hu;v;Pègre;0;Ayelet Zurer;2;États-Unis
James Wesley;H;hu;v;Pègre;0;Toby Leonard Moore;2;États-Unis
Ben Urich;H;hu;a;Médias;0;Vondie Curtis-Hall;2;États-Unis
Leland Owlsley;H;hu;v;Pègre;0;Bob Gunton;3;États-Unis
Madame Gao;F;am;v;La Main;ma+fo;Wai Ching Ho;2;Chine
Nobu Yoshioka;H;am;v;La Main;co;Peter Shinkoda;3;Japon
Stick;H;hu;n;Les Chastes;co;Scott Glenn;2;États-Unis
Père Lantom;H;hu;a;Église;0;Peter McRobbie;3;États-Unis
Brett Mahoney;H;hu;a;Police;0;Royce Johnson;3;États-Unis
Melvin Potter;H;hu;n;Aucun;co;Matt Gerald;3;États-Unis
Jack Murdock;H;hu;n;Famille Murdock;co;John Patrick Hayden;3;États-Unis
Marci Stahl;F;hu;a;Avocats;0;Amy Rutberg;3;États-Unis
Vladimir Ranskahov;H;hu;v;Pègre;0;Nikolai Nikolaeff;3;Russie
Anatoly Ranskahov;H;hu;v;Pègre;0;Gideon Emery;3;Russie
Turk Barrett;H;hu;v;Pègre;0;Rob Morgan;3;États-Unis
Mitchell Ellison;H;hu;a;Médias;0;Geoffrey Cantor;3;États-Unis
Frank Castle / Le Punisher;H;hu;n;Armée américaine;co;Jon Bernthal;1;États-Unis
Elektra Natchios;F;am;n;La Main+Les Chastes;co+ag;Élodie Yung;1;Grèce
Benjamin Poindexter / Bullseye;H;hu;v;F.B.I.;co+ag;Wilson Bethel;1;États-Unis
Ray Nadeem;H;hu;a;F.B.I.;0;Jay Ali;3;États-Unis
Sœur Maggie;F;hu;a;Église+Famille Murdock;0;Joanne Whalley;3;États-Unis
Samantha Reyes;F;hu;n;Procureurs;0;Michelle Hurd;3;États-Unis
Blake Tower;H;hu;n;Procureurs;0;Stephen Rider;3;États-Unis
Finn Cooley;H;hu;v;Pègre;0;Tony Curran;3;Irlande
# Jessica Jones;2015;0;ancienne
Jessica Jones;F;am;h;Defenders+Alias Investigations;fo+vo;Krysten Ritter;1;États-Unis
Kilgrave;H;am;v;Aucun;me;David Tennant;1;Royaume-Uni
Luke Cage;H;am;h;Defenders;fo+re;Mike Colter;1;États-Unis
Trish Walker;F;hu;n;Médias;co;Rachael Taylor;2;États-Unis
Jeri Hogarth;F;hu;n;Avocats;0;Carrie-Anne Moss;2;États-Unis
Malcolm Ducasse;H;hu;a;Alias Investigations;0;Eka Darville;2;États-Unis
Will Simpson;H;am;v;Police;co;Wil Traval;3;États-Unis
Hope Shlottman;F;hu;n;Aucun;0;Erin Moriarty;3;États-Unis
Robyn;F;hu;n;Aucun;0;Colby Minifie;3;États-Unis
Dorothy Walker;F;hu;n;Aucun;0;Rebecca De Mornay;3;États-Unis
Alisa Jones;F;am;n;Famille Jones;fo;Janet McTeer;3;États-Unis
Karl Malus;H;hu;n;IGH;0;Callum Keith Rennie;3;États-Unis
Oscar Arocho;H;hu;a;Aucun;0;J. R. Ramirez;3;États-Unis
Pryce Cheng;H;hu;n;Aucun;0;Terry Chen;3;États-Unis
Gregory Salinger;H;hu;v;Aucun;0;Jeremy Bobb;3;États-Unis
Erik Gelden;H;am;n;Aucun;se;Benjamin Walker;3;États-Unis
# Luke Cage;2016;0;ancienne
Misty Knight;F;hu;h;Police;te;Simone Missick;2;États-Unis
Cornell Stokes / Cottonmouth;H;hu;v;Pègre;0;Mahershala Ali;2;États-Unis
Mariah Dillard;F;hu;v;Pègre;0;Alfre Woodard;2;États-Unis
Hernan « Shades » Alvarez;H;hu;v;Pègre;0;Theo Rossi;2;États-Unis
Willis Stryker / Diamondback;H;hu;v;Pègre;te;Erik LaRay Harvey;2;États-Unis
Henry « Pop » Hunter;H;hu;a;Harlem;0;Frankie Faison;3;États-Unis
Rafael Scarfe;H;hu;v;Police;0;Frank Whaley;3;États-Unis
Bobby Fish;H;hu;a;Harlem;0;Ron Cephas Jones;3;États-Unis
Noah Burstein;H;hu;n;Scientifiques;0;Michael Kostroff;3;États-Unis
John McIver / Bushmaster;H;am;v;Pègre;fo;Mustafa Shakir;3;Jamaïque
Tilda Johnson;F;hu;n;Aucun;0;Gabrielle Dennis;3;États-Unis
Priscilla Ridley;F;hu;n;Police;0;Karen Pittman;3;États-Unis
# Iron Fist;2017;0;ancienne
Danny Rand / Iron Fist;H;am;h;Defenders+K'un-Lun;en+co;Finn Jones;1;États-Unis
Colleen Wing;F;hu;h;La Main;co;Jessica Henwick;2;États-Unis
Ward Meachum;H;hu;n;Rand Enterprises;0;Tom Pelphrey;2;États-Unis
Joy Meachum;F;hu;n;Rand Enterprises;0;Jessica Stroup;2;États-Unis
Harold Meachum;H;am;v;Rand Enterprises+La Main;0;David Wenham;3;États-Unis
Davos;H;am;v;K'un-Lun;co;Sacha Dhawan;2;K'un-Lun
Bakuto;H;hu;v;La Main;co;Ramón Rodríguez;3;États-Unis
Mary Walker / Typhoid Mary;F;hu;n;Armée américaine;co;Alice Eve;2;États-Unis
Lei Kung;H;hu;n;K'un-Lun;co;Hoon Lee;3;K'un-Lun
# The Defenders;2017;0;ancienne
Alexandra Reid;F;am;v;La Main;0;Sigourney Weaver;2;États-Unis
Murakami;H;am;v;La Main;co;Yutaka Takeuchi;3;Japon
Sowande;H;am;v;La Main;co;Babs Olusanmokun;3;Sierra Leone
# The Punisher;2017;0;ancienne
Billy Russo / Jigsaw;H;hu;v;Anvil+Armée américaine;co;Ben Barnes;2;États-Unis
David Lieberman / Micro;H;hu;a;N.S.A.;te;Ebon Moss-Bachrach;2;États-Unis
Dinah Madani;F;hu;a;Homeland Security;co;Amber Rose Revah;2;États-Unis
Curtis Hoyle;H;hu;a;Armée américaine;0;Jason R. Moore;3;États-Unis
William Rawlins;H;hu;v;C.I.A.;0;Paul Schulze;3;États-Unis
Sarah Lieberman;F;hu;a;Aucun;0;Jaime Ray Newman;3;États-Unis
Lewis Wilson;H;hu;v;Armée américaine;co;Daniel Webber;3;États-Unis
Sam Stein;H;hu;a;Homeland Security;0;Michael Nathanson;3;États-Unis
Amy Bendix;F;hu;a;Aucun;0;Giorgia Whigham;3;États-Unis
John Pilgrim;H;hu;v;Aucun;co;Josh Stewart;3;États-Unis
Krista Dumont;F;hu;n;Aucun;0;Floriana Lima;3;États-Unis
Maria Castle;F;hu;n;Famille Castle;0;Kelli Barrett;3;États-Unis
# Inhumans;2017;0;ancienne
Medusa;F;Inhumain;h;Famille royale inhumaine;tr;Serinda Swan;2;Attilan
Maximus;H;hu;v;Famille royale inhumaine;0;Iwan Rheon;2;Attilan
Karnak;H;Inhumain;h;Famille royale inhumaine;me;Ken Leung;3;Attilan
Gorgon;H;Inhumain;h;Famille royale inhumaine;fo;Eme Ikwuakor;3;Attilan
Crystal;F;Inhumain;h;Famille royale inhumaine;en;Isabelle Cornish;3;Attilan
Auran;F;Inhumain;v;Famille royale inhumaine;se+re;Sonya Balmores;3;Attilan
# Runaways;2017;0;ancienne
Nico Minoru;F;hu;h;Runaways;ma;Lyrica Okano;2;États-Unis
Karolina Dean;F;Gibborim;h;Runaways;en+vo;Virginia Gardner;2;Espace (inconnue)
Alex Wilder;H;hu;h;Runaways;te;Rhenzy Feliz;2;États-Unis
Gertrude Yorkes;F;hu;h;Runaways;me;Ariela Barer;3;États-Unis
Chase Stein;H;hu;h;Runaways;te;Gregg Sulkin;3;États-Unis
Molly Hernandez;F;am;h;Runaways;fo;Allegra Acosta;3;États-Unis
Jonah;H;Gibborim;v;Pride;en;Julian McMahon;3;Espace (inconnue)
Tina Minoru;F;hu;v;Pride;ma;Brittany Ishibashi;3;États-Unis
Robert Minoru;H;hu;v;Pride;te;James Yaegashi;3;États-Unis
Leslie Dean;F;hu;n;Pride;0;Annie Wersching;3;États-Unis
Geoffrey Wilder;H;hu;v;Pride;0;Ryan Sands;3;États-Unis
Catherine Wilder;F;hu;v;Pride;0;Angel Parker;3;États-Unis
Victor Stein;H;hu;v;Pride;te;James Marsters;3;États-Unis
Janet Stein;F;hu;n;Pride;te;Ever Carradine;3;États-Unis
Dale Yorkes;H;hu;n;Pride;0;Kevin Weisman;3;États-Unis
Stacey Yorkes;F;hu;n;Pride;0;Brigid Brannagh;3;États-Unis
Morgan le Fay;F;Sorcière;v;Coven de Morgan;ma;Elizabeth Hurley;3;États-Unis
# Cloak & Dagger;2018;0;ancienne
Tandy Bowen / Dagger;F;am;h;Cloak & Dagger;en+me;Olivia Holt;2;États-Unis
Tyrone Johnson / Cloak;H;am;h;Cloak & Dagger;tp;Aubrey Joseph;2;États-Unis
Brigid O'Reilly / Mayhem;F;am;n;Police;co;Emma Lahana;3;États-Unis
Adina Johnson;F;hu;a;Famille Johnson;0;Gloria Reuben;3;États-Unis
Evita Fusilier;F;hu;a;Aucun;ma;Noëlle Renée Bercy;3;États-Unis
Père Delgado;H;hu;n;Église;0;Jaime Zevallos;3;États-Unis
# X-Men;2000;0;xmen
Logan / Wolverine;H;mu;h;X-Men+Arme X;re+co+se;Hugh Jackman;1;Canada
Charles Xavier / Professeur X;H;mu;h;X-Men;me;Patrick Stewart / James McAvoy;1;États-Unis
Erik Lehnsherr / Magneto;H;mu;v;Confrérie des mutants;mg+vo;Ian McKellen / Michael Fassbender;1;Allemagne
Jean Grey / Phénix;F;mu;h;X-Men;me+en;Famke Janssen / Sophie Turner;1;États-Unis
Scott Summers / Cyclope;H;mu;h;X-Men;en;James Marsden / Tye Sheridan;1;États-Unis
Ororo Munroe / Tornade;F;mu;h;X-Men;en+vo;Halle Berry / Alexandra Shipp;1;Kenya
Marie / Malicia;F;mu;h;X-Men;ab;Anna Paquin;1;États-Unis
Raven Darkhölme / Mystique;F;mu;n;Confrérie des mutants+X-Men;tr+co;Rebecca Romijn / Jennifer Lawrence;1;États-Unis
Victor Creed / Dents-de-sabre;H;mu;v;Confrérie des mutants+Arme X;fo+re;Tyler Mane / Liev Schreiber;1;Canada
Mortimer Toynbee / Le Crapaud;H;mu;v;Confrérie des mutants;ag;Ray Park;2;Royaume-Uni
Bobby Drake / Iceberg;H;mu;h;X-Men;gl;Shawn Ashmore;1;États-Unis
Sénateur Robert Kelly;H;hu;v;Gouvernement américain;0;Bruce Davison;2;États-Unis
Henry Gyrich;H;hu;v;Gouvernement américain;0;Matthew Sharp;3;États-Unis
# X-Men 2;2003;0;xmen
John Allerdyce / Pyro;H;mu;v;Confrérie des mutants+X-Men+Le Vide;en;Aaron Stanford;2;États-Unis
Kurt Wagner / Diablo;H;mu;h;X-Men;tp+ag;Alan Cumming / Kodi Smit-McPhee;1;Allemagne
William Stryker;H;hu;v;Arme X+Armée américaine;0;Brian Cox / Danny Huston;1;États-Unis
Jason Stryker;H;mu;v;Arme X;il+me;Michael Reid MacKay;3;États-Unis
Piotr Raspoutine / Colossus (X-Men 2);H;mu;h;X-Men;tr+fo;Daniel Cudmore;2;Russie
Madeline Drake;F;hu;n;Famille Drake;0;Jill Teed;3;États-Unis
William Drake;H;hu;n;Famille Drake;0;Alf Humphreys;3;États-Unis
Président McKenna;H;hu;n;Gouvernement américain;0;Cotter Smith;3;États-Unis
# X-Men : L'Affrontement final;2006;0;xmen
Hank McCoy / Le Fauve;H;mu;h;X-Men;fo+ag;Kelsey Grammer;1;États-Unis
Kitty Pryde / Shadowcat;F;mu;h;X-Men;in;Elliot Page;1;États-Unis
Warren Worthington III / Angel;H;mu;h;X-Men;vo;Ben Foster;2;États-Unis
Warren Worthington II;H;hu;n;Worthington Labs;0;Michael Murphy;3;États-Unis
Cain Marko / Le Fléau;H;mu;v;Confrérie des mutants;fo;Vinnie Jones;2;Royaume-Uni
Callisto;F;mu;v;Confrérie des mutants;vi+se;Dania Ramirez;3;États-Unis
Jamie Madrox / L'Homme-Multiple;H;mu;v;Confrérie des mutants;au;Eric Dane;2;États-Unis
Moira MacTaggert;F;hu;a;C.I.A.+Scientifiques;0;Olivia Williams / Rose Byrne;2;Écosse
Bolivar Trask (X-Men 3);H;hu;n;Gouvernement américain;0;Bill Duke;3;États-Unis
Dr Kavita Rao;F;hu;n;Worthington Labs;0;Shohreh Aghdashloo;3;États-Unis
Arclight;F;mu;v;Confrérie des mutants;en;Omahyra Mota;3;États-Unis
John Grey;H;hu;n;Famille Grey;0;Adrian Hough;3;États-Unis
Elaine Grey;F;hu;n;Famille Grey;0;Desiree Zurowski;3;États-Unis
Président Cockrum;H;hu;n;Gouvernement américain;0;Josef Sommer;3;États-Unis
# X-Men Origins : Wolverine;2009;0;xmen
Kayla Silverfox;F;mu;n;Arme X;me;Lynn Collins;2;Canada
Remy LeBeau / Gambit (Taylor Kitsch);H;mu;a;Aucun;en+co;Taylor Kitsch;2;États-Unis
John Wraith;H;mu;a;Arme X;tp;will.i.am;2;États-Unis
Fred Dukes / Le Colosse;H;mu;n;Arme X;fo;Kevin Durand;2;États-Unis
Agent Zéro;H;mu;v;Arme X;co+ag;Daniel Henney;2;Corée du Sud
Chris Bradley / Bolt;H;mu;n;Arme X;en;Dominic Monaghan;3;États-Unis
Emma (Origins);F;mu;a;Aucun;tr;Tahyna Tozzi;3;États-Unis
Général Munson;H;hu;n;Armée américaine;0;Stephen Leeder;3;États-Unis
Travis Hudson;H;hu;a;Famille Hudson;0;Max Cullen;3;Canada
Heather Hudson;F;hu;a;Famille Hudson;0;Julia Blake;3;Canada
# X-Men : Le Commencement;2011;0;xmen
Sebastian Shaw;H;mu;v;Club des Damnés;ab+en;Kevin Bacon;1;Allemagne
Emma Frost;F;mu;v;Club des Damnés;me+tr;January Jones;1;États-Unis
Azazel;H;mu;v;Club des Damnés;tp+co;Jason Flemyng;2;Inconnue
Alex Summers / Havok;H;mu;h;X-Men;en;Lucas Till;2;États-Unis
Sean Cassidy / Le Hurleur;H;mu;h;X-Men;so+vo;Caleb Landry Jones;2;États-Unis
Armando Muñoz / Darwin;H;mu;h;X-Men;tr;Edi Gathegi;2;États-Unis
Angel Salvadore;F;mu;v;Club des Damnés;vo+en;Zoë Kravitz;2;États-Unis
Hank McCoy / Le Fauve (Nicholas Hoult);H;mu;h;X-Men;fo+ag;Nicholas Hoult;1;États-Unis
L'Homme en noir de la C.I.A.;H;hu;a;C.I.A.;0;Oliver Platt;3;États-Unis
Colonel Hendry;H;hu;v;Armée américaine;0;Glenn Morshower;3;États-Unis
Agent Levene;H;hu;n;C.I.A.;0;Demetri Goritsas;3;États-Unis
Directeur McCone;H;hu;n;C.I.A.;0;Matt Craven;3;États-Unis
# Wolverine : Le Combat de l'immortel;2013;0;xmen
Mariko Yashida;F;hu;a;Famille Yashida;0;Tao Okamoto;2;Japon
Yukio (Wolverine);F;mu;h;Famille Yashida;vy+co;Rila Fukushima;2;Japon
Ichirō Yashida / Le Samouraï d'argent;H;hu;v;Famille Yashida;te;Hal Yamanouchi;2;Japon
Shingen Yashida;H;hu;v;Famille Yashida;co;Hiroyuki Sanada;2;Japon
Kenuichio Harada;H;hu;n;Clan Noir;co;Will Yun Lee;3;Japon
Dr Green / Viper;F;mu;v;Famille Yashida;au;Svetlana Khodchenkova;2;Russie
Noburo Mori;H;hu;v;Gouvernement japonais;0;Brian Tee;3;Japon
# X-Men : Days of Future Past;2014;0;xmen
Peter Maximoff / Quicksilver;H;mu;h;X-Men;vi;Evan Peters;1;États-Unis
Bolivar Trask;H;hu;v;Trask Industries;te;Peter Dinklage;1;États-Unis
Lucas Bishop;H;mu;h;X-Men;ab+en;Omar Sy;2;États-Unis
Major Bill Stryker;H;hu;v;Armée américaine+Trask Industries;0;Josh Helman;3;États-Unis
Mme Maximoff;F;hu;n;Famille Maximoff;0;Helen Shaver;3;États-Unis
Richard Nixon;H;hu;n;Gouvernement américain;0;Mark Camacho;3;États-Unis
# X-Men : Apocalypse;2016;0;xmen
En Sabah Nur / Apocalypse;H;mu;v;Cavaliers d'Apocalypse;me+tp+en;Oscar Isaac;1;Égypte
Elizabeth Braddock / Psylocke;F;mu;v;Cavaliers d'Apocalypse;me+co;Olivia Munn;2;Royaume-Uni
Warren Worthington III / Archange;H;mu;v;Cavaliers d'Apocalypse;vo+co;Ben Hardy;2;Royaume-Uni
Jubilation Lee / Jubilé;F;mu;h;X-Men;en;Lana Condor;2;États-Unis
Caliban (Apocalypse);H;mu;n;Aucun;se;Tómas Lemarquis;3;Inconnue
Magda Gurzsky;F;hu;n;Famille Lehnsherr;0;Carolina Bartczak;3;Pologne
Nina Gurzsky;F;mu;n;Famille Lehnsherr;au;T. J. McGibbon;3;Pologne
# Deadpool;2016;0;xmen
Wade Wilson / Deadpool;H;mu;h;Force-X+Arme X;re+co;Ryan Reynolds;1;Canada
Vanessa Carlysle;F;hu;a;Aucun;0;Morena Baccarin;2;États-Unis
Colossus;H;mu;h;X-Men;tr+fo;Stefan Kapičić;2;Russie
Negasonic Teenage Warhead;F;mu;h;X-Men;en;Brianna Hildebrand;2;États-Unis
Dopinder;H;hu;a;Force-X;0;Karan Soni;2;Inde
Blind Al;F;hu;a;Aucun;0;Leslie Uggams;2;États-Unis
Buck;H;hu;n;Aucun;0;Randal Reeder;3;États-Unis
Francis Freeman / Ajax;H;mu;v;Arme X;fo+ag;Ed Skrein;1;Royaume-Uni
Angel Dust;F;mu;v;Arme X;fo;Gina Carano;2;États-Unis
Weasel;H;hu;a;Aucun;0;T. J. Miller;2;États-Unis
Le Recruteur;H;hu;v;Arme X;0;Jed Rees;3;États-Unis
# Logan;2017;0;xmen
Laura / X-23;F;mu;h;X-Men+Résistance du Vide;re+co;Dafne Keen;1;États-Unis
Donald Pierce;H;am;v;Reavers+Transigen;te+co;Boyd Holbrook;2;États-Unis
Zander Rice;H;hu;v;Transigen;0;Richard E. Grant;2;Royaume-Uni
Caliban;H;mu;a;Aucun;se;Stephen Merchant;2;Royaume-Uni
Gabriela Lopez;F;hu;a;Transigen;0;Elizabeth Rodriguez;3;Mexique
Will Munson;H;hu;a;Famille Munson;0;Eriq La Salle;3;États-Unis
Kathryn Munson;F;hu;a;Famille Munson;0;Elise Neal;3;États-Unis
Nate Munson;H;hu;a;Famille Munson;0;Quincy Fouse;3;États-Unis
# Deadpool 2;2018;0;xmen
Peter Wisdom;H;hu;a;Force-X;0;Rob Delaney;2;États-Unis
Yukio;F;mu;h;X-Men;en;Shioli Kutsuna;2;Japon
Nathan Summers / Cable;H;am;n;Force-X;te+co;Josh Brolin;1;États-Unis
Neena Thurman / Domino;F;mu;h;Force-X;au+co;Zazie Beetz;1;États-Unis
Russell Collins / Firefist;H;mu;n;Aucun;en;Julian Dennison;2;Nouvelle-Zélande
Le Fléau (Deadpool 2);H;mu;v;Aucun;fo;Ryan Reynolds;2;Inconnue
Black Tom Cassidy;H;mu;v;Prison;ve;Jack Kesy;3;Irlande
Le directeur de l'orphelinat;H;hu;v;Essex House;0;Eddie Marsan;3;Royaume-Uni
Jesse Aaronson / Bedlam;H;mu;a;Force-X;en;Terry Crews;2;États-Unis
Shatterstar;H;Extraterrestre;a;Force-X;co;Lewis Tan;2;Mojoworld
Axel Cluney / Zeitgeist;H;mu;a;Force-X;au;Bill Skarsgård;2;États-Unis
Sergei Valishnikov;H;hu;v;Pègre;0;Thayr Harris;3;Russie
# X-Men : Dark Phoenix;2019;0;xmen
Vuk;F;D'Bari;v;D'Bari;fo+tr+me;Jessica Chastain;2;Monde des D'Bari
Selene Gallio;F;mu;v;Genosha;me;Kota Eberhardt;3;Inconnue
Ariki;H;mu;n;Genosha;co;Andrew Stehlin;3;Inconnue
Alison Blaire / Dazzler;F;mu;a;X-Men;en;Halston Sage;3;États-Unis
Jones;H;D'Bari;v;D'Bari;tr;Ato Essandoh;3;Monde des D'Bari
# Les Nouveaux Mutants;2020;0;xmen
Danielle Moonstar / Mirage;F;mu;h;Nouveaux Mutants;il+me;Blu Hunt;2;États-Unis
Rahne Sinclair / Félina;F;mu;h;Nouveaux Mutants;tr;Maisie Williams;2;Écosse
Illyana Raspoutine / Magik;F;mu;h;Nouveaux Mutants;tp+ma+co;Anya Taylor-Joy;1;Russie
Sam Guthrie / Rocket;H;mu;h;Nouveaux Mutants;en+vo;Charlie Heaton;2;États-Unis
Roberto da Costa / Solar;H;mu;h;Nouveaux Mutants;en;Henry Zaga;2;Brésil
Dr Cecilia Reyes;F;mu;v;Essex Corporation;en;Alice Braga;3;États-Unis
# Spider-Man;2002;0;sony
Peter Parker (Tobey Maguire);H;am;h;Multivers;fo+ag+se;Tobey Maguire;1;États-Unis
Norman Osborn / Le Bouffon Vert;H;am;v;Oscorp+Multivers;te+fo+vo;Willem Dafoe;1;États-Unis
J. Jonah Jameson;H;hu;n;Daily Bugle+Médias;0;J. K. Simmons;1;États-Unis
Mary Jane Watson;F;hu;a;Aucun;0;Kirsten Dunst;1;États-Unis
Harry Osborn / Le nouveau Bouffon;H;am;n;Oscorp;te+fo+vo;James Franco;1;États-Unis
Ben Parker;H;hu;a;Famille Parker;0;Cliff Robertson;1;États-Unis
May Parker (Rosemary Harris);F;hu;a;Famille Parker;0;Rosemary Harris;1;États-Unis
Joseph « Robbie » Robertson;H;hu;a;Daily Bugle;0;Bill Nunn;2;États-Unis
Betty Brant (Elizabeth Banks);F;hu;a;Daily Bugle;0;Elizabeth Banks;2;États-Unis
Ted Hoffman;H;hu;n;Daily Bugle;0;Ted Raimi;3;États-Unis
Flash Thompson (Joe Manganiello);H;hu;n;Lycée Midtown;0;Joe Manganiello;2;États-Unis
Dennis Carradine;H;hu;v;Pègre;0;Michael Papajohn;3;États-Unis
Dr Mendel Stromm;H;hu;n;Oscorp;0;Ron Perkins;3;États-Unis
Général Slocum;H;hu;n;Armée américaine;0;Stanley Anderson;3;États-Unis
Maximilian Fargas;H;hu;n;Oscorp;0;Gerry Becker;3;États-Unis
Henry Balkan;H;hu;n;Oscorp;0;Jack Betts;3;États-Unis
L'annonceur du ring;H;hu;n;Aucun;0;Bruce Campbell;3;États-Unis
Bone Saw McGraw;H;hu;n;Aucun;co;Randy Savage;2;États-Unis
Philip Watson;H;hu;n;Famille Watson;0;Tim deZarn;3;États-Unis
# Spider-Man 2;2004;0;sony
Otto Octavius / Docteur Octopus;H;hu;n;Multivers;te;Alfred Molina;1;États-Unis
Rosalie Octavius;F;hu;a;Scientifiques;0;Donna Murphy;3;États-Unis
John Jameson;H;hu;n;Famille Jameson;0;Daniel Gillies;3;États-Unis
Curt Connors (Dylan Baker);H;hu;a;Université;0;Dylan Baker;3;États-Unis
M. Ditkovitch;H;hu;n;Aucun;0;Elya Baskin;2;Inconnue
Ursula Ditkovitch;F;hu;a;Aucun;0;Mageina Tovah;3;Inconnue
M. Aziz;H;hu;n;Joe's Pizza;0;Aasif Mandvi;3;Inconnue
# Spider-Man 3;2007;0;sony
Flint Marko / L'Homme-Sable;H;am;n;Multivers;tr+fo;Thomas Haden Church;1;États-Unis
Eddie Brock / Venom (Topher Grace);H;am;v;Daily Bugle;tr+fo+ag;Topher Grace;1;États-Unis
Gwen Stacy (Bryce Dallas Howard);F;hu;a;Famille Stacy+Université;0;Bryce Dallas Howard;2;États-Unis
Capitaine George Stacy (James Cromwell);H;hu;a;Famille Stacy+Police;0;James Cromwell;3;États-Unis
Emma Marko;F;hu;n;Famille Marko;0;Theresa Russell;3;États-Unis
Penny Marko;F;hu;n;Famille Marko;0;Perla Haney-Jardine;3;États-Unis
Bernard Houseman;H;hu;a;Oscorp;0;John Paxton;3;Inconnue
# The Amazing Spider-Man;2012;0;sony
Peter Parker (Andrew Garfield);H;am;h;Multivers;fo+ag+se;Andrew Garfield;1;États-Unis
Curt Connors / Le Lézard;H;am;v;Multivers+Oscorp;tr+fo+re;Rhys Ifans;1;États-Unis
Gwen Stacy (Emma Stone);F;hu;a;Famille Stacy+Oscorp;0;Emma Stone;1;États-Unis
Capitaine George Stacy;H;hu;a;Famille Stacy+Police;0;Denis Leary;2;États-Unis
Ben Parker (Martin Sheen);H;hu;a;Famille Parker;0;Martin Sheen;2;États-Unis
May Parker (Sally Field);F;hu;a;Famille Parker;0;Sally Field;2;États-Unis
Richard Parker;H;hu;a;Famille Parker+Oscorp;0;Campbell Scott;2;États-Unis
Mary Parker;F;hu;a;Famille Parker;0;Embeth Davidtz;3;États-Unis
Rajit Ratha;H;hu;v;Oscorp;0;Irrfan Khan;3;Inde
Flash Thompson (Chris Zylka);H;hu;n;Lycée Midtown;0;Chris Zylka;3;États-Unis
# The Amazing Spider-Man 2;2014;0;sony
Max Dillon / Electro;H;am;v;Multivers+Oscorp;en+vo;Jamie Foxx;1;États-Unis
Harry Osborn / Le Bouffon Vert (Dane DeHaan);H;am;v;Oscorp;te+vo+fo;Dane DeHaan;2;États-Unis
Norman Osborn (Chris Cooper);H;hu;n;Oscorp;0;Chris Cooper;3;États-Unis
Aleksei Sytsevich / Rhino;H;hu;v;Pègre;te+fo;Paul Giamatti;2;Russie
Donald Menken;H;hu;v;Oscorp;0;Colm Feore;3;États-Unis
Felicia Hardy;F;hu;n;Oscorp;0;Felicity Jones;2;États-Unis
Dr Ashley Kafka;H;hu;v;Ravencroft;0;Marton Csokas;3;Allemagne
Gustav Fiers;H;hu;v;Oscorp;0;Michael Massee;3;Inconnue
Alistair Smythe;H;hu;n;Oscorp;0;B. J. Novak;3;États-Unis
# Venom;2018;0;sony
Eddie Brock / Venom;H;am;n;Multivers;tr+fo+re;Tom Hardy;1;États-Unis
Venom (le symbiote);N;Symbiote;h;Symbiotes;tr+fo+re;Tom Hardy;1;Klyntar
Anne Weying / She-Venom;F;hu;a;Avocats;tr+fo;Michelle Williams;2;États-Unis
Carlton Drake / Riot;H;am;v;Life Foundation;tr+fo;Riz Ahmed;2;Royaume-Uni
Dr Dan Lewis;H;hu;a;Hôpital;0;Reid Scott;2;États-Unis
Dr Dora Skirth;F;hu;a;Life Foundation;0;Jenny Slate;3;États-Unis
Roland Treece;H;hu;v;Life Foundation;co;Scott Haze;3;États-Unis
Mme Chen;F;hu;a;Aucun;0;Peggy Lu;2;Chine
Maria (sans-abri);F;hu;n;Aucun;0;Melora Walters;3;États-Unis
Cletus Kasady / Carnage;H;am;v;Symbiotes;tr+fo+re;Woody Harrelson;1;États-Unis
# Spider-Man : New Generation;2018;0;sony
Miles Morales / Spider-Man;H;am;h;Spider-Verse+Famille Morales;ag+fo+in+en;Shameik Moore;1;États-Unis
Peter B. Parker / Spider-Man;H;am;h;Spider-Verse+Spider-Society;fo+ag+se;Jake Johnson;1;États-Unis
Gwen Stacy / Spider-Gwen;F;am;h;Spider-Verse+Spider-Society;fo+ag+se;Hailee Steinfeld;1;États-Unis
Peter Parker / Spider-Man Noir;H;am;h;Spider-Verse;fo+ag+se;Nicolas Cage;1;États-Unis
Peter Porker / Spider-Cochon;H;Animal modifié;h;Spider-Verse;ag+fo+se;John Mulaney;1;États-Unis
Peni Parker;F;hu;h;Spider-Verse;te+me;Kimiko Glenn;1;États-Unis
Peter Parker (Chris Pine);H;am;h;Spider-Verse;fo+ag+se;Chris Pine;2;États-Unis
Wilson Fisk / Le Caïd (Spider-Verse);H;hu;v;Alchemax+Pègre;fo;Liev Schreiber;1;États-Unis
Aaron Davis / Le Rôdeur;H;hu;v;Famille Morales+Pègre;te+co;Mahershala Ali;1;États-Unis
Jefferson Davis Morales;H;hu;a;Famille Morales+Police;0;Brian Tyree Henry;1;États-Unis
Rio Morales;F;hu;a;Famille Morales;0;Luna Lauren Vélez;1;États-Unis
Olivia Octavius / Doc Ock;F;hu;v;Alchemax;te;Kathryn Hahn;1;États-Unis
May Parker (Spider-Verse);F;hu;a;Famille Parker;te;Lily Tomlin;2;États-Unis
Mary Jane (Spider-Verse);F;hu;a;Famille Parker;0;Zoë Kravitz;2;États-Unis
Tombstone;H;am;v;Pègre;fo;Marvin « Krondon » Jones III;2;États-Unis
Mac Gargan / Le Scorpion (Spider-Verse);H;am;v;Pègre;te+fo;Joaquín Cosío;3;Mexique
Vanessa Fisk (Spider-Verse);F;hu;n;Famille Fisk;0;Lake Bell;3;États-Unis
Miguel O'Hara / Spider-Man 2099;H;am;n;Spider-Society;fo+ag+te;Oscar Isaac;1;États-Unis
Lyla;F;Intelligence artificielle;a;Spider-Society;te;Greta Lee;2;États-Unis
# Venom : Let There Be Carnage;2021;0;sony
Frances Barrison / Shriek;F;mu;v;Ravencroft;so;Naomie Harris;2;États-Unis
Détective Patrick Mulligan;H;am;n;Police;tr;Stephen Graham;2;États-Unis
Carnage (le symbiote);N;Symbiote;v;Symbiotes;tr+fo+re;Woody Harrelson;2;Klyntar
# Morbius;2022;0;sony
Michael Morbius;H;am;n;Scientifiques;fo+vo+se;Jared Leto;1;Grèce
Lucien / Milo;H;am;v;Aucun;fo+vo+se;Matt Smith;2;Grèce
Martine Bancroft;F;am;a;Scientifiques;0;Adria Arjona;2;États-Unis
Emil Nicholas;H;hu;a;Hôpital;0;Jared Harris;3;Royaume-Uni
Simon Stroud;H;hu;n;F.B.I.;0;Tyrese Gibson;3;États-Unis
Alberto « Al » Rodriguez;H;hu;n;F.B.I.;0;Al Madrigal;3;États-Unis
# Spider-Man : Across the Spider-Verse;2023;0;sony
Jonathan Ohnn / La Tache;H;am;v;Alchemax;tp;Jason Schwartzman;1;États-Unis
Hobie Brown / Spider-Punk;H;am;h;Spider-Verse+Spider-Society;fo+ag+se;Daniel Kaluuya;1;Royaume-Uni
Pavitr Prabhakar / Spider-Man India;H;am;h;Spider-Verse+Spider-Society;fo+ag+se;Karan Soni;1;Inde
Jessica Drew / Spider-Woman;F;am;h;Spider-Society;fo+ag+se;Issa Rae;1;États-Unis
Ben Reilly / Scarlet Spider;H;am;n;Spider-Society;fo+ag+se;Andy Samberg;2;États-Unis
Margo Kess / Spider-Byte;F;hu;a;Spider-Verse+Spider-Society;te;Amandla Stenberg;2;États-Unis
Miles G. Morales / Le Rôdeur;H;hu;v;Famille Morales;te+co;Jharrel Jerome;2;États-Unis
Capitaine George Stacy (Spider-Verse);H;hu;a;Famille Stacy+Police;0;Shea Whigham;2;États-Unis
Le Vautour (Renaissance);H;hu;v;Aucun;te+vo;Jorma Taccone;2;Italie
# Madame Web;2024;0;sony
Cassandra Webb / Madame Web;F;am;h;Secours de New York;vy;Dakota Johnson;1;États-Unis
Julia Cornwall;F;hu;h;Protégées de Cassandra;0;Sydney Sweeney;2;États-Unis
Mattie Franklin;F;hu;h;Protégées de Cassandra;0;Celeste O'Connor;2;États-Unis
Anya Corazon;F;hu;h;Protégées de Cassandra;0;Isabela Merced;2;États-Unis
Ezekiel Sims;H;am;v;Aucun;fo+ag+vy;Tahar Rahim;2;Inconnue
Ben Parker (Adam Scott);H;hu;a;Secours de New York+Famille Parker;0;Adam Scott;2;États-Unis
Mary Parker (Emma Roberts);F;hu;a;Famille Parker;0;Emma Roberts;3;États-Unis
Constance Webb;F;hu;n;Scientifiques;0;Kerry Bishé;3;États-Unis
Amaria;F;hu;v;Aucun;te;Zosia Mamet;3;États-Unis
Santiago;H;hu;a;Las Arañas;0;José María Yázpik;3;Pérou
# Venom : The Last Dance;2024;0;sony
Rex Strickland;H;hu;n;Armée américaine;co;Chiwetel Ejiofor;2;États-Unis
Dr Teddy Payne;F;hu;a;Scientifiques;vi;Juno Temple;2;États-Unis
Sadie Christmas;F;hu;a;Scientifiques;0;Clark Backo;3;États-Unis
Martin Moon;H;hu;a;Famille Moon;0;Rhys Ifans;2;États-Unis
Nova Moon;F;hu;a;Famille Moon;0;Alanna Ubach;3;États-Unis
Knull;H;Entité cosmique;v;Symbiotes;ma+en;Andy Serkis;1;Klyntar
# Kraven le Chasseur;2024;0;sony
Sergei Kravinoff / Kraven;H;am;n;Famille Kravinoff;fo+ag+se;Aaron Taylor-Johnson;1;Russie
Nikolai Kravinoff;H;hu;v;Famille Kravinoff+Pègre;0;Russell Crowe;2;Russie
Dmitri Kravinoff / Le Caméléon;H;hu;n;Famille Kravinoff;tr;Fred Hechinger;2;Russie
Calypso Ezili;F;hu;a;Avocats;co;Ariana DeBose;2;Inconnue
Aleksei Sytsevich / Rhino (Kraven);H;am;v;Pègre;tr+fo;Alessandro Nivola;2;Russie
L'Étranger;H;am;v;Pègre;il;Christopher Abbott;3;Inconnue
Semyon Chorney;H;hu;v;Pègre;0;Yuri Kolokolnikov;3;Russie
# Howard... une nouvelle race de héros;1986;0;autre
Howard le Canard (1986);H;Extraterrestre;h;Aucun;co;Chip Zien;2;Duckworld
Beverly Switzler;F;hu;a;Cherry Bomb;0;Lea Thompson;2;États-Unis
Phil Blumburtt;H;hu;a;Scientifiques;0;Tim Robbins;3;États-Unis
Dr Walter Jenning;H;hu;v;Scientifiques;en;Jeffrey Jones;3;États-Unis
# Punisher (1989);1989;0;autre
Frank Castle (Dolph Lundgren);H;hu;h;Police;co;Dolph Lundgren;2;États-Unis
Jake Berkowitz;H;hu;a;Police;0;Louis Gossett Jr.;3;États-Unis
Gianni Franco;H;hu;v;Pègre;0;Jeroen Krabbé;3;Italie
Lady Tanaka;F;hu;v;Yakuza;co;Kim Miyori;3;Japon
# Blade;1998;0;autre
Eric Brooks / Blade (Wesley Snipes);H;Dhampire;h;Résistance du Vide;fo+co+re;Wesley Snipes;1;États-Unis
Abraham Whistler;H;hu;a;Chasseurs de vampires;te+co;Kris Kristofferson;1;États-Unis
Deacon Frost;H;Vampire;v;Vampires;fo+vi+re;Stephen Dorff;1;États-Unis
Dr Karen Jenson;F;hu;a;Hôpital;0;N'Bushe Wright;2;États-Unis
Quinn;H;Vampire;v;Vampires;re+fo;Donal Logue;2;États-Unis
Gitano Dragonetti;H;Vampire;v;Vampires;fo;Udo Kier;3;Inconnue
Mercury;F;Vampire;v;Vampires;vi;Arly Jover;3;Inconnue
Vanessa Brooks;F;Vampire;v;Vampires;fo;Sanaa Lathan;3;États-Unis
Curtis Webb;H;hu;n;Hôpital;0;Tim Guinee;3;États-Unis
# Blade II;2002;0;autre
Jared Nomak;H;Vampire;v;Reapers;fo+vi+re;Luke Goss;2;République tchèque
Nyssa Damaskinos;F;Vampire;a;Bloodpack+Vampires;co+fo;Leonor Varela;2;République tchèque
Eli Damaskinos;H;Vampire;v;Vampires;fo;Thomas Kretschmann;3;République tchèque
Dieter Reinhardt;H;Vampire;v;Bloodpack+Vampires;co+fo;Ron Perlman;2;Inconnue
Scud;H;hu;v;Chasseurs de vampires;te;Norman Reedus;2;États-Unis
Asad;H;Vampire;n;Bloodpack+Vampires;co;Danny John-Jules;3;Inconnue
Chupa;H;Vampire;v;Bloodpack+Vampires;co;Matt Schulze;3;Inconnue
Karel Kounen;H;hu;v;Vampires;0;Karel Roden;3;République tchèque
# Blade : Trinity;2004;0;autre
Hannibal King;H;hu;h;Nightstalkers;co;Ryan Reynolds;1;États-Unis
Abigail Whistler;F;hu;h;Nightstalkers;co;Jessica Biel;2;États-Unis
Dracula / Drake;H;Vampire;v;Vampires;fo+tr+re;Dominic Purcell;2;Inconnue
Danica Talos;F;Vampire;v;Vampires;fo;Parker Posey;2;États-Unis
Jarko Grimwood;H;Vampire;v;Vampires;fo;Triple H;2;États-Unis
Asher Talos;H;Vampire;v;Vampires;fo;Callum Keith Rennie;3;États-Unis
Sommerfield;F;hu;a;Nightstalkers;0;Natasha Lyonne;3;États-Unis
Hedges;H;hu;a;Nightstalkers;te;Patton Oswalt;3;États-Unis
Dr Edgar Vance;H;hu;v;Vampires;0;John Michael Higgins;3;États-Unis
Ray Cumberland;H;hu;n;F.B.I.;0;James Remar;3;États-Unis
# Daredevil (2003);2003;0;autre
Elektra (Jennifer Garner);F;hu;h;Résistance du Vide;co;Jennifer Garner;2;Grèce
Matt Murdock / Daredevil (Ben Affleck);H;am;h;Avocats;se+co+ag;Ben Affleck;1;États-Unis
Bullseye (Colin Farrell);H;hu;v;Pègre;co+ag;Colin Farrell;1;Irlande
Wilson Fisk / Le Caïd (Michael Clarke Duncan);H;hu;v;Pègre;fo;Michael Clarke Duncan;1;États-Unis
Franklin « Foggy » Nelson (Jon Favreau);H;hu;a;Avocats;0;Jon Favreau;2;États-Unis
Ben Urich (Joe Pantoliano);H;hu;a;Médias;0;Joe Pantoliano;2;États-Unis
Karen Page (Ellen Pompeo);F;hu;a;Avocats;0;Ellen Pompeo;3;États-Unis
Nikolaos Natchios;H;hu;n;Famille Natchios;0;Erick Avari;3;Grèce
Jack Murdock (David Keith);H;hu;a;Famille Murdock;co;David Keith;3;États-Unis
Père Everett;H;hu;a;Église;0;Derrick O'Connor;3;Inconnue
Wesley Owen Welch;H;hu;v;Pègre;0;Leland Orser;3;États-Unis
# Hulk;2003;0;autre
Bruce Banner / Hulk (Eric Bana);H;am;h;Scientifiques;fo+tr+re;Eric Bana;1;États-Unis
Betty Ross (Jennifer Connelly);F;hu;a;Scientifiques;0;Jennifer Connelly;2;États-Unis
David Banner;H;am;v;Scientifiques;ab+tr;Nick Nolte;2;États-Unis
Général Ross (Sam Elliott);H;hu;n;Armée américaine;0;Sam Elliott;2;États-Unis
Glenn Talbot (Josh Lucas);H;hu;v;Atheon;0;Josh Lucas;3;États-Unis
Edith Banner;F;hu;n;Famille Banner;0;Cara Buono;3;États-Unis
Monica Krenzler;F;hu;n;Famille Banner;0;Celia Weston;3;États-Unis
Harper;H;hu;a;Scientifiques;0;Kevin Rankin;3;États-Unis
# The Punisher (2004);2004;0;autre
Frank Castle (Thomas Jane);H;hu;n;F.B.I.;co;Thomas Jane;2;États-Unis
Howard Saint;H;hu;v;Pègre;0;John Travolta;2;États-Unis
Livia Saint;F;hu;v;Pègre;0;Laura Harring;3;États-Unis
Quentin Glass;H;hu;v;Pègre;0;Will Patton;3;États-Unis
Joan;F;hu;a;Aucun;0;Rebecca Romijn;3;États-Unis
Spacker Dave;H;hu;a;Aucun;0;Ben Foster;3;États-Unis
Bumpo;H;hu;a;Aucun;0;John Pinette;3;États-Unis
Harry Heck;H;hu;v;Pègre;co;Mark Collie;3;États-Unis
Frank Castle Sr.;H;hu;a;Famille Castle;0;Roy Scheider;3;États-Unis
Mickey Duka;H;hu;a;Pègre;0;Eddie Jemison;3;États-Unis
# Elektra;2005;0;autre
Abby Miller;F;hu;a;Famille Miller;co+ag;Kirsten Prout;3;États-Unis
Mark Miller;H;hu;a;Famille Miller;0;Goran Višnjić;3;Inconnue
Stick (Terence Stamp);H;hu;a;Les Chastes;co+vy;Terence Stamp;2;Inconnue
Kirigi;H;am;v;La Main;co+vi;Will Yun Lee;3;Japon
Roshi;H;hu;v;La Main;0;Cary-Hiroyuki Tagawa;3;Japon
McCabe;H;hu;a;Aucun;0;Colin Cunningham;3;États-Unis
# Les 4 Fantastiques (2005);2005;0;autre
Johnny Storm (Chris Evans);H;am;n;Multivers+Quatre Fantastiques;en+vo;Chris Evans;1;États-Unis
Reed Richards (Ioan Gruffudd);H;am;h;Quatre Fantastiques;tr;Ioan Gruffudd;1;États-Unis
Sue Storm (Jessica Alba);F;am;h;Quatre Fantastiques;in+en;Jessica Alba;1;États-Unis
Ben Grimm (Michael Chiklis);H;am;h;Quatre Fantastiques;fo+tr;Michael Chiklis;1;États-Unis
Victor von Fatalis (Julian McMahon);H;am;v;Von Doom Industries;en+tr;Julian McMahon;1;Latvérie
Alicia Masters;F;hu;a;Aucun;0;Kerry Washington;2;États-Unis
Leonard;H;hu;n;Von Doom Industries;0;Hamish Linklater;3;États-Unis
Debbie McIlvane;F;hu;n;Aucun;0;Laurie Holden;3;États-Unis
# Les 4 Fantastiques et le Surfeur d'argent;2007;0;autre
Norrin Radd / Le Surfeur d'argent;H;Zenn-Lavien;n;Hérauts de Galactus;en+vo+in;Doug Jones, voix de Laurence Fishburne;1;Zenn-La
Général Hager;H;hu;n;Armée américaine;0;Andre Braugher;3;États-Unis
Capitaine Frankie Raye;F;hu;n;Armée américaine;0;Beau Garrett;3;États-Unis
# Ghost Rider;2007;0;autre
Johnny Blaze / Ghost Rider;H;am;h;Cavaliers fantômes;en+fo+re;Nicolas Cage;1;États-Unis
Roxanne Simpson;F;hu;a;Médias;0;Eva Mendes;2;États-Unis
Méphistophélès;H;Démon;v;Enfers;ma;Peter Fonda;2;Enfers
Blackheart;H;Démon;v;Enfers;ma+fo;Wes Bentley;2;Enfers
Carter Slade / Le Gardien;H;am;a;Cavaliers fantômes;en+co;Sam Elliott;2;États-Unis
Mack (Ghost Rider);H;hu;a;Aucun;0;Donal Logue;3;États-Unis
Barton Blaze;H;hu;n;Famille Blaze;0;Brett Cullen;3;États-Unis
# Punisher : Zone de guerre;2008;0;autre
Frank Castle (Ray Stevenson);H;hu;n;Aucun;co;Ray Stevenson;2;États-Unis
Billy Russoti / Jigsaw;H;hu;v;Pègre;co;Dominic West;2;États-Unis
James Russoti / Loony Bin Jim;H;hu;v;Pègre;co;Doug Hutchison;3;États-Unis
Micro (Wayne Knight);H;hu;a;Aucun;te;Wayne Knight;3;États-Unis
Paul Budiansky;H;hu;n;F.B.I.;0;Colin Salmon;3;États-Unis
Angela Donatelli;F;hu;n;Aucun;0;Julie Benz;3;États-Unis
Martin Soap;H;hu;a;Police;0;Dash Mihok;3;États-Unis
# Ghost Rider : L'Esprit de vengeance;2012;0;autre
Moreau;H;hu;a;Église;co;Idris Elba;2;France
Roarke;H;Démon;v;Enfers;ma;Ciarán Hinds;3;Enfers
Nadya Ketch;F;hu;a;Famille Ketch;0;Violante Placido;3;Inconnue
Danny Ketch;H;am;a;Famille Ketch;ma;Fergus Riordan;3;Inconnue
Ray Carrigan / Blackout;H;am;v;Pègre;au+fo;Johnny Whitworth;3;États-Unis
Methodius;H;hu;v;Église;0;Christophe Lambert;3;Inconnue
# Les 4 Fantastiques (2015);2015;0;autre
Reed Richards (Miles Teller);H;am;h;Quatre Fantastiques;tr;Miles Teller;2;États-Unis
Sue Storm (Kate Mara);F;am;h;Quatre Fantastiques;in+en;Kate Mara;2;Kosovo
Johnny Storm (Michael B. Jordan);H;am;h;Quatre Fantastiques;en+vo;Michael B. Jordan;2;États-Unis
Ben Grimm (Jamie Bell);H;am;h;Quatre Fantastiques;fo+tr;Jamie Bell;2;États-Unis
Victor von Fatalis (Toby Kebbell);H;am;v;Fondation Baxter;en+me;Toby Kebbell;2;Latvérie
Dr Franklin Storm;H;hu;a;Fondation Baxter;0;Reg E. Cathey;3;États-Unis
Dr Harvey Allen;H;hu;v;Fondation Baxter;0;Tim Blake Nelson;3;États-Unis
`;
