# Fiche de révision — L'essai d'analyse granulométrique

**Matière :** T.P Labo (bâtiment et travaux publics)
**Support de départ :** mon cahier de cours (19 pages), leçon du 10 janvier 2026, complétée les 17 janvier et 14 février 2026
**Notions étudiées :** granulat, granularité, classe granulaire d/D et familles ; refus, refus cumulé, tamisat ; essai de tamisage (but, principe, matériel, mode opératoire) ; expression des résultats (%Rc, %Tc) ; courbe granulométrique en repère semi-logarithmique ; coefficient d'uniformité Cu et coefficient de courbure Cc ; module de finesse Mf, son interprétation et sa correction par mélange de deux sables.
**Objectifs pédagogiques :** à la fin de cette fiche, je dois savoir classer un granulat (classe d/D et famille), expliquer et dérouler l'essai, remplir un tableau de refus et de tamisats, placer les tamis sur un axe logarithmique et tracer la courbe, lire d10, d30 et d60 pour calculer Cu et Cc, calculer et interpréter un module de finesse, et calculer les proportions d'un mélange de deux sables.

> **Nature de cette fiche.** Elle est construite à partir de mon cahier uniquement (pas de copie corrigée ni de séance de coaching pour ce cours). Quand mon cahier est incomplet, ambigu ou peut-être inexact, je le signale avec la mention **« à confirmer »** et je n'invente rien. Les exemples marqués **(ajouté)** ne viennent pas du cahier : ce sont des exemples construits pour s'entraîner.

---

## Sommaire

- A. Introduction et objectifs
- B. Rappels fondamentaux
- C. Cours détaillé par notion
- D. Méthodes et techniques à maîtriser
- E. Mes erreurs et leurs corrections
- F. Exemples d'application résolus
- G. Points essentiels à retenir
- H. Exercices d'entraînement
- I. Corrigés détaillés

---

## A. Introduction et objectifs

### A.1 Les difficultés auxquelles cette fiche répond

| Difficulté prévisible | Pourquoi | Où la traiter |
|---|---|---|
| Confondre refus, refus cumulé et tamisat | trois quantités proches, l'essai pèse des refus *cumulés* | C.2, D.2 |
| L'échelle logarithmique | la position d'un tamis se calcule, elle ne se mesure pas | C.5, D.3 |
| La règle « d < 0,5 mm ⇒ d = 0 » | on écrit 0,06/5 au lieu de 0/5 | C.1, D.1 |
| Cu, Cc : d10, d30, d60 | à lire sur la courbe ; le cahier n'en donne aucun calcul chiffré | C.6, D.4, F.5 |
| Le module de finesse | quels tamis, quelle somme, quelle conclusion | C.7, D.5 |
| Le mélange de deux sables | orientation des signes des différences | C.7, D.6 |

### A.2 Où j'en suis (état de mes connaissances)

| Notion | Statut |
|---|---|
| Classe d/D, familles | Notée dans le cahier, à mémoriser ; **graves** et **gravillons** : seuils à confirmer |
| Refus / tamisat, %Rc, %Tc | Notée avec un exemple chiffré (vérifié) |
| Tracé de la courbe semi-log | Notée avec formule et exemple (vérifiés) ; à pratiquer sur papier |
| Cu, Cc | Formules notées ; **seuils et interprétation à confirmer** ; aucun calcul chiffré dans le cahier |
| Module de finesse | Formule et zones notées ; aucun calcul chiffré à partir d'un tableau |
| Mélange de deux sables | Formule et exercice complet (vérifiés) |

*Je n'ai fait aucun exercice de contrôle pour ce cours : aucune notion n'est donc encore considérée comme acquise.*

### A.3 Ce que je dois savoir faire après cette fiche

1. Donner la classe d/D et la famille d'un granulat à partir d'une liste de dimensions.
2. Décrire l'essai : but, principe, matériel, étapes, dans l'ordre.
3. Compléter un tableau %Rc / %Tc et vérifier sa cohérence.
4. Calculer la position des tamis sur l'axe logarithmique et tracer la courbe à l'échelle.
5. Lire d10, d30, d60, calculer Cu et Cc.
6. Calculer un module de finesse et conclure sur la qualité d'un sable.
7. Calculer les proportions et les masses de deux sables à mélanger pour viser un module de finesse donné.

---

## B. Rappels fondamentaux

### B.1 Pourcentage et règle de trois

Un pourcentage compare une partie au tout : **partie ÷ tout × 100**.
Exemple : 160 g sur 830 g donne 160 ÷ 830 × 100 = 19,28 %.
Règle de trois : si 100 % correspondent à 5 500 kg, alors 36,84 % correspondent à 5 500 × 36,84 ÷ 100 kg.

### B.2 Logarithme décimal (touche « log » de la calculatrice)

- log(1) = 0 ; log(10) = 1 ; log(100) = 2.
- log(a ÷ b) = log(a) − log(b). Le logarithme n'existe que pour un nombre **strictement positif** : on ne peut pas placer « 0 » sur un axe logarithmique.
- Idée utile : sur un axe logarithmique, **multiplier** une valeur par un même facteur revient à **avancer** d'une même distance. Doubler le diamètre d'un tamis fait toujours avancer de la même longueur.

