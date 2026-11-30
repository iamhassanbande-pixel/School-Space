# Analyse du cours — L'essai d'analyse granulométrique

- **Matière / dossier** : T.P Labo
- **Source** : cahier manuscrit, 19 pages (`analyse_granu.pdf`), leçon notée le samedi 10 janvier 2026 ; dates en marge : 17/01/26, une date de février illisible (07/02 ?), 14/02/26
- **Date de l'analyse** : 2026-11-30
- **Statut** : étape 1 du workflow `/analyse_cours` (analyse + cartographie). Durée de révision et programme : à définir (voir fin du document).

---

## 1. Cartographie du cours

| § | Titre dans le cahier | Contenu | Pages |
|---|---|---|---|
| 1 | Généralités | Rôle de l'essai en BTP ; granularité ; refus / passant (tamisat) ; classe granulaire d/D ; règle d < 0,5 mm ⇒ d = 0 ; 5 familles (fines, sables, gravillons, graves, cailloux) ; définition d'un granulat | 1-4 |
| 2 | But de l'essai | 3 buts : dimensions des grains, proportions des grains de même taille, module de finesse | 4 |
| 3 | Principe de l'essai | Fractionner un granulat par une série de tamis normalisés en classes granulaires | 4 |
| 4 | Matériels utilisés | Balance numérique, tamiseuse, série de tamis, couvercle, récipient de fond, main écope, récipient | 4 |
| 5 | Mode opératoire | Choix des tamis → colonne par ordre décroissant d'ouverture → verser le matériau sec → durée → tamiser → peser les refus **cumulés** → tableau → %Rc → %Tc → courbe | 5-6 |
| 6 | Expression des résultats | %Rc = (refus cumulé / masse totale sèche) × 100 ; %Tc = 100 − %Rc ; exemple chiffré (tableau à 5 tamis + fond, 830 g) | 7 |
| 7 | Tracé de la courbe | Repère semi-logarithmique (ordonnées arithmétiques, abscisses logarithmiques) ; formule de position d'un tamis ; papier millimétré ; courbe continue | 8-9 |
| 8 | Interprétation de la courbe | Dimensions d et D, proportion de fines, continuité / discontinuité | 9-10 |
| 9 | Coefficients d'uniformité et de courbure | 9.1 Cu = d60/d10 (seuil 3) ; 9.2 Cc = (d30)²/(d10 × d60) (seuil 1,5) ; méthodes analytique et graphique (annoncées) | 10-12 |
| Ex. 1 | Tableau granulaire (début §6) | Compléter un tableau de refus / tamisats | 7 |
| Ex. 2 | Nature du granulat + tracé | Classe 0/2 ⇒ sable ; tableau des distances ; courbe à l'échelle (1 cm = 10 % ; d→D = 10 cm) | 12-13 |
| 10 | Module de finesse | Définition, formule Mf = (1/100) × Σ %RC, intervalle du bon sable [2,2 ; 2,8] | 13-14 |
| 10.1 | Interprétation du Mf | 4 zones : 1,8-2,2 / 2,2-2,8 / 2,8-3,2 / > 3,2 | 14-15 |
| 10.2 | Modification du Mf | Mélange de deux sables pour viser un Mf3 : %Sable1 et %Sable2 | 15-16 |
| Ex. 3 | Mélange de sables (piscine) | Mf1 = 1,4 ; Mf2 = 3,3 ; cible 2,6 ; 5 500 kg ⇒ 36,84 % / 63,16 % ⇒ 2,03 t / 3,47 t | 16-18 |

### Fil conducteur

```
Granulat ──► classe d/D ──► nature (fines / sable / gravillon / grave / caillou)
   │
   └─► Essai de tamisage ──► refus cumulés ──► %Rc ──► %Tc (tamisats)
                                                          │
                       ┌──────────────────────────────────┤
                       ▼                                  ▼
              Courbe semi-log                    Module de finesse (Mf)
              │  d, D, fines, continuité         │  interprétation (4 zones)
              └─► d10, d30, d60                  └─► correction par mélange
                    ├─► Cu = d60/d10                  de 2 sables (Mf3 cible)
                    └─► Cc = d30² / (d10·d60)
```

---

## 2. Notions fondamentales extraites

