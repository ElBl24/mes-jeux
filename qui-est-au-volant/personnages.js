/* Une œuvre :      # Titre;année;catégorie      (film = la saga, spin = Hobbs & Shaw, sr = série animée Spy Racers)
   Un personnage :  Nom;genre;type;origine;pilote;nombre de films;rôles;groupes;interprète;notoriété     (rôles et groupes multiples : +)
   Rangé sous sa première apparition. genre : H, F    type : h héros, v méchant, a allié, n ambigu    pilote : o oui, n non
   nombre de films : films de la saga où on le voit, caméos et Hobbs & Shaw compris ; 0 = série animée seulement
   rôles : pi pilote de rue, me mécano, po police, ag agent secret, cr criminel, ch chef de gang, ha informatique, mi militaire ou mercenaire,
           fa famille, vo voleur, af affaires, el élève, 0 aucun
   notoriété : 1 célèbre, 2 connu, 3 pointu */
const BASE = `
# Fast and Furious;2001;film
Dominic Toretto;H;h;États-Unis;o;9;pi+me+vo;Équipe de Dom+Famille Toretto;Vin Diesel;1
Brian O'Conner;H;h;États-Unis;o;6;po+pi;Équipe de Dom+Famille Toretto;Paul Walker;1
Letty Ortiz;F;h;États-Unis;o;7;pi+me+vo;Équipe de Dom+Famille Toretto+Équipe d'Owen Shaw;Michelle Rodriguez;1
Mia Toretto;F;h;États-Unis;o;7;fa+pi;Équipe de Dom+Famille Toretto;Jordana Brewster;1
Vince;H;n;États-Unis;o;2;vo+pi;Équipe de Dom;Matt Schulze;1
Jesse;H;a;États-Unis;o;1;me+vo;Équipe de Dom;Chad Lindberg;1
Leon;H;a;États-Unis;o;1;vo+pi;Équipe de Dom;Johnny Strong;2
Johnny Tran;H;v;États-Unis;o;1;ch+cr+pi;Gang de Tran;Rick Yune;1
Lance Nguyen;H;v;États-Unis;o;1;cr;Gang de Tran;Reggie Lee;3
Hector;H;a;États-Unis;o;2;pi;Aucun;Noel Gugliemi;2
Edwin;H;n;États-Unis;o;1;pi;Aucun;Ja Rule;2
Sergent Tanner;H;a;États-Unis;n;1;po;Police de Los Angeles;Ted Levine;2
Agent Bilkins;H;a;États-Unis;n;2;po+ag;F.B.I.;Thom Barry;2
Harry;H;a;États-Unis;n;1;af;Aucun;Vyto Ruginis;3
Ted Gassner;H;n;États-Unis;n;1;af+cr;Aucun;Beau Holden;3
# 2 Fast 2 Furious;2003;film
Roman Pearce;H;h;États-Unis;o;7;pi+vo;Équipe de Dom;Tyrese Gibson;1
Tej Parker;H;h;États-Unis;o;7;ha+me+pi;Équipe de Dom;Ludacris;1
Monica Fuentes;F;a;États-Unis;o;2;ag+po;Douanes américaines;Eva Mendes;1
Carter Verone;H;v;Argentine;n;1;ch+cr;Cartel de Verone;Cole Hauser;1
Suki;F;a;États-Unis;o;1;pi;Aucun;Devon Aoki;1
Agent Markham;H;n;États-Unis;n;1;ag+po;Douanes américaines;James Remar;2
Jimmy;H;a;États-Unis;n;1;me;Aucun;Jin;3
Orange Julius;H;a;États-Unis;o;1;pi;Aucun;Amaury Nolasco;3
Slap Jack;H;a;États-Unis;o;1;pi;Aucun;Michael Ealy;3
Enrique;H;v;Inconnue;n;1;cr;Cartel de Verone;Mo Gallini;3
Roberto;H;v;Inconnue;n;1;cr;Cartel de Verone;Roberto Sanchez;3
Inspecteur Whitworth;H;n;États-Unis;n;1;po;Police de Miami;Mark Boone Junior;3
# Fast and Furious : Tokyo Drift;2006;film
Sean Boswell;H;h;États-Unis;o;3;pi+el;Équipe de Han;Lucas Black;1
Han Lue;H;h;Inconnue;o;6;pi+vo+me;Équipe de Dom+Équipe de Han;Sung Kang;1
Twinkie;H;a;États-Unis;o;2;af+el;Équipe de Han;Bow Wow;1
Neela;F;a;Australie;o;1;pi+el;Aucun;Nathalie Kelley;2
Takashi / DK;H;v;Japon;o;1;pi+cr;Yakuzas;Brian Tee;1
Oncle Kamata;H;v;Japon;n;1;ch+cr;Yakuzas;Sonny Chiba;2
Morimoto;H;v;Japon;o;1;pi+cr;Yakuzas;Leonardo Nam;3
Earl;H;a;Inconnue;o;2;me;Équipe de Han;Jason Tobin;3
Reiko;F;a;Japon;n;1;me;Équipe de Han;Keiko Kitagawa;3
Clay;H;n;États-Unis;o;1;el;Aucun;Zachery Ty Bryan;3
Cindy;F;n;États-Unis;n;1;el;Aucun;Nikki Griffin;3
Major Boswell;H;a;États-Unis;n;1;mi+fa;Armée américaine;Brian Goodman;3
Mme Boswell;F;n;États-Unis;n;1;fa;Aucun;Lynda Boyd;3
# Fast and Furious 4;2009;film
Gisele Yashar;F;h;Israël;o;4;mi+vo+pi;Équipe de Dom+Cartel de Braga;Gal Gadot;1
Arturo Braga;H;v;Mexique;n;2;ch+cr;Cartel de Braga;John Ortiz;1
Fenix Calderon;H;v;Inconnue;o;1;cr+pi;Cartel de Braga;Laz Alonso;2
Tego Leo;H;a;Porto Rico;o;3;vo+me;Équipe de Dom;Tego Calderón;2
Rico Santos;H;a;Porto Rico;o;3;vo+me;Équipe de Dom;Don Omar;2
Agent Stasiak;H;n;États-Unis;n;2;po+ag;F.B.I.;Shea Whigham;2
Agent Penning;H;n;États-Unis;n;1;po+ag;F.B.I.;Jack Conley;3
Agent Trinh;F;a;États-Unis;n;1;po+ag;F.B.I.;Liza Lapira;3
Dwight Mueller;H;n;États-Unis;o;1;pi;Aucun;Greg Cipes;3
# Fast and Furious 5;2011;film
Luke Hobbs;H;h;États-Unis;o;6;ag+po;D.S.S.+Famille Hobbs+Équipe de Dom;Dwayne Johnson;1
Elena Neves;F;a;Brésil;n;4;po+ag;D.S.S.+Police de Rio+Famille Neves;Elsa Pataky;1
Hernan Reyes;H;v;Brésil;n;2;ch+cr+af;Empire Reyes+Famille Reyes;Joaquim de Almeida;1
Zizi;H;v;Brésil;n;1;cr;Empire Reyes;Michael Irby;3
Agent Fusco;H;a;États-Unis;n;1;ag;D.S.S.;Fernando Chien;3
Agent Wilkes;H;a;États-Unis;n;1;ag;D.S.S.;Alimi Ballard;3
Agent Chato;H;a;États-Unis;n;1;ag;D.S.S.;Yorgo Constantine;3
Agent Macroy;H;a;États-Unis;n;1;ag;D.S.S.;Geoff Meed;3
Rosa;F;a;Brésil;n;1;fa;Aucun;Jeirmarie Osorio;3
# Fast and Furious 6;2013;film
Owen Shaw;H;v;Royaume-Uni;o;3;mi+cr+ch;Équipe d'Owen Shaw+Famille Shaw;Luke Evans;1
Deckard Shaw;H;n;Royaume-Uni;o;6;mi+cr;Famille Shaw+Équipe de Dom;Jason Statham;1
Riley Hicks;F;v;États-Unis;n;1;ag;D.S.S.+Équipe d'Owen Shaw;Gina Carano;2
Jah;H;v;Inconnue;o;1;cr+mi;Équipe d'Owen Shaw;Joe Taslim;2
Vegh;F;v;Inconnue;o;1;cr+pi;Équipe d'Owen Shaw;Clara Paget;3
Klaus;H;v;Inconnue;n;1;cr+mi;Équipe d'Owen Shaw;Kim Kold;3
Adolfson;H;v;Inconnue;o;1;cr;Équipe d'Owen Shaw;Benjamin Davies;3
Firuz;H;n;Inconnue;n;1;me+cr;Aucun;Thure Lindhardt;3
# Fast and Furious 7;2015;film
M. Personne / Mr. Nobody;H;a;États-Unis;n;3;ag;L'Agence;Kurt Russell;1
Megan Ramsey;F;h;Royaume-Uni;n;4;ha;Équipe de Dom;Nathalie Emmanuel;1
Mose Jakande;H;v;Inconnue;n;1;mi+cr+ch;Mercenaires de Jakande;Djimon Hounsou;2
Kiet;H;v;Inconnue;o;1;mi+cr;Mercenaires de Jakande;Tony Jaa;2
Kara;F;v;Inconnue;n;1;mi;Aucun;Ronda Rousey;2
Sheppard;H;a;États-Unis;n;1;ag;L'Agence;John Brotherton;3
Safar;H;a;Jordanie;n;1;af;Aucun;Ali Fazal;3
Samantha Hobbs;F;a;États-Unis;n;2;fa;Famille Hobbs;Eden Estrella, puis Eliana Sua;2
# Fast and Furious 8;2017;film
Cipher;F;v;Inconnue;n;3;ha+cr+ch;Équipe de Cipher;Charlize Theron;1
Eric Reisner / Little Nobody;H;a;États-Unis;n;2;ag;L'Agence;Scott Eastwood;1
Magdalene Shaw / Queenie;F;a;Royaume-Uni;o;4;fa+vo;Famille Shaw;Helen Mirren;1
Connor Rhodes;H;v;Inconnue;o;1;cr+mi;Équipe de Cipher;Kristofer Hivju;2
Raldo;H;a;Cuba;o;1;pi;Aucun;Celestino Cornielle;3
Fernando;H;a;Cuba;o;1;pi+fa;Famille Toretto;Janmarco Santiago;3
Brian Marcos / Petit Brian;H;a;Inconnue;n;3;fa;Famille Toretto+Famille Neves;Isaac et Immanuel Holtane, puis Leo Abelo Perry;2
# Hobbs & Shaw;2019;spin
Hattie Shaw;F;h;Royaume-Uni;n;1;ag;MI6+Famille Shaw;Vanessa Kirby;1
Brixton Lore;H;v;Royaume-Uni;o;1;mi+cr;Eteon;Idris Elba;1
Victor Locke;H;a;États-Unis;n;1;ag;C.I.A.;Ryan Reynolds;1
Marshal Dinkley;H;a;États-Unis;n;1;po;Aucun;Kevin Hart;2
Madame M;F;a;Russie;n;1;vo+cr;Aucun;Eiza González;2
Professeur Andreiko;H;a;Russie;n;1;0;Eteon;Eddie Marsan;3
Jonah Hobbs;H;a;Samoa;n;1;me+fa;Famille Hobbs;Cliff Curtis;2
Sefina Hobbs;F;a;Samoa;n;1;fa;Famille Hobbs;Lori Pelenise Tuisano;3
Mateo Hobbs;H;a;Samoa;n;1;fa;Famille Hobbs;Roman Reigns;2
Agent Loeb;H;n;États-Unis;n;1;ag;C.I.A.;Rob Delaney;3
# Fast and Furious 9;2021;film
Jakob Toretto;H;n;États-Unis;o;2;ag+cr+pi;Famille Toretto+Équipe de Dom;John Cena;1
Otto;H;v;Inconnue;n;1;cr+af;Aucun;Thue Ersted Rasmussen;2
Elle Lue;F;a;Japon;n;1;fa;Équipe de Han;Anna Sawai;2
Jack Toretto;H;a;États-Unis;o;1;pi+fa;Famille Toretto;J. D. Pardo;2
Buddy;H;a;États-Unis;n;1;me;Famille Toretto;Michael Rooker;2
Leysa;F;a;Inconnue;n;2;ag+cr;Aucun;Cardi B;2
Kenny Linder;H;v;États-Unis;o;1;pi;Aucun;Jim Parrack;3
# Fast X;2023;film
Dante Reyes;H;v;Brésil;o;1;cr+ch;Famille Reyes+Empire Reyes;Jason Momoa;1
Tess;F;a;États-Unis;n;1;ag;L'Agence;Brie Larson;1
Aimes;H;v;États-Unis;n;1;ag;L'Agence;Alan Ritchson;1
Isabel Neves;F;a;Brésil;o;1;pi;Famille Neves;Daniela Melchior;2
Abuelita Toretto;F;a;Inconnue;n;1;fa;Famille Toretto;Rita Moreno;2
Bowie;H;n;États-Unis;n;1;ha+cr;Aucun;Pete Davidson;2
# Spy Racers : Les Espions dans la course;2019;sr
Tony Toretto;H;h;États-Unis;o;0;pi+ag;Spy Racers+Famille Toretto;Tyler Posey;1
Margaret « Echo » Pearl;F;h;États-Unis;o;0;ag+pi;Spy Racers;Charlet Chung;2
Cisco Renaldo;H;h;États-Unis;o;0;me+pi;Spy Racers;Jorge Diaz;2
Frostee Benson;H;h;États-Unis;n;0;ha;Spy Racers+Famille Benson;Luke Youngblood;2
Layla Gray;F;n;États-Unis;o;0;pi;Spy Racers+SH1FT3R;Camille Ramsey;2
Ms. Nowhere;F;a;États-Unis;n;0;ag;L'Agence;Renée Elise Goldsberry;2
Shashi Dhar;H;v;Inconnue;o;0;ch+cr+pi;SH1FT3R;Manish Dayal;3
Sissy Benson;F;a;États-Unis;n;0;fa;Famille Benson;Similce Diesel;3
Rafaela Moreno;F;v;Brésil;n;0;ch+cr;Aucun;Avrielle Corti;3
`;