### B.3 Moyenne pondérée

Si un mélange contient une proportion *x* d'un matériau de valeur A et une proportion (1 − *x*) d'un matériau de valeur B, la valeur du mélange est **x·A + (1 − x)·B**. Elle est toujours comprise entre A et B. C'est la base du mélange de sables (C.7).

### B.4 Lire une courbe, interpoler

Pour lire une abscisse correspondant à une ordonnée donnée : partir de l'ordonnée, aller horizontalement jusqu'à la courbe, descendre verticalement jusqu'à l'axe. L'interpolation analytique remplace cette lecture par un calcul entre deux points connus.

### B.5 Unités

mm (dimensions des grains), g (pesées), kg et t (masses de chantier) : 1 t = 1 000 kg ; 2 026,2 kg = 2,03 t.

---

## C. Cours détaillé par notion

### C.1 Granulat, granularité, classe granulaire d/D

**Granulat.** Ensemble de grains dont les dimensions vont de **0 à 125 mm**, d'origine naturelle, artificielle ou de recyclage. Il sert à la confection des bétons, aux assises des voies ferrées et aux remblais.

> **À confirmer.** La page 1 du cahier indique « 0,08 mm à 125 mm » et la page 4 « 0 mm à 125 mm ». Je retiens 0 à 125 mm (définition de la page 4) et je pose la question au professeur.

**Granularité.** Distribution dimensionnelle des grains d'un échantillon de granulat. L'essai répartit les grains en familles de dimensions (criblage ou tamisage à travers une série de tamis normalisés), selon la norme française (AFNOR).

**Classe granulaire d/D.**

- **d** = plus petite dimension de la famille de grains ; **D** = plus grande dimension.
- **Règle 1.** Si d < 0,5 mm, la classe s'écrit **0/D**.
- **Règle 2.** Si la classe n'est donnée que par un nombre, c'est **D** (classe 20 ⇒ D = 20 mm).

| Famille | Dimensions des grains (mm) | Raisonnement | Classe |
|---|---|---|---|
| A | {1,25 ; 2,5 ; 5 ; 10 ; 15} | d = 1,25 ≥ 0,5, donc d reste 1,25 | **1,25/15** |
| B | {0,15 ; 1,5 ; 2,5 ; 5 ; 10} | d = 0,15 < 0,5, donc d = 0 | **0/10** |
| C | {0,06 ; 1,25 ; 2 ; 2,5 ; 5} | d = 0,06 < 0,5, donc d = 0 | **0/5** |

*(La famille B est lue avec un doute : le premier terme semble être 0,15. Le raisonnement ne change pas.)*

**Les cinq familles (selon mon cahier).**

| Famille | Définition notée dans le cahier |
|---|---|
| Fines | 0/D avec D ≤ 0,08 mm |
| Sables | 0/D avec D ≤ 6,3 mm |
| Gravillons (ou gravier) | d/D avec d ≥ 2 mm et D ≤ 31,5 mm (valeur de D lue avec doute, **à confirmer**) |
| Graves | noté « d/D avec d ≥ 6,3 mm et D ≤ 80 mm » (**à confirmer**) |
| Cailloux | d/D avec d ≥ 20 mm et D ≤ 80 mm |

> **À confirmer pour les graves.** D'après mes connaissances, une grave est plutôt notée **0/D avec D > 6,3 mm** (et D ≤ 80 mm). La définition notée dans le cahier (d ≥ 6,3 mm) ressemble plutôt à celle d'un gravillon. En évaluation, j'utilise la définition de mon professeur.

### C.2 Refus, passant (tamisat), refus cumulé

- **Refus sur un tamis** : l'ensemble des grains **retenus** par le tamis.
- **Passant ou tamisat** : l'ensemble des grains qui **traversent** les mailles du tamis pendant le tamisage.
- **Refus cumulé** : le refus d'un tamis **plus** les refus de tous les tamis situés au-dessus (d'ouverture plus grande). On les obtient en pesant au fur et à mesure : on pèse le contenu du 1ᵉʳ tamis, puis on **ajoute** le contenu du tamis immédiatement inférieur, et ainsi de suite.

Par construction, le refus cumulé augmente quand on descend dans la colonne, et la dernière valeur (fond de la colonne) est égale à la **masse totale** de l'échantillon.

### C.3 L'essai d'analyse granulométrique

**But** (trois buts) : déterminer les dimensions des grains d'un granulat ; déterminer les proportions des grains de même taille ; déterminer le module de finesse.

**Principe.** Fractionner un granulat, au moyen d'une série de tamis normalisés, en plusieurs classes granulaires.

