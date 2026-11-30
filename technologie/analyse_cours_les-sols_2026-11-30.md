# Analyse du cours — Mécanique des sols : constitution, identification et classification

- **Matière / dossier** : technologie
- **Source** : cahier manuscrit, 19 pages (`techno_les_sols.pdf`), Thème I « Mécanique des sols », Chap. 1 et Chap. 2 ; pas de date lisible dans le cahier
- **Date de l'analyse** : 2026-11-30
- **Statut** : étape 1 du workflow `/analyse_cours` (analyse + cartographie). Durée de révision et programme : à définir (voir fin du document).
- **Lecture** : toutes les pages ont été lues. Certaines photos sont prises en biais ou coupées sur le bord droit ; les passages concernés sont signalés au § 7.

---

## 1. Cartographie du cours

| § | Titre dans le cahier | Contenu | Pages |
|---|---|---|---|
| **Chap. 1** | **Constitution des sols** | | 1-6 |
| I | Généralités | Sols en BTP (matériau ou support d'ouvrage) ; définition d'un sol ; rôle de la géotechnique | 1 |
| II | Éléments constitutifs d'un sol | 3 phases : solide, liquide, gazeuse ; schéma ; sol = mélange | 1-5 |
| II.1 | Phase gazeuse | Air (sol sec) ; air + vapeur d'eau (sol humide) | 3 |
| II.2 | Phase liquide | Eau de constitution, eau liée (absorbée), eau interstitielle (libre / capillaire) ; températures d'évaporation | 4 |
| II.3 | Phase solide | Altération physique (> 2 µm) vs altération chimique (< 2 µm) | 5 |
| III | Caractères principaux des sols | Cohésion ; 2 familles : sols grenus (sables, graviers) et sols fins (limons, argiles) | 5-6 |
| **Chap. 2** | **Identification et classification des sols** | | 7-19 |
| I.1 | Classification par la taille | Échelle : cailloux · graviers · gros sable · sable fin · limon · argile (20 mm ; 2 mm ; 0,2 mm ; 20 µm ; 2 µm) | 7 |
| I.2 | Classification par le comportement | a) sols pulvérulents ; b) sols fins : 4 états selon la teneur en eau ; kaolinite, montmorillonite, illite | 8-9 |
| II.1 | Poids volumique | Schéma 3 phases (V, Vs, Vv, Vw, Va ; W, Ws, Ww) ; γ, γd, γs | 10-11 |
| II.2 | Densités | dh, ds (densité sèche), Gs ; γw = 9,81 kN/m³ ; γ = ρ·g | 11-12 |
| II.3 | Porosité et indice des vides | n, compacité C, e | 12 |
| II.4 | Teneur en eau et degré de saturation | w, Sr | 13 |
| (II) | Tableaux de formules | [1] à [15] (n, e, w, Sr) puis [16] à [26] (γ, γd, γ') | 13-14 |
| III.1 | Essais — sols grenus | a) analyse granulométrique (Cu, Cc) ; b) équivalent de sable ES ; c) indice de densité ID | 15-17 |
| III.2 | Essais — sols fins | a) sédimentométrie ; b) limites d'Atterberg (ws, wp, wL ; Ip, Ic, IL) ; c) valeur au bleu VBS | 17-19 |

### Fil conducteur

```
SOL = 3 phases (solide + eau + air)
   │
   ├─► CONSTITUTION (Chap. 1)
   │     ├─ phase solide : minéraux non argileux (> 2 µm) / argileux / organiques
   │     ├─ phase liquide : constitution / liée / libre / capillaire
   │     └─ 2 familles : GRENUS (> 20 µm) ── FINS (limons, argiles)
   │
   └─► IDENTIFIER et CLASSER (Chap. 2)
         ├─ par la taille ─────────────► échelle des diamètres
         ├─ par le comportement ───────► pulvérulent (inerte à l'eau)
         │                               fin (consistance = f(w) : 4 états)
         ├─ PARAMÈTRES D'ÉTAT (diagramme 3 phases)
         │     γ, γd, γs, γ' · dh, ds, Gs · n, e, C · w, Sr
         └─ ESSAIS
               ├─ grenus : tamisage (Cu, Cc) · ES · ID
               └─ fins   : sédimentométrie · Atterberg (Ip, Ic, IL) · VBS
```

