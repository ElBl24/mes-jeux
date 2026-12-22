/* Une œuvre :      # Titre;année;studio      (disney, pixar, reel = films avec acteurs)
   Un personnage :  Nom;genre;espèce;type;traits séparés par +;lieu;notoriété
   Rangé sous sa première apparition. genre : H, F, N    type : h héros, v méchant, a allié, n ambigu
   notoriété : 1 célèbre, 2 connu, 3 pointu
   traits : ro royauté, ma magie, co combat, av aventure, sa savoir, fo force, mu musique, vo vol ou ruse,
            tr travail, ch chef, pa parent, en enfant, dr drôle, se serviteur, am amoureux, sp sport, ri riche, so solitaire */
const BASE = `
# Courts métrages de Mickey;1928;disney
Mickey Mouse;H;Souris;h;av+dr;États-Unis;1
Minnie Mouse;F;Souris;h;am+mu;États-Unis;1
Pat Hibulaire;H;Chat;v;fo+vo;États-Unis;1
Pluto;H;Chien;a;dr;États-Unis;1
Dingo;H;Chien;h;dr+pa;États-Unis;1
Clarabelle;F;Vache;a;mu;États-Unis;2
Horace;H;Cheval;a;tr;États-Unis;3
Donald Duck;H;Canard;h;dr+pa;États-Unis;1
Daisy Duck;F;Canard;a;am;États-Unis;1
Riri, Fifi et Loulou;H;Canard;h;en+av;États-Unis;1
Tic et Tac;H;Écureuil;n;vo+dr;États-Unis;1
Balthazar Picsou;H;Canard;h;ri+av;Écosse;1
# Blanche-Neige et les Sept Nains;1937;disney
Blanche-Neige;F;Humain;h;ro+mu;Allemagne;1
La Méchante Reine;F;Humain;v;ro+ma;Allemagne;1
Le Miroir magique;H;Esprit;n;ma+se;Allemagne;2
Prof;H;Nain;a;ch+tr;Allemagne;1
Grincheux;H;Nain;a;tr+so;Allemagne;1
Joyeux;H;Nain;a;tr+dr;Allemagne;1
Dormeur;H;Nain;a;tr;Allemagne;1
Timide;H;Nain;a;tr+am;Allemagne;1
Atchoum;H;Nain;a;tr+dr;Allemagne;1
Simplet;H;Nain;a;tr+dr;Allemagne;1
Le Prince de Blanche-Neige;H;Humain;h;ro+am;Allemagne;2
Le Chasseur;H;Humain;n;se;Allemagne;2
# Pinocchio;1940;disney
Pinocchio;H;Pantin;h;en+av;Italie;1
Jiminy Cricket;H;Insecte;a;sa+mu;Italie;1
Geppetto;H;Humain;a;pa+tr;Italie;1
La Fée bleue;F;Fée;a;ma;Italie;1
Figaro;H;Chat;a;dr;Italie;2
Cléo;F;Poisson;a;mu;Italie;3
Grand Coquin;H;Renard;v;vo+dr;Italie;2
Gédéon;H;Chat;v;vo+dr;Italie;3
Stromboli;H;Humain;v;tr+mu;Italie;2
Crapule;H;Humain;n;en;Italie;3
Monstro;H;Baleine;v;fo;Océan;2
# Dumbo;1941;disney
Dumbo;H;Éléphant;h;en+so;États-Unis;1
Timothée;H;Souris;a;dr;États-Unis;2
Madame Jumbo;F;Éléphant;a;pa;États-Unis;2
Monsieur Loyal;H;Humain;n;ch;États-Unis;3
# Bambi;1942;disney
Bambi;H;Cerf;h;en+ro;Forêt;1
Panpan;H;Lapin;a;dr+en;Forêt;1
Fleur;H;Moufette;a;en;Forêt;2
Féline;F;Cerf;a;am;Forêt;2
La mère de Bambi;F;Cerf;a;pa;Forêt;2
Le Grand Prince de la forêt;H;Cerf;a;ro+pa;Forêt;3
Maître Hibou;H;Oiseau;a;sa;Forêt;3
# Les Trois Caballeros;1944;disney
José Carioca;H;Oiseau;a;mu+dr;Brésil;2
Panchito Pistoles;H;Oiseau;a;mu;Mexique;2
# Cendrillon;1950;disney
Cendrillon;F;Humain;h;se+mu;France;1
Lady Trémaine;F;Humain;v;ri+pa;France;1
Javotte;F;Humain;v;dr;France;2
Anastasie;F;Humain;v;dr;France;2
La Marraine la bonne fée;F;Fée;a;ma;France;1
Jaq;H;Souris;a;dr+av;France;2
Gus;H;Souris;a;dr;France;2
Lucifer;H;Chat;v;vo;France;2
Pataud;H;Chien;a;dr;France;3
Le Prince charmant;H;Humain;h;ro+am;France;1
Le Grand-Duc;H;Humain;n;se+dr;France;3
Le Roi (Cendrillon);H;Humain;a;ro+pa;France;3
# Alice au pays des merveilles;1951;disney
Alice;F;Humain;h;en+av;Royaume-Uni;1
Le Chapelier fou;H;Humain;n;dr;Pays des merveilles;1
Le Chat du Cheshire;H;Chat;n;ma+dr;Pays des merveilles;1
Le Lapin blanc;H;Lapin;n;se;Pays des merveilles;1
La Reine de cœur;F;Humain;v;ro+ch;Pays des merveilles;1
Le Roi de cœur;H;Humain;n;ro;Pays des merveilles;3
Le Lièvre de mars;H;Lapin;n;dr;Pays des merveilles;2
Le Loir;H;Souris;n;dr;Pays des merveilles;3
La Chenille;H;Insecte;n;sa;Pays des merveilles;2
Tweedle Dee et Tweedle Dum;H;Humain;n;dr;Pays des merveilles;2
Dinah;F;Chat;a;dr;Royaume-Uni;3
# Peter Pan;1953;disney
Peter Pan;H;Humain;h;en+av;Pays imaginaire;1
La Fée Clochette;F;Fée;a;ma;Pays imaginaire;1
Capitaine Crochet;H;Humain;v;ch+co;Pays imaginaire;1
Monsieur Mouche;H;Humain;n;se+dr;Pays imaginaire;1
Wendy Darling;F;Humain;h;en+av;Royaume-Uni;1
Jean Darling;H;Humain;a;en+av;Royaume-Uni;2
Michel Darling;H;Humain;a;en;Royaume-Uni;2
Lili la Tigresse;F;Humain;a;ro;Pays imaginaire;2
Nana;F;Chien;a;se;Royaume-Uni;2
Tic-Tac le crocodile;H;Crocodile;n;fo;Pays imaginaire;2
George Darling;H;Humain;n;pa;Royaume-Uni;3
# La Belle et le Clochard;1955;disney
Lady;F;Chien;h;am;États-Unis;1
Clochard;H;Chien;h;av+am;États-Unis;1
Jock;H;Chien;a;dr;États-Unis;2
César;H;Chien;a;dr;États-Unis;3
Si et Am;F;Chat;v;vo;États-Unis;2
Tante Sarah;F;Humain;n;pa;États-Unis;3
Tony;H;Humain;a;tr+mu;États-Unis;3
Peg;F;Chien;a;mu;États-Unis;3
# La Belle au bois dormant;1959;disney
Aurore;F;Humain;h;ro+mu;France;1
Maléfique;F;Fée;v;ma;France;1
Prince Philippe;H;Humain;h;ro+co;France;1
Flora;F;Fée;a;ma+ch;France;2
Pâquerette;F;Fée;a;ma;France;2
Pimprenelle;F;Fée;a;ma+dr;France;2
Roi Stéphane;H;Humain;a;ro+pa;France;3
Roi Hubert;H;Humain;a;ro+pa;France;3
Diablo;H;Oiseau;v;se;France;3
# Les 101 Dalmatiens;1961;disney
Pongo;H;Chien;h;pa+av;Royaume-Uni;1
Perdita;F;Chien;h;pa;Royaume-Uni;1
Cruella d'Enfer;F;Humain;v;ri;Royaume-Uni;1
Jasper;H;Humain;v;vo+dr;Royaume-Uni;2
Horace Badun;H;Humain;v;vo+dr;Royaume-Uni;2
Roger;H;Humain;a;mu;Royaume-Uni;2
Anita;F;Humain;a;tr;Royaume-Uni;2
Nanny;F;Humain;a;se;Royaume-Uni;3
Sergent Tibs;H;Chat;a;av;Royaume-Uni;3
# Merlin l'Enchanteur;1963;disney
Merlin;H;Humain;a;ma+sa;Royaume-Uni;1
Arthur / Moustique;H;Humain;h;ro+en;Royaume-Uni;1
Archimède;H;Oiseau;a;sa+dr;Royaume-Uni;2
Madame Mim;F;Humain;v;ma+dr;Royaume-Uni;1
Messire Hector;H;Humain;n;ch;Royaume-Uni;3
Kay;H;Humain;n;co;Royaume-Uni;3
# Le Livre de la jungle;1967;disney
Mowgli;H;Humain;h;en+av;Inde;1
Baloo;H;Ours;a;dr+mu;Inde;1
Bagheera;H;Panthère;a;sa;Inde;1
Shere Khan;H;Tigre;v;fo;Inde;1
Kaa;H;Serpent;v;ma;Inde;1
Le Roi Louie;H;Singe;n;ro+mu;Inde;1
Colonel Hathi;H;Éléphant;a;ch+dr;Inde;2
Akela;H;Loup;a;ch;Inde;3
Shanti;F;Humain;a;en;Inde;2
# Les Aristochats;1970;disney
Duchesse;F;Chat;h;pa+ri;France;1
Thomas O'Malley;H;Chat;h;av+am;France;1
Marie;F;Chat;a;en+mu;France;1
Berlioz;H;Chat;a;en+mu;France;2
Toulouse;H;Chat;a;en;France;2
Edgar;H;Humain;v;se;France;2
Scat Cat;H;Chat;a;mu;France;2
Madame de Bonnefamille;F;Humain;a;ri;France;3
Roquefort;H;Souris;a;av;France;3
# Robin des Bois;1973;disney
Robin des Bois;H;Renard;h;vo+co;Royaume-Uni;1
Petit Jean;H;Ours;a;fo+dr;Royaume-Uni;1
Belle Marianne;F;Renard;a;am;Royaume-Uni;1
Prince Jean;H;Lion;v;ro+dr;Royaume-Uni;1
Triste Sire;H;Serpent;v;se;Royaume-Uni;2
Le Shérif de Nottingham;H;Loup;v;tr;Royaume-Uni;2
Frère Tuck;H;Blaireau;a;co;Royaume-Uni;2
Adam de la Halle;H;Oiseau;a;mu;Royaume-Uni;3
Dame Gertrude;F;Oiseau;a;co+dr;Royaume-Uni;3
Bobby;H;Lapin;a;en;Royaume-Uni;3
Le Roi Richard;H;Lion;a;ro;Royaume-Uni;3
# Winnie l'ourson;1966;disney
Winnie l'ourson;H;Peluche;h;dr;Royaume-Uni;1
Porcinet;H;Peluche;a;en;Royaume-Uni;1
Tigrou;H;Peluche;a;dr;Royaume-Uni;1
Bourriquet;H;Peluche;a;so;Royaume-Uni;1
Coco Lapin;H;Lapin;a;tr;Royaume-Uni;2
Maître Hibou (Winnie);H;Oiseau;a;sa;Royaume-Uni;2
Grand Gourou;F;Peluche;a;pa;Royaume-Uni;2
Petit Gourou;H;Peluche;a;en;Royaume-Uni;2
Jean-Christophe;H;Humain;a;en;Royaume-Uni;2
# Bernard et Bianca;1977;disney
Bernard;H;Souris;h;av;États-Unis;1
Bianca;F;Souris;h;av;Hongrie;1
Madame Médusa;F;Humain;v;vo;États-Unis;2
Penny;F;Humain;a;en;États-Unis;2
Orville;H;Oiseau;a;tr+dr;États-Unis;3
Jake;H;Souris;a;av;Australie;3
# Rox et Rouky;1981;disney
Rox;H;Renard;h;av;États-Unis;1
Rouky;H;Chien;h;av;États-Unis;1
Amos Slade;H;Humain;v;tr;États-Unis;3
Chef;H;Chien;n;tr;États-Unis;3
Big Mama;F;Oiseau;a;sa+mu;États-Unis;3
Vixy;F;Renard;a;am;États-Unis;3
# Taram et le Chaudron magique;1985;disney
Taram;H;Humain;h;av;Prydain;2
Princesse Éloïse;F;Humain;h;ro+ma;Prydain;3
Gurgi;H;Créature;a;dr;Prydain;2
Le Seigneur des Ténèbres;H;Mort-vivant;v;ro+ma;Prydain;2
# Basil, détective privé;1986;disney
Basil;H;Souris;h;sa+av;Royaume-Uni;2
Dr Dawson;H;Souris;a;sa;Royaume-Uni;3
Professeur Ratigan;H;Rat;v;ch+vo;Royaume-Uni;2
Olivia Flaversham;F;Souris;a;en;Royaume-Uni;3
Fidget;H;Chauve-souris;v;se+vo;Royaume-Uni;3
# Oliver et Compagnie;1988;disney
Oliver;H;Chat;h;en;États-Unis;2
Roublard;H;Chien;a;vo+mu;États-Unis;2
Fagin;H;Humain;n;vo;États-Unis;3
Sykes;H;Humain;v;ri+ch;États-Unis;3
Georgette;F;Chien;n;ri+dr;États-Unis;3
# La Petite Sirène;1989;disney
Ariel;F;Sirène;h;ro+mu;Atlantica;1
Sébastien;H;Crabe;a;mu+se;Atlantica;1
Polochon;H;Poisson;a;dr;Atlantica;1
Ursula;F;Pieuvre;v;ma+mu;Atlantica;1
Prince Éric;H;Humain;h;ro+am;Danemark;1
Roi Triton;H;Sirène;a;ro+ma;Atlantica;1
Eurêka;H;Oiseau;a;dr;Danemark;2
Flotsam et Jetsam;H;Poisson;v;se;Atlantica;2
Chef Louis;H;Humain;n;tr+dr;Danemark;3
Grimsby;H;Humain;a;se;Danemark;3
# La Belle et la Bête;1991;disney
Belle;F;Humain;h;sa;France;1
La Bête / Le Prince Adam;H;Humain;h;ro+fo;France;1
Gaston;H;Humain;v;fo+co;France;1
LeFou;H;Humain;v;dr+se;France;1
Lumière;H;Objet enchanté;a;se+mu;France;1
Big Ben;H;Objet enchanté;a;se+dr;France;1
Mrs. Samovar;F;Objet enchanté;a;se+pa;France;1
Zip;H;Objet enchanté;a;en;France;1
Plumette;F;Objet enchanté;a;se+am;France;2
Maurice;H;Humain;a;pa+sa;France;2
Philibert;H;Cheval;a;tr;France;3
Monsieur D'Arque;H;Humain;v;tr;France;3
# Aladdin;1992;disney
Aladdin;H;Humain;h;vo+av;Agrabah;1
Jasmine;F;Humain;h;ro;Agrabah;1
Le Génie;H;Génie;a;ma+dr;Agrabah;1
Jafar;H;Humain;v;ma+se;Agrabah;1
Iago;H;Oiseau;v;dr+vo;Agrabah;1
Abu;H;Singe;a;vo+dr;Agrabah;1
Le Sultan;H;Humain;a;ro+pa;Agrabah;2
Rajah;H;Tigre;a;fo;Agrabah;2
Le Tapis volant;N;Objet enchanté;a;ma;Agrabah;2
Razoul;H;Humain;n;co;Agrabah;3
# L'Étrange Noël de monsieur Jack;1993;disney
Jack Skellington;H;Mort-vivant;h;ch+mu;Halloween Town;1
Sally;F;Poupée;h;am+sa;Halloween Town;1
Oogie Boogie;H;Créature;v;mu;Halloween Town;1
Zéro;H;Esprit;a;dr;Halloween Town;2
Dr Finkelstein;H;Humain;n;sa;Halloween Town;2
Le Maire d'Halloween;H;Créature;a;ch+dr;Halloween Town;2
Am, Stram et Gram;N;Créature;n;en+vo;Halloween Town;3
# Le Roi lion;1994;disney
Simba;H;Lion;h;ro;Savane africaine;1
Nala;F;Lion;h;co+am;Savane africaine;1
Mufasa;H;Lion;a;ro+pa;Savane africaine;1
Scar;H;Lion;v;ro+vo;Savane africaine;1
Timon;H;Suricate;a;dr+mu;Savane africaine;1
Pumbaa;H;Phacochère;a;dr+mu;Savane africaine;1
Rafiki;H;Singe;a;sa+ma;Savane africaine;1
Zazu;H;Oiseau;a;se;Savane africaine;1
Sarabi;F;Lion;a;ro+pa;Savane africaine;2
Shenzi;F;Hyène;v;ch;Savane africaine;2
Banzaï;H;Hyène;v;dr;Savane africaine;2
Ed;H;Hyène;v;dr;Savane africaine;2
# Dingo et Max;1995;disney
Max;H;Chien;h;mu+am;États-Unis;2
Roxanne;F;Chien;a;am;États-Unis;3
Powerline;H;Chien;a;mu;États-Unis;3
# Pocahontas;1995;disney
Pocahontas;F;Humain;h;av+sa;États-Unis;1
John Smith;H;Humain;h;av+co;Royaume-Uni;1
Gouverneur Ratcliffe;H;Humain;v;ri+ch;Royaume-Uni;2
Meeko;H;Raton laveur;a;dr+vo;États-Unis;2
Flit;H;Oiseau;a;dr;États-Unis;2
Percy;H;Chien;n;dr;Royaume-Uni;3
Grand-mère Feuillage;F;Esprit;a;sa+ma;États-Unis;2
Chef Powhatan;H;Humain;a;ch+pa;États-Unis;3
Kocoum;H;Humain;n;co;États-Unis;3
Nakoma;F;Humain;a;tr;États-Unis;3
# Toy Story;1995;pixar
Woody;H;Jouet;h;ch+av;États-Unis;1
Buzz l'Éclair;H;Jouet;h;av+co;États-Unis;1
Monsieur Patate;H;Jouet;a;dr;États-Unis;1
Rex;H;Jouet;a;dr;États-Unis;1
Zig-Zag;H;Jouet;a;dr;États-Unis;2
Bayonne;H;Jouet;a;dr;États-Unis;2
La Bergère;F;Jouet;a;av+am;États-Unis;1
Andy;H;Humain;a;en;États-Unis;1
Sid;H;Humain;v;en;États-Unis;2
Le Sergent;H;Jouet;a;co+ch;États-Unis;3
Les petits Martiens;H;Jouet;a;dr;États-Unis;2
# Le Bossu de Notre-Dame;1996;disney
Quasimodo;H;Humain;h;so+fo;France;1
Esmeralda;F;Humain;h;co+mu;France;1
Juge Claude Frollo;H;Humain;v;ch;France;1
Phœbus;H;Humain;h;co+am;France;2
Clopin;H;Humain;n;mu+ch;France;2
Djali;H;Chèvre;a;dr;France;3
Victor, Hugo et La Muraille;N;Gargouille;a;dr+mu;France;2
# Hercule;1997;disney
Hercule;H;Dieu;h;fo+co;Grèce;1
Mégara;F;Humain;h;am+mu;Grèce;1
Hadès;H;Dieu;v;ro+ma;Grèce;1
Philoctète;H;Satyre;a;sp+dr;Grèce;1
Pégase;H;Cheval;a;av;Grèce;2
Peine;H;Démon;v;se+dr;Grèce;2
Panique;H;Démon;v;se+dr;Grèce;2
Zeus;H;Dieu;a;ro+pa;Grèce;2
Héra;F;Dieu;a;ro+pa;Grèce;3
Les Muses;F;Dieu;a;mu;Grèce;2
# Mulan;1998;disney
Mulan;F;Humain;h;co+av;Chine;1
Mushu;H;Dragon;a;dr;Chine;1
Li Shang;H;Humain;h;co+ch;Chine;1
Shan Yu;H;Humain;v;co+ch;Chine;1
Cri-Kee;H;Insecte;a;dr;Chine;2
Yao;H;Humain;a;co+dr;Chine;2
Ling;H;Humain;a;co+dr;Chine;2
Chien-Po;H;Humain;a;co+fo;Chine;2
Chi Fu;H;Humain;n;se;Chine;3
Fa Zhou;H;Humain;a;pa+co;Chine;3
Grand-mère Fa;F;Humain;a;pa+dr;Chine;3
L'Empereur de Chine;H;Humain;a;ro+sa;Chine;2
Khan;H;Cheval;a;tr;Chine;3
# 1001 Pattes;1998;pixar
Tilt;H;Insecte;h;sa+av;États-Unis;2
Princesse Atta;F;Insecte;h;ro;États-Unis;2
Couette;F;Insecte;a;en+ro;États-Unis;2
Le Borgne;H;Insecte;v;ch;États-Unis;2
Heimlich;H;Insecte;a;dr;États-Unis;2
# Tarzan;1999;disney
Tarzan;H;Humain;h;fo+av;Jungle africaine;1
Jane Porter;F;Humain;h;sa+am;Royaume-Uni;1
Tok;F;Singe;a;dr;Jungle africaine;1
Tantor;H;Éléphant;a;dr;Jungle africaine;1
Kala;F;Singe;a;pa;Jungle africaine;2
Kerchak;H;Singe;n;ch+fo;Jungle africaine;2
Clayton;H;Humain;v;co;Royaume-Uni;2
Professeur Porter;H;Humain;a;sa+pa;Royaume-Uni;2
Sabor;F;Léopard;v;fo;Jungle africaine;3
# Toy Story 2;1999;pixar
Jessie;F;Jouet;h;av;États-Unis;1
Pile-Poil;H;Jouet;a;tr;États-Unis;2
Papy Pépite;H;Jouet;v;vo;États-Unis;2
Al McWhiggin;H;Humain;v;tr+vo;États-Unis;3
Zurg;H;Jouet;v;co;États-Unis;2
Madame Patate;F;Jouet;a;am;États-Unis;2
# Kuzco, l'empereur mégalo;2000;disney
Kuzco;H;Humain;h;ro+dr;Pérou;1
Pacha;H;Humain;a;pa+tr;Pérou;1
Yzma;F;Humain;v;sa+se;Pérou;1
Kronk;H;Humain;n;se+dr;Pérou;1
Chicha;F;Humain;a;pa;Pérou;3
# Atlantide, l'empire perdu;2001;disney
Milo Thatch;H;Humain;h;sa+av;États-Unis;1
Kida;F;Atlante;h;ro+co;Atlantide;1
Commandant Rourke;H;Humain;v;ch+co;États-Unis;2
Helga Sinclair;F;Humain;v;co;Allemagne;3
Vinny Santorini;H;Humain;a;tr+dr;Italie;3
Audrey Ramirez;F;Humain;a;tr;États-Unis;3
La Taupe;H;Humain;a;dr;France;3
Dr Sweet;H;Humain;a;sa;États-Unis;3
# Monstres & Cie;2001;pixar
Sulli;H;Monstre;h;fo+tr;Monstropolis;1
Bob Razowski;H;Monstre;h;dr+tr;Monstropolis;1
Bouh;F;Humain;a;en;États-Unis;1
Léon Bogue;H;Monstre;v;vo+tr;Monstropolis;1
Germaine;F;Monstre;n;tr;Monstropolis;2
Célia Mae;F;Monstre;a;tr+am;Monstropolis;2
Henry J. Waternoose;H;Monstre;v;ch+ri;Monstropolis;2
L'Abominable Homme des neiges;H;Monstre;a;dr+so;Himalaya;2
# Lilo & Stitch;2002;disney
Stitch;H;Extraterrestre;h;fo+dr;Espace;1
Lilo;F;Humain;h;en;Hawaï;1
Nani;F;Humain;a;pa+tr;Hawaï;1
Jumba;H;Extraterrestre;n;sa;Espace;2
Pikly;H;Extraterrestre;a;sa+dr;Espace;2
David Kawena;H;Humain;a;sp+am;Hawaï;2
Cobra Bubbles;H;Humain;n;tr;Hawaï;2
Capitaine Gantu;H;Extraterrestre;v;fo+co;Espace;2
La Présidente du Conseil;F;Extraterrestre;n;ch;Espace;3
# La Planète au trésor;2002;disney
Jim Hawkins;H;Humain;h;av;Espace;1
John Silver;H;Cyborg;n;ch+av;Espace;1
Dr Doppler;H;Extraterrestre;a;sa+ri;Espace;2
Capitaine Amelia;F;Extraterrestre;a;ch;Espace;2
Morph;H;Créature;a;dr;Espace;2
B.E.N.;H;Robot;a;dr;Espace;2
Scroop;H;Extraterrestre;v;fo;Espace;3
# Le Monde de Nemo;2003;pixar
Nemo;H;Poisson;h;en+av;Océan;1
Marin;H;Poisson;h;pa+av;Océan;1
Dory;F;Poisson;h;dr+av;Océan;1
Gill;H;Poisson;a;ch;Australie;2
Crush;H;Tortue;a;dr+pa;Océan;1
Bruce;H;Requin;n;fo+dr;Océan;2
Boule;H;Poisson;a;dr;Australie;3
Darla;F;Humain;v;en;Australie;2
Nigel;H;Oiseau;a;av;Australie;3
Monsieur Raie;H;Poisson;a;sa;Océan;3
# Pirates des Caraïbes;2003;reel
Jack Sparrow;H;Humain;h;vo+av;Caraïbes;1
Will Turner;H;Humain;h;co+tr;Caraïbes;1
Elizabeth Swann;F;Humain;h;av+co;Caraïbes;1
Hector Barbossa;H;Humain;n;ch+co;Caraïbes;1
Joshamee Gibbs;H;Humain;a;av;Caraïbes;2
James Norrington;H;Humain;n;co+ch;Caraïbes;2
Davy Jones;H;Mort-vivant;v;ch+ma;Océan;1
Tia Dalma;F;Dieu;n;ma;Caraïbes;2
Cutler Beckett;H;Humain;v;ri+ch;Royaume-Uni;3
# Frère des ours;2003;disney
Kenaï;H;Ours;h;av;Alaska;2
Koda;H;Ours;a;en+dr;Alaska;2
Denahi;H;Humain;n;co;Alaska;3
Truc et Muche;H;Élan;a;dr;Alaska;3
# Les Indestructibles;2004;pixar
Bob Parr / Mr. Indestructible;H;Super-humain;h;fo+pa;États-Unis;1
Hélène Parr / Elastigirl;F;Super-humain;h;co+pa;États-Unis;1
Violette Parr;F;Super-humain;h;so;États-Unis;1
Flèche Parr;H;Super-humain;h;en+sp;États-Unis;1
Jack-Jack;H;Super-humain;a;en;États-Unis;1
Syndrome;H;Humain;v;sa+ri;États-Unis;1
Frozone;H;Super-humain;a;co;États-Unis;1
Edna Mode;F;Humain;a;tr+dr;États-Unis;1
Mirage;F;Humain;n;se;États-Unis;2
# Chicken Little;2005;disney
Chicken Little;H;Oiseau;h;en;États-Unis;2
Boulard;H;Cochon;a;dr+mu;États-Unis;3
Abby Mallard;F;Canard;a;en;États-Unis;3
# Cars;2006;pixar
Flash McQueen;H;Voiture;h;sp;États-Unis;1
Martin;H;Voiture;a;dr+tr;États-Unis;1
Sally Carrera;F;Voiture;a;am+tr;États-Unis;1
Doc Hudson;H;Voiture;a;sp+sa;États-Unis;1
Chick Hicks;H;Voiture;v;sp;États-Unis;2
Luigi;H;Voiture;a;tr;Italie;2
Guido;H;Voiture;a;tr;Italie;2
Ramone;H;Voiture;a;tr;États-Unis;3
Le Shérif (Cars);H;Voiture;a;tr;États-Unis;3
# Ratatouille;2007;pixar
Rémy;H;Rat;h;tr+so;France;1
Alfredo Linguini;H;Humain;h;tr+dr;France;1
Colette Tatou;F;Humain;a;tr;France;1
Anton Ego;H;Humain;n;sa+so;France;1
Skinner;H;Humain;v;ch+tr;France;2
Auguste Gusteau;H;Humain;a;tr+sa;France;2
Émile;H;Rat;a;dr;France;2
Django;H;Rat;n;ch+pa;France;3
# Bienvenue chez les Robinson;2007;disney
Lewis;H;Humain;h;sa+en;États-Unis;2
Wilbur Robinson;H;Humain;a;av;États-Unis;3
L'Homme au chapeau melon;H;Humain;v;so;États-Unis;3
# Il était une fois;2007;reel
Giselle;F;Humain;h;mu+am;Andalasia;2
Prince Edward;H;Humain;a;ro+dr;Andalasia;2
Reine Narissa;F;Humain;v;ro+ma;Andalasia;2
Robert Philip;H;Humain;a;pa+tr;États-Unis;3
# WALL-E;2008;pixar
WALL-E;H;Robot;h;tr+so;Terre abandonnée;1
EVE;F;Robot;h;co+tr;Espace;1
AUTO;H;Robot;v;ch;Espace;2
M-O;H;Robot;a;tr+dr;Espace;2
Le Capitaine McCrea;H;Humain;a;ch;Espace;3
# Volt, star malgré lui;2008;disney
Volt;H;Chien;h;av;États-Unis;1
Mittens;F;Chat;a;so;États-Unis;2
Rhino;H;Hamster;a;dr;États-Unis;2
Penny (Volt);F;Humain;a;en+tr;États-Unis;3
# Là-haut;2009;pixar
Carl Fredricksen;H;Humain;h;so+av;États-Unis;1
Russell;H;Humain;h;en+av;États-Unis;1
Doug;H;Chien;a;dr;Venezuela;1
Kevin;F;Oiseau;a;pa+dr;Venezuela;1
Charles Muntz;H;Humain;v;av+ri;États-Unis;2
Ellie;F;Humain;a;av+am;États-Unis;1
Alpha;H;Chien;v;ch;Venezuela;3
# La Princesse et la Grenouille;2009;disney
Tiana;F;Humain;h;tr;États-Unis;1
Prince Naveen;H;Humain;h;ro+mu;Maldonia;1
Dr Facilier;H;Humain;v;ma+vo;États-Unis;1
Louis;H;Crocodile;a;mu+dr;États-Unis;1
Ray;H;Insecte;a;am+mu;États-Unis;2
Mama Odie;F;Humain;a;ma+sa;États-Unis;2
Charlotte La Bouff;F;Humain;a;ri+dr;États-Unis;2
# Toy Story 3;2010;pixar
Lotso;H;Jouet;v;ch;États-Unis;1
Ken;H;Jouet;n;dr+am;États-Unis;2
Bonnie;F;Humain;a;en;États-Unis;2
Big Baby;H;Jouet;n;fo;États-Unis;3
# Raiponce;2010;disney
Raiponce;F;Humain;h;ro+ma;Corona;1
Flynn Rider / Eugène;H;Humain;h;vo+am;Corona;1
Mère Gothel;F;Humain;v;pa+vo;Corona;1
Pascal;H;Caméléon;a;dr;Corona;1
Maximus;H;Cheval;a;co+dr;Corona;1
# Cars 2;2011;pixar
Francesco Bernoulli;H;Voiture;n;sp;Italie;2
Finn McMissile;H;Voiture;a;co;Royaume-Uni;2
Holley Shiftwell;F;Voiture;a;co+sa;Royaume-Uni;3
# Rebelle;2012;pixar
Merida;F;Humain;h;ro+co;Écosse;1
Reine Elinor;F;Humain;a;ro+pa;Écosse;2
Roi Fergus;H;Humain;a;ro+pa;Écosse;2
La Sorcière (Rebelle);F;Humain;n;ma+tr;Écosse;3
Mor'du;H;Ours;v;fo+ro;Écosse;2
# Les Mondes de Ralph;2012;disney
Ralph La Casse;H;Personnage de jeu;h;fo+so;Monde des jeux vidéo;1
Vanellope von Schweetz;F;Personnage de jeu;h;sp+ro;Monde des jeux vidéo;1
Félix Fixe Jr.;H;Personnage de jeu;a;tr;Monde des jeux vidéo;1
Sergent Calhoun;F;Personnage de jeu;a;co+ch;Monde des jeux vidéo;2
Sa Sucrerie;H;Personnage de jeu;v;ro;Monde des jeux vidéo;2
Shank;F;Personnage de jeu;a;sp;Monde des jeux vidéo;3
# Monstres Academy;2013;pixar
Doyenne Hardscrabble;F;Monstre;n;ch+sa;Monstropolis;3
Don Carlton;H;Monstre;a;dr;Monstropolis;3
Art;H;Monstre;a;dr;Monstropolis;3
# La Reine des neiges;2013;disney
Elsa;F;Humain;h;ro+ma;Arendelle;1
Anna;F;Humain;h;ro+av;Arendelle;1
Olaf;H;Bonhomme de neige;a;dr;Arendelle;1
Kristoff;H;Humain;h;tr+am;Arendelle;1
Sven;H;Renne;a;tr+dr;Arendelle;1
Prince Hans;H;Humain;v;ro+vo;Îles du Sud;1
Le Duc de Weselton;H;Humain;v;ri+dr;Weselton;2
Oaken;H;Humain;a;tr+dr;Arendelle;2
Grand Pabbie;H;Troll;a;ma+sa;Arendelle;2
Guimauve;H;Bonhomme de neige;n;fo;Arendelle;3
# Les Nouveaux Héros;2014;disney
Hiro Hamada;H;Humain;h;sa+en;San Fransokyo;1
Baymax;H;Robot;h;tr+fo;San Fransokyo;1
Tadashi Hamada;H;Humain;a;sa;San Fransokyo;2
Honey Lemon;F;Humain;a;sa;San Fransokyo;2
GoGo;F;Humain;a;sa+sp;San Fransokyo;2
Wasabi;H;Humain;a;sa;San Fransokyo;2
Fred;H;Humain;a;ri+dr;San Fransokyo;2
Robert Callaghan;H;Humain;v;sa;San Fransokyo;3
Tante Cass;F;Humain;a;pa+tr;San Fransokyo;3
# Vice-versa;2015;pixar
Joie;F;Émotion;h;ch;États-Unis;1
Tristesse;F;Émotion;h;sa;États-Unis;1
Colère;H;Émotion;a;dr;États-Unis;1
Peur;H;Émotion;a;dr;États-Unis;1
Dégoût;F;Émotion;a;dr;États-Unis;1
Bing Bong;H;Ami imaginaire;a;dr+mu;États-Unis;1
Riley;F;Humain;h;en+sp;États-Unis;1
# Le Voyage d'Arlo;2015;pixar
Arlo;H;Dinosaure;h;av;Préhistoire;2
Spot;H;Humain;a;en;Préhistoire;2
# Zootopie;2016;disney
Judy Hopps;F;Lapin;h;tr+av;Zootopie;1
Nick Wilde;H;Renard;h;vo+dr;Zootopie;1
Chef Bogo;H;Buffle;n;ch;Zootopie;2
Benjamin Clawhauser;H;Guépard;a;tr+dr;Zootopie;2
Flash le paresseux;H;Paresseux;a;tr+dr;Zootopie;1
Dawn Bellwether;F;Mouton;v;ch;Zootopie;2
Mr. Big;H;Musaraigne;n;ri+ch;Zootopie;2
Maire Lionheart;H;Lion;n;ch;Zootopie;3
Gazelle;F;Gazelle;a;mu;Zootopie;2
Finnick;H;Renard;a;vo;Zootopie;3
# Le Monde de Dory;2016;pixar
Hank;H;Pieuvre;a;so+vo;États-Unis;2
Destinée;F;Requin;a;dr;États-Unis;3
Bailey;H;Baleine;a;dr;États-Unis;3
# Vaiana, la légende du bout du monde;2016;disney
Vaiana;F;Humain;h;av+ch;Motunui;1
Maui;H;Demi-dieu;h;ma+dr;Polynésie;1
Tamatoa;H;Crabe;v;mu+ri;Lalotai;1
Hei Hei;H;Oiseau;a;dr;Motunui;1
Pua;H;Cochon;a;dr;Motunui;2
Grand-mère Tala;F;Humain;a;sa+pa;Motunui;2
Chef Tui;H;Humain;n;ch+pa;Motunui;2
Te Kā / Te Fiti;F;Dieu;n;ma;Polynésie;2
# Coco;2017;pixar
Miguel Rivera;H;Humain;h;mu+en;Mexique;1
Hector;H;Mort-vivant;h;mu+pa;Pays des morts;1
Ernesto de la Cruz;H;Mort-vivant;v;mu+ri;Pays des morts;1
Mamá Coco;F;Humain;a;pa;Mexique;1
Mamá Imelda;F;Mort-vivant;a;pa+mu;Pays des morts;2
Dante;H;Chien;a;dr;Mexique;2
Abuelita Elena;F;Humain;n;pa;Mexique;2
# Cars 3;2017;pixar
Cruz Ramirez;F;Voiture;a;sp;États-Unis;2
Jackson Storm;H;Voiture;v;sp;États-Unis;2
# Les Indestructibles 2;2018;pixar
Evelyn Deavor / L'Hypnotiseur;F;Humain;v;sa+ri;États-Unis;2
Winston Deavor;H;Humain;a;ri;États-Unis;3
Voyd;F;Super-humain;a;co;États-Unis;3
# Toy Story 4;2019;pixar
La Fourchette;H;Jouet;a;dr;États-Unis;1
Gabby Gabby;F;Jouet;n;so;États-Unis;2
Duke Caboom;H;Jouet;a;sp+dr;Canada;2
Ducky et Bunny;H;Jouet;a;dr;États-Unis;2
# En avant;2020;pixar
Ian Lightfoot;H;Elfe;h;ma;New Mushroomton;2
Barley Lightfoot;H;Elfe;h;av+dr;New Mushroomton;2
Laurel Lightfoot;F;Elfe;a;pa;New Mushroomton;3
La Manticore;F;Créature;a;tr+co;New Mushroomton;3
# Soul;2020;pixar
Joe Gardner;H;Humain;h;mu+tr;États-Unis;1
22;F;Esprit;h;dr+so;Grand Avant;1
Terry;N;Esprit;n;tr;Grand Avant;3
# Raya et le Dernier Dragon;2021;disney
Raya;F;Humain;h;co+av;Kumandra;1
Sisu;F;Dragon;a;ma+dr;Kumandra;1
Namaari;F;Humain;n;co+ro;Kumandra;2
Boun;H;Humain;a;en+tr;Kumandra;3
Tuk Tuk;H;Créature;a;tr;Kumandra;3
Chef Benja;H;Humain;a;ch+pa;Kumandra;3
# Luca;2021;pixar
Luca Paguro;H;Monstre marin;h;av;Italie;1
Alberto Scorfano;H;Monstre marin;h;av+so;Italie;1
Giulia Marcovaldo;F;Humain;a;sp;Italie;2
Ercole Visconti;H;Humain;v;sp;Italie;2
Massimo Marcovaldo;H;Humain;a;pa+tr;Italie;3
# Encanto;2021;disney
Mirabel Madrigal;F;Humain;h;mu;Colombie;1
Bruno Madrigal;H;Humain;a;ma+so;Colombie;1
Isabela Madrigal;F;Humain;a;ma;Colombie;1
Luisa Madrigal;F;Humain;a;fo;Colombie;1
Abuela Alma;F;Humain;n;ch+pa;Colombie;1
Antonio Madrigal;H;Humain;a;ma+en;Colombie;2
Pepa Madrigal;F;Humain;a;ma+pa;Colombie;2
Félix Madrigal;H;Humain;a;pa+dr;Colombie;3
Dolores Madrigal;F;Humain;a;ma;Colombie;2
Camilo Madrigal;H;Humain;a;ma+dr;Colombie;2
Julieta Madrigal;F;Humain;a;ma+pa;Colombie;2
Agustín Madrigal;H;Humain;a;pa+dr;Colombie;3
# Alerte rouge;2022;pixar
Meilin Lee;F;Humain;h;ma+en;Canada;1
Ming Lee;F;Humain;n;pa+ma;Canada;2
Jin Lee;H;Humain;a;pa;Canada;3
Miriam;F;Humain;a;en;Canada;3
Priya;F;Humain;a;en;Canada;3
Abby;F;Humain;a;en;Canada;3
# Élémentaire;2023;pixar
Flam Lumen;F;Élément;h;tr;Element City;2
Flack Delamare;H;Élément;h;am+tr;Element City;2
# Wish, Asha et la bonne étoile;2023;disney
Asha;F;Humain;h;mu;Rosas;1
Roi Magnifico;H;Humain;v;ro+ma;Rosas;1
Star;N;Étoile;a;ma;Espace;2
Valentino;H;Chèvre;a;dr;Rosas;2
Reine Amaya;F;Humain;a;ro;Rosas;3
# Vice-versa 2;2024;pixar
Anxiété;F;Émotion;n;ch;États-Unis;1
Envie (émotion);F;Émotion;n;dr;États-Unis;2
Ennui;F;Émotion;n;dr;États-Unis;2
Embarras;H;Émotion;n;so;États-Unis;2
# Elio;2025;pixar
Elio Solís;H;Humain;h;en+so;États-Unis;2
Glordon;H;Extraterrestre;a;en;Espace;2
# Zootopie 2;2025;disney
Gary De'Snake;H;Serpent;a;av;Zootopie;2
# Mary Poppins;1964;reel
Mary Poppins;F;Humain;h;ma+mu;Royaume-Uni;1
Bert;H;Humain;a;tr+mu;Royaume-Uni;1
George Banks;H;Humain;n;pa+tr;Royaume-Uni;2
Winifred Banks;F;Humain;a;pa;Royaume-Uni;3
Jane Banks;F;Humain;a;en;Royaume-Uni;2
Michael Banks;H;Humain;a;en;Royaume-Uni;2
# Hocus Pocus;1993;reel
Winifred Sanderson;F;Humain;v;ma+ch;États-Unis;1
Sarah Sanderson;F;Humain;v;ma+mu;États-Unis;2
Mary Sanderson;F;Humain;v;ma+dr;États-Unis;2
Max Dennison;H;Humain;h;av;États-Unis;3
Dani Dennison;F;Humain;a;en;États-Unis;3
Thackery Binx;H;Chat;a;so;États-Unis;2
# High School Musical;2006;reel
Troy Bolton;H;Humain;h;sp+mu;États-Unis;1
Gabriella Montez;F;Humain;h;sa+mu;États-Unis;1
Sharpay Evans;F;Humain;v;ri+mu;États-Unis;1
Ryan Evans;H;Humain;n;mu+ri;États-Unis;2
Chad Danforth;H;Humain;a;sp;États-Unis;2
Taylor McKessie;F;Humain;a;sa;États-Unis;3
# Descendants;2015;reel
Mal;F;Fée;h;ma+vo;Île de l'Oubli;2
Evie;F;Humain;h;ro+sa;Île de l'Oubli;2
Carlos;H;Humain;h;sa;Île de l'Oubli;2
Jay;H;Humain;h;vo+sp;Île de l'Oubli;2
Ben;H;Humain;a;ro+am;Auradon;3
`;
