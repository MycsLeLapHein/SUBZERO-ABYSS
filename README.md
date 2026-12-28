# SUBZERO : ABYSS

MVP jouable : tout le jeu est dans `index.html` (HTML/CSS/JS pur). Ouvrez le fichier dans un navigateur.

## 12.2 : force de base des mineurs (publiée le 28/12)

`14^((m−1)/2)` par mineur, PV des tuiles 1,13, une tuile de minerai paie 30 % de sa valeur. Simulé : C160 en 8,7 à 10,5 h.

## 12.1 : Ascension du Monument (publiée le 28/12)

Étage 1 du Monument et couche C120. Éclats = `floor(((L−95)/15)^1,65 × (1+0,6×étages) × (1+0,15×résonance))`, L = couche atteinte dans la partie en cours. Les bâtiments restent posés au niveau 1.

## 12.0 : économie de la spécification « idle_economy_math » (publiée le 28/12)

Réglage du 28/12 : paliers de prix et recrutement de Mycs (20 mineurs) ; C160 vers 10 h en simulation.

Les constantes de Mycs sont dans `SPEC`, les valeurs que la spécification ne donne pas dans `GAPS` (début de la section « ÉCONOMIE » de `index.html`). Une ancienne partie est copiée sous `subzero-abyss-v8-avant-12` avant d'être convertie.

## 11.5 : vitesse au choix (x1, x2, x3)

Base à x1 (`PACE=1`), boutons x1, x2, x3 en haut de l'écran. Le x4 et les déblocages par couche sont supprimés.

## 11.0 : le jeu passe en idle

- Chaque case creusée rapporte des pièces (+22 % par couche). La roche durcit de 30 % par couche jusqu'à C40, puis 27 %.
- Mineurs et bâtiments montent de niveau avec des pièces (+15 % de prix par niveau). Tous les 10 niveaux, un bâtiment demande aussi minerais, lingots ou alliages.
- Les talents sont supprimés : chaque niveau payé devient 5 niveaux du bâtiment.
- Vitesse x2 en C10, x3 en C25, x4 en C50. Filon doré à toucher. Arbres : repousse en 1 h.
- Les anciennes parties continuent, avec des pièces pour les couches déjà creusées.

## 10.0 : nouveau fichier « bâtiments » (docs/fichier-batiments-v2.pdf), en 5 étapes

Étape 1 faite : briques (Taillerie, 1 brique en 20 s sans réserve de cailloux, stop à 100), 28 bâtiments avec maximums, Scierie, Wagonnet, Géologue, Niche.

## 8.0 : fichiers « bâtiments », « couches » et générateur

- 16 bâtiments. Uniques : un de chaque. Multiples (Fonderie, Raffinerie, Charbonnière, Centrale, Cantine) : l'exemplaire n coûte (10 cuivre + 5 cailloux) × n.
- Fonderie : 6 minerais + 3 cailloux + 1 charbon = 3 lingots. Raffinerie : 2 lingots voisins + 1 caillou = 1 alliage (1 charbon pour 3).
- Bois : un mineur à l'entrée, 1 arbre en 1 min, 25 bois, repousse en 10 h, 12 arbres (9.7). Charbonnière : 1 bois = 1 charbon.
- Centrale : alimente 6 machines ; chacune brûle 1 charbon par 2 h de minage.
- Talents au Laboratoire (9 bâtiments uniques), niveau exigé dès C6 puis toutes les 5 couches.
- Mineurs : couches 0, 3, 10, 50, 200 ; une Cantine nourrit 3 mineurs. Sommeil : 1 h, 30 min (Dortoir), 20 min (talent).
- Couches produites par `generateur-couches.js`, repris tel quel. Hors-ligne : 8 h.

Début de partie (9.7) : tous les bâtiments se construisent dès C0, seul le prix compte, aucun n'est obligatoire. À partir de C1, sans Générateur d'O2 ou Cantine alimentés, minage 20 % plus lent (non cumulé). Les fours s'allument à partir de C1.

Taupe (9.8) : reçue en C10. Repas de 10 cailloux, 8 h réelles. Nourrie : +10 % aux mineurs à 4 cases ou moins ; jeu fermé, +3 % pour tous jusqu'à la fin du repas.

Stuffs (9.0, fichier des stuffs et `stuffs.js`, repris tel quel) : 5 pièces par mineur au Vestiaire, 9 rangs puis renforts. Les fours produisent pour les talents d'abord, puis pour les meilleures pièces à fabriquer. Anciennes tenues et protections supprimées.

Niveaux (9.1, fichier « bâtiments » corrigé) : les 5 multiples ont des niveaux communs à tous les exemplaires, jusqu'au numéro de la couche (9.2). Bonus = maximum × p / (p + 25), p = niveau / 4 arrondi en dessous. Chaque niveau : 2 lingots d'un métal au choix et 2 cailloux.

Choix faits là où les fichiers ne disent rien :
- Charbonnière : 1 min par charbon, réserve limitée à 500.
- Les fours produisent seuls ce qui manque aux talents (choix manuel possible) et gardent de quoi construire.
- Les 12 arbres sont à l'entrée (le fichier les compte aussi dans les tuiles du camp).
- Un piège ralentit le mineur de moitié pendant la durée du malus.
- Les succès n'ont plus de récompense.

## Publication

À chaque mise en ligne, ajouter une entrée en tête de `VERSIONS` dans `index.html`, puis pousser sur `main` et `gh-pages`.

## Idées pour plus tard

- Téléporteur : à poser dans une couche assez profonde, relié à la surface (cuisine) pour éviter le trajet.

## 12.3 : table des 5 mineurs (publiée le 28/12)
Paliers T1, T2, T4, T6, T8 : prix 15 × 38^(T−1), force de base 14^(T−1). Cantine : 1 place par niveau, 5 au plus. Mineurs au-delà de 5 remboursés.
PV des tuiles 1,135 ; la tuile repaie 100 % de la valeur du minerai (le 30 % de la 12.2 est retiré). Simulé : C160 en 5,7 à 6,7 h (trois parties).

## 12.4 : correctifs de Mycs après 18 h de test (publiée le 28/12)
tierCostScale 12, tierProdScale 9, PV 1,135. Vitesses x2 = 15 000 + 15 Fer blanc, x3 = 120 M + 30 Stellarium (la Raffinerie les fabrique). Brancard : assommage divisé par 2 ; eau/lave passent par trapMalus. Boussole : or d'une couche au départ. Simulé : C160 en 2,7 à 3,5 h.

## 12.5 : équipe équilibrée (publiée le 28/12)
Même prix de montée (15 × 1,15^n) et même force P(n) × 2^floor(n/10) pour les 5 mineurs ; recrutement toujours par paliers. tierProdScale n'est plus utilisé. Simulé : C160 en 2,2 à 3,2 h.
