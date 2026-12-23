/* Une saison :     # Titre;année;catégorie      (bb = Breaking Bad, bcs = Better Call Saul, ec = El Camino)
   Un personnage :  Nom;genre;type;origine;sort;séries;rôles;groupes;interprète;notoriété     (séries, rôles et groupes multiples : +)
   Rangé sous sa première apparition à l'écran. genre : H, F    type : h héros, v méchant, a allié, n ambigu
   sort : v vivant, m mort, i inconnu (à la fin de toute l'histoire)    séries : bb, bc, ec
   rôles : ch chimiste, de dealer ou trafiquant, pa chef, po police, av avocat, fa famille, hm homme de main, af affaires, sa santé, en enseignement,
           ar escroc, to toxicomane, el élève ou enfant, ci civil, ju justice
   notoriété : 1 célèbre, 2 connu, 3 pointu */
const BASE = `
# Breaking Bad, saison 1;2008;bb
Walter White / Heisenberg;H;n;États-Unis;m;bb+bc+ec;ch+en+pa;Famille White+Duo Walt et Jesse+Empire de Gus;Bryan Cranston;1
Jesse Pinkman;H;n;États-Unis;v;bb+bc+ec;ch+de;Famille Pinkman+Duo Walt et Jesse+Empire de Gus;Aaron Paul;1
Skyler White;F;n;États-Unis;v;bb;fa+af;Famille White;Anna Gunn;1
Walter White Jr. / Flynn;H;a;États-Unis;v;bb;fa+el;Famille White;RJ Mitte;1
Hank Schrader;H;h;États-Unis;m;bb+bc;po+fa;D.E.A.+Famille Schrader;Dean Norris;1
Marie Schrader;F;a;États-Unis;v;bb+bc;fa+sa;Famille Schrader;Betsy Brandt;1
Steven Gomez / Gomie;H;h;États-Unis;m;bb+bc;po;D.E.A.;Steven Michael Quezada;1
Tuco Salamanca;H;v;Mexique;m;bb+bc;de+pa;Famille Salamanca+Cartel;Raymond Cruz;1
Krazy-8 / Domingo Molina;H;v;États-Unis;m;bb+bc;de;Famille Salamanca;Maximino Arciniega;1
Emilio Koyama;H;v;États-Unis;m;bb+bc;de+ch;Aucun;John Koyama;2
Skinny Pete;H;a;États-Unis;v;bb+ec;de+to;Amis de Jesse;Charles Baker;1
Badger / Brandon Mayhew;H;a;États-Unis;v;bb+ec;de+to;Amis de Jesse;Matt Jones;1
Combo / Christian Ortega;H;a;États-Unis;m;bb;de;Amis de Jesse;Rodney Rush;1
Wendy;F;n;États-Unis;v;bb+bc;to;Aucun;Julia Minesci;2
Elliott Schwartz;H;a;États-Unis;v;bb;ch+af;Gray Matter;Adam Godley;1
Gretchen Schwartz;F;a;États-Unis;v;bb;ch+af;Gray Matter;Jessica Hecht;1
Carmen Molina;F;a;États-Unis;v;bb;en;Lycée de Walt;Carmen Serano;2
Hugo Archuleta;H;a;États-Unis;v;bb;ci;Lycée de Walt;Pierre Barrera;3
Bogdan Wolynetz;H;n;Roumanie;v;bb;af;Station de lavage;Marius Stan;2
Ken Wins;H;n;États-Unis;v;bb+bc;af;Aucun;Kyle Bornheimer;2
No-Doze;H;v;Inconnue;m;bb+bc;hm;Famille Salamanca;Cesar Garcia;2
Gonzo;H;v;Inconnue;m;bb+bc;hm;Famille Salamanca;Jesus Payan Jr.;2
Dr Delcavoli;H;a;États-Unis;v;bb;sa;Aucun;David House;3
Mme Pinkman;F;n;États-Unis;v;bb+ec;fa;Famille Pinkman;Tess Harper;2
M. Pinkman;H;n;États-Unis;v;bb+ec;fa;Famille Pinkman;Michael Bofshever;2
Jake Pinkman;H;a;États-Unis;v;bb;fa+el;Famille Pinkman;Benjamin Petry;3
Louis Corbett;H;a;États-Unis;v;bb;el;Amis de Walter Jr.;Kyle Swimmer;3
# Breaking Bad, saison 2;2009;bb
Saul Goodman / Jimmy McGill;H;n;États-Unis;v;bb+bc;av+ar;Famille McGill+Cabinet de Saul;Bob Odenkirk;1
Mike Ehrmantraut;H;n;États-Unis;m;bb+bc+ec;hm+po;Empire de Gus+Famille Ehrmantraut;Jonathan Banks;1
Gustavo Fring / Gus;H;v;Chili;m;bb+bc;pa+af;Empire de Gus+Los Pollos Hermanos;Giancarlo Esposito;1
Hector Salamanca / Tio;H;v;Mexique;m;bb+bc;pa+fa;Famille Salamanca+Cartel;Mark Margolis;1
Jane Margolis;F;a;États-Unis;m;bb+ec;to+ci;Famille Margolis;Krysten Ritter;1
Donald Margolis;H;a;États-Unis;i;bb;fa+ci;Famille Margolis;John de Lancie;2
Holly White;F;a;États-Unis;v;bb;fa+el;Famille White;Elanor Anne Wenrich;1
Ted Beneke;H;n;États-Unis;v;bb;af;Beneke Fabricators;Christopher Cousins;1
Victor;H;v;Inconnue;m;bb+bc;hm;Empire de Gus;Jeremiah Bitsui;1
Francesca Liddy;F;a;États-Unis;v;bb+bc;ci;Cabinet de Saul;Tina Parker;1
Tortuga;H;v;Mexique;m;bb;de;Cartel;Danny Trejo;1
Spooge;H;v;États-Unis;m;bb;to+de;Aucun;David Ury;2
La femme de Spooge;F;v;États-Unis;i;bb;to;Aucun;Dale Dickey;2
Clovis;H;a;États-Unis;v;bb;ci;Amis de Jesse;Tom Kiesche;3
George Merkert;H;n;États-Unis;v;bb;po;D.E.A.;Michael Shamus Wiles;2
Agent Getz;H;n;États-Unis;v;bb;po;Police d'Albuquerque;DJ Qualls;3
James Kilkelly / Jimmy In-'N-Out;H;n;États-Unis;v;bb;ar;Aucun;Jimmy Daniels;3
# Breaking Bad, saison 3;2010;bb
Leonel Salamanca;H;v;Mexique;m;bb+bc;hm+fa;Famille Salamanca+Cartel;Daniel Moncada;1
Marco Salamanca;H;v;Mexique;m;bb+bc;hm+fa;Famille Salamanca+Cartel;Luis Moncada;1
Gale Boetticher;H;a;États-Unis;m;bb+bc;ch;Empire de Gus;David Costabile;1
Juan Bolsa;H;v;Mexique;m;bb+bc;pa+de;Cartel;Javier Grajeda;2
Andrea Cantillo;F;a;États-Unis;m;bb;fa+ci;Famille Cantillo;Emily Rios;1
Brock Cantillo;H;a;États-Unis;v;bb;fa+el;Famille Cantillo;Ian Posada;1
Tomás Cantillo;H;n;États-Unis;m;bb;fa+el+de;Famille Cantillo;Angelo Martinez;2
Old Joe;H;a;États-Unis;v;bb+ec;af;Casse automobile;Larry Hankin;2
Kaylee Ehrmantraut;F;a;États-Unis;v;bb+bc;fa+el;Famille Ehrmantraut;Kaija Bales, puis Abigail Zoe Lewis;2
Duane Chow;H;n;Inconnue;m;bb+bc;af;Madrigal;James Ning;3
Pamela Orbic;F;a;États-Unis;v;bb;av;Aucun;Julie Dretzin;3
Le thérapeute de groupe;H;a;États-Unis;v;bb;sa;Aucun;Jere Burns;2
Cynthia;F;a;États-Unis;v;bb+bc;ci;Los Pollos Hermanos;Ashley Kajiki;3
# Breaking Bad, saison 4;2011;bb
Huell Babineaux;H;a;États-Unis;v;bb+bc;hm+ar;Cabinet de Saul;Lavell Crawford;1
Patrick Kuby;H;a;États-Unis;v;bb+bc;ar;Cabinet de Saul;Bill Burr;1
Tyrus Kitt;H;v;États-Unis;m;bb+bc;hm;Empire de Gus;Ray Campbell;1
Don Eladio Vuente;H;v;Mexique;m;bb+bc;pa;Cartel;Steven Bauer;1
Max Arciniega;H;a;Chili;m;bb;ch;Los Pollos Hermanos;James Martinez;2
Gaff;H;v;Mexique;m;bb;hm;Cartel;Maurice Compte;3
Joaquin Salamanca;H;v;Mexique;m;bb;hm+fa;Famille Salamanca;Fabian Alomar;3
Lawson;H;n;États-Unis;v;bb+bc;af;Aucun;Jim Beaver;2
Dr Barry Goodman;H;a;Inconnue;v;bb+bc;sa;Empire de Gus;JB Blanc;3
Inspecteur Tim Roberts;H;a;États-Unis;v;bb;po;Police d'Albuquerque;Nigel Gibbs;3
Stephanie Doswell;F;n;États-Unis;v;bb;af;Aucun;Jennifer Hasty;3
# Breaking Bad, saison 5 (partie 1);2012;bb
Lydia Rodarte-Quayle;F;v;États-Unis;m;bb+bc;af;Madrigal+Empire de Gus;Laura Fraser;1
Todd Alquist;H;v;États-Unis;m;bb+ec;hm+ch;Gang de Jack+Vamonos Pest;Jesse Plemons;1
Jack Welker;H;v;États-Unis;m;bb;pa+hm;Gang de Jack;Michael Bowen;1
Kenny;H;v;États-Unis;m;bb;hm;Gang de Jack;Kevin Rankin;2
Declan;H;v;États-Unis;m;bb;de+pa;Gang de Phoenix;Louis Ferreira;2
Drew Sharp;H;a;États-Unis;m;bb;el;Aucun;Samuel Webb;2
Ira;H;n;États-Unis;v;bb+bc;ar+af;Vamonos Pest;Franc Ross;3
Peter Schuler;H;v;Allemagne;m;bb+bc;af;Madrigal;Norbert Weisser;2
Chris Mara;H;v;États-Unis;m;bb;hm;Empire de Gus;Christopher King;3
Dennis Markowski;H;n;États-Unis;m;bb;af;Empire de Gus;Mike Batayeh;3
Ron Forenall;H;v;États-Unis;m;bb;hm;Empire de Gus;Russ Dillon;3
Dan Wachsberger;H;n;États-Unis;m;bb;av;Empire de Gus;Chris Freihofer;3
Agent Ramey;H;n;États-Unis;v;bb;po;D.E.A.;Todd Terry;3
# Breaking Bad, saison 5 (partie 2);2013;bb
Ed Galbraith / Le Disparu;H;a;États-Unis;v;bb+bc+ec;ar+af;Aucun;Robert Forster;1
Frankie;H;v;États-Unis;m;bb;hm;Gang de Jack;Patrick Sane;3
Lester;H;v;États-Unis;m;bb;hm;Gang de Jack;Tait Fletcher;3
# Better Call Saul, saison 1;2015;bcs
Kim Wexler;F;h;États-Unis;v;bc;av;HHM+Cabinet de Saul;Rhea Seehorn;1
Chuck McGill;H;n;États-Unis;m;bc;av+fa;HHM+Famille McGill;Michael McKean;1
Howard Hamlin;H;n;États-Unis;m;bc;av;HHM;Patrick Fabian;1
Nacho Varga;H;n;États-Unis;m;bc;hm+de;Famille Salamanca+Empire de Gus+Famille Varga;Michael Mando;1
Stacey Ehrmantraut;F;a;États-Unis;v;bc;fa+sa;Famille Ehrmantraut;Kerry Condon;2
Betsy Kettleman;F;n;États-Unis;v;bc;ar+fa;Famille Kettleman;Julie Ann Emery;1
Craig Kettleman;H;n;États-Unis;v;bc;ar+fa;Famille Kettleman;Jeremy Shamos;1
Marco Pasternak;H;a;États-Unis;m;bc;ar;Amis de Jimmy;Mel Rodriguez;2
Mme Nguyen;F;n;Viêt Nam;v;bc;af;Salon de manucure;Eileen Fogarty;2
Ernesto / Ernie;H;a;États-Unis;v;bc;ci;HHM;Brandon K. Hampton;2
Dr Caldera;H;n;États-Unis;v;bc;sa+ar;Aucun;Joe DeRosa;2
Daniel Wormald / Pryce;H;n;États-Unis;v;bc;ar+de;Aucun;Mark Proksch;2
Bill Oakley;H;n;États-Unis;v;bc;ju+av;Tribunal d'Albuquerque;Peter Diseth;2
Rich Schweikart;H;a;États-Unis;v;bc;av;Schweikart & Cokely;Dennis Boutsikaris;2
Irene Landry;F;a;États-Unis;v;bc;ci;Sandpiper;Jean Effron;2
Cal Lindholm;H;n;États-Unis;v;bc;ar;Jumeaux skateurs;Daniel Spenser Levine;3
Lars Lindholm;H;n;États-Unis;v;bc;ar;Jumeaux skateurs;Steven Levine;3
Abuelita Salamanca;F;a;Mexique;v;bc;fa;Famille Salamanca;Miriam Colon;3
Inspecteur Hoffman;H;v;États-Unis;m;bc;po;Police de Philadelphie;Lane Garrison;3
Troy Fensky;H;v;États-Unis;m;bc;po;Police de Philadelphie;Billy Malone;3
Inspecteur Sanders;H;a;États-Unis;v;bc;po;Police de Philadelphie;Barry Shabaka Henley;3
Inspecteur Abbasi;H;n;États-Unis;v;bc;po;Police de Philadelphie;Omid Abtahi;3
Big Ricky Sipes;H;n;États-Unis;v;bc;ci;Aucun;Joe Berryman;3
# Better Call Saul, saison 2;2016;bcs
Clifford Main;H;a;États-Unis;v;bc;av;Davis & Main;Ed Begley Jr.;2
Erin Brill;F;a;États-Unis;v;bc;av;Davis & Main;Jessie Ennis;2
Rebecca Bois;F;a;États-Unis;v;bc;ci+fa;Famille McGill;Ann Cusack;2
Kevin Wachtell;H;n;États-Unis;v;bc;af;Mesa Verde;Rex Linn;2
Paige Novick;F;a;États-Unis;v;bc;av+af;Mesa Verde;Cara Pifko;2
Arturo Colon;H;v;Inconnue;m;bc;hm;Famille Salamanca;Vincent Fuentes;2
Omar;H;a;États-Unis;v;bc;ci;Davis & Main;Omar Maskati;3
Dr Cruz;F;a;États-Unis;v;bc;sa;Aucun;Clea DuVall;3
Joey Dixon;H;a;États-Unis;v;bc;ci;Équipe de tournage;Josh Fadem;2
L'étudiante maquilleuse;F;a;États-Unis;v;bc;ci;Équipe de tournage;Hayley Holmes;3
Le preneur de son;H;a;États-Unis;v;bc;ci;Équipe de tournage;Julian Bonfiglio;3
# Better Call Saul, saison 3;2017;bcs
Manuel Varga;H;a;Inconnue;v;bc;fa+af;Famille Varga;Juan Carlos Cantu;2
Lyle;H;a;États-Unis;v;bc;ci;Los Pollos Hermanos;Harrison Thomas;2
David Brightbill;H;a;États-Unis;v;bc;sa;Aucun;Eugene Cordero;3
Anita;F;a;États-Unis;v;bc;ci;Groupe de soutien;Tamara Tunie;3
# Better Call Saul, saison 4;2018;bcs
Lalo Salamanca;H;v;Mexique;m;bc;pa+de+fa;Famille Salamanca+Cartel;Tony Dalton;1
Werner Ziegler;H;a;Allemagne;m;bc;ci;Équipe de Werner;Rainer Bock;1
Kai;H;n;Allemagne;v;bc;ci;Équipe de Werner;Ben Bela Böhm;2
Casper;H;a;Allemagne;m;bc;ci;Équipe de Werner;Stefan Kapicic;2
Jeff;H;n;États-Unis;v;bc;ar+ci;Gang d'Omaha;Don Harvey, puis Pat Healy;1
Fred Whalen;H;a;États-Unis;m;bc;ci;TravelWire;James Austin Johnson;3
M. Neff;H;n;États-Unis;v;bc;af;Neff Copiers;Andrew Friedman;3
Suzanne Ericsen;F;a;États-Unis;v;bc;ju;Tribunal d'Albuquerque;Julie Pearl;2
Margarethe Ziegler;F;a;Allemagne;v;bc;fa;Famille Ziegler;Andrea Sooch;2
# Better Call Saul, saison 5;2020;bcs
Everett Acker;H;n;États-Unis;v;bc;ci;Aucun;Barry Corbin;2
Ron;H;n;États-Unis;v;bc;to;Aucun;Sasha Feldman;3
Sticky;H;n;États-Unis;v;bc;to;Aucun;Morgan Krantz;3
# Better Call Saul, saison 6;2022;bcs
Marion;F;a;États-Unis;v;bc;fa+ci;Famille de Jeff;Carol Burnett;1
Buddy;H;n;États-Unis;v;bc;ar;Gang d'Omaha;Max Bickelhaup;2
Cheryl Hamlin;F;a;États-Unis;v;bc;fa;Famille Hamlin;Sandrine Holt;2
M. Lingk;H;n;États-Unis;v;bc;ci;Aucun;Kevin Sussman;2
Frank, le vigile;H;a;États-Unis;v;bc;ci;Centre commercial d'Omaha;Jim O'Heir;2
Juge Casimiro;H;a;États-Unis;v;bc;ju;Sandpiper;John Posey;3
# El Camino;2019;ec
Neil Kandy;H;v;États-Unis;m;ec;ar+af;Kandy Welding;Scott MacArthur;2
Casey;H;v;États-Unis;m;ec;ar;Kandy Welding;Scott Shepherd;2
Lou Schanzer;H;a;États-Unis;v;ec;ci;Voisins de Todd;Tom Bower;3
`;