---

## 2. Notions fondamentales extraites

### 2.1 Définitions (Chap. 1)
- **Sol** : agrégat minéral pouvant être désagrégé en éléments plus ou moins grands sans effort considérable. La croûte terrestre = roche + sol.
- **Géotechnique / mécanique des sols** : étude des propriétés mécaniques, physiques et hydrauliques des sols en vue de leur application à la construction.
- **Les 3 phases** : solide (grains), liquide (eau), gazeuse (air ± vapeur d'eau).
- **Phase solide** : minéraux **non argileux** (Ø > 2 µm, même comportement que la roche mère), minéraux **argileux** (kaolinite, illite, montmorillonite), **sols organiques**.
- **Eau** : de constitution (dans la composition chimique des grains) · liée / absorbée (film autour du grain, immobile, évacuée seulement > 300 °C) · interstitielle = libre (circule entre les grains) ou capillaire (remonte par capillarité), évaporée complètement au-delà de 100 °C.
- **Sols grenus** : Ø > 20 µm, en général pulvérulents. Sables : au moins 50 % des grains entre 0,02 et 2 mm. Graviers : au moins 50 % entre 2 et 20 mm.
- **Sols fins** : limons (majorité des grains entre 2 et 20 µm, surtout du quartz) ; argiles (0,2 à 2 µm).
- **Sol pulvérulent** : même structure cristalline que la roche mère, comportement inerte en présence d'eau (effets capillaires négligeables).
- **Sol fin** : comportement fonction de la nature minéralogique, de la teneur en eau et de la structure ; consistance très variable avec w.
- **4 états d'un sol fin** quand w augmente : solide sans retrait → solide avec retrait → plastique → liquide.
- **Argiles courantes** : kaolinite (assez stable au contact de l'eau) · montmorillonite (volume × 3 à 4 au contact de l'eau) · illite (comportement intermédiaire).

### 2.2 Paramètres d'état et formules (Chap. 2, II)

Notations du schéma : V (volume total), Vs (grains), Vv (vides), Vw (eau), Va (air) ; W, Ws, Ww, Wa ≈ 0.

| Grandeur | Définition | Formule (cahier) | Unité |
|---|---|---|---|
| Poids volumique apparent | poids de l'unité de volume du sol | γ = W / V | kN/m³ |
| Poids volumique sec | | γd = Ws / V | kN/m³ |
| Poids volumique des grains | | γs = Ws / Vs | kN/m³ |
| Poids volumique de l'eau | par convention | γw = 9,81 kN/m³ (= ρw·g = 1000 × 9,81 = 9810 N/m³) | kN/m³ |
| Densité apparente | | dh = γ/γw = ρ/ρw | sans unité |
| Densité sèche | | ds = γd/γw = ρd/ρw | sans unité |
| Densité des grains (gravité spécifique) | | Gs = γs/γw = ρs/ρw | sans unité |
| Porosité | vides / volume total | n = Vv/V = 1 − Vs/V, n ∈ [0 ; 1] | sans unité |
| Compacité | | C = 1 − n | sans unité |
| Indice des vides | vides / volume des grains | e = Vv/Vs = V/Vs − 1 | sans unité |
| Teneur en eau | poids d'eau / poids des grains | w = Ww/Ws × 100 = mw/ms × 100, w ∈ [0 ; wsat] | % |
| Degré de saturation | volume d'eau / volume des vides | Sr = Vw/Vv | sans unité (0 à 1) |
| Poids volumique déjaugé | | γ' = γsat − γw | kN/m³ |

**Tableau récapitulatif du cahier (formules reliant les paramètres).**

| Pour obtenir | Formules |
|---|---|
| n | [1] Vv/V · [2] e/(1+e) · [3] 1 − γd/γs · [4] (γs − γsat)/(γs − γw) |
| e | [5] Vv/Vs · [6] n/(1−n) · [7] γs/γd − 1 · [8] (γs − γsat)/(γsat − γw) |
| w | [9] Ww/Ws · [10] e·Sr·γw/γs · [11] γ/γd − 1 · [12] Sr·γw·(1/γd − 1/γs) |
| Sr | [13] Vw/Vv · [14] (γs/γw)·(w/e) · [15] w/wsat (à γd constant) |
| γ | [16] (1+w)·γd · [17] γd + n·Sr·γw · [18] (1−n)·γs + n·Sr·γw · [19] (1+w)/(1+e)·γs · [20] (γs + e·Sr·γw)/(1+e) |
| γd | [21] γs/(1+e) · [22] (1−n)·γs |
| γ' | [23] γsat − γw · [24] (γs − γw)/(1+e) · [25] (γs − γw)·(1−n) · [26] (γs − γw)/γs · γd |

Les numéros [16], [19], [21] et [24] sont coupés sur la photo (p. 14) ; je les ai déduits de l'ordre des cases.
J'ai vérifié par le calcul les formules [2], [3], [4], [6], [7], [8], [10], [11], [12], [14], [15], [16], [17], [18], [20], [21], [22], [24], [25] et [26] à partir des définitions : elles sont cohérentes.

### 2.3 Essais d'identification et seuils (Chap. 2, III)

| Essai | Sol | Grandeur | Règle / seuil du cahier |
|---|---|---|---|
| Analyse granulométrique par tamisage (voie humide ou sèche) | grenu, Ø > 80 µm | courbe semi-log ; Cu = D60/D10 (coefficient de Hazen) ; Cc = (D30)²/(D10 × D60) | Cu > 2 : granulométrie étalée ; Cu < 2 : serrée ou uniforme. Pas d'interprétation de Cc |
| Équivalent de sable | grenu (sable) | ES = h1/h × 100 | ES 0 : argile pure ; 20 : sol plastique ; 40 : sol non plastique ; 100 : sable pur et propre |
| Densité relative / indice de densité | grenu | ID = (emax − e)/(emax − emin) | 0 : très lâche ; < 0,5 : lâche ; 0,5 : moyennement dense ; > 0,5 : compact ; 1 : très compact |
| Sédimentométrie | fin, Ø < 80 µm | répartition des grains | (pas de détail) |
| Limites d'Atterberg (fraction passant au tamis 0,4 mm ; coupelle de Casagrande) | fin | ws (retrait), wp (plasticité), wL (liquidité) | ws < wp < wL |
| Indice de plasticité | fin | Ip = wL − wp | < 1 % pulvérulent · 1-7 % sable argileux · 7-17 % argile sableuse · > 17 % argile |
| Indice de consistance | fin | Ic = (wL − w)/Ip | ≤ 0 liquide · 0-1 plastique · = 1 solide et plastique · > 1 solide ou semi-solide |
| Indice de liquidité | fin | IL = (w − wp)/Ip | < 0 très dure · 0-1 dure à élastique · > 1 fluide |
| Valeur au bleu de méthylène VBS | fin | masse de bleu (g) absorbée pour 100 g de sol | 0,1 : sol insensible à l'eau · 0,2 : seuil de sensibilité à l'eau · 1,5 : seuil entre sols limoneux et sablo-… (coupé) · 2,5 / 6 / 8 : non légendés |

**Lien algébrique à retenir** : Ic + IL = (wL − w + w − wp)/Ip = 1. Les deux tableaux du cahier disent donc la même chose (Ic > 1 ⇔ IL < 0 ; Ic < 0 ⇔ IL > 1).

---

## 3. Compétences visées

1. Décrire le sol comme système à trois phases et nommer les différentes formes d'eau.
2. Situer un grain sur l'échelle de taille et classer un sol (grenu ou fin ; sable, gravier, limon, argile).
3. Expliquer le comportement d'un sol pulvérulent et celui d'un sol fin ; décrire les 4 états en fonction de w.
4. Lire un diagramme à trois phases et en tirer volumes et poids.
5. Calculer (avec les unités) γ, γd, γs, Gs, n, e, w, Sr, γ' et passer de l'un à l'autre avec les relations [1] à [26].
6. Lire une courbe granulométrique : D10, D30, D60, Cu, Cc.
7. Interpréter ES, ID, Ip, Ic, IL, VBS.

## 4. Prérequis

- Pourcentages, rapports, règle de trois.
- Manipulation algébrique de formules (isoler, substituer, poser « Vs = 1 » ou « V = 1 »).
- Masse, poids, masse volumique : ρ en kg/m³ ou t/m³, γ = ρ·g, conversions N ↔ kN, kg ↔ t.
- Unités de longueur : mm, µm (1 mm = 1000 µm).
- Échelle semi-logarithmique et lecture de courbe (déjà vue en T.P Labo, analyse granulométrique).
- Notion de capillarité (qualitative).

---

## 5. Où mettre l'effort

| Type | Notions |
|---|---|
| **Compréhension** (à travailler en profondeur) | Le diagramme à trois phases ; pourquoi chaque paramètre a **son propre dénominateur** (n sur V, e sur Vs, w sur Ws, Sr sur Vv) ; différence entre w (peut dépasser 100 %) et Sr (0 à 1) ; ce que veulent dire sol sec / humide / saturé ; pourquoi la consistance d'un sol fin dépend de w ; liens ws < wp < wL et Ic + IL = 1 ; sens de Cu |
| **Mémorisation** | Échelle des tailles (20 mm ; 2 mm ; 0,2 mm ; 20 µm ; 2 µm) ; les 3 phases et les types d'eau ; γw = 9,81 kN/m³ ; définitions de γ, γd, γs, n, e, w, Sr ; seuils de Ip, Ic, IL, ES, ID ; kaolinite / illite / montmorillonite |
| **Priorité haute** | Paramètres d'état (c'est la partie la plus chiffrée), Atterberg (Ip, Ic, IL), Cu, lecture des tableaux d'interprétation |
| **Secondaire** | Détail des types d'eau ; texte de la partie « Généralités » ; VBS (partie incomplète dans le cahier) |