**Matériel.** Balance numérique ; tamiseuse (machine à tamiser) ; série de tamis normalisés ; couvercle (évite que les grains s'échappent) ; récipient de fond (recueille les derniers tamisats) ; main écope ; récipient.

**Mode opératoire.**

1. Choisir le tamis le plus fin et le tamis le plus gros après observation du granulat (en général, le tamis le plus gros est choisi de façon que le granulat puisse passer entièrement).
2. Monter la colonne de tamis par **ordre décroissant** de l'ouverture de mailles (le plus gros en haut), en ajoutant le couvercle et le récipient de fond.
3. Verser le matériau (sec) dans la colonne de tamis.
4. Régler la durée du tamisage : « au moins 07 minutes » (la suite de la phrase est illisible, **à confirmer**).
5. Effectuer le tamisage.
6. Peser les différents refus **en les cumulant** (contenu du 1ᵉʳ tamis, puis ajouter celui du tamis immédiatement inférieur, etc.).
7. Porter les refus cumulés (en g) dans un tableau.
8. Calculer les refus cumulés en pourcentage.
9. Calculer les tamisats cumulés en pourcentage.
10. Tracer la courbe granulométrique.

```
      [ couvercle ]
      | tamis 1   |   ouverture la plus GRANDE (en haut)
      | tamis 2   |
      | tamis 3   |
      | tamis 4   |   ouverture la plus PETITE (en bas)
      [ fond      ]   recueille le dernier tamisat
```

### C.4 Expression des résultats

> **%Rc = (refus cumulé du tamis concerné, en g ÷ masse totale sèche de l'échantillon, en g) × 100**
> **%Tc = 100 % − %Rc**

Exemple du cahier (masse totale 830 g) :

| Tamis φ (mm) | Refus cumulé (g) | % refus cumulé | % tamisat cumulé |
|---|---|---|---|
| 2 | 160 | 19,28 | 80,72 |
| 1 | 425 | 51,20 | 48,80 |
| 0,125 | 640 | 77,11 | 22,89 |
| 0,08 | 690 | 83,13 | 16,87 |
| 0,063 | 725 | 87,35 | 12,65 |
| Fond | 830 | 100 | 0 |

*J'ai recalculé toutes les lignes : elles sont exactes. La valeur 725 g est lue avec un léger doute dans le cahier, mais 87,35 % de 830 g donne bien 725 g.*

**Contrôle systématique :** %Rc + %Tc = 100 pour chaque ligne ; la ligne « fond » donne 100 % de refus cumulé et 0 % de tamisat.

### C.5 La courbe granulométrique

**Repère semi-logarithmique.**

- **Axe des ordonnées** : base **arithmétique** (0, 10, 20, 30, … jusqu'à 100) ; on y porte le **pourcentage de tamisats cumulés**.
- **Axe des abscisses** : base **logarithmique** ; on y porte les **diamètres des tamis**.
- On utilise du **papier millimétrique** (recommandé fortement dans le cahier).

**Placer un tamis sur l'axe logarithmique.** Si l'axe va du plus petit diamètre *d* au plus grand *D* sur une longueur *L* (donnée ou choisie), le tamis de diamètre φ se place à la distance, mesurée depuis l'origine (position de d) :

> **Distance = [ log(φ ÷ d) ÷ log(D ÷ d) ] × L**

Exemple du cahier : d = 0,063 mm ; D = 2 mm ; L = 10 cm.

| Tamis φ (mm) | 2 | 1 | 0,125 | 0,08 | 0,063 |
|---|---|---|---|---|---|
| Distance (cm) | 10 | 7,99 ≈ 8 | 1,98 ≈ 2 | 0,69 ≈ 0,7 | 0 |

*Vérifié : toutes ces valeurs sont exactes.* L'origine de l'axe est la position du plus petit tamis (distance 0), pas la valeur 0 mm.

**Tracé.** Après avoir placé les points (abscisse = position calculée, ordonnée = %Tc), la courbe est tracée de manière **continue**, sans cassure (le cahier : « continue et pas fractionnée »). Échelle de l'exemple : axe des ordonnées 1 cm → 10 % ; axe des abscisses d → D = 10 cm.

**Ce que la courbe indique (cahier, §8).**

- les dimensions du plus gros (D) et du plus petit (d) diamètre des grains du granulat ;
- la plus ou moins grande proportion d'éléments fins ;
- la continuité ou la discontinuité de la granulométrie.

### C.6 Coefficient d'uniformité Cu et coefficient de courbure Cc

Ils caractérisent la granulométrie d'un sol ou d'un granulat. Ils utilisent trois **diamètres effectifs** lus sur la courbe :

- **d10** : diamètre correspondant à 10 % des passants (tamisats) ;
- **d30** : diamètre correspondant à 30 % des passants ;
- **d60** : diamètre correspondant à 60 % des passants.

**Coefficient d'uniformité (ou de Hazen).** Il exprime l'**étalement** de la courbe granulométrique.

> **Cu = d60 ÷ d10**

**Coefficient de courbure.** Il permet d'apprécier la qualité d'un sable quant à la plus ou moins grande grosseur des grains (taux important de grains fins ou taux important de grains grossiers) et de caractériser la forme de la courbe.

> **Cc = (d30)² ÷ (d10 × d60)**

Pour les calculer, le cahier annonce deux méthodes : la **méthode graphique** (lecture sur la courbe) et la **méthode analytique** (calcul). Il ne les détaille pas : voir D.4 (méthode complémentaire, ajoutée).

**Seuils et interprétation, tels qu'ils sont notés dans le cahier.**

| Indice | Comparé à | Si ≤ | Si > |
|---|---|---|---|
| Cu | 3 | granulométrie « continue ou serrée » (presque toutes les dimensions présentes) | « discontinue ou étalée » (trou entre des dimensions, absence de certaines dimensions) |
| Cc | 1,5 | le granulat possède plus de grains **fins** | le granulat possède plus de grains **grossiers** |

*(Le symbole du premier cas est mal lisible dans le cahier ; je le lis « ≤ ».)*

> **À confirmer.** Je retiens la formule et la définition de d10, d30, d60, qui sont sûres. L'interprétation notée me paraît douteuse : d'après mes connaissances, en géotechnique une granulométrie **serrée (uniforme)** a un Cu **petit** (seuil usuel : 2) et s'oppose à une granulométrie **étalée** (Cu grand) ; la continuité se lit sur la forme de la courbe et sur Cc (valeurs entre 1 et 3 pour une courbe régulière). Avant de réviser ces seuils, je compare avec le cours du professeur et j'utilise **les siens** en évaluation.

### C.7 Le module de finesse (Mf)

**Définition.** Le module de finesse est une caractéristique importante d'un granulat, surtout pour les **sables**. Il vaut 1/100 de la **somme des pourcentages de refus cumulés** des tamis de la série concernée.

> **Mf = (1 ÷ 100) × Σ %RC**

- Pour un granulat, le cahier cite la série 0,16 ; 0,315 ; 0,63 ; 1,25 ; 2,5 ; 5 ; 10 ; 20 ; 40 ; 80 mm (la liste exacte est en partie illisible, **à confirmer**).
- Pour un **sable** : on somme les %RC des tamis **0,16 ; 0,315 ; 0,63 ; 1,25 ; 2,5 ; 5**.
- On somme des **refus cumulés** (pas des tamisats).

**Interprétation (10.1).** Un sable de bonne qualité a un Mf compris entre **2,2 et 2,8**.

| Mf | Conclusion (cahier) |
|---|---|
| 1,8 ≤ Mf ≤ 2,2 | sable utilisé si l'on recherche la **facilité de mise en œuvre**, au détriment de la résistance |
| 2,2 < Mf ≤ 2,8 | **durabilité satisfaisante** et **bonne résistance** |
| 2,8 < Mf ≤ 3,2 | **résistance élevée**, au détriment de l'ouvrabilité (lecture à confirmer), avec des **risques de ségrégation** |
| Mf > 3,2 | le sable **doit être modifié** avant d'être utilisé |

**Modification du module de finesse (10.2).** Il est recommandé de corriger un sable dont le Mf n'est pas dans l'intervalle [1,8 ; 3,2]. On **mélange deux sables** de modules Mf1 et Mf2 pour obtenir un module visé (préférentiel) Mf3, avec Mf3 compris entre Mf1 et Mf2.

> **%Sable 1 = (Mf2 − Mf3) ÷ (Mf2 − Mf1) × 100**
> **%Sable 2 = (Mf3 − Mf1) ÷ (Mf2 − Mf1) × 100**
> **Vérification : %Sable 1 + %Sable 2 = 100 %**

*Ces formules sont celles de la page 17 du cahier. Elles viennent de la moyenne pondérée B.3 : Mf3 = x·Mf1 + (1 − x)·Mf2. Dans l'exercice du cahier, les termes sont écrits dans l'autre ordre, (Mf3 − Mf2) ÷ (Mf1 − Mf2) : c'est la même valeur, puisque numérateur et dénominateur changent de signe ensemble.*

---

## D. Méthodes et techniques à maîtriser

### D.1 Donner la classe et la famille d'un granulat

1. Repérer la plus petite dimension d et la plus grande D de la liste.
2. Si d < 0,5 mm, écrire **d = 0**.
3. Écrire la classe **d/D**.
4. Comparer au tableau des familles (C.1) et justifier avec les valeurs : « sable car D = 5 mm ≤ 6,3 mm ».

*Piège : écrire « 0,06/5 » au lieu de « 0/5 ».*

### D.2 Compléter un tableau de refus et de tamisats

1. Vérifier que les refus sont **cumulés** (croissants de haut en bas) ; la ligne « fond » donne la masse totale.
2. Calculer %Rc = refus cumulé ÷ masse totale × 100.
3. Calculer %Tc = 100 − %Rc.
4. Contrôler : %Rc + %Tc = 100 ; fond = 100 % / 0 %.

### D.3 Placer les tamis et tracer la courbe

1. Fixer l'échelle : longueur L de l'axe d → D (ex. 10 cm) ; ordonnées 1 cm → 10 %.
2. Pour chaque tamis φ, calculer la distance **log(φ ÷ d) ÷ log(D ÷ d) × L**.
3. Placer chaque point : abscisse = distance, ordonnée = %Tc.
4. Relier par une courbe continue ; graduer les axes ; titrer.

*Pièges : porter %Rc au lieu de %Tc ; mettre l'origine à 0 mm (impossible en logarithme) ; oublier que la distance est nulle pour le plus petit tamis.*

### D.4 Trouver d10, d30, d60 puis Cu et Cc

**Méthode graphique.** Sur la courbe, partir de 10 %, 30 %, 60 % sur l'axe des ordonnées, aller horizontalement jusqu'à la courbe, puis descendre verticalement et lire le diamètre.

**Méthode analytique (complément ajouté, cohérente avec le repère semi-logarithmique).** Pour un pourcentage p situé entre deux points (d1 ; p1) et (d2 ; p2) de la courbe :

> **d = d1 × (d2 ÷ d1) ^ [ (p − p1) ÷ (p2 − p1) ]**

*Cette formule revient à relier les deux points par une droite dans le repère semi-logarithmique. Elle n'est pas dans mon cahier : je la valide avec le professeur avant de l'utiliser en évaluation.*

Ensuite : Cu = d60 ÷ d10 ; Cc = (d30)² ÷ (d10 × d60).

*Limite : si le plus petit tamisat de la courbe dépasse 10 %, d10 n'existe pas sur les données (voir F.5).*

### D.5 Calculer un module de finesse et conclure

1. Calculer les %RC pour les tamis du sable : 0,16 ; 0,315 ; 0,63 ; 1,25 ; 2,5 ; 5.
2. Additionner ces six valeurs.
3. Diviser par 100.
4. Placer le résultat dans les zones de C.7 et conclure.

### D.6 Calculer un mélange de deux sables

1. Noter Mf1, Mf2 et le module visé Mf3.
2. Contrôler que Mf3 est **compris entre** Mf1 et Mf2 (sinon aucun mélange ne convient).
3. %Sable 1 = (Mf2 − Mf3) ÷ (Mf2 − Mf1) × 100 ; %Sable 2 = 100 − %Sable 1.
4. Masse de chaque sable = masse totale × pourcentage ÷ 100.
5. Vérifier : %S1 + %S2 = 100 % ; m1 + m2 = masse totale ; (facultatif) x·Mf1 + (1 − x)·Mf2 = Mf3.

### D.7 Check-list de vérification avant de rendre

- Refus **cumulés** (jamais les refus isolés) ?
- %Rc + %Tc = 100 ?
- d < 0,5 mm remplacé par 0 ?
- Courbe tracée avec des **%Tc** et une abscisse **logarithmique** ?
- Unités (mm, g, kg, t) cohérentes ?
- Somme des pourcentages d'un mélange égale à 100 % ?

---

## E. Mes erreurs et leurs corrections

> **Précision.** Je n'ai pas de copie corrigée ni de séance de coaching pour ce cours : cette section ne contient donc **aucune erreur personnelle observée**. Elle regroupe les pièges prévisibles et les passages de mon cahier à confirmer.

**Statuts :** *piège* = erreur fréquente à éviter ; *à confirmer* = point du cahier à vérifier auprès du professeur ou de la norme.

| Point | Pourquoi c'est un problème | Bonne démarche | Statut |
|---|---|---|---|
| ✗ Utiliser les refus isolés dans la formule de %Rc | la formule demande le refus **cumulé** | peser en cumulant ; la dernière valeur = masse totale | Piège |
| ✗ Écrire la classe « 0,06/5 » | si d < 0,5 mm, d = 0 | écrire **0/5** | Piège |
| ✗ Tracer la courbe avec les %Rc | la courbe granulométrique porte les **%Tc** | ordonnée = %Tc | Piège |
| ✗ Placer l'origine de l'axe à 0 mm | log(0) n'existe pas ; l'origine est le plus petit tamis | distance = log(φ ÷ d) ÷ log(D ÷ d) × L | Piège |
| ✗ Mettre le carré sur d10 × d60 dans Cc | Cc a (d30)² **au numérateur** | Cc = (d30)² ÷ (d10 × d60) | Piège |
| ✗ Sommer les tamisats pour Mf | Mf se calcule avec les **refus cumulés** | Σ %RC ÷ 100 | Piège |
| ✗ Mélanger deux sables dont Mf3 est hors de [Mf1 ; Mf2] | impossible : un mélange donne une valeur **entre** les deux | contrôler l'encadrement avant de calculer | Piège |
| Plage des dimensions : 0,08 à 125 mm (p. 1) ou 0 à 125 mm (p. 4) | deux versions dans le cahier | à demander au professeur | À confirmer |
| Famille « graves » notée d/D avec d ≥ 6,3 mm ; D des gravillons lu 31,5 mm | peut-être une erreur de copie | définitions du professeur | À confirmer |
| Seuils et interprétation de Cu (3) et de Cc (1,5) ; association serrée / continue, étalée / discontinue | peut-être inexacts (voir C.6) | définitions du professeur | À confirmer |
| Durée de tamisage (« au moins 07 minutes ») ; liste des tamis du Mf ; mots illisibles de l'exercice | écriture illisible | vérifier avec le professeur ou la norme | À confirmer |
| Méthodes graphique et analytique pour d10, d30, d60 non détaillées ; aucun exemple de calcul de Cu, Cc, Mf | lacune du cahier | compléter avec D.4, F.4, F.5 et demander la méthode de la classe | Non travaillé |

---

## F. Exemples d'application résolus

### F.1 Classe et nature d'un granulat (cahier)

**Énoncé.** Soit la famille de grains C = {0,06 ; 1,25 ; 2 ; 2,5 ; 5} (en mm). Donner la classe granulaire et la nature du granulat.

**Résolution.**
- Plus petite dimension : d = 0,06 mm < 0,5 mm, donc d = 0.
- Plus grande dimension : D = 5 mm.
- Classe : **0/5**.
- D = 5 mm ≤ 6,3 mm : le granulat est un **sable**.

### F.2 Remplir un tableau de refus et de tamisats (cahier)

**Énoncé.** Masse totale 830 g. Refus cumulé au tamis de 2 mm : 160 g ; au tamis de 1 mm : 425 g.

**Résolution.**
- Tamis 2 mm : %Rc = 160 ÷ 830 × 100 = **19,28 %** ; %Tc = 100 − 19,28 = **80,72 %**.
- Tamis 1 mm : %Rc = 425 ÷ 830 × 100 = **51,20 %** ; %Tc = **48,80 %**.
- Contrôle : fond = 830 g ⇒ 100 % / 0 %.

### F.3 Position d'un tamis sur l'axe logarithmique (cahier)

**Énoncé.** d = 0,063 mm ; D = 2 mm ; L = 10 cm. Où placer le tamis de 1 mm ?

**Résolution.**
- log(1 ÷ 0,063) = log(15,873) ≈ 1,2007.
- log(2 ÷ 0,063) = log(31,746) ≈ 1,5017.
- Distance = 1,2007 ÷ 1,5017 × 10 ≈ **7,99 cm** (≈ 8 cm).

### F.4 Module de finesse d'un sable (ajouté)

**Énoncé.** Un sable de masse sèche 1 000 g donne les refus cumulés suivants : 5 mm : 20 g ; 2,5 mm : 100 g ; 1,25 mm : 280 g ; 0,63 mm : 520 g ; 0,315 mm : 760 g ; 0,16 mm : 920 g ; fond : 1 000 g. Calculer Mf et conclure.

**Résolution.**

| Tamis (mm) | 5 | 2,5 | 1,25 | 0,63 | 0,315 | 0,16 |
|---|---|---|---|---|---|---|
| %RC | 2 | 10 | 28 | 52 | 76 | 92 |

- Σ %RC = 2 + 10 + 28 + 52 + 76 + 92 = 260.
- Mf = 260 ÷ 100 = **2,60**.
- 2,2 < 2,60 ≤ 2,8 : durabilité satisfaisante et bonne résistance (zone du bon sable).

### F.5 Cu et Cc par interpolation (ajouté)

**Énoncé.** Un granulat donne les tamisats cumulés suivants :

| Tamis (mm) | 0,08 | 0,16 | 0,315 | 0,63 | 1,25 | 2,5 | 5 |
|---|---|---|---|---|---|---|---|
| %Tc | 4 | 12 | 25 | 48 | 78 | 96 | 100 |

Calculer d10, d30, d60, Cu et Cc.

**Résolution.**
- d10 : entre (0,08 ; 4) et (0,16 ; 12) : d10 = 0,08 × (0,16 ÷ 0,08)^[(10 − 4) ÷ (12 − 4)] = 0,08 × 2^0,75 ≈ **0,135 mm**.
- d30 : entre (0,315 ; 25) et (0,63 ; 48) : d30 = 0,315 × 2^(5 ÷ 23) ≈ **0,366 mm**.
- d60 : entre (0,63 ; 48) et (1,25 ; 78) : d60 = 0,63 × (1,25 ÷ 0,63)^0,4 ≈ **0,829 mm**.
- Cu = 0,829 ÷ 0,135 ≈ **6,2**.
- Cc = 0,366² ÷ (0,135 × 0,829) ≈ **1,2**.
- Avec les seuils du cahier (**à confirmer**) : Cu > 3 ⇒ « étalée » ; Cc ≤ 1,5 ⇒ « plus de grains fins ».

**Remarque sur les données du cahier (tableau de F.2).** En interpolant de la même façon : d30 ≈ 0,22 mm et d60 ≈ 1,28 mm. En revanche **d10 est introuvable** : le plus petit tamisat mesuré (12,65 % au tamis de 0,063 mm) est déjà supérieur à 10 %. Il faudrait un tamis plus fin pour calculer Cu et Cc.

### F.6 Mélange de deux sables (cahier, exercice 3)

**Énoncé.** Sable 1 : Mf1 = 1,4. Sable 2 : Mf2 = 3,3. Module visé : Mf3 = 2,6. Masse totale du mélange : 5 500 kg. Déterminer les proportions et les masses.

**Résolution.**
- Encadrement : Mf1 = 1,4 < Mf3 = 2,6 < Mf2 = 3,3 ✓.
- %Sable 1 = (2,6 − 3,3) ÷ (1,4 − 3,3) × 100 = (−0,7) ÷ (−1,9) × 100 = **36,84 %**.
- %Sable 2 = (1,4 − 2,6) ÷ (1,4 − 3,3) × 100 = (−1,2) ÷ (−1,9) × 100 = **63,16 %**.
- Vérification : 36,84 + 63,16 = 100 %.
- m1 = 5 500 × 36,84 ÷ 100 = 2 026,2 kg ≈ **2,03 t** ; m2 = 5 500 × 63,16 ÷ 100 = 3 473,8 kg ≈ **3,47 t**.
- Vérification : 2 026,2 + 3 473,8 = 5 500 kg ✓.

---

## G. Points essentiels à retenir

**Définitions**
- **Granulat** : grains de 0 à 125 mm (naturel, artificiel ou recyclé).
- **Classe d/D** : d plus petite, D plus grande dimension ; si d < 0,5 mm alors d = 0 ; un seul nombre = D.
- **Refus** : retenu par le tamis ; **tamisat (passant)** : passe à travers ; **refus cumulé** : somme des refus du tamis et de ceux au-dessus.
- Familles : fines 0/D, D ≤ 0,08 · sables 0/D, D ≤ 6,3 · gravillons d ≥ 2 · cailloux d ≥ 20 et D ≤ 80 (graves et gravillons : à confirmer).

**Formules**

| Grandeur | Formule |
|---|---|
| Refus cumulé en % | %Rc = refus cumulé ÷ masse totale sèche × 100 |
| Tamisat cumulé | %Tc = 100 − %Rc |
| Position d'un tamis | log(φ ÷ d) ÷ log(D ÷ d) × L |
| Coefficient d'uniformité | Cu = d60 ÷ d10 |
| Coefficient de courbure | Cc = (d30)² ÷ (d10 × d60) |
| Module de finesse (sable) | Mf = Σ %RC (0,16 ; 0,315 ; 0,63 ; 1,25 ; 2,5 ; 5) ÷ 100 |
| Mélange de 2 sables | %S1 = (Mf2 − Mf3) ÷ (Mf2 − Mf1) × 100 ; %S2 = 100 − %S1 |

**Mf : les quatre zones** : 1,8–2,2 facilité de mise en œuvre · 2,2–2,8 bon sable · 2,8–3,2 résistance élevée, ségrégation · > 3,2 à modifier.

**Méthodes** : refus cumulés → %Rc → %Tc ; positions log → points (distance ; %Tc) → courbe continue ; d10, d30, d60 → Cu, Cc ; Σ %RC ÷ 100 → Mf ; encadrement → proportions → masses → vérifications.

**Erreurs à éviter** : refus non cumulés ; d non mis à 0 ; %Rc sur la courbe ; origine à 0 mm sur l'axe log ; carré mal placé dans Cc ; tamisats dans la somme du Mf ; unités kg/t mélangées.

---

## H. Exercices d'entraînement

*Je cherche d'abord seul ; les corrigés sont dans la section I.*

### Niveau 1 — Compréhension et application directe

**H.1.1** Quelle différence y a-t-il entre un refus, un refus cumulé et un tamisat ? Pourquoi pèse-t-on des refus cumulés pendant l'essai ?

**H.1.2** Donner la classe granulaire et la famille de chaque granulat (dimensions en mm) :
- a) A = {0,2 ; 1 ; 2,5 ; 5}
- b) B = {0,04 ; 0,06 ; 0,08}
- c) C = {20 ; 31,5 ; 50 ; 80}

