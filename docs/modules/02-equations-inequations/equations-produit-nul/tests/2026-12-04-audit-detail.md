# Audit — détail (pour corriger) — Équation produit nul (`equations-produit-nul`) — 2026-12-04

Résumé pour Clément : `2026-12-04-audit.md`.

**Verdict : orange** — rien de faux en maths, le cours marche et les 3 élèves le finissent sans une erreur, mais 5 points sont à corriger : notation S mal comprise, règle 1 qui énonce le mauvais sens, carte B de l'écran 6 coupée, messages d'erreur qui ne disent pas quoi faire, formule coupée à l'écran 1. Ce sont presque les points de l'audit du 3 décembre : le cours n'a pas été modifié depuis.

Graine : 20261205. Méthode du skill (la conversation principale pilote chaque élève écran par écran ; pas de parcours automatiques). Élèves : fort, moyen, faible (agents généraux Sonnet avec le corps de `.claude/agents/eleve-ia.md` : `eleve-ia` est refusé dans cet environnement). Prof, designer, game designer : agents généraux, Sonnet. Les trois élèves ont reçu les écrans « suite » enchaînés dans le même message (méthode du skill) : leur ressenti sur ces écrans est celui de l'écran suivant avec question.

## 0. Depuis le dernier test (`2026-12-03-audit-detail.md`)
- Corrigé : rien. Le dernier commit du cours (`432eaa1`) date du 3 décembre, avant l'audit précédent.
- Encore là : S (ancien P2), carte B coupée (P3), règle 1 / réciproque (P4), « 8 sur 10 » (P6), « contraires » (P8), retours des écrans 1 et 3 qui dépassent de 195 et 185 px (P10, mesuré de nouveau : captures de 859 et 849 px de haut pour un écran de 664), messages de fin « Une valeur n'est pas la bonne » (P1 ; le texte est toujours dans `exercises/solutions.ts`).
- Non retesté : P1 (aucun élève ne s'est trompé aux exercices de fin), P5 (écran 11 réussi par les 3), P7 (message de la ligne fausse : aucune ligne fausse), P9 (les captures montrent S = { ; } avec cases et pavé numérique : le format est montré par l'appli, la consigne « séparées par ; » ne vient que du rendu texte).
- Nouveau : les 11 messages de `messages.md` ont été relus par le faible et le moyen (section 3) ; la capture avec réponse fausse montre « Pas tout à fait, et c'est normal. » à l'écran 1 (le rendu texte donne « Pas tout à fait. » seul) et un lien « Demander à Clément » sous le message de l'écran 16.

## 1. Résumé
- Fort : 13 questions sur 13 justes du premier coup (écrans 1, 4, 6, 8, 11, 13, 16, 17, 21, 22, 23, 24, 25 ; exercices de fin 5 sur 5). Jamais décroché ; relève la règle 1 (un seul sens) et les accolades de S (artefact du rendu texte).
- Moyen : tout juste du premier coup ; lit en diagonale les écrans 18 à 20 (« 8 sur 10 » confus, « série de validation » vague) ; retient S comme « les solutions ».
- Faible : tout juste du premier coup, y compris l'écran 1 « un peu au hasard ». Il décroche sur la phrase de S (« ensemble », « accolades ») et dit « deux chiffres à retenir, ça me stresse » (écrans 18 à 20). **Limite de l'audit** : n'ayant fait aucune erreur, il n'a pas éprouvé les messages d'erreur du jeu ; ses verdicts viennent des 11 cas rejoués (section 3).
- Dosage : 25 écrans (moyenne 29,2), 613 mots (810), 10 questions (12,8), 5 notions nouvelles (4,6) → bien, plutôt léger : 12 écrans sur 25 sont de la lecture, avec 3 lectures d'affilée aux écrans 18 à 20.
- Grille `norme-qualite.md` : le fichier n'existe pas dans le dépôt.

## 2. Problèmes, du plus grave au moins grave