**Point méthodologique** : les 26 formules ne sont pas 26 choses à apprendre. Elles découlent toutes du diagramme à trois phases. Si l'on sait poser Vs = 1 (alors Vv = e, Vw = Sr·e, Ws = Gs·γw, Ww = w·Ws), on retrouve chaque formule par un calcul de deux lignes. Retenir un petit noyau (définitions de n, e, w, Sr, γ, γd, γs et quelques relations clés) suffit.

## 6. Difficultés pédagogiques probables

1. **Surcharge de notations** : γ, γd, γs, γw, γsat, γ', ρ ; n, e, C ; w, Sr ; Ip, Ic, IL, ID, ES ; ws, wp, wL. Beaucoup de symboles proches.
2. **Quatre dénominateurs différents** pour n, e, w, Sr : source d'erreur la plus fréquente.
3. **w vs Sr** : w rapporte à la masse des grains et peut dépasser 100 %, Sr rapporte au volume des vides et reste entre 0 et 1.
4. **Poids déjaugé γ'** : la notion (poids d'un sol immergé, poussée d'Archimède) n'est pas expliquée dans le cahier.
5. **Deux tableaux d'état de consistance** (Ic et IL) à lire en sens inverse.
6. **« Sol fin » n'est pas synonyme d'« argile »** : les limons sont des sols fins non argileux (quartz).
7. **Seuils multiples** (20 µm, 80 µm, 2 µm, 0,4 mm) qui s'appliquent à des choses différentes.
8. **Conversions d'unités** : kg/m³ → kN/m³ (× 9,81 / 1000), t/m³, g/cm³.