**H.1.3** Un échantillon sec de 500 g est tamisé. Refus cumulés : tamis 4 mm : 25 g ; 2 mm : 100 g ; 1 mm : 225 g ; 0,5 mm : 350 g ; 0,25 mm : 450 g ; 0,125 mm : 485 g ; fond : 500 g. Compléter un tableau avec %Rc et %Tc.

### Niveau 2 — Exercices intermédiaires

**H.2.1** Pour le granulat de H.1.3, avec d = 0,125 mm, D = 4 mm et L = 10 cm, calculer la position de chaque tamis sur l'axe logarithmique, puis tracer la courbe à l'échelle (ordonnées : 1 cm → 10 %).

**H.2.2** Toujours avec H.1.3 : déterminer d10, d30 et d60, puis Cu et Cc. Interpréter avec les seuils du cahier (à confirmer avec le professeur).

**H.2.3** Un sable de 800 g donne les refus cumulés : 5 mm : 16 g ; 2,5 mm : 64 g ; 1,25 mm : 192 g ; 0,63 mm : 400 g ; 0,315 mm : 600 g ; 0,16 mm : 736 g ; fond : 800 g. Calculer son module de finesse et conclure.

### Niveau 3 — Exercices de synthèse

**H.3.1** Deux sables disponibles : Mf1 = 1,5 et Mf2 = 3,4. On veut un mélange de module Mf3 = 2,5, pour une masse totale de 9 500 kg. Déterminer les proportions et les masses de chaque sable, puis vérifier.