### P1 — La notation S n'est pas comprise
- Écran : 14 — « On note **S** l'ensemble des solutions : toutes les solutions, rangées ensemble entre accolades. » (scène : S = {−5 ; 2}) ; 15 ; réponses de fin « S = { ; } »
- Type : phrases et mots | incohérence
- Vu par : fort, moyen, faible ; prof
- Élèves concernés : 3 sur 3. Le faible : « phrase longue, je décroche un peu, et « ensemble » et « accolades » me font peur ». Le moyen : « « ensemble » est un mot nouveau que j'oublierai ». Le fort : le point-virgule et l'ordre −5 ; 2 (alors que l'écran 12 écrit « x = 2 ou x = −5 ») ne sont pas expliqués.
- Pourquoi : deux mots inconnus dans une phrase de 15 mots ; l'ordre croissant est une convention jamais dite. **Les accolades sont bien à l'écran** (capture `ecran-14.png`) : le prof et les élèves qui ont écrit « je ne vois aucune accolade » lisaient le rendu texte, qui les perd (connu). Ne pas corriger cela.
- Réécriture proposée : « S, c'est la liste de toutes les solutions. On la range de la plus petite à la plus grande, entre accolades : S = {−5 ; 2}. »

### P2 — La règle 1 énonce le sens facile ; le cours utilise l'autre
- Écran : 3, 5, 7 — « Si un facteur vaut 0, le produit vaut toujours 0. » ; « Règle 1 — Un produit est nul si l'un de ses facteurs est nul. » (scène : A = 0 ou B = 0) ; « L'un des deux vaut 0. »
- Type : maths | trou
- Vu par : prof (points 1 et 2) ; fort (« elle ne dit que le sens facteur nul donc produit nul, pas l'inverse dont j'aurai besoin »)
- Pourquoi : « est nul si » dit : un facteur nul ⇒ produit nul. Tout le cours raisonne dans l'autre sens : produit nul ⇒ un facteur nul (écran 4, 6, 7, 8…). Le seul endroit où ce sens est dit : le retour de l'écran 6 (« un produit qui vaut 0 a un facteur nul »). À l'écran 7, « l'un des deux vaut 0 » laisse croire à un facteur précis ; la vraie phrase est « l'un ou l'autre ».
- Réécriture proposée : règle 1 : « Si un produit vaut 0, alors l'un de ses facteurs vaut 0. » ; écran 7 : « Pour que le produit soit 0, il faut que x + 6 vaille 0, ou que x − 2 vaille 0. » ; écran 3 inchangé (sens facile, déjà vu dans *Relatifs › Multiplier plusieurs relatifs*).

### P3 — La carte B de l'écran 6 est coupée sur téléphone
- Écran : 6 (capture `ecran-06.png`) — « Équation A / Équation B »
- Type : forme
- Vu par : moi, sur la capture (le designer ne l'a pas vu) ; les 3 élèves ne voient aucune carte dans le rendu texte et devinent par « Regarde le nombre à droite du signe = »
- Pourquoi : la carte B sort de l'écran à droite : on ne voit pas son « = 12 », or c'est lui que la question demande de lire.
- Réécriture proposée : cartes A et B l'une sous l'autre.

### P4 — Messages d'erreur qui ne disent pas quoi faire
- Écran : 1 — « Pas tout à fait. (4 + 4)(4 − 1) = 8 × 3 = 24, pas 0. Le cours explique comment trouver les bons nombres. » ; 16 — « Ce sont les contraires : x + 3 = 0 donne x = −3, pas 3. » ; 16 — « x + 3 = 0 donne x = −3 : le signe change. » ; 6 — « Cela ne marche que si le produit vaut 0. »
- Type : message d'erreur | phrases et mots
- Vu par : faible, moyen
- Pourquoi : écran 1, « Le cours explique… » ne dit pas quoi essayer ensuite (faible : « je ne sais pas lequel essayer ensuite ») ; « les contraires » : « contraires de quoi ? » (moyen), « le mot me trouble » (faible) ; « le signe change » peut faire croire qu'il change toujours (faible, moyen : x − 7 = 0 donne +7) et ne parle pas de l'autre valeur fausse ; « Cela » est vague et ne dit pas lequel de A ou de B convenait.
- Réécriture proposée : écran 1 : « … pas 0. Essaie un nombre qui annule une des deux parenthèses. » ; écran 16 : « Pour x + 3 = 0, on retire 3 : x = −3. Pour x − 7 = 0, on ajoute 7 : x = 7. » ; écran 6 : « Si le produit ne vaut pas 0, on ne peut rien dire d'un facteur : 3 × 4 = 12 et aucun n'est nul. »

### P5 — Écran 1 : la formule de la question est coupée
- Écran : 1 (capture `ecran-01.png`) — « À ton avis, quel nombre rend (x + 4)(x − 1) égal à 0 ? »
- Type : forme
- Vu par : designer (vérifié sur la capture : « (x + 4)(x − » puis « 1) égal à 0 ? »)
- Pourquoi : la coupure tombe au milieu de « x − 1 » ; la formule est déjà dans la scène grise juste au-dessus.
- Réécriture proposée : « À ton avis, quel nombre rend ce produit égal à 0 ? »

### P6 — « 8 bonnes réponses sur 10 » annoncé, « sur 8 » au résultat
- Écran : 19 — « Pour valider le cours : **4 exercices justes sur 5**, et **8 bonnes réponses sur 10** en tout. » ; résultat (capture `40-resultat`) : « 8 bonnes réponses sur 8, dont 5 exercices de fin justes sur 5 »
- Type : incohérence | phrases et mots
- Vu par : fort (« ne dit pas si les questions de la leçon comptent »), moyen (« je n'ai pas compris comment ça se compte »), faible (« deux chiffres, ça me stresse »)
- Pourquoi : les deux totaux (10 puis 8) ne se recoupent pas ; texte fixe dans l'appli pour tous les cours. Les écrans 18, 19, 20 sont trois lectures d'affilée sans geste.
- Réécriture proposée : un seul écran : « 5 exercices sans aide, comme en contrôle. Il en faut 4 justes pour valider. Sinon, tu en refais 5, sans refaire la leçon. »

## Détails mineurs
- Retours des écrans 1 et 3 : 195 et 185 px à faire défiler ; l'écran 17 (exemple guidé) fait 797 px ; le bouton « Continuer » est sous le pli (captures `02-partie-0-retour`, `09-partie-2-retour`, `24-partie-7`). Même constat qu'au 3 décembre.
- Écran 3 déjà su : « si un facteur vaut 0, le produit vaut 0 » est un acquis de *Relatifs › Multiplier plusieurs relatifs* ; le fort le « savait déjà ». Écrans 2 et 3 peuvent n'en faire qu'un.
- Écrans 8, 9, 10 : la même idée (x + 6 = 0 donne −6) trois fois de suite (question, explication, règle) ; le fort note que la règle 2 dit « chaque facteur » alors que seul x + 6 est traité.
- Écran 11 (3x − 12 = 0) : sans titre, sans lien annoncé avec les produits nuls (fort) ; réussi par les 3.
- Écran 13 / règle 3 : « Chaque facteur donne une solution » est vrai pour les cas du cours, faux en général ((x − 2)(x − 2) = 0 n'a qu'une solution) ; le moteur gère déjà le message « une-seule » dans les exercices de fin. À préciser seulement si le cours doit un jour traiter ce cas.
- « Pas tout à fait » ouvre 8 des 11 messages de `messages.md` ; « Juste ! » seul à l'écran 21 à 25 (le game designer le trouve sec).
- Acquis « ne marche que si le produit vaut 0, pas 6 » : enseigné seulement par un message d'erreur de l'écran 6 (prof).
- Écran 14 : accolades et point-virgule : voir P1.

## 3. Messages d'erreur
Aucun élève ne s'est trompé pendant le déroulé ; les 11 cas de `messages.md` ont été rejoués (réponse fausse + message copié du fichier) devant le faible et le moyen.

| Écran / question | Réponse fausse | Message (début) | Faible | Moyen | Verdict |
|---|---|---|---|---|---|
| 1, choix | 4 | « (4 + 4)(4 − 1) = 8 × 3 = 24, pas 0… » | oui | oui | comprend pourquoi, pas quoi faire ensuite |
| 1, choix | −1 | « (−1 + 4)(−1 − 1) = 3 × (−2)… » | un peu (les signes font peur) | oui | pas aidé pour la suite |
| 4, trou | 6 | « 6 × 6 = 36, pas 0 » | oui | oui | débloqué (« me dit exactement quoi faire ») |
| 6, choix | 2 | « Un produit de 12 ne dit rien d'un facteur seul… » | un peu (« facteur seul » abstrait) | un peu | exemple 3 × 4 aide, phrase non |
| 6, choix | 3 | « Cela ne marche que si le produit vaut 0. » | un peu | un peu (« Cela » vague) | pas aidé : ne dit pas lequel est bon |
| 8, trou | 6 | « 6 + 6 = 12, pas 0… c'est −6 » | oui | oui | débloqué |
| 11, choix | 12 | « Il reste 3x = 12 : il faut encore diviser par 3. » | oui | oui | débloqué |
| 11, choix | −4 | « Le − 12 disparaît en ajoutant 12… » | oui (« le plus clair ») | oui | débloqué |
| 13, trou | une | « Chaque facteur donne une solution… Il y en a deux. » | oui | oui | débloqué |
| 16, choix | 3 et −7 | « Ce sont les contraires… » | un peu | un peu | pas aidé : « contraires » flou |
| 16, choix | 3 et 7 | « …x = −3 : le signe change. » | oui (risque : « le signe change toujours ») | un peu (n'aide pas pour le 7) | à compléter |

Messages des exercices de fin, présents dans le code mais absents de `messages.md` (donc non testés par les élèves) : « Il reste une case vide » ; « Je ne peux pas lire cette valeur » ; « Il y a deux solutions différentes » ; « Regarde le signe. Pour x + 2 = 0, x vaut −2 » ; « Une valeur n'est pas la bonne. Résous chaque facteur égal à 0 » (toujours sans dire laquelle, voir 3 décembre P1) ; pour la saisie d'une valeur : « Cette valeur n'est pas une solution. Pour (…) un facteur doit valoir 0 : … donne x = … ».

## 4. Prérequis
- Manquants dans `prerequis.md` : aucun. Aucun blocage faute d'un savoir absent : les trois ont fait 3x − 12 = 0, 2x + 18 = 0 et les divisions de négatifs.
- Absents des acquis précédents : aucun (le prof a vérifié « passer sous zéro » dans *Relatifs › Soustraire*, la division dans *Équations › Diviser des deux côtés*).
- Redondance : l'écran 3 enseigne un acquis déjà donné par *Relatifs › Multiplier plusieurs relatifs* (ligne « Si un des facteurs est 0, le produit est 0 » : présente dans les connaissances du faible et dans les oublis du fort et du moyen).

## 5. Avis du prof, du designer et du game designer
Vérifié avant d'être écrit ; ce qui est faux ou invérifiable est retiré ici.
- Prof : retenu : règle 1 (un seul sens), « l'un des deux vaut 0 », ordre de S et point-virgule non dits, écran 11 sans rappel, « chaque facteur donne une solution » trop général, « produit nul » défini par le seul titre, acquis de l'écran 6 enseigné par un message d'erreur. **Retiré : « S s'affiche sans accolades »** : les accolades sont à l'écran (capture), seul le rendu texte les perd. Avis : « clair, bien rythmé, très proche de ses acquis ».
- Designer : retenu et vérifié : formule coupée de l'écran 1 ; retours des écrans 1 et 3 plus hauts que l'écran (859 et 849 px pour 664) ; jaune seulement en leçon, vert et rouge seulement après une réponse. **Retiré** : « l'écran 30 est une transition vide » (c'est un exercice de fin avec pavé numérique) ; « texte gris pâle aux écrans 7, 14, 21 » et « points + Relire le début différents » (non vérifiés). Il n'a pas vu la carte B coupée (P3).
- Game designer : retenu et vérifié : 12 écrans sur 25 en lecture seule, trois lectures aux écrans 18 à 20 ; même idée trois fois aux écrans 8 à 10 ; « Cela / Le cours explique… » ne disent pas quoi faire. **Retiré** : « le format séparé par ; n'est pas montré » (l'appli montre S = { ; } avec cases et pavé : artefact du rendu texte) ; « aucun message d'erreur aux écrans 17 à 25 » (ils existent dans le code, absents de `messages.md`, voir section 3) ; « Sinon, ce n'est pas grave prépare l'échec » (le faible : « me rassure »).

## 6. Annexe
### Déroulé écran par écran
| Écran | Fort | Moyen | Faible |
|---|---|---|---|
| 1 (hors note) | 3, juste ; teste chaque choix | 3, juste ; « facile » | 3, juste ; « au hasard, un peu perdu » |
| 2-3 (suite) | savait déjà ; « titre pas justifié par l'écran » | « risque d'oublier le mot facteurs » | « pas encore le lien avec le 0 » |
| 4 | 1, juste | 1, juste (vite) | 1, juste |
| 5 | juste ; « règle 1 : un seul sens » | juste | juste |
| 6 (hors note) | 1, juste ; cartes A et B invisibles | 1, juste ; idem | 1, juste ; idem (devine par « nombre à droite du = ») |
| 7 (suite) | « l'un des deux : un peu fort » | compris | « on prend les deux ? » |
| 8 | 1, juste | 1, juste | 1, juste (hésite sur le signe) |
| 9-10 (suite) | « règle 2 dit chaque facteur, un seul traité » | compris | compris |
| 11 | 2, juste ; « pas de titre » | 2, juste | 2, juste |
| 12-13 | 1, juste | 1, juste | 1, juste ; « « solutions » pas expliqué, je suppose » |
| 14-15 (suite) | accolades invisibles (rendu texte), ordre, ; non expliqués | « « ensemble » : mot nouveau » | « phrase longue, je décroche, ça fait peur » |
| 16 | 1, juste | 1, juste | 1, juste |
| 17 (guidé) | 5 ; −4, juste | idem | idem |
| 18-20 (suite) | « 8 sur 10 : les questions de la leçon comptent ? » | « confus ; série de validation vague » | « deux chiffres, stress ; « pas grave » rassure » |
| 21 | juste | juste | juste |
| 22 | juste (2 lignes) | juste (2 lignes) | juste (3 lignes) |
| 23 | juste | juste | juste |
| 24 | juste (4 lignes) | juste (4 lignes) | juste (5 lignes ; « 0 − 18 me fait un peu peur ») |
| 25 | juste | juste | juste |

« Qu'as-tu appris ? » : fort : un produit nul a un facteur nul, on résout chaque facteur, S ; moyen : idem avec S ; faible : idem, « ça donne deux réponses ». Tous trois citent la règle 2 et les calculs chiffrés des retours comme ce qui aide, S et « 8 sur 10 » comme ce qui gêne.

### Acquis oubliés (tirage)
- Fort : voir `oublies-fort.md` (signes contraires, soustraire c'est ajouter l'opposé, compter les signes, « si un facteur est 0, le produit est 0 », passer sous zéro…).
- Moyen et faible : listes plus longues (`oublies-moyen.md`, `oublies-faible.md`) ; aucune n'a gêné dans ce cours.

## 7. Coût réel
Mesuré avec `npx tsx scripts/jetons.ts --etapes "Audit cours 6@2026-12-04T07:18:40Z"`, avant l'écriture des rapports.

| Étape | Poste | Tours | Lus | Cache | Écrits | Total |
|---|---|---|---|---|---|---|
| Audit cours 6 | commandes (tests, parcours) | 32 | 86 k | 5,6 M | 12 k | 5,7 M |
| Audit cours 6 | pilotage des sous-agents | 17 | 25 k | 2,9 M | 29 k | 3,0 M |
| Audit cours 6 | réflexion et réponses | 17 | 36 k | 2,9 M | 770 | 2,9 M |
| Audit cours 6 | lecture (Read, Grep) | 5 | 16 k | 1,2 M | 9028 | 1,2 M |
| Audit cours 6 | élève moyen (general-purpose, sonnet) | 16 | 25 k | 1,0 M | 4770 | 1,1 M |
| Audit cours 6 | élève faible | 16 | 24 k | 1,0 M | 4756 | 1,1 M |
| Audit cours 6 | élève fort | 15 | 25 k | 998 k | 4440 | 1,0 M |
| Audit cours 6 | designer | 3 | 48 k | 171 k | 2317 | 222 k |
| Audit cours 6 | prof | 3 | 29 k | 182 k | 2667 | 213 k |
| Audit cours 6 | game designer | 2 | 21 k | 107 k | 1452 | 130 k |
| **Audit cours 6** | **total** | 126 | 336 k | 16,1 M | 71 k | **16,5 M** |

Conversation principale : 71 tours, 12,8 M (77 %). Trois élèves : 3,2 M (19 %). Prof, designer, game designer : 0,6 M.