### 2.1 Définitions
- **Granulat** : ensemble de grains de dimensions comprises entre 0 et 125 mm, d'origine naturelle, artificielle ou de recyclage ; sert aux bétons, aux assises de voies ferrées et aux remblais.
- **Granularité** : distribution dimensionnelle des grains d'un échantillon.
- **Refus** : grains retenus par un tamis. **Passant / tamisat** : grains qui traversent le tamis.
- **Classe granulaire d/D** : d = plus petite dimension, D = plus grande dimension de la famille de grains.
  - Si d < 0,5 mm ⇒ la classe s'écrit 0/D.
  - Si la classe est donnée par un seul nombre, c'est D (ex. « classe 20 » ⇒ D = 20 mm).
- **Cinq familles** (telles que notées) : Fines 0/D, D ≤ 0,08 mm · Sables 0/D, D ≤ 6,3 mm · Gravillons d ≥ 2 mm, D ≤ 31,5 mm (lecture douteuse) · Graves d/D, d ≥ 6,3 mm et D ≤ 80 mm · Cailloux d ≥ 20 mm et D ≤ 80 mm.

### 2.2 Formules et méthodes
| Objet | Formule / règle |
|---|---|
| Refus cumulé en % | %Rc = (refus cumulé du tamis ÷ masse totale sèche) × 100 |
| Tamisat cumulé en % | %Tc = 100 − %Rc |
| Position d'un tamis sur l'axe log | Distance = [log(φ/d) ÷ log(D/d)] × longueur de l'axe |
| Coefficient d'uniformité | Cu = d60 / d10 |
| Coefficient de courbure | Cc = (d30)² / (d10 × d60) |
| Module de finesse | Mf = (1/100) × Σ %RC des tamis 0,16 ; 0,315 ; 0,63 ; 1,25 ; 2,5 ; 5 (sable) |
| Mélange de deux sables | %S1 = (Mf2 − Mf3)/(Mf2 − Mf1) × 100 ; %S2 = (Mf3 − Mf1)/(Mf2 − Mf1) × 100 ; %S1 + %S2 = 100 % |

### 2.3 Règles d'interprétation (seuils)
- **Mf** : 1,8-2,2 sable fin (facilité de mise en œuvre, au détriment de la résistance) · 2,2-2,8 durabilité satisfaisante et bonne résistance · 2,8-3,2 résistance élevée, risques de ségrégation · > 3,2 sable à modifier avant emploi.
- **Cu** (comparé à 3) et **Cc** (comparé à 1,5) : voir points de vigilance.

---

## 3. Compétences visées

1. Déterminer la classe d/D et la nature d'un granulat à partir d'une liste de dimensions.
2. Décrire et justifier le mode opératoire de l'essai (matériel, ordre des tamis, refus cumulés).
3. Compléter un tableau granulaire (%Rc, %Tc) et vérifier sa cohérence.
4. Placer les tamis sur un axe logarithmique par le calcul et tracer la courbe à l'échelle.
5. Lire d10, d30, d60 et calculer Cu et Cc ; interpréter la courbe.
6. Calculer un module de finesse et conclure sur la qualité d'un sable.
7. Corriger un sable (mélange de deux sables pour atteindre un Mf cible) et calculer les masses.

## 4. Prérequis

- Pourcentages et règle de trois ; moyenne pondérée (base du mélange de sables).
- Logarithme décimal (calculatrice) ; rapport de logarithmes.
- Échelles graphiques, repère semi-logarithmique, lecture / interpolation graphique.
- Inéquations et intervalles ; notation d/D.
- Unités : mm, g, kg, t.

---

## 5. Où mettre l'effort