**H.3.2** Un chantier dispose d'un sable 1 (Mf1 = 1,6) et d'un sable 2 (Mf2 = 3,1). a) Dans quelle situation se trouve chaque sable par rapport à l'intervalle [1,8 ; 3,2] ? b) Calculer la composition d'un mélange de 8 t de module Mf3 = 2,5. c) Ce module est-il celui d'un bon sable ?

---

## I. Corrigés détaillés

### H.1.1
- **Refus** : grains retenus par un tamis. **Tamisat (passant)** : grains qui le traversent. **Refus cumulé** : refus du tamis + refus de tous les tamis du dessus.
- On pèse des refus cumulés pour obtenir directement, à chaque tamis, la masse de tous les grains plus gros que son ouverture ; la dernière valeur (fond) donne la masse totale, ce qui sert de contrôle.

### H.1.2
- a) d = 0,2 mm < 0,5 mm donc d = 0 ; D = 5 mm : classe **0/5** ; D ≤ 6,3 mm : **sable**.
- b) d = 0,04 < 0,5 donc d = 0 ; D = 0,08 mm : classe **0/0,08** ; D ≤ 0,08 mm : **fines**.
- c) d = 20 mm ; D = 80 mm : classe **20/80** ; d ≥ 20 mm et D ≤ 80 mm : **cailloux**.

