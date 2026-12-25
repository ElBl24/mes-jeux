# C’est qui ?

Neuf jeux de devinette en français, avec parties illimitées et mode hors ligne :

- **Bas les masques !** : personnages Marvel
- **Il était un nom** : personnages Disney et Pixar
- **Nom de sorcier** : personnages de Harry Potter
- **Qui est au volant ?** : personnages de Fast and Furious
- **À qui ce ki ?** : personnages de Dragon Ball
- **Qui tient le labo ?** : personnages de Breaking Bad et Better Call Saul
- **Qui s’évade ?** : personnages de Prison Break
- **Qui a mis les voiles ?** : personnages de One Piece
- **Nom d’un ninja !** : personnages de Naruto et Boruto

Et deux jeux de géographie, qui ont besoin d'internet :

- **SavonGuessr** : retrouver sur la carte où une photo de rue a été prise, uniquement à Savonnières (37).
  Photos [Panoramax](https://panoramax.fr), cartes IGN, sans clé ni compte. Licences des bibliothèques : `savonguessr/LICENCES.txt`.
- **T’es où ?** : retrouver un lieu de Langres ou des villages autour à partir d’une photo. Photos [Panoramax](https://panoramax.fr) (CC BY-SA 4.0), cartes © IGN. Même interface que SavonGuessr, dont il utilise les bibliothèques (`savonguessr/`)

Jeux de fan non officiels, sans lien avec les ayants droit. Aucune image ni aucun logo officiel.

## Installer sur iPhone

Ouvrir la page dans Safari, attendre « Prêt hors ligne », puis Partager > Sur l'écran d'accueil.

## Modifier

Les fiches sont dans le fichier `personnages.js` de chaque jeu ; le format est expliqué en haut du fichier.
Après chaque modification, augmenter le numéro de version `V` au début de `sw.js`, sinon les téléphones gardent l'ancienne version.
`commun.css` et `commun.js` sont partagés par tous les jeux (polices, animations, mise à jour automatique). Licences des polices : `polices/LICENCES.txt`.
