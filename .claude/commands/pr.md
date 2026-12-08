---
description: Crée (ou met à jour) la pull request du travail de cette session, sans écraser le travail des autres sessions ouvertes en parallèle
argument-hint: [fusionner — optionnel : fusionne la PR dans main après toutes les vérifications]
---

MISSION : PRÉPARER LA PULL REQUEST DE CETTE SESSION EN TOUTE SÉCURITÉ

Argument reçu : « $ARGUMENTS »

## Contexte à garder en tête

- Je travaille sur **plusieurs sessions en parallèle**. Chaque session a sa propre branche `claude/…` et travaille **dans le dossier d'une seule matière** (`anglais/`, `T.P Labo/`, `Dessin Technique/`…).
- `main` reçoit les fusions au fur et à mesure. Une session ouverte **avant** une fusion ne voit donc pas les dossiers fusionnés depuis. **C'est normal et sans danger** : une pull request ne supprime pas un fichier qu'elle n'a pas touché. Il ne faut surtout pas « recréer » ou « nettoyer » ces dossiers.
- D'autres branches `claude/…` peuvent être ouvertes en même temps et toucher aux mêmes fichiers partagés (surtout `CLAUDE.md`, son registre des devoirs et sa liste de commandes).

## Règles absolues

- **Jamais** de `git push --force`, de `rebase` d'une branche déjà poussée, ni de réécriture d'historique.
- **Jamais** toucher à la branche d'une autre session : ni fusion, ni push, ni suppression. On lit seulement.
- **Jamais** résoudre un conflit en supprimant le travail d'une autre session ou d'une autre matière.
- **Jamais** fusionner la PR d'une autre session.
- Ne fusionner **cette** PR que si l'argument contient « fusionner » (ou si je le demande en clair dans la conversation).
- En cas de doute (suppression hors du dossier de la matière, conflit dans un fichier de matière, nom de dossier douteux) : **s'arrêter et me demander**.

## Étapes

### 1. État de la session

1. `git status` : s'il reste du travail de cette session non commité, le commiter (message en français, seulement les fichiers de cette session).
2. Noter la branche courante et le dépôt (`git remote get-url origin` → `<owner>/<repo>`).

### 2. Comparer avec main

1. `git fetch origin main`.
2. Avance / retard : `git rev-list --count origin/main..HEAD` et `git rev-list --count HEAD..origin/main`.
3. Si la branche n'a aucun commit d'avance : le dire et s'arrêter (rien à proposer).

### 3. Vérifier le périmètre de la session

1. `git diff --name-status origin/main...HEAD` : liste des fichiers ajoutés (A), modifiés (M), supprimés (D) ou renommés (R) par la session.
2. Classer chaque fichier :
   - **normal** : dans le dossier de la matière de la session ; `CLAUDE.md` (ligne du registre, liste des commandes) ; `.claude/commands/` ou `outils/` seulement si le travail de la session portait dessus ;
   - **à signaler** : toute suppression ou tout renommage **hors** du dossier de la matière → s'arrêter et me demander ;
   - **à signaler** : toute modification d'un dossier d'une **autre** matière → s'arrêter et me demander.
3. **Nom du dossier de la matière** : comparer avec les dossiers qui existent sur `origin/main` (`git ls-tree -d --name-only origin/main`) et sur les autres branches ouvertes (étape 5). Si un nom proche existe déjà (majuscule, accent, point, espace : « T.P Labo » / « T.P. Labo », « technologie » / « Technologie »), me le signaler et proposer de réutiliser le nom existant (`git mv`) **avant** de créer la PR.

### 4. Rattraper main (seulement si la branche est en retard)

1. `git merge --no-edit origin/main` (une fusion, jamais un rebase).
2. Conflits :
   - **`CLAUDE.md`** (registre, liste des commandes) : garder **toutes** les lignes des deux côtés (union), l'ordre de `main` d'abord, puis les lignes de la session ; ne rien perdre ;
   - **fichier d'un dossier de matière modifié des deux côtés** : ne pas trancher seul, montrer les deux versions et me demander ;
   - fichier ajouté de part et d'autre avec le même nom : me demander.
3. Après la fusion, refaire `git diff --name-status origin/main...HEAD` : il ne doit rester **que** les fichiers de la session (étape 3). Sinon, s'arrêter et expliquer.

### 5. Regarder les autres sessions (lecture seule)

1. `git fetch origin` puis lister les branches pas encore fusionnées : `git branch -r --no-merged origin/main` (hors branche courante).
2. Lister les PR ouvertes : `gh api "repos/<owner>/<repo>/pulls?state=open&per_page=100"`.
3. Pour chaque autre branche : fichiers touchés (`git diff --name-only origin/main...origin/<branche>`), dossiers de matière concernés, nombre de commits de retard sur `main`.
4. Repérer les **chevauchements** avec cette session (même fichier, surtout `CLAUDE.md`) et les **noms de dossiers en double**. Ne rien modifier : seulement les noter pour le rapport et la PR.

### 6. Pousser

`git push -u origin <branche>`. En cas d'erreur réseau, réessayer jusqu'à 4 fois (2 s, 4 s, 8 s, 16 s). Si le push est refusé parce que la branche distante a des commits absents en local : `git fetch origin <branche> && git merge --no-edit FETCH_HEAD`, puis repousser (jamais de force).

### 7. Créer ou mettre à jour la PR

1. Chercher une PR ouverte pour cette branche : `gh api "repos/<owner>/<repo>/pulls?state=open&head=<owner>:<branche>"`.
   - S'il y en a une : mettre à jour son texte (`gh api -X PATCH repos/<owner>/<repo>/pulls/<n> -f body=…`) au lieu d'en créer une deuxième.
   - Sinon : `gh api repos/<owner>/<repo>/pulls -f title=… -f head=<branche> -f base=main -f body=…`.
2. S'il existe un modèle de PR dans le dépôt, reprendre ses titres.
3. **Titre** (en français) : « <Matière> : <ce qui a été fait> ».
4. **Texte** (en français) :
   - **Résumé** : matière, ce qui a été produit ;
   - **Fichiers** : liste groupée par dossier ;
   - **Périmètre** : « ne touche que le dossier `<matière>/` » (+ `CLAUDE.md` le cas échéant) ;
   - **Autres sessions en cours** : branches et PR ouvertes, fichiers en commun, risques de conflit, ordre de fusion conseillé ;
   - **Points d'attention** : noms de dossiers douteux, hypothèses, décisions à valider ;
   - terminer par les lignes d'attribution demandées pour les PR.

### 8. Fusionner (seulement si demandé)

Si l'argument contient « fusionner » :

1. Relire la PR : `gh api repos/<owner>/<repo>/pulls/<n>` et vérifier `mergeable == true` (si `null`, attendre quelques secondes et relire, deux fois au plus).
2. Fusionner avec un commit de fusion, comme les PR précédentes : `gh api -X PUT repos/<owner>/<repo>/pulls/<n>/merge -f merge_method=merge`.
3. Ne pas supprimer la branche.
4. Rappeler que chaque autre session ouverte devra lancer `/pr` de son côté : elle rattrapera `main` à l'étape 4.

Sinon, ne pas fusionner et me dire que je peux la fusionner sur GitHub ou relancer `/pr fusionner`.

### 9. Rapport (en français, court)

- lien de la PR, créée ou mise à jour ;
- nombre de commits ; retard sur `main` rattrapé ou non ;
- fichiers de la session, par dossier ;
- alertes : périmètre, noms de dossiers, conflits ;
- autres sessions ouvertes, avec ce qu'elles touchent et les éventuels chevauchements ;
- fusionnée ou non.
