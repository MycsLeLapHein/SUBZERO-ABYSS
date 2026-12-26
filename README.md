# SUBZERO : ABYSS

MVP jouable : tout le jeu est dans `index.html` (HTML/CSS/JS pur). Ouvrez le fichier dans un navigateur.

## 6.0 : version 2, selon le fichier de base

- Trois zones : l'entrée (24 cases), le camp (144, seul endroit où bâtir), la couche (144, seule à miner). Une couche entièrement minée est remplacée par la suivante.
- 10 minerais, 9 alliages. Les couches 1 à 20 suivent le tableau du fichier de base, les suivantes sont calculées (graine sauvegardée).
- Bâtiments fixes (un seul, améliorable) et multiples (chaque exemplaire coûte 1,5 fois le précédent).
- Niveau exigé par palier de 5 couches (Générateur, Climatisation, Pompe, Dégazeur) : −25 % d'efficacité par niveau de retard.
- Sauvegarde sous `subzero-abyss-v2base` ; les anciennes ne sont pas touchées.

Les notes ci-dessous décrivent l'ancien jeu.

- Mine en petites cases : les mineurs creusent au hasard, case par case ; toucher le fond ouvre la couche suivante. Touchez un personnage pour sa fiche et son nom.
- Sauvegarde automatique toutes les 10 s (localStorage), export/import Base64 dans le menu.
- Hors-ligne : aucune production, l'équipe se repose (100 % en 30 min).
- Images Nanobanana 3 : renseignez les chemins dans l'objet `ASSETS` en haut du script.
- Installable depuis le navigateur (manifest.json + service-worker.js), jouable hors-ligne.
- Options : installation, musique (une piste de jour, une de nuit, en fondu), bruitages, cycle jour/nuit (12 min / 8 min).
- Un mineur affamé remonte manger à la surface, tant que la réserve n'est pas vide.
- Un bâtiment posé sur un bloc le rend non minable tant qu'il est là.

- Rochers : quand la case du dessous est creusée, ils tremblent puis tombent. Un mineur touché est assommé et remonte se soigner ; l'accident coûte des Alliages (plus cher en profondeur, au plus une fois toutes les 10 min et jamais plus d'un dixième de la réserve).
- Dangers : après 1 minute sans nourriture ou sans oxygène, un mineur s'évanouit et passe 6 minutes à l'infirmerie (moins avec l'Infirmerie).
- Un coffre et un fossile cachés par couche : bonus, plans de construction gratuite, pages du journal (voir Stocks).
- Au retour (plus d'une minute), un résumé de ce qui s'est passé depuis le dernier.

- Zone de minage : dans la fiche d'un mineur, toucher les cases une à une (ou ▭ Rectangle pour deux coins) ; il vide la zone puis reprend au hasard.
- Chaque bâtiment a son personnage (le cuisinier sort de la carte et revient).

- On commence avec un mineur ; le 2e arrive à la couche 3, le 3e à la couche 6.

- Grille de 12 cases par rangée ; les couches pas encore atteintes sont visibles sous un brouillard.

- Un filon donne 3 récoltes puis disparaît ; les mineurs finissent d'abord les filons entamés ; entre deux filons repoussés, ils creusent d'abord quelques cases (surtout avec une petite équipe), sauf pour le minerai qui manque à la pioche. S'il n'en reste aucun d'accessible (ou plus aucun d'un minerai attendu), quelques-uns reviennent au bout de 2 minutes.
- Sous la 20ᵉ couche, la roche durcit de 8 % par couche ; au-delà du niveau 30, la pioche coûte 10 % d'alliages de plus à chaque niveau.

- Métiers : Nova récolte plus de minerai sur les filons, Brick casse les rochers plus vite, Iris consomme moins d'O2.
- Stocks : toucher une ressource montre ce que les bâtiments en font.
- Trois commandes par jour (pastille 📋 en haut), avec récompenses.

- Onglet Musée : les 12 fossiles exposés ; bonus à 3, 6, 9 et 12.
- Onglet Succès : 44 succès avec récompenses, dont une série « Rigolos » au mode d'emploi caché. Onglet : planche à médaille (débloqué) ou à cadenas (verrouillé) ; en jeu, un parchemin qui se déroule.
- Minerais : chaque niveau de pioche coûte des alliages, de la roche et un minerai précis, de plus en plus profond. Améliorer un bâtiment demande le minerai de sa couche.
- Pioche exigée : niveau 5 à la couche 11, puis 2 de plus par couche (niveau 23 à la couche 20).
- La Raffinerie et la Centrale laissent 30 de chaque minerai en stock.
- Un 4e mineur (120 alliages, couche 6) et un 5e (350 alliages, couche 10) se recrutent à l'Atelier ; pour le bois, affectez-en un à un arbre.
- Serre : +0,25 nourriture/s par niveau. Centrale : une ressource brûlée toutes les 80 s par niveau (+0,13 énergie/s).
- Pioche : +20 % de vitesse par niveau. Raffinerie : une fournée toutes les 15 s. Logistique : stocks +10 %, repos +10 %, conso nourriture −3 %, O2 −6 % (jusqu'à −60 %) par niveau. Cette économie allège la demande au Générateur, pas la baisse sans air (100 % à 0 en 1 min 30).
- Chaque récolte de filon donne aussi des cailloux, pour que la roche reste renouvelable.
- Les couches profondes sont plus dures à creuser (jusqu'à 2 fois).
- Bois : réserve limitée à 500 ; au-delà, les mineurs sans travail ne coupent plus.
- Un repas coûte 0,75 ration par point de satiété ; chaque niveau de Serre ajoute 30 à la réserve. Chaque nouvelle Serre coûte plus cher (bois, puis alliages et roche à partir de la 5e).
- Écran maintenu allumé (réglable dans Options), trois objectifs au début de la partie.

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
