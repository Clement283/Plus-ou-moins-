# Audit — détail (pour corriger) — Équation produit nul (`equations-produit-nul`) — 2026-12-03

Résumé pour Clément : `2026-12-03-audit.md`.

**Verdict : orange** — rien de faux en maths, le cours marche et les 3 élèves le réussissent, mais 4 points sont à corriger avant de le montrer : le message des exercices de fin ne dit pas quelle valeur est fausse, la notation S (« ensemble », « accolades », ordre) n'est pas comprise, la carte B de l'écran 6 est coupée sur téléphone, et la réciproque (« A = 0 ou B = 0 ») n'est jamais justifiée.

Graine : 20261203. Parcours : 4 profils. Élèves : fort, moyen, faible (agent général Sonnet avec le corps d'`eleve-ia` : l'agent `eleve-ia` refuse de démarrer, « zero tools »). Prof, designer, game designer : agents généraux, Sonnet.

## 0. Depuis le dernier test (`2026-12-03-relecture.md`)
- Corrigé : bonne réponse plus toujours en 1re place (places 2, 3, 3, 3) ; « deux parenthèses collées veulent dire fois » (écran 1) ; S expliqué (écran 14) ; un écran par idée ; signes « − » ; l'écran 22 dit maintenant que 2x + 6 est un facteur du produit.
- Encore là : « S » et « ensemble » restent flous (le mot est expliqué mais pas compris) ; le message de fin « Une valeur n'est pas la bonne » ne dit toujours pas laquelle.
- Nouveau : la phrase ajoutée « 0 − 2 passe sous zéro » (écran 9) inquiète l'élève faible ; voir P1 à P10.

## 1. Résumé
- Parcours : ne se trompe jamais → validé ; une fois sur deux → pas encore validé ; toujours → pas encore validé (tous attendus). Prof : aucun débordement en largeur ; à faire défiler : écran 1 (retour) 195 px, écran 3 (retour) 185 px, écran 8 133 px ; aucun écran de plus de 90 mots ; bonne réponse en place 2, 3, 3, 3.
- Fort : 13/13 juste, jamais décroché ; signale la réciproque non justifiée et le format de S.
- Moyen : 13/13 juste, jamais décroché ; écrit « 4 ; −2 » à l'écran 25 (accepté, ordre non croissant) ; « ensemble », « accolades » et « facteur » restent à moitié compris.
- Faible : 13/14 (écran 24 : perd le signe, x = 16 ÷ 2), débloqué au 2e essai ; devine « nul », a peur de « passe sous zéro », ne connaît pas « membre », « ensemble », « accolades ».
- Dosage : 25 écrans (moyenne 29,2), 612 mots (809), 10 questions (12,8), 5 notions (4,6) → bien, un peu plus léger que la moyenne ; les écrans 18 à 20 (3 lectures de transition) pèsent.
- Grille : `docs/modules/norme-qualite.md` n'existe pas encore.

## 2. Problèmes, du plus grave au moins grave