### H.1.3

| Tamis (mm) | Refus cumulé (g) | %Rc | %Tc |
|---|---|---|---|
| 4 | 25 | 5 | 95 |
| 2 | 100 | 20 | 80 |
| 1 | 225 | 45 | 55 |
| 0,5 | 350 | 70 | 30 |
| 0,25 | 450 | 90 | 10 |
| 0,125 | 485 | 97 | 3 |
| Fond | 500 | 100 | 0 |

Détail : 25 ÷ 500 × 100 = 5 ; 100 ÷ 500 × 100 = 20 ; 225 ÷ 500 × 100 = 45 ; 350 ÷ 500 × 100 = 70 ; 450 ÷ 500 × 100 = 90 ; 485 ÷ 500 × 100 = 97.

### H.2.1
Distance = log(φ ÷ 0,125) ÷ log(4 ÷ 0,125) × 10, avec log(32) ≈ 1,5051.

| Tamis φ (mm) | 0,125 | 0,25 | 0,5 | 1 | 2 | 4 |
|---|---|---|---|---|---|---|
| log(φ ÷ 0,125) | 0 | 0,3010 | 0,6021 | 0,9031 | 1,2041 | 1,5051 |
| Distance (cm) | 0 | 2 | 4 | 6 | 8 | 10 |
| %Tc | 3 | 10 | 30 | 55 | 80 | 95 |
| Hauteur (cm), 1 cm → 10 % | 0,3 | 1 | 3 | 5,5 | 8 | 9,5 |