| Type | Notions |
|---|---|
| **Compréhension** (à travailler en profondeur) | Refus cumulé vs tamisat cumulé ; pourquoi l'échelle est logarithmique et ce que fait la formule de distance ; lecture de la courbe (étalement, continuité) ; sens de Cu et de Cc ; logique du mélange de sables (Mf3 = moyenne pondérée de Mf1 et Mf2) |
| **Mémorisation** | Seuils des familles (0,08 ; 6,3 ; 2 ; 20 ; 80 mm) ; règle d < 0,5 mm ⇒ 0 ; formules %Rc, %Tc, Cu, Cc, Mf ; liste des tamis du Mf ; intervalles du Mf ; matériel ; étapes du mode opératoire |
| **Priorité haute** | Tracé semi-log, Mf et son interprétation, mélange de sables (c'est ce que le cours traite en exercice) |
| **Secondaire** | Liste du matériel, lien avec les voies ferrées / remblais |

## 6. Difficultés pédagogiques probables

1. **Refus, refus cumulé, tamisat** : trois quantités proches ; l'essai pèse des refus *cumulés*.
2. **Échelle logarithmique** : la formule de position (origine en d, pas en 0) est peu intuitive.
3. **Règle d < 0,5 mm ⇒ 0** : source d'erreur sur la classe et la nature.
4. **Cu / Cc** : à quoi correspondent d10, d30, d60 sur la courbe ; sens des seuils.
5. **Mélange de sables** : orientation des signes (Mf1 < Mf3 < Mf2 ou l'inverse) ; les deux écritures donnent le même résultat.
6. **Mf** : quels tamis entrent dans la somme (sable vs granulat général).

---

## 7. Points de vigilance : passages ambigus, illisibles ou à vérifier

Ces points sont signalés sans être corrigés d'autorité. Ils sont à confronter au cours du professeur ou à la norme.

1. **Plage des dimensions (p. 1 vs p. 4)** : p. 1 « 0,08 mm à 125 mm », p. 4 « 0 mm à 125 mm ». Les deux notes se contredisent.
2. **Famille « gravillons »** : la valeur de D (31,5 mm ?) est lue avec doute.
3. **Famille « graves »** : notée d/D avec d ≥ 6,3 mm. D'après mes connaissances, une grave est plutôt notée 0/D avec D > 6,3 mm. À vérifier.
4. **Durée de tamisage (p. 5)** : « au moins 07 minutes (ou …) » ; la suite de la phrase est illisible.
5. **Cu (p. 11)** : seuil 3 ; le symbole (≤ ou ≥) est mal lisible. L'association « Cu petit ⇒ continue ou serrée / Cu grand ⇒ discontinue ou étalée » est à vérifier. D'après mes connaissances, « serrée » (uniforme) s'oppose à « étalée », et la continuité se lit plutôt sur la forme de la courbe (palier) et sur Cc. Le seuil usuel que je connais est plutôt 2 pour Cu.
6. **Cc (p. 12)** : seuil 1,5 et association « fins / grossiers » à vérifier, même remarque.
7. **Méthodes analytique et graphique (p. 12)** : annoncées pour Cu et Cc mais **non détaillées**. Aucun exemple chiffré de calcul de d10, d30, d60, ni de Cu, Cc ou Mf à partir d'un tableau. **Lacune du cahier.**
8. **Formule du Mf (p. 14)** : la liste des tamis est partiellement illisible. La version « sable » s'arrête à 5 mm.
9. **Exercice 3 (p. 15-16)** : lieu (« Saponé » ?) et formulation (« sachant que les premiers stocks… ») peu lisibles. Dans la zone 2,8-3,2, « au détriment de l'ouvrabilité » est lu avec doute (la copie semble écrire « durabilité »).
10. **Ordre des modules (p. 15 vs p. 17)** : la théorie écrit Mf2 < Mf3 < Mf1, l'exercice Mf1 < Mf3 < Mf2. Les formules sont algébriquement équivalentes (rapports de différences), le résultat de l'exercice est cohérent.
11. **Tableau de l'exemple 1** : la 5e valeur de refus cumulé est lue 725 g ; cohérente avec 87,35 % de 830 g. Les autres valeurs ont été recalculées : 19,28 / 51,20 / 77,11 / 83,13 / 87,35 %, toutes exactes.
12. **Distances de l'exemple 2** : recalculées (10 ; 7,99 ; 1,98 ; 0,69 ; 0) ; elles sont exactes.
13. **Numérotation** : Exemple 1, Exemple 2, puis Exercice 3. Il n'y a pas d'exercices 1 et 2 dans le cahier.

---

## 8. Objectifs de maîtrise

À l'issue de la révision, je dois savoir, **sans le cours** :
- **O1** Donner la classe d/D et la nature d'un granulat (règle d < 0,5 mm incluse).
- **O2** Expliquer l'essai (but, principe, matériel, étapes) et la différence refus / refus cumulé / tamisat.
- **O3** Remplir un tableau %Rc / %Tc et vérifier sa cohérence (dernière ligne : 100 % / 0 %).
- **O4** Calculer la position des tamis sur l'axe log et tracer la courbe à l'échelle donnée.
- **O5** Lire d10, d30, d60 sur la courbe, calculer Cu et Cc, et interpréter (après vérification des seuils).
- **O6** Calculer Mf d'un sable et conclure avec les 4 zones.
- **O7** Calculer la composition et les masses d'un mélange de deux sables pour viser Mf3.

---

## 9. Suite du workflow

- [x] Durée de révision choisie : aucune séance interactive (temps non disponible)
- [x] Option retenue : **C** (production directe des supports)
- [x] Supports produits : `fiche_tp-labo_analyse-granulometrique_2026-11-30.md` + `fiche_analyse-granulometrique.pdf` ; `flashcards_analyse-granulometrique/` (4 fichiers .xlsx, 88 cartes)
