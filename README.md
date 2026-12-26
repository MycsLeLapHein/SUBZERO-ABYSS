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

## Idées pour plus tard

- Téléporteur : à poser dans une couche assez profonde, relié à la surface (cuisine) pour éviter le trajet.
- Plateformes (5 bois) et escaliers (8 bois) à poser dans les galeries. Dans le vide, un bâtiment demande une plateforme ; les deux retiennent les rochers.
- Options : version du jeu, bouton de mise à jour et historique. À chaque mise en ligne, ajouter une entrée en tête de `VERSIONS` dans `index.html`.
- Encyclopédie : où trouver chaque ressource, les bâtiments, plateformes et escaliers, et l'histoire des personnages. Logo : `assets/ui_encyclo.png` s'il existe.
- Bâtiments : bouton « Déplacer » (gratuit, niveau gardé). Succès : les nouveaux sont marqués jusqu'à ce qu'on les touche ; tri Tous / Débloqués / Verrouillés.
- Forge (couche 3, exigée pour la pioche au-delà de 10), Infirmerie et Dortoir (couche 2), Monte-charge (couche 4), Laboratoire (couche 5, recherches). 4 niveaux par bâtiment, un minerai précis par niveau. Images attendues : `assets/{forge,infirm,dorm,lift,lab}_{1,2,3}.png`.
- Température par couche (confort de 0 à 30 °C) : froid = plus de nourriture, chaud = plus de fatigue. Chaudière (couche 4) et Ventilateur (couche 9) couvrent autant de couches que leur niveau. Images attendues : `assets/{boiler,fan}_{1,2,3}.png`.
- Dangers : sources d'eau (couches 3, 6, 11 ; Pompe à eau, qui nourrit aussi la Serre), gaz (4, 7, 12, 15 ; Ventilateur), lave (10, 14, 17 ; Blocs de pierre), Refroidisseur (couche 13). Taupe adoptable dès la couche 2. Images attendues : `assets/hz_*.png`, `mole_*.png`, `pump_*.png`, `cooler_*.png`.
- Depuis la 4.6 : couches de 12×12 (sauvegarde v4 ; une partie v3 est convertie, copie gardée sous `subzero-abyss-v2-avant-grandes-couches`).
- Marchand de passage (dès la couche 2, de jour, toutes les 20 min pendant 3 min ; ses pièces paient l'équipement) : achète des lots de 25 contre des pièces, vend 3 articles. Images attendues : `assets/merchant_idle.png`, `merchant_cart.png`, `portrait_merchant.png`.
- Vestiaire (4.11, coûts en ressources, alliages et pièces du marchand) : six tenues par mineur (rang exigé selon la profondeur, sinon −15 % de vitesse par rang) et quatre protections (le bâtiment correspondant d'abord). Images attendues : `assets/wardrobe_1..4.png`.
- 4.16 : colons (Maisons, +25 % par colon), chaîne Fonderie → Atelier d'usinage → Assembleuse, niveaux sans limite, voisinage +25 %, parcelles de surface, convois, tempêtes, mine suivante. Images attendues : `assets/{house,smelter,cutter,assembler}_1..4.png`.
- 4.23 : colons plus gourmands (0,08 ration/s depuis la 4.94), la Fonderie consomme de la roche, entrepôts limités (200 lingots, 100 rouages, 30 machines), convoi manqué payé aussi en Alliages, tempêtes plus exigeantes en combustible.