On place les six points (distance ; hauteur) et on trace une courbe continue. *(Chaque doublement du diamètre avance de 2 cm : 32 = 2⁵, soit 5 doublements pour 10 cm.)*

### H.2.2
- **d10** : le tamisat vaut exactement 10 % au tamis de 0,25 mm : d10 = **0,25 mm**.
- **d30** : le tamisat vaut exactement 30 % au tamis de 0,5 mm : d30 = **0,5 mm**.
- **d60** : entre (1 ; 55) et (2 ; 80) : d60 = 1 × (2 ÷ 1)^[(60 − 55) ÷ (80 − 55)] = 2^0,2 ≈ **1,15 mm**.
- **Cu** = 1,15 ÷ 0,25 ≈ **4,6**.
- **Cc** = 0,5² ÷ (0,25 × 1,15) = 0,25 ÷ 0,2875 ≈ **0,87**.
- Interprétation avec les seuils du cahier (à confirmer) : Cu > 3 ⇒ « étalée » ; Cc ≤ 1,5 ⇒ « plus de grains fins ».

### H.2.3

| Tamis (mm) | 5 | 2,5 | 1,25 | 0,63 | 0,315 | 0,16 |
|---|---|---|---|---|---|---|
| Refus cumulé (g) | 16 | 64 | 192 | 400 | 600 | 736 |
| %RC | 2 | 8 | 24 | 50 | 75 | 92 |