### P1 — Le message de fin ne dit pas quelle valeur est fausse
- Écran : 21, 23, 25 (et 8 dans le parcours) — « Pas tout à fait. Une valeur n'est pas la bonne. Résous chaque facteur égal à 0 : une équation par facteur. »
- Type : message d'erreur
- Vu par : élèves faible (un peu) et moyen (non) ; game designer ; parcours (vu jusqu'à 10 fois à l'identique par l'élève qui se trompe toujours)
- Pourquoi : l'élève ne sait pas laquelle des deux solutions refaire ; « Résous chaque facteur égal à 0 », il le sait déjà. Message répété à l'identique, ressenti comme un mur.
- Réécriture proposée : nommer le facteur en cause, par exemple « −4 est juste, mais l'autre valeur ne rend pas x + 7 nul. Résous x + 7 = 0. » (moteur : comparer chaque valeur donnée aux solutions de chaque facteur).

### P2 — La notation S n'est pas comprise
- Écran : 14 — « On note **S** l'ensemble des solutions : toutes les solutions, rangées ensemble entre accolades. » ; 15 ; exercices de fin
- Type : phrases et mots | incohérence
- Vu par : 3 élèves ; prof
- Pourquoi : « ensemble » et « accolades » inconnus (faible, moyen) ; l'ordre −4 avant 1 n'est pas expliqué (fort, faible) ; les exercices de fin demandent « les solutions séparées par ; » sans S ni accolades, et acceptent n'importe quel ordre : on enseigne une notation qu'on ne fait jamais écrire.
- Réécriture proposée : « On range les solutions entre accolades { }, de la plus petite à la plus grande : S = {−4 ; 1}. S veut dire : toutes les solutions. » ; et dire dans la consigne de fin « écris les solutions, de la plus petite à la plus grande, séparées par ; ».

### P3 — La carte B de l'écran 6 est coupée sur téléphone
- Écran : 6 (capture `08-partie-2`) — comparaison A / B
- Type : forme
- Vu par : designer ; élève faible (a répondu au hasard, mais le rendu texte de l'outil n'affichait pas non plus A et B : voir 6. Annexe)
- Pourquoi : « (x − 3) = 0 » est invisible à droite, rien n'indique qu'on peut faire glisser ; la question porte justement sur ce qu'on ne voit pas. L'écran 8 défile aussi de 133 px.
- Réécriture proposée : équations A et B l'une sous l'autre (pas côte à côte), ou plus courtes.

### P4 — La réciproque et le « ou » ne sont jamais justifiés
- Écran : 3 — « Si un facteur vaut 0, le produit vaut toujours 0. » puis 4-5 — « A × B = 0 / A = 0 ou B = 0 », « Règle 1 — Un produit est nul si l'un de ses facteurs est nul. »
- Type : maths | trou
- Vu par : prof ; élève fort
- Pourquoi : l'écran 3 montre le sens direct (un facteur nul ⇒ produit nul), l'écran 4 raisonne dans l'autre sens (produit nul ⇒ un facteur nul) sans le dire. C'est ce second sens qui sert à résoudre. Le « ou » n'est pas expliqué (fort), et la promesse de l'écran 1 « et s'il y en a d'autres » n'est pas reprise.
- Réécriture proposée : écran 4, après la question : « Et dans l'autre sens : si un produit vaut 0, un des facteurs vaut forcément 0 (sinon, deux nombres non nuls donnent un produit non nul). » Règle 1 : « Un produit est nul **si et seulement si** l'un de ses facteurs est nul » ou, plus simple, « Si A × B = 0, alors A = 0 ou B = 0 (l'un, l'autre, ou les deux). »

### P5 — Écran 11 : 2x − 8 = 0 arrive sans rappel
- Écran : 11 — « [Affiché : 2x − 8 = 0] Combien vaut x ? »
- Type : trou | dosage
- Vu par : prof ; game designer ; élève faible (a essayé des nombres)
- Pourquoi : jusque-là, seulement x + 2 = 0 (une étape) ; ici deux étapes (ajouter 8, diviser par 2) sans rappel de la méthode du cours 3. Pas de titre d'écran.
- Réécriture proposée : une phrase avant la question : « Comme au cours 3 : on enlève d'abord le − 8, puis on divise par 2. »

### P6 — « 8 bonnes réponses sur 10 en tout » incompris (texte commun à tous les cours)
- Écran : 19 — « Pour valider le cours : **4 exercices justes sur 5**, et **8 bonnes réponses sur 10** en tout. » ; 18-20
- Type : phrases et mots | intuitif et agréable
- Vu par : 3 élèves ; prof ; game designer
- Pourquoi : d'où viennent les 10 ? Trois écrans de lecture d'affilée avant les exercices ; « série de validation » fait peur (faible). **Ce texte est fixe, dans l'appli, pour tous les cours** : la correction vaut pour tous.
- Réécriture proposée : un seul écran : « 5 exercices sans aide, comme en contrôle. Il en faut 4 justes pour valider. Sinon, pas grave : tu en referas 5, sans refaire la leçon. » (à garder seulement si la règle des « 8 sur 10 » peut se dire simplement, ou disparaître de l'écran : à décider.)

### P7 — Message de la ligne fausse : ne dit pas laquelle, « membre »
- Écran : 22 et 24 — « Tu as fini, mais avec une erreur en route. Cette ligne n'a plus les mêmes solutions. Reprends la ligne d'avant : ce que tu fais à un membre, fais-le à l'autre. »
- Type : message d'erreur
- Vu par : élèves faible et moyen (un peu) ; élève faible en jeu (écran 24, débloqué au 2e essai)
- Pourquoi : « membre » inconnu ou oublié ; « les mêmes solutions » obscur ; l'élève ne sait pas quelle ligne. Message commun aux cours de résolution ligne à ligne (cours 2, 3, 6).
- Réécriture proposée : « La ligne x = 16 ÷ 2 est fausse : à gauche de =, tu avais 2x = −16. Divise les deux côtés par 2. » (désigner la ligne, « côté » plutôt que « membre »).

### P8 — Mots : « nul », « passe sous zéro », « les contraires », « facteur »
- Écran : 5 (« nul ») ; 9 — « À droite, 0 − 2 passe sous zéro : on obtient −2. » ; message partie-6 « Ce sont les contraires » ; « facteur » utilisé pour une parenthèse entière
- Type : phrases et mots
- Vu par : élève faible (nul deviné, « passe sous zéro » fait peur, « contraires » inconnu) ; moyen (« opposé » dans son cours) ; prof (facteur étendu aux parenthèses sans le dire)
- Réécriture proposée : « nul (égal à 0) » à la 1re apparition ; « 0 − 2 = −2 » ; « Ce sont les opposés » ; écran 2 : « Chaque parenthèse est un facteur. »

### P9 — Formats de réponse des écrans 22 et 24 jamais montrés
- Écran : 22 — « Réponds : tes lignes de résolution (une par ligne) »
- Type : intuitif et agréable
- Vu par : prof ; game designer ; élèves fort et faible (« comment écrire diviser par 2 »)
- Réécriture proposée : l'exemple guidé (écran 17) montre une résolution ligne par ligne avant les exercices de fin.

### P10 — Détails de forme
- Capture `30-exercice-de-fin` : équation hors de la scène grise, plus petite, touche « / » inutile au clavier.
- Capture `07-partie-1-etape-4` : texte gris pâle, surlignage collé ; formules plus petites en 07 et 22.
- Pastille « Cours 6 · Leçon » saumon (couleur proche de l'erreur).
- Capture `18-partie-5-etape-1` : petite question sans la mention « ne compte pas ».
- Captures 03 et 04 identiques (écrans 2 et 3 : à fusionner, aussi demandé par le game designer).
- Retours des écrans 1 et 3 : 195 et 185 px à faire défiler.
- Écran 40 (résultat) : texte gris, étoile jaune.
- Type : forme. Vu par : designer, game designer, parcours.

## 3. Messages d'erreur
| Écran / question | Réponse fausse | Message (début) | Faible | Moyen | Verdict |
|---|---|---|---|---|---|
| 1 (découverte) | 2 | « (2 + 2)(2 − 3) = 4 × (−1) = −4, pas 0. Le cours explique… » | un peu | un peu | pas aidé (ne dit pas quoi essayer) |
| 1 (découverte) | 5 | « (5 + 2)(5 − 3) = 7 × 2 = 14, pas 0. Le cours explique… » | un peu | un peu | pas aidé |
| 4 (trou) | 4 | « 4 × 4 = 16, pas 0. Pour que le produit soit 0… » | oui | oui | débloqué |
| 6 (comparaison) | B | « Un produit de 6 ne dit rien d'un facteur seul… » | un peu | un peu | débloqué (phrase longue) |
| 6 (comparaison) | les deux | « Cela ne marche que si le produit vaut 0. » | un peu | un peu | pas aidé (« Cela » : lequel ?) |
| 8 (trou) | 2 | « 2 + 2 = 4, pas 0. Il faut un nombre qui, plus 2… » | oui | oui | débloqué |
| 11 (choix) | 8 | « Il reste 2x = 8 : il faut encore diviser par 2. » | oui | oui | débloqué |
| 11 (choix) | −4 | « Le − 8 disparaît en ajoutant 8 des deux côtés… » | un peu | un peu | débloqué (long) |
| 13 (trou) | une | « Chaque facteur donne une solution… » | oui | oui | débloqué |
| 16 (choix) | −5 et 1 | « Ce sont les contraires… » | un peu | un peu | débloqué (« contraires ») |
| 16 (choix) | 5 et 1 | « x + 1 = 0 donne x = −1 : le signe change. » | oui | oui | débloqué |
| 21, 23, 25 (fin) | une valeur fausse | « Une valeur n'est pas la bonne… » | un peu | non | pas aidé (P1) |
| 22, 24 (fin) | ligne fausse | « Tu as fini, mais avec une erreur en route… » | un peu ; en jeu : débloqué au 2e essai | un peu | débloqué de justesse (P7) |

## 4. Prérequis
- Manquants dans `prerequis.md` : aucun selon le prof.
- Absents des acquis précédents : la résolution en deux étapes (2x − 8 = 0) est acquise au cours 3 mais pas rappelée (P5) ; acquis tirés comme oubliés : le rôle de chaque « − » (faible, moyen) et « nombre relatif » (fort), sans blocage observé hors l'écran 24 (signe perdu, faible).

## 5. Avis du prof, du designer et du game designer
- Prof : bien découpé, exact, prérequis suffisants, 4 notions nouvelles, raisonnable. Mais l'équivalence (produit nul ⇔ un facteur nul) n'est jamais posée (P4) ; écran 6 : le cas « produit = 6 » n'est pas expliqué ; écran 9 : x + 2 − 2 = x n'est pas montré ; S avec ou sans accolades (P2) ; écran 8 : le choix 2 est tentant ; vocabulaire « produit nul » / « équation produit nul » ; écrans 18 à 20 (P6) ; formats 22 et 24 (P9).
- Designer (11 captures sur 40) : vert et rouge après réponse seulement, aucune couleur qui donne la réponse, boutons en bas, jamais d'écran vide, aucun écran de plus de 90 mots. Problèmes : carte B coupée (P3), exercice de fin hors scène grise (P10), gris pâle, pastille saumon, mention « ne compte pas » manquante, doublon 03/04, résultat gris.
- Game designer : accroche réussie, ton bienveillant, fin non punitive. Problèmes : message de fin identique sans dire laquelle (P1, le plus grave) ; écrans 18 à 20 à fusionner (P6) ; écrans 2 et 3 à fusionner ; saut de l'écran 11 (P5) ; écran 16 (détail) ; formats 22 et 24 (P9) ; défilement des retours 1 et 3.

## 6. Annexe
### Parcours
| Écran | Fort | Moyen | Faible |
|---|---|---|---|
| 1 | juste (3) | juste | juste ; confond numéro du choix et valeur (rendu texte) ; « surligné » obscur pour les 3 |
| 4 | juste | juste | juste |
| 5 | « ou » non expliqué | — | « nul » deviné |
| 6 | juste | juste | juste au hasard (A et B absents du rendu texte, carte B coupée dans l'appli) |
| 8 | juste | juste | juste |
| 9 | — | — | « passe sous zéro » fait peur |
| 10 | règle ne dit pas « produit = 0 » d'abord | — | règle trop longue |
| 11 | juste ; pas de titre | juste | juste après avoir essayé des nombres |
| 12-13 | juste, répétitif | juste ; oublie « solutions » | juste |
| 14-15 | ordre de S non expliqué ; accolades | « ensemble », « accolades » inconnus | idem + ordre |
| 16 | juste | juste | juste |
| 17 (exemple guidé) | juste −3 ; 2 | juste | juste ; « beaucoup d'un coup » |
| 18-20 | « sinon » ambigu ; « 8 sur 10 » ? | « 8 sur 10 » ? | « 8 sur 10 » ? ; « série de validation » fait peur |
| 21 | juste −7 ; −4 | juste | juste |
| 22 | juste ; format incertain | juste | juste ; « comment écrire diviser par 2 » |
| 23 | juste −3 ; 8 | juste | juste |
| 24 | juste | juste | faux (x = 16 ÷ 2), puis juste |
| 25 | juste −2 ; 4 | juste « 4 ; −2 » (ordre accepté) | juste « 4 ; −2 » |

Artefacts de l'outil (pas du cours, à corriger dans `scripts/eleves`) : les accolades de S = {−4 ; 1} sont perdues dans le rendu texte, et les équations A et B de l'écran 6 n'y sont pas affichées.

### Acquis oubliés (tirage)
- Fort : nombre relatif (positif, négatif ou 0). — Moyen : rôle de chaque « − ». — Faible : rôle de chaque « − ».

### Ce que les élèves disent avoir appris
- Fort : un produit nul a un facteur nul ; chaque facteur égal à 0 ; une solution par facteur ; la notation S.
- Moyen : les règles 1 à 3, citées.
- Faible : un produit vaut 0 si un facteur vaut 0, donc deux solutions ; le mot « facteurs » ; S veut dire les solutions.

## 7. Coût réel
`npx tsx scripts/jetons.ts --etapes "Audit@2026-12-03T18:31:33Z"` (jusqu'à l'écriture de ce rapport) :

| Étape | Poste | Tours | Lus | Cache | Écrits | Total |
|---|---|---|---|---|---|---|
| Audit | commandes (tests, parcours) | 36 | 97 k | 8,8 M | 15 k | 9,0 M |
| Audit | réflexion et réponses | 21 | 73 k | 6,5 M | 1432 | 6,6 M |
| Audit | pilotage des sous-agents | 18 | 27 k | 5,1 M | 29 k | 5,2 M |
| Audit | sous-agent « Élève faible, cours 6 » (general-purpose, sonnet) | 17 | 28 k | 1,2 M | 6339 | 1,2 M |
| Audit | sous-agent « Élève moyen, cours 6 » (general-purpose, sonnet) | 16 | 25 k | 1,1 M | 5343 | 1,2 M |
| Audit | sous-agent « Élève fort, cours 6 » (general-purpose, sonnet) | 15 | 24 k | 1,1 M | 5004 | 1,1 M |
| Audit | sous-agent « Designer, cours 6 » (general-purpose, sonnet) | 4 | 55 k | 298 k | 5241 | 358 k |
| Audit | sous-agent « Prof de maths, cours 6 » (general-purpose, sonnet) | 3 | 26 k | 199 k | 2468 | 227 k |
| Audit | sous-agent « Game designer, cours 6 » (general-purpose, sonnet) | 2 | 21 k | 120 k | 1450 | 143 k |
| Audit | lecture (Read, Grep) | 1 | 519 | 136 k | 143 | 136 k |
| Audit | sous-agent « Audit du cours 6 (élèves, prof, designers) » (general-purpose, sonnet) | 1 | 67 k | 0 | 586 | 68 k |
| **Audit** | **total** | 134 | 444 k | 24,6 M | 72 k | **25,1 M** |

Total : 25,1 M jetons (444 k lus, 24,6 M relus du cache, 72 k écrits).

Lecture : les 6 agents ne coûtent que 4,3 M. Les 21 M restants viennent de la conversation principale, qui relit à chaque tour tout son contexte (environ 170 000 jetons ici, après une longue journée de travail sur les parcours). Lancé depuis une session neuve, l'audit coûterait de l'ordre de 6 à 8 M, presque tout en cache. Le premier sous-agent « Audit du cours 6 » est un essai abandonné (un sous-agent ne peut pas lancer d'autres agents).

Rapport seulement : aucune modification du cours ; Clément décide.
