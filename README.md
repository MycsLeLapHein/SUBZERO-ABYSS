# SUBZERO : ABYSS

MVP jouable : tout le jeu est dans `index.html` (HTML/CSS/JS pur). Ouvrez le fichier dans un navigateur.

## 8.0 : fichiers « bâtiments », « couches » et générateur

- 16 bâtiments. Uniques : un de chaque. Multiples (Fonderie, Raffinerie, Charbonnière, Centrale, Cantine) : l'exemplaire n coûte (10 cuivre + 5 cailloux) × n.
- Fonderie : 6 minerais + 3 cailloux + 1 charbon = 3 lingots. Raffinerie : 2 lingots voisins + 1 caillou = 1 alliage (1 charbon pour 3).
- Bois : un mineur à l'entrée, 1 arbre en 5 min, 25 bois, repousse en 10 h, 12 arbres (9.4). Charbonnière : 1 bois = 1 charbon.
- Centrale : alimente 6 machines ; chacune brûle 1 charbon par 2 h de minage.
- Talents au Laboratoire (9 bâtiments uniques), niveau exigé dès C6 puis toutes les 5 couches.
- Mineurs : couches 0, 3, 10, 50, 200 ; une Cantine nourrit 3 mineurs. Sommeil : 1 h, 30 min (Dortoir), 20 min (talent).
- Couches produites par `generateur-couches.js`, repris tel quel. Hors-ligne : 8 h.

Début de partie (8.1, remplace le fichier « bâtiments » pour C0 et C1) :
- C0 : aucun bâtiment, 1 mineur à vitesse normale.
- C1 : Charbonnière, Centrale, Générateur d'O2, Cantine d'abord ; le minage de C1 les attend. Puis Fonderie, Forge, Dortoir.
- Sans charbon (dès C1) : minage à 85 % et fours arrêtés.

Stuffs (9.0, fichier des stuffs et `stuffs.js`, repris tel quel) : 5 pièces par mineur au Vestiaire, 9 rangs puis renforts. Les fours produisent pour les talents d'abord, puis pour les meilleures pièces à fabriquer. Anciennes tenues et protections supprimées.

Niveaux (9.1, fichier « bâtiments » corrigé) : les 5 multiples ont des niveaux communs à tous les exemplaires, jusqu'au numéro de la couche (9.2). Bonus = maximum × p / (p + 25), p = niveau / 4 arrondi en dessous. Chaque niveau : 2 lingots d'un métal au choix et 2 cailloux.

Choix faits là où les fichiers ne disent rien :
- Charbonnière : 1 min par charbon, réserve limitée à 500.
- Les fours produisent seuls ce qui manque aux talents (choix manuel possible) et gardent de quoi construire.
- Les 12 arbres sont à l'entrée (le fichier les compte aussi dans les tuiles du camp).
- Un piège ralentit le mineur de moitié pendant la durée du malus.
- La taupe n'a plus d'effet. Les succès n'ont plus de récompense.

## Publication

À chaque mise en ligne, ajouter une entrée en tête de `VERSIONS` dans `index.html`, puis pousser sur `main` et `gh-pages`.

## Idées pour plus tard

- Téléporteur : à poser dans une couche assez profonde, relié à la surface (cuisine) pour éviter le trajet.