---

## 7. Points de vigilance : passages ambigus, illisibles ou à vérifier

Ces points sont signalés sans être corrigés d'autorité. Ils sont à confronter au cours du professeur ou à la norme.

1. **Frontière sols grenus / sols fins (p. 5 vs p. 15 et 17)** : le cahier définit les sols grenus par Ø > 20 µm (p. 5), mais le tamisage est donné pour Ø > 80 µm et la sédimentométrie pour Ø < 80 µm (p. 15, 17). Les deux seuils (20 µm et 80 µm) coexistent. Je ne sais pas lequel le professeur retient pour la classification ; à vérifier.
2. **Tension avec le cours de T.P Labo** : ce cours donne Cu > 2 (étalée) / Cu < 2 (serrée). Le cahier de T.P Labo notait un seuil de 3, lu avec doute. Ce cours-ci confirme plutôt la valeur 2. À trancher avec le professeur.
3. **Texte illisible sur les sols organiques (p. 2)** : « (…, et tout ce qui tombe ?) » ; je n'ai pas pu relire ce passage avec certitude.
4. **γw (p. 12)** : la ligne « γw = 9,81 kN/m³ ≈ … kN/m³ » est coupée par le bord de la photo ; la valeur arrondie n'est pas lisible. Je ne sais donc pas si le professeur autorise γw ≈ 10 kN/m³ dans les exercices.
5. **Définition de γs (p. 11)** : « poids sec par unité de volume sec de ce sol ». Le mot « sec » est ambigu. Avec la formule γs = Ws/Vs, il s'agit du volume des grains, pas du volume total.
6. **Notations de la densité sèche (p. 11)** : le cahier écrit « densité sèche d'un sol (ds) » avec ds = γd/γw, tandis que Gs désigne la densité des grains. Ne pas confondre ds et Gs.
7. **Indice des vides e ∈ [0 ; 1,5] (p. 12)** : cet intervalle est écrit tel quel dans le cahier. Comme e = n/(1−n) avec n ∈ [0 ; 1], e n'est pas borné par 1,5 en théorie ; des argiles très molles dépassent 1,5. À confirmer avec le professeur (valeurs courantes ou propriété générale ?).
8. **Eau capillaire (p. 4)** : « partie de l'eau libre qui remonte entre les grains par capillarité ». Dans d'autres cours, eau libre et eau capillaire sont présentées comme deux catégories distinctes. Je retiens la formulation du cahier mais je la signale.
9. **Interprétation de Cc (p. 15)** : le cahier donne la formule mais aucune interprétation (seuils, « bien gradué »). **Lacune.**
10. **Équivalent de sable (p. 16)** : le schéma porte h, h1 et h2, mais la photo ne permet pas de dire ce que représente chaque hauteur ; la formule du cahier est ES = h1/h × 100. Le tableau donne des valeurs ponctuelles (0, 20, 40, 100), sans intervalles, et la valeur « 40 » est lue avec doute. Le principe de l'essai (quelle hauteur est le sable propre) n'est pas expliqué.
11. **Indice de densité (p. 16-17)** : la formule est écrite « Ip » dans l'encadré mais « ID » dans le tableau ; il s'agit manifestement de ID (à ne pas confondre avec l'indice de plasticité Ip). Les définitions de e, emax, emin sont annoncées (accolade) mais non rédigées. Dans le tableau, les lignes « 0,5 > » et « 1 » portent toutes deux « très compact » ; la ligne « 0,5 > » est lue avec doute.
12. **Ic = 1 (p. 18)** : « solide et plastique ». C'est une valeur limite, pas un état ; formulation à reprendre avec le professeur.
13. **Table Ip (p. 18)** : bornes lues « <1 % ; 1-7 % ; 7-17 % ; > 17 % ». Les chiffres 7 et 17 sont lisibles mais écrits avec une légère ambiguïté (« 7 » ressemble à « 2 »). Je retiens 7 et 17, cohérents avec l'usage courant que je connais.
14. **IL (p. 19)** : « dure à élastique » ; je ne suis pas certain du mot (« plastique » attendu).
15. **VBS (p. 19)** : tableau **incomplet** : les lignes 2,5 / 6 / 8 n'ont pas de légende lisible, et la ligne 1,5 est coupée (« seuil entre sol limoneux et sols sablo-… »). D'après mes connaissances (classification GTR, à vérifier), les seuils 2,5 / 6 / 8 correspondent à des passages limoneux peu plastiques → plasticité moyenne → argileux → très argileux ; je ne l'affirme pas.
16. **Essais non détaillés** : le cahier ne décrit ni le déroulement de l'essai d'équivalent de sable, ni la sédimentométrie, ni la détermination de wp et de ws ; seule la coupelle de Casagrande (wL) est citée. Aucun **exemple chiffré** dans tout le cahier (pas de calcul de paramètres d'état, de Cu, de Ip). **Lacune importante pour s'entraîner.**
17. **Titre « classification »** : le chapitre s'appelle « Identification et classification », mais aucune classification normalisée (type LCPC / GTR / USCS) n'est présentée ; seulement la classification par la taille et par le comportement.
18. **Définition de sol (p. 1)** : « sans nécessiter un effort considérable » : formulation à reprendre telle quelle si le professeur la demande.

---

## 8. Objectifs de maîtrise

À l'issue de la révision, je dois savoir, **sans le cours** :
- **O1** Décrire les 3 phases et les formes d'eau, et situer minéraux argileux / non argileux / organiques.
- **O2** Classer un sol par sa taille (échelle des diamètres) et distinguer sols grenus et sols fins.
- **O3** Expliquer le comportement des sols pulvérulents et des sols fins (4 états en fonction de w) et citer les 3 argiles.
- **O4** Dessiner le diagramme à trois phases et définir γ, γd, γs, γw, dh, ds, Gs, n, e, C, w, Sr, γ' avec leurs unités.
- **O5** Retrouver ou utiliser les relations entre ces paramètres (n ↔ e, γd ↔ γ et w, Sr = Gs·w/e…) en s'appuyant sur le diagramme.
- **O6** Interpréter une courbe granulométrique : D10, D30, D60, Cu, Cc.
- **O7** Interpréter ES et ID pour un sol grenu.
- **O8** Calculer Ip, Ic, IL à partir de w, wp, wL et conclure sur l'état et le type du sol.
- **O9** Définir VBS et en donner la lecture générale (insensible / sensible).

---

## 9. Suite du workflow

- [x] Durée de révision choisie : **3 h** sur le cours (2 h + pause de 20 min + 1 h), puis une séance séparée de 2 h à partir du devoir corrigé (total 5 h)
- [x] Option retenue : **A resserrée** (paramètres d'état et Atterberg en profondeur) + **B** pour le reste ; approche guidée, l'élève fait les calculs, correction donnée après sa tentative
- [x] Programme validé le 2026-11-30 :
  - Bloc 1 (2 h) : diagnostic 10 min · Chap. 1 20 min · comportement des sols 15 min · paramètres d'état 75 min (4 exercices)
  - Bloc 2 (1 h) : granulométrie 10 min · ES et ID 10 min · Atterberg 25 min · VBS 5 min · synthèse 10 min
- [ ] Séance du bloc 1 : en cours
- [ ] Séance du bloc 2 : à faire
- [ ] Supports (fiche PDF + flashcards Anki+) : à produire après la séance du devoir corrigé (devoir n°1, sauf indication contraire), pour intégrer les erreurs réelles
- [ ] Points à vérifier avec le professeur : § 7