Σ %RC = 2 + 8 + 24 + 50 + 75 + 92 = 251 ; **Mf = 2,51**. 2,2 < 2,51 ≤ 2,8 : durabilité satisfaisante et bonne résistance (bon sable).

### H.3.1
- Encadrement : 1,5 < 2,5 < 3,4 ✓.
- %Sable 1 = (3,4 − 2,5) ÷ (3,4 − 1,5) × 100 = 0,9 ÷ 1,9 × 100 ≈ **47,37 %**.
- %Sable 2 = (2,5 − 1,5) ÷ (3,4 − 1,5) × 100 = 1,0 ÷ 1,9 × 100 ≈ **52,63 %**.
- Masses : m1 = 9 500 × 0,9 ÷ 1,9 = **4 500 kg (4,5 t)** ; m2 = 9 500 × 1,0 ÷ 1,9 = **5 000 kg (5 t)**.
- Vérifications : 47,37 + 52,63 = 100 % ; 4 500 + 5 000 = 9 500 kg ; Mf du mélange = (4 500 × 1,5 + 5 000 × 3,4) ÷ 9 500 = 23 750 ÷ 9 500 = 2,5 ✓.

### H.3.2
- a) Mf1 = 1,6 < 1,8 : **hors** de l'intervalle [1,8 ; 3,2] (sable trop fin) : à modifier. Mf2 = 3,1 : dans [1,8 ; 3,2], zone 2,8 – 3,2 : résistance élevée, risque de ségrégation.
- b) %Sable 1 = (3,1 − 2,5) ÷ (3,1 − 1,6) × 100 = 0,6 ÷ 1,5 × 100 = **40 %** ; %Sable 2 = **60 %**. Masses : **3,2 t** de sable 1 et **4,8 t** de sable 2 (3,2 + 4,8 = 8 t). Contrôle : 0,4 × 1,6 + 0,6 × 3,1 = 0,64 + 1,86 = 2,5 ✓.
- c) Mf3 = 2,5 est dans l'intervalle [2,2 ; 2,8] : c'est celui d'un **bon sable**.
