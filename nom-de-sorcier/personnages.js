/* Une œuvre :      # Titre;année;catégorie      (hp = les sept livres, af = Les Animaux fantastiques, em = L'Enfant maudit)
   Un personnage :  Nom;genre;espèce;type;sang;maison;rôles;groupes;notoriété     (rôles et groupes multiples : +)
   Rangé sous sa première vraie apparition. genre : H, F, N    type : h héros, v méchant, a allié, n ambigu
   sang : p sang-pur, m sang-mêlé, n né-moldu, o moldu, c cracmol, x inconnu, z sans objet
   maison : G Gryffondor, P Poufsouffle, E Serdaigle, S Serpentard, B Beauxbâtons, D Durmstrang, I Ilvermorny, 0 aucune, x inconnue
   rôles : el élève, pr professeur, di directeur, mi ministère, au auror, co commerce, qu quidditch, pa parent, fa fantôme ou portrait,
           se serviteur, an animal, me médias, so soins, pe personnel de l'école, sa savant, cr criminel, ar artiste, 0 aucun
   notoriété : 1 célèbre, 2 connu, 3 pointu */
const BASE = `
# Harry Potter à l'école des sorciers;1997;hp
Harry Potter;H;Humain;h;m;G;el+qu;Famille Potter+Armée de Dumbledore;1
Ron Weasley;H;Humain;h;p;G;el+qu;Famille Weasley+Armée de Dumbledore;1
Hermione Granger;F;Humain;h;n;G;el;Armée de Dumbledore;1
Albus Dumbledore;H;Humain;a;m;G;di+pr;Ordre du Phénix+Famille Dumbledore;1
Minerva McGonagall;F;Humain;a;m;G;pr+di;Ordre du Phénix;1
Rubeus Hagrid;H;Demi-géant;a;m;G;pe+pr;Ordre du Phénix;1
Severus Rogue;H;Humain;n;m;S;pr+di;Ordre du Phénix+Mangemorts;1
Lord Voldemort / Tom Jedusor;H;Humain;v;m;S;cr;Mangemorts+Famille Gaunt;1
Drago Malefoy;H;Humain;n;p;S;el+qu;Famille Malefoy+Mangemorts;1
Neville Londubat;H;Humain;h;p;G;el;Armée de Dumbledore+Famille Londubat;1
Vincent Crabbe;H;Humain;v;p;S;el+qu;Brigade inquisitoriale;2
Gregory Goyle;H;Humain;v;p;S;el+qu;Brigade inquisitoriale;2
Pansy Parkinson;F;Humain;v;p;S;el;Brigade inquisitoriale;2
Blaise Zabini;H;Humain;n;x;S;el;Club de Slug;2
Fred Weasley;H;Humain;a;p;G;el+co+qu;Famille Weasley+Armée de Dumbledore+Ordre du Phénix;1
George Weasley;H;Humain;a;p;G;el+co+qu;Famille Weasley+Armée de Dumbledore+Ordre du Phénix;1
Percy Weasley;H;Humain;n;p;G;el+mi;Famille Weasley;1
Ginny Weasley;F;Humain;h;p;G;el+qu;Famille Weasley+Armée de Dumbledore;1
Molly Weasley;F;Humain;a;p;G;pa;Famille Weasley+Ordre du Phénix;1
Dean Thomas;H;Humain;a;m;G;el+qu;Armée de Dumbledore;2
Seamus Finnigan;H;Humain;a;m;G;el;Armée de Dumbledore;2
Parvati Patil;F;Humain;a;x;G;el;Armée de Dumbledore;2
Padma Patil;F;Humain;a;x;E;el;Armée de Dumbledore;2
Lavande Brown;F;Humain;a;p;G;el;Armée de Dumbledore;2
Olivier Dubois;H;Humain;a;x;G;el+qu;Équipe de Gryffondor;2
Lee Jordan;H;Humain;a;x;G;el;Armée de Dumbledore;2
Angelina Johnson;F;Humain;a;x;G;el+qu;Équipe de Gryffondor+Armée de Dumbledore;2
Alicia Spinnet;F;Humain;a;x;G;el+qu;Équipe de Gryffondor+Armée de Dumbledore;3
Katie Bell;F;Humain;a;x;G;el+qu;Équipe de Gryffondor+Armée de Dumbledore;2
Marcus Flint;H;Humain;v;p;S;el+qu;Équipe de Serpentard;3
Hannah Abbot;F;Humain;a;m;P;el;Armée de Dumbledore;3
Susan Bones;F;Humain;a;m;P;el;Armée de Dumbledore+Famille Bones;3
Terry Boot;H;Humain;a;x;E;el;Armée de Dumbledore;3
Millicent Bulstrode;F;Humain;v;m;S;el;Brigade inquisitoriale;3
Quirinus Quirrell;H;Humain;v;m;E;pr;Aucun;1
Filius Flitwick;H;Humain;a;m;E;pr;Aucun;1
Pomona Chourave;F;Humain;a;x;P;pr;Aucun;2
Rolanda Bibine;F;Humain;a;x;x;pr+qu;Aucun;2
Cuthbert Binns;H;Fantôme;n;x;x;pr+fa;Aucun;3
Poppy Pomfresh;F;Humain;a;x;x;so+pe;Aucun;2
Irma Pince;F;Humain;n;x;x;pe;Aucun;3
Argus Rusard;H;Humain;n;c;0;pe;Aucun;1
Miss Teigne;F;Chat;n;z;0;an;Aucun;2
Peeves;H;Esprit frappeur;n;z;0;fa;Aucun;1
Nick Quasi-Sans-Tête;H;Fantôme;a;x;G;fa;Aucun;1
Le Baron Sanglant;H;Fantôme;n;x;S;fa;Aucun;2
Le Moine Gras;H;Fantôme;a;x;P;fa;Aucun;3
La Grosse Dame;F;Portrait;a;z;G;fa;Aucun;2
Le Choixpeau magique;H;Objet enchanté;a;z;0;pe;Aucun;1
Vernon Dursley;H;Humain;n;o;0;pa;Famille Dursley;1
Pétunia Dursley;F;Humain;n;o;0;pa;Famille Dursley+Famille Evans;1
Dudley Dursley;H;Humain;n;o;0;0;Famille Dursley;1
Arabella Figg;F;Humain;a;c;0;0;Ordre du Phénix;2
James Potter;H;Humain;a;p;G;pa+qu;Famille Potter+Maraudeurs+Ordre du Phénix;1
Lily Potter;F;Humain;a;n;G;pa;Famille Potter+Famille Evans+Ordre du Phénix;1
Garrick Ollivander;H;Humain;a;m;E;co;Aucun;1
Tom, patron du Chaudron Baveur;H;Humain;a;x;x;co;Aucun;3
Mme Guipure;F;Humain;n;x;x;co;Aucun;3
Dedalus Diggle;H;Humain;a;x;x;0;Ordre du Phénix;3
Nicolas Flamel;H;Humain;a;x;B;sa;Aucun;1
Gripsec;H;Gobelin;n;z;0;co;Gringotts;2
Hedwige;F;Chouette;a;z;0;an;Famille Potter;1
Croûtard;H;Rat;n;z;0;an;Famille Weasley;2
Trevor;H;Crapaud;a;z;0;an;Famille Londubat;3
Touffu;H;Chien à trois têtes;n;z;0;an;Aucun;2
Norbert;F;Dragon;n;z;0;an;Aucun;2
Crockdur;H;Chien;a;z;0;an;Aucun;2
Firenze;H;Centaure;a;z;0;pr;Troupeau de la Forêt interdite;2
Bane;H;Centaure;n;z;0;0;Troupeau de la Forêt interdite;3
Ronan;H;Centaure;n;z;0;0;Troupeau de la Forêt interdite;3
# Harry Potter et la Chambre des secrets;1998;hp
Dobby;H;Elfe de maison;a;z;0;se;Famille Malefoy;1
Arthur Weasley;H;Humain;a;p;G;pa+mi;Famille Weasley+Ordre du Phénix;1
Lucius Malefoy;H;Humain;v;p;S;pa+cr;Famille Malefoy+Mangemorts;1
Gilderoy Lockhart;H;Humain;n;m;E;pr+ar;Aucun;1
Mimi Geignarde;F;Fantôme;a;n;E;fa+el;Aucun;1
Colin Crivey;H;Humain;a;n;G;el;Armée de Dumbledore;2
Justin Finch-Fletchley;H;Humain;a;n;P;el;Armée de Dumbledore;3
Ernie Macmillan;H;Humain;a;p;P;el;Armée de Dumbledore;2
Pénélope Deauclaire;F;Humain;a;m;E;el;Aucun;3
Adrian Pucey;H;Humain;n;x;S;el+qu;Équipe de Serpentard;3
Cornelius Fudge;H;Humain;n;x;x;mi;Aucun;1
Armando Dippet;H;Humain;n;x;x;di+fa;Aucun;3
Salazar Serpentard;H;Humain;v;p;S;pr;Fondateurs de Poudlard;1
Godric Gryffondor;H;Humain;a;x;G;pr;Fondateurs de Poudlard;1
Helga Poufsouffle;F;Humain;a;x;P;pr;Fondateurs de Poudlard;2
Rowena Serdaigle;F;Humain;a;x;E;pr;Fondateurs de Poudlard;2
M. Borgin;H;Humain;v;x;x;co;Aucun;3
Fumseck;H;Phénix;a;z;0;an;Famille Dumbledore;1
Errol;H;Chouette;a;z;0;an;Famille Weasley;3
Aragog;H;Araignée géante;n;z;0;an;Aucun;1
Le Basilic;F;Basilic;v;z;S;an;Aucun;1
# Harry Potter et le Prisonnier d'Azkaban;1999;hp
Sirius Black;H;Humain;a;p;G;0;Famille Black+Maraudeurs+Ordre du Phénix;1
Remus Lupin;H;Loup-garou;a;m;G;pr;Maraudeurs+Ordre du Phénix;1
Peter Pettigrow;H;Humain;v;x;G;cr;Maraudeurs+Mangemorts;1
Sibylle Trelawney;F;Humain;a;m;E;pr;Aucun;1
Cho Chang;F;Humain;a;x;E;el+qu;Armée de Dumbledore;1
Cedric Diggory;H;Humain;h;x;P;el+qu;Champions du Tournoi;1
Roger Davies;H;Humain;n;x;E;el+qu;Équipe de Serdaigle;3
Tante Marge;F;Humain;v;o;0;0;Famille Dursley;2
Stan Rocade;H;Humain;n;x;x;se;Magicobus;2
Ernie Danlmur;H;Humain;a;x;x;se;Magicobus;3
Mme Rosmerta;F;Humain;a;x;x;co;Aucun;2
Walden Macnair;H;Humain;v;x;x;mi+cr;Mangemorts;3
Le Chevalier du Catogan;H;Portrait;a;z;0;fa;Aucun;3
Buck;H;Hippogriffe;a;z;0;an;Aucun;1
Pattenrond;H;Chat;a;z;0;an;Aucun;2
Coquecigrue;H;Chouette;a;z;0;an;Famille Weasley;3
# Harry Potter et la Coupe de feu;2000;hp
Alastor Maugrey / Fol Œil;H;Humain;a;p;x;au;Ordre du Phénix;1
Barty Croupton Jr.;H;Humain;v;p;x;cr+pr;Famille Croupton+Mangemorts;1
Barty Croupton Sr.;H;Humain;n;p;x;mi+pa;Famille Croupton;2
Viktor Krum;H;Humain;a;p;D;el+qu;Champions du Tournoi;1
Fleur Delacour;F;Un quart Vélane;a;m;B;el;Champions du Tournoi+Famille Delacour+Ordre du Phénix;1
Gabrielle Delacour;F;Un quart Vélane;a;m;B;el;Famille Delacour;3
Olympe Maxime;F;Demi-géant;a;m;B;di;Aucun;2
Igor Karkaroff;H;Humain;n;x;D;di+cr;Mangemorts;2
Ludo Verpey;H;Humain;n;x;x;mi+qu;Aucun;3
Rita Skeeter;F;Humain;n;x;x;me;La Gazette du sorcier;1
Winky;F;Elfe de maison;n;z;0;se;Famille Croupton;2
Bill Weasley;H;Humain;a;p;G;co;Famille Weasley+Ordre du Phénix+Gringotts;1
Charlie Weasley;H;Humain;a;p;G;qu+sa;Famille Weasley+Ordre du Phénix;2
Amos Diggory;H;Humain;n;x;x;pa+mi;Aucun;2
Bertha Jorkins;F;Humain;n;x;x;mi;Aucun;3
Frank Bryce;H;Humain;n;o;0;se;Famille Jedusor;3
Dennis Crivey;H;Humain;a;n;G;el;Armée de Dumbledore;3
Wilhelmina Gobe-Planche;F;Humain;a;x;x;pr;Aucun;3
Tom Jedusor Sr.;H;Humain;n;o;0;pa;Famille Jedusor;3
Avery;H;Humain;v;x;S;cr;Mangemorts;3
Nott Sr.;H;Humain;v;p;S;cr+pa;Mangemorts;3
Nagini;F;Serpent;v;z;0;an+ar;Mangemorts+Cirque Arcanus;1
# Harry Potter et l'Ordre du Phénix;2003;hp
Dolores Ombrage;F;Humain;v;m;S;mi+pr+di;Brigade inquisitoriale;1
Luna Lovegood;F;Humain;h;x;E;el;Armée de Dumbledore+Famille Lovegood;1
Nymphadora Tonks;F;Humain;a;m;P;au;Ordre du Phénix+Famille Black;1
Bellatrix Lestrange;F;Humain;v;p;S;cr;Mangemorts+Famille Black;1
Kingsley Shacklebolt;H;Humain;a;p;x;au+mi;Ordre du Phénix;1
Narcissa Malefoy;F;Humain;n;p;S;pa;Famille Malefoy+Famille Black;1
Kreattur;H;Elfe de maison;n;z;0;se;Famille Black;1
Mondingus Fletcher;H;Humain;n;x;x;cr;Ordre du Phénix;2
Elphias Doge;H;Humain;a;x;x;0;Ordre du Phénix;3
Hestia Jones;F;Humain;a;x;x;0;Ordre du Phénix;3
Emmeline Vance;F;Humain;a;x;x;0;Ordre du Phénix;3
Sturgis Podmore;H;Humain;a;x;x;0;Ordre du Phénix;3
Marietta Edgecombe;F;Humain;n;x;E;el;Armée de Dumbledore;2
Zacharias Smith;H;Humain;n;x;P;el+qu;Armée de Dumbledore;3
Michael Corner;H;Humain;a;x;E;el;Armée de Dumbledore;3
Anthony Goldstein;H;Humain;a;x;E;el;Armée de Dumbledore;3
Théodore Nott;H;Humain;n;p;S;el;Aucun;3
Daphné Greengrass;F;Humain;n;p;S;el;Famille Greengrass;3
Walburga Black;F;Portrait;v;p;S;pa+fa;Famille Black;2
Phineas Nigellus Black;H;Portrait;n;p;S;di+fa;Famille Black;2
Regulus Black;H;Humain;n;p;S;0;Famille Black+Mangemorts;1
Andromeda Tonks;F;Humain;a;p;S;pa;Famille Black;3
Augusta Londubat;F;Humain;a;p;x;pa;Famille Londubat;2
Frank Londubat;H;Humain;a;p;x;au+pa;Famille Londubat+Ordre du Phénix;3
Alice Londubat;F;Humain;a;x;x;au+pa;Famille Londubat+Ordre du Phénix;3
Amelia Bones;F;Humain;a;x;x;mi;Famille Bones;3
Antonin Dolohov;H;Humain;v;x;x;cr;Mangemorts;2
Augustus Rookwood;H;Humain;v;x;x;cr+mi;Mangemorts;3
Rodolphus Lestrange;H;Humain;v;p;S;cr;Mangemorts;3
Rabastan Lestrange;H;Humain;v;p;x;cr;Mangemorts;3
Graup;H;Géant;a;z;0;0;Aucun;2
Magorian;H;Centaure;n;z;0;0;Troupeau de la Forêt interdite;3
John Dawlish;H;Humain;n;x;x;au+mi;Aucun;3
Broderick Moroz;H;Humain;n;x;x;mi;Aucun;3
Griselda Marchebank;F;Humain;a;x;x;mi;Aucun;3
# Harry Potter et le Prince de sang-mêlé;2005;hp
Horace Slughorn;H;Humain;a;p;S;pr;Club de Slug;1
Rufus Scrimgeour;H;Humain;n;x;x;mi+au;Aucun;2
Cormac McLaggen;H;Humain;n;x;G;el+qu;Club de Slug;2
Romilda Vane;F;Humain;n;x;G;el;Aucun;3
Fenrir Greyback;H;Loup-garou;v;x;x;cr;Mangemorts;1
Amycus Carrow;H;Humain;v;x;x;cr+pr;Mangemorts;2
Alecto Carrow;F;Humain;v;x;x;cr+pr;Mangemorts;2
Yaxley;H;Humain;v;x;x;cr+mi;Mangemorts;2
Merope Gaunt;F;Humain;n;p;0;pa;Famille Gaunt;2
Elvis Gaunt;H;Humain;v;p;x;pa;Famille Gaunt;3
Morfin Gaunt;H;Humain;v;p;x;cr;Famille Gaunt;3
Bob Ogden;H;Humain;a;x;x;mi;Aucun;3
Mrs Cole;F;Humain;n;o;0;0;Orphelinat;3
Hepzibah Smith;F;Humain;n;x;x;0;Aucun;3
Hokey;F;Elfe de maison;n;z;0;se;Aucun;3
Caractacus Beurk;H;Humain;n;x;x;co;Aucun;3
Eileen Prince;F;Humain;n;p;x;pa;Famille Rogue;3
Demelza Robins;F;Humain;a;x;G;el+qu;Équipe de Gryffondor;3
Jimmy Peakes;H;Humain;a;x;G;el+qu;Équipe de Gryffondor;3
Leanne;F;Humain;a;x;x;el;Aucun;3
Eldred Worple;H;Humain;n;x;x;ar;Club de Slug;3
Arnold;H;Boursouflet;a;z;0;an;Famille Weasley;3
# Harry Potter et les Reliques de la Mort;2007;hp
Gellert Grindelwald;H;Humain;v;x;D;cr;Armée de Grindelwald;1
Abelforth Dumbledore;H;Humain;a;m;x;co;Famille Dumbledore+Ordre du Phénix;1
Ariana Dumbledore;F;Humain;a;m;0;0;Famille Dumbledore;2
Kendra Dumbledore;F;Humain;n;n;x;pa;Famille Dumbledore;3
Perceval Dumbledore;H;Humain;n;x;x;pa+cr;Famille Dumbledore;3
Bathilda Tourdesac;F;Humain;a;x;x;sa;Aucun;2
Xenophilius Lovegood;H;Humain;n;x;x;me+pa;Famille Lovegood;1
Helena Serdaigle / La Dame Grise;F;Fantôme;a;x;E;fa;Famille Serdaigle;2
Ted Tonks;H;Humain;a;n;x;pa;Famille Tonks;3
Teddy Lupin;H;Humain;a;m;x;0;Famille Tonks;2
Charity Burbage;F;Humain;a;x;x;pr;Aucun;2
Pius Thicknesse;H;Humain;n;x;x;mi;Aucun;3
Tante Muriel;F;Humain;n;p;x;0;Famille Weasley;3
Scabior;H;Humain;v;x;x;cr;Rafleurs;3
Mafalda Hopkrik;F;Humain;n;x;x;mi;Aucun;3
Reg Cattermole;H;Humain;n;x;x;mi+pa;Aucun;3
Mary Cattermole;F;Humain;n;n;x;pa;Aucun;3
Gregorovitch;H;Humain;n;x;x;co;Aucun;2
Travers;H;Humain;v;x;x;cr;Mangemorts;3
Thorfinn Rowle;H;Humain;v;x;x;cr;Mangemorts;3
Selwyn;H;Humain;v;p;x;cr;Mangemorts;3
Bogrod;H;Gobelin;n;z;0;co;Gringotts;3
Apolline Delacour;F;Demi-Vélane;a;m;x;pa;Famille Delacour;3
M. Delacour;H;Humain;a;x;x;pa;Famille Delacour;3
Ignotus Peverell;H;Humain;a;x;x;0;Famille Peverell;2
Antioche Peverell;H;Humain;n;x;x;0;Famille Peverell;3
Cadmus Peverell;H;Humain;n;x;x;0;Famille Peverell;3
La Mort (conte);H;Entité;n;z;0;0;Aucun;2
Albus Severus Potter;H;Humain;h;m;S;el;Famille Potter;1
James Sirius Potter;H;Humain;a;m;G;el;Famille Potter;2
Lily Luna Potter;F;Humain;a;m;x;0;Famille Potter;3
Rose Granger-Weasley;F;Humain;a;m;G;el+qu;Famille Weasley;2
Hugo Granger-Weasley;H;Humain;a;m;x;0;Famille Weasley;3
Scorpius Malefoy;H;Humain;h;p;S;el;Famille Malefoy;1
Astoria Malefoy;F;Humain;a;p;S;pa;Famille Malefoy+Famille Greengrass;3
Victoire Weasley;F;Humain;a;m;x;el;Famille Weasley;3
# Harry Potter et l'Enfant maudit;2016;em
Delphi;F;Humain;v;x;0;cr;Famille Lestrange;2
Craig Bowker Jr.;H;Humain;a;x;S;el;Aucun;3
Polly Chapman;F;Humain;n;x;G;el;Aucun;3
Yann Fredericks;H;Humain;n;x;G;el;Aucun;3
Karl Jenkins;H;Humain;n;x;G;el;Aucun;3
La dame au chariot;F;Créature;n;z;0;se+co;Poudlard Express;2
# Les Animaux fantastiques;2016;af
Norbert Dragonneau;H;Humain;h;x;P;sa;Famille Dragonneau;1
Tina Goldstein;F;Humain;h;m;I;au+mi;MACUSA+Famille Goldstein;1
Queenie Goldstein;F;Humain;n;m;I;mi;MACUSA+Famille Goldstein+Armée de Grindelwald;1
Jacob Kowalski;H;Humain;h;o;0;co;Aucun;1
Croyance Bellebosse / Aurelius Dumbledore;H;Obscurial;n;m;0;ar;Famille Dumbledore+Armée de Grindelwald+Cirque Arcanus;1
Percival Graves;H;Humain;n;x;x;au+mi;MACUSA;2
Séraphine Picquery;F;Humain;n;x;I;mi;MACUSA;2
Mary Lou Bellebosse;F;Humain;v;o;0;pa;Fidèles de Salem;2
Modestie Bellebosse;F;Humain;n;o;0;0;Fidèles de Salem;3
Chastity Bellebosse;F;Humain;n;o;0;0;Fidèles de Salem;3
Henry Shaw Sr.;H;Humain;n;o;0;me+pa;Famille Shaw;3
Henry Shaw Jr.;H;Humain;n;o;0;0;Famille Shaw;3
Langdon Shaw;H;Humain;n;o;0;0;Famille Shaw;3
Gnarlak;H;Gobelin;n;z;0;co+cr;Aucun;3
Abernathy;H;Humain;v;x;x;mi;MACUSA+Armée de Grindelwald;3
Le Niffleur;H;Niffleur;a;z;0;an;Valise de Norbert;1
Pickett;H;Botruc;a;z;0;an;Valise de Norbert;2
Dougal;H;Demiguise;a;z;0;an;Valise de Norbert;3
Frank;H;Oiseau-tonnerre;a;z;0;an;Valise de Norbert;3
# Les Crimes de Grindelwald;2018;af
Leta Lestrange;F;Humain;n;p;S;mi;Famille Lestrange;1
Thésée Dragonneau;H;Humain;a;x;P;au+mi;Famille Dragonneau;1
Yusuf Kama;H;Humain;a;p;B;0;Famille Kama;2
Vinda Rosier;F;Humain;v;p;x;cr;Armée de Grindelwald;2
Bunty Broadacre;F;Humain;a;x;x;se;Valise de Norbert;2
Torquil Travers;H;Humain;n;p;x;mi;Aucun;3
Gunnar Grimmson;H;Humain;v;x;x;cr;Armée de Grindelwald;3
Skender;H;Humain;n;x;x;ar;Cirque Arcanus;3
Irma Dugard;F;Demi-elfe;n;z;0;se;Famille Lestrange;3
Corvus Lestrange;H;Humain;v;p;x;pa;Famille Lestrange;3
Arnold Guzman;H;Humain;n;x;x;mi;MACUSA;3
# Les Secrets de Dumbledore;2022;af
Eulalie Hicks / Lally;F;Humain;a;x;I;pr;Aucun;2
Anton Vogel;H;Humain;v;x;x;mi;Aucun;3
Vicência Santos;F;Humain;a;x;x;mi;Aucun;3
Liu Tao;H;Humain;n;x;x;mi;Aucun;3
Helmut;H;Humain;v;x;x;au;Armée de Grindelwald;3
Le Qilin;N;Qilin;a;z;0;an;Aucun;2
`;
