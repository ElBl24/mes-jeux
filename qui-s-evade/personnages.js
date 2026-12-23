/* Une saison :     # Titre;année;catégorie      (s1 à s5, fb = The Final Break)
   Un personnage :  Nom;genre;type;origine;sort;nombre de saisons;rôles;groupes;interprète;notoriété     (rôles et groupes multiples : +)
   Rangé sous sa première apparition. genre : H, F    type : h héros, v méchant, a allié, n ambigu
   sort : v vivant, m mort, i inconnu (à la fin de toute l'histoire)    nombre de saisons : sur 5, sans compter The Final Break
   rôles : de détenu, ga gardien ou direction de prison, po police ou F.B.I., ag agent, tu tueur, ma mafia ou trafic, me médecin, av avocat,
           fa famille, pl politique, af affaires, in ingénieur ou scientifique, mi militaire, te terroriste, ar escroc ou voleur, ci civil, re religieux
   notoriété : 1 célèbre, 2 connu, 3 pointu */
const BASE = `
# Saison 1;2005;s1
Michael Scofield;H;h;États-Unis;v;5;de+in;Évadés de Fox River+Famille Scofield-Burrows;Wentworth Miller;1
Lincoln Burrows / Linc;H;h;États-Unis;v;5;de;Évadés de Fox River+Famille Scofield-Burrows;Dominic Purcell;1
Sara Tancredi;F;h;États-Unis;v;4;me;Fox River+Famille Tancredi+Famille Scofield-Burrows;Sarah Wayne Callies;1
Fernando Sucre;H;h;Porto Rico;v;5;de;Évadés de Fox River;Amaury Nolasco;1
T-Bag / Theodore Bagwell;H;v;États-Unis;v;5;de+tu;Évadés de Fox River;Robert Knepper;1
C-Note / Benjamin Miles Franklin;H;a;États-Unis;v;4;de+mi;Évadés de Fox River+Famille Franklin;Rockmond Dunbar;1
John Abruzzi;H;n;États-Unis;m;2;de+ma;Évadés de Fox River+Mafia Abruzzi;Peter Stormare;1
Brad Bellick;H;n;États-Unis;m;4;ga;Fox River+Équipe Scylla;Wade Williams;1
Paul Kellerman;H;n;États-Unis;m;4;ag+tu;Services secrets+Le Cartel;Paul Adelstein;1
Veronica Donovan;F;a;États-Unis;m;2;av;Défense de Lincoln;Robin Tunney;1
LJ Burrows;H;a;États-Unis;v;4;fa;Famille Scofield-Burrows;Marshall Allman;1
Nick Savrinn;H;a;États-Unis;m;1;av;Défense de Lincoln;Frank Grillo;2
Haywire / Charles Patoshik;H;n;États-Unis;m;2;de;Évadés de Fox River;Silas Weir Mitchell;1
Tweener / David Apolskis;H;n;États-Unis;m;2;de+ar;Évadés de Fox River;Lane Garrison;1
Charles Westmoreland / D.B. Cooper;H;a;États-Unis;m;1;de+ar;Fox River;Muse Watson;1
Henry Pope;H;a;États-Unis;v;2;ga;Fox River;Stacy Keach;1
Daniel Hale;H;n;États-Unis;m;1;ag;Services secrets+Le Cartel;Danny McCarthy;2
Samantha Brinker;F;v;États-Unis;i;1;ag;Le Cartel;Michelle Forbes;2
Caroline Reynolds;F;v;États-Unis;v;2;pl;Famille Reynolds+Le Cartel;Patricia Wettig;1
Terrence Steadman;H;v;États-Unis;m;2;af+fa;Famille Reynolds+Le Cartel;Jeff Perry;1
Aldo Burrows;H;a;États-Unis;m;2;fa+ag;Famille Scofield-Burrows+Le Cartel;Anthony Denison;1
Frank Tancredi;H;n;États-Unis;m;2;pl+fa;Famille Tancredi;John Heard;2
Katie Welch;F;a;États-Unis;v;1;me;Fox River;DuShon Monique Brown;3
Roy Geary;H;v;États-Unis;m;2;ga;Fox River;Matt DeCaro;2
Keith Stolte;H;n;États-Unis;v;2;ga;Fox River;Christian Stolte;3
Louis Patterson;H;n;États-Unis;v;2;ga;Fox River;Phillip Edward Van Lear;3
Bob Hudson;H;a;États-Unis;m;1;ga;Fox River;Michael Cudlitz;2
Manche Sanchez;H;a;Porto Rico;v;2;de;Fox River;Joe Nunez;2
Maricruz Delgado;F;a;États-Unis;v;3;fa;Famille Sucre;Camille Guaty;1
Hector Avila;H;v;États-Unis;v;1;ci;Famille Sucre;Kurt Caceres;3
Nika Volek;F;a;République tchèque;v;2;ci;Famille Scofield-Burrows;Holly Valance;2
Philly Falzone;H;v;États-Unis;i;1;ma;Mafia Abruzzi;Al Sapienza;2
Gus Fiorello;H;n;États-Unis;i;1;de+ma;Mafia Abruzzi+Fox River;Peter J. Reineman;3
Otto Fibonacci;H;a;États-Unis;i;1;ci;Aucun;Roderick Peeples;2
Lisa Rix;F;a;États-Unis;v;2;fa;Famille Scofield-Burrows;Jennifer Kern;2
Adrian Rix;H;a;États-Unis;m;1;fa;Famille Scofield-Burrows;Philip Rayburn Smith;3
Kacee Franklin;F;a;États-Unis;v;2;fa;Famille Franklin;Cynthia Kaye McWilliams;2
Dede Franklin;F;a;États-Unis;v;2;fa;Famille Franklin;Helena Klevorn;3
Trokey;H;v;États-Unis;i;1;de;Fox River;Michael Vieau;3
Trumpets;H;n;États-Unis;i;1;de;Fox River;Anthony Fleming;3
Turk;H;n;États-Unis;i;1;de;Fox River;John Turk;3
Maytag / Jason Buchanan;H;v;États-Unis;m;1;de;Fox River;Brian Hamman;2
Seth Hoffner;H;n;États-Unis;m;1;de;Fox River;Blaine Hogan;3
Tim Giles;H;a;États-Unis;v;1;av;Défense de Lincoln;Keith Diamond;3
Leticia Barris;F;a;États-Unis;i;1;ci;Défense de Lincoln;Adina Porter;3
Évêque McMorrow;H;a;États-Unis;m;1;re;Aucun;Chelcie Ross;3
Sebastian Balfour;H;n;États-Unis;v;1;ci;Défense de Lincoln;Anthony Starke;3
Quinn;H;v;États-Unis;m;1;ag+tu;Le Cartel;Michael Gaston;2
Susan Hollander;F;a;États-Unis;v;2;fa+ci;Famille Hollander;K. K. Dodds;2
Zack Hollander;H;a;États-Unis;v;2;fa;Famille Hollander;Quinn Wermeling;3
Judy Pope;F;a;États-Unis;v;1;fa;Aucun;Deanna Dunagan;3
# Saison 2;2006;s2
Alexander Mahone;H;n;États-Unis;v;3;po+de;F.B.I.+Équipe Scylla+Famille Mahone;William Fichtner;1
Bill Kim;H;v;États-Unis;m;1;ag;Le Cartel;Reggie Lee;1
Agent Lang;F;a;États-Unis;v;2;po;F.B.I.;Barbara Eve Harris;2
Agent Wheeler;H;a;États-Unis;v;2;po;F.B.I.;Jason Davis;2
Richard Sullins;H;n;États-Unis;v;2;po;F.B.I.;Kim Coates;2
Pam Mahone;F;a;États-Unis;v;2;fa;Famille Mahone;Callie Thorne;2
Jonathan Krantz / Le Général;H;v;États-Unis;m;3;mi+ag;Le Cartel;Leon Russom;1
Bruce Bennett;H;a;États-Unis;v;2;pl;Famille Tancredi;Wilbur Fitzgerald;3
Jane Phillips;F;a;États-Unis;v;1;ag;Aucun;Kristin Lehman;3
Sasha Murray;F;a;États-Unis;v;1;ci;Aucun;Kaley Cuoco;2
Jeanette Owens;F;n;États-Unis;v;1;ci;Famille Owens;Diana Scarwid;3
Ann Owens;F;n;États-Unis;v;1;ci+po;Famille Owens;Alexandra Lydon;3
Debra Jean Belle;F;a;États-Unis;v;1;ci;Aucun;Kristin Malko;3
Dr Marvin Gudat;H;a;Inconnue;m;1;me;Aucun;Ranjit Chowdhry;2
Kristine Kellerman;F;a;États-Unis;v;1;fa;Aucun;Tina Holmes;3
# Saison 3;2007;s3
James Whistler;H;n;Australie;m;2;de+ag;Prisonniers de Sona+Le Cartel;Chris Vance;1
Gretchen Morgan / Susan B. Anthony;F;v;États-Unis;v;2;ag+tu+mi;Le Cartel;Jodi Lyn O'Keefe;1
Lechero / Norman St. John;H;n;Panama;m;1;de+ma;Prisonniers de Sona;Robert Wisdom;1
Sofia Lugo;F;a;Panama;v;2;ci;Aucun;Danay Garcia;1
McGrady / Luis Gallego;H;a;Panama;v;1;de;Prisonniers de Sona+Famille Gallego;Carlo Alban;1
Alfonso Gallego;H;a;Panama;v;1;fa;Famille Gallego;Castulo Guerra;3
Sammy Norino;H;v;Panama;m;1;de+ma;Prisonniers de Sona;Laurence Mason;1
Cheo;H;v;Panama;m;1;de+ma;Prisonniers de Sona;Curtis Wayne;3
Papo;H;v;Panama;m;1;de+ma;Prisonniers de Sona;Davi Jay;3
Juan Nieves;H;n;Panama;m;1;de;Prisonniers de Sona;Manny Rubio;3
Andrew Tyge;H;n;Royaume-Uni;m;1;de;Prisonniers de Sona;Dominic Keating;2
Sœur Mary Francis;F;a;Panama;v;1;re;Aucun;Crystal Mantecon;2
Colonel Escamilla;H;n;Panama;v;1;ga+mi;Gardes de Sona;Carlos Compean;3
Capitaine Hurtado;H;n;Panama;v;1;ga+mi;Gardes de Sona;Alex Fernandez;3
# Saison 4;2008;s4
Donald Self;H;n;États-Unis;v;1;ag;Sécurité intérieure+Équipe Scylla;Michael Rapaport;1
Roland Glenn;H;n;États-Unis;m;1;in+ar;Équipe Scylla;James Hiroyuki Liao;1
Wyatt Mathewson;H;v;États-Unis;m;1;tu+ag;Le Cartel;Cress Williams;1
Christina Scofield;F;v;États-Unis;m;1;fa+ag;Famille Scofield-Burrows+Le Cartel;Kathleen Quinlan;1
Trishanne Smith / Miriam Holtz;F;a;États-Unis;v;1;ag;Sécurité intérieure+GATE;Shannon Lucio;2
Gregory White;H;n;États-Unis;m;1;af;GATE;Michael Bryan French;2
Andy Blauner;H;n;États-Unis;m;1;af;GATE;Dameon Clarke;3
Howard Scuderi;H;v;États-Unis;m;1;af;Le Cartel;Jude Ciccolella;2
Lisa Tabak;F;v;États-Unis;v;1;ag+fa;Le Cartel;Stacy Haiduk;2
Stuart Tuxhorn;H;v;États-Unis;i;1;af;Le Cartel;Steve Tom;3
Feng Huan;H;v;Chine;m;1;ma+tu;Aucun;Ron Yuan;2
Ralph Becker;H;n;États-Unis;m;1;ma;Aucun;Raphael Sbarge;3
Herb Stanton;H;n;États-Unis;m;1;ag;Sécurité intérieure;Michael O'Neill;3
Rita Morgan;F;a;États-Unis;v;1;fa;Famille Morgan;Heather McComb;3
Emily Morgan;F;a;États-Unis;v;1;fa;Famille Morgan;Regan Licciardello;3
# The Final Break;2009;fb
Daddy;F;v;États-Unis;v;0;de+ma;Prison pour femmes de Miami;Lori Petty;2
Alice Simms;F;n;États-Unis;v;0;ga;Prison pour femmes de Miami;Amy Aquino;3
Inspecteur Marlin;H;n;États-Unis;v;0;po;Aucun;Damien Leake;3
# Saison 5;2017;s5
Jacob Ness / Poséidon;H;v;États-Unis;v;1;ag;21-Void+Famille Scofield-Burrows;Mark Feuerstein;1
Mike Scofield;H;a;États-Unis;v;1;fa;Famille Scofield-Burrows;Christian Michael Cooper;1
A&W / Emily Blake;F;v;États-Unis;i;1;tu+ag;21-Void;Marina Benedict;2
Van Gogh;H;v;États-Unis;m;1;tu+ag;21-Void;Steve Mouzakis;2
Whip / David Martin;H;a;États-Unis;m;1;de+ag;Prisonniers d'Ogygia+21-Void;Augustus Prew;1
Ja;H;a;Corée du Sud;v;1;de+ar;Prisonniers d'Ogygia;Rick Yune;1
Sid;H;a;Yémen;m;1;de;Prisonniers d'Ogygia+Famille de Sheba;Kunal Sharma;2
Abu Ramal;H;v;Yémen;m;1;de+te;Prisonniers d'Ogygia+Terroristes de Sanaa;Numan Acar;1
Sheba;F;a;Yémen;v;1;ci;Famille de Sheba;Inbar Lavi;1
Cyclops;H;v;Yémen;m;1;te;Terroristes de Sanaa;Amin El Gamal;2
Omar;H;a;Yémen;m;1;ci;Aucun;Akin Gazi;3
Zakat;H;n;Yémen;i;1;ga;Gardes d'Ogygia;Michael Benyaer;3
Luca Abruzzi;H;v;États-Unis;v;1;ma;Mafia Abruzzi;Leo Rano;2
Henry Kishida;H;a;États-Unis;v;1;ag;Département d'État;Curtis Lum;3
Dr Whitcombe;H;a;États-Unis;v;1;me;Aucun;David Franco;3
Blue Hawaii;H;n;États-Unis;v;1;in+ar;Aucun;Duncan Ollerenshaw;3
`;
