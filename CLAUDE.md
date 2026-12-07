# School-Space — conventions de travail

Dépôt de travail scolaire : un dossier par matière (`anglais/`, `mécanique appliquée/`…). Commandes disponibles : `/analyse` (analyse d'une copie), `/coach` (séance de coaching), `/fiche` (fiche de cours personnalisée), `/flashcard` (flashcards Anki+ en quatre fichiers Excel), `/evaluation` (nouvelle évaluation inédite : le **sujet est toujours remis en PDF**), `/pr` (pull request de la session, en tenant compte des autres sessions ouvertes en parallèle ; `/pr fusionner` la fusionne aussi).

## Fichiers d'une matière

Dans le dossier de la matière :

| Fichier | Rôle |
|---|---|
| `analyse_evaluation_<date>.md` | analyse de la copie (`/analyse`) |
| `bilan_coaching_<date>.md` | bilan de la séance de coaching (`/coach`) |
| `fiche_<matière>_<sujet>_<date>.md` | fiche de cours en Markdown (source du PDF) |
| `devoir_<N>_fiche.pdf` | **fiche imprimable** (voir ci-dessous) |
| `evaluation_<matière>_devoir_<N>_sujet.md` et `devoir_<N>_evaluation_sujet.pdf` | sujet de la nouvelle évaluation (`/evaluation`) ; le PDF est toujours livré à l'utilisateur, sans corrigé |
| `devoir_<N>_evaluation_correction.md` | correction et analyse comparative, écrite seulement après la remise de la copie |
| `flashcards_devoir_<N>/` | quatre fichiers `.xlsx` pour Anki+ (`/flashcard`) : `01_cartes_basiques`, `02_cartes_recto_verso`, `03_cartes_textes_a_trous`, `04_cartes_saisie` |

Le numéro `N` est propre à chaque matière : celui donné par l'utilisateur, sinon le suivant dans le dossier de la matière.

## Sessions en parallèle

Plusieurs sessions travaillent en même temps, chacune sur sa branche `claude/…` et dans le dossier d'**une seule matière**. Une session ouverte avant une fusion ne voit pas les dossiers fusionnés depuis : c'est normal, ne pas les recréer. Pour proposer le travail d'une session : `/pr` (jamais de force-push, jamais toucher aux branches des autres sessions, conflits de `CLAUDE.md` résolus en gardant toutes les lignes).

## Fiches PDF : même structure pour toutes les matières

Toutes les fiches doivent se ressembler. Génération :

```
node outils/fiche_pdf.js <fiche.md> <matière>/devoir_<N>_fiche.pdf "<Matière>" "Devoir n°<N>"
```

(prérequis : `pandoc` et Playwright avec Chromium.)

Mise en page, définie dans `outils/fiche.css` et `outils/fiche_pdf.js`, à **ne pas modifier sans demande de l'utilisateur** :

- A4 portrait, marges 16 mm (haut), 19 mm (bas), 18 mm (côtés).
- **Noir et blanc strict** : texte noir sur fond blanc, aucune couleur, aucun fond grisé, aucune image décorative. Design simple, rien d'extravagant.
- Police Liberation Sans 10 pt (repli DejaVu Sans), interligne 1,37.
- Titres en gras ; `h1` et `h2` soulignés d'un filet noir.
- Tableaux à filets fins noirs, sans fond, en-tête en gras ; les petits tableaux (12 lignes ou moins) ne sont pas coupés entre deux pages.
- Citations avec un filet vertical noir.
- Pied de page : « `<Matière>` — Devoir n°`<N>` — Fiche de consolidation » à gauche, « Page x / y » à droite.
- Les sections « Exercices d'entraînement » et « Corrigés » commencent sur une **nouvelle page**.
- Structure du contenu : A. Introduction et objectifs, B. Rappels fondamentaux, C. Cours détaillé par notion, D. Méthodes, E. Mes erreurs et leurs corrections, F. Exemples corrigés, G. Points essentiels, H. Exercices, I. Corrigés.

## Registre des devoirs

| N° | Matière | Évaluation | Fichiers |
|---|---|---|---|
| 1 | Anglais | Test du 17 novembre 2026 (06/20) | `anglais/analyse_evaluation_2026-11-17.md`, `anglais/bilan_coaching_2026-11-30.md`, `anglais/fiche_anglais_temps-pronoms-consigne_2026-11-30.md`, `anglais/devoir_1_fiche.pdf`, `anglais/flashcards_devoir_1/` (4 fichiers .xlsx, 52 cartes) |

À chaque nouveau devoir, ajouter une ligne à ce tableau.
