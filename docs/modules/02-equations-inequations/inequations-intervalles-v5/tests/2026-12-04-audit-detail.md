# Audit — détail (pour corriger) — Écrire un ensemble de solutions en intervalle, version 5 (`inequations-intervalles-v5`) — 2026-12-04

**Verdict : orange.** 5 points orange, aucun rouge. Pas d'erreur de maths à l'écran et personne ne reste bloqué. Mais deux mots que le cours n'enseigne pas (« comprise », « ouvert ») arrivent par l'aide de l'appli, et un symbole (≥) n'est jamais lu.

Graine : 20261204. Élèves : fort, moyen, faible (agents généraux Sonnet avec le corps de `eleve-ia.md`, l'agent `eleve-ia` étant refusé en session cloud). Prof, designer, game designer : agents généraux, Sonnet. Même méthode que pour la v4. Le cours est dans le module Essais : pour tirer les connaissances des élèves, la ligne 7 de `module.md` a été remplacée un temps par `inequations-intervalles-v5` (non commité). Le cours n'a pas de `fiche.md` : le prof a lu la fiche du cours 7 d'origine. Captures : `CAPTURE_DIR` (36 écrans) et une seconde série avec des réponses fausses (`CAPTURE_FAUX=1..7`, `CAPTURE_FAUX_FIN=1..5`, 54 écrans).

## 0. Depuis le dernier test (v4, 2026-12-04, orange, 4 points)
La v4 et la v5 sont deux écritures du même cours. La v5 a été écrite avec les règles ajoutées au skill le 2026-12-04 (commit 4770654).
- **v4 P1** (écran 3 : « les crochets viennent à l'écran suivant », et ]2 , +∞[ affiché avant d'être expliqué) : **corrigé**. Rien n'est annoncé, et l'écran 2 n'a pas de droite coloriée. Reste un détail vert : la droite de l'écran 7 dessine déjà le crochet [ au-dessus du 5, un écran avant l'explication de l'écran 8 (voir 2.V2).
- **v4 P2** (deux couples de mots : comprise / exclue et fermé / ouvert) : **corrigé dans le texte du cours** (seulement incluse / exclue et tourné vers / à l'opposé), mais **revenu par l'aide de l'appli** (`intervalleHint`, moteur), affichée d'office à l'exemple guidé et derrière « Un indice ». Voir P1. La règle « un seul couple de mots par idée » est dans le skill d'écriture, mais elle ne couvre pas les textes du moteur que le cours ne réécrit pas.
- **v4 P3** (5 exercices du même type) : **corrigé**. `FORMS` impose les 4 symboles, +∞ et −∞, et une borne négative.
- **v4 P4** (retours abstraits) : **en partie**. Les messages nomment le cas (« 4 > 4 est faux, la borne est exclue »), mais « tourne le crochet à l'opposé » ne dit toujours pas quoi écrire. Voir P4.
- **Nouveaux** : P2 (≥ jamais lu), P3 (l'écran 13 donne la réponse), P5 (« avec son signe »).
- **Encore là (vert)** : « Pas tout à fait. » ouvre 4 messages de leçon sur 5. Le crochet de la droite graduée flotte au-dessus de la borne.
- **Bilan pour Clément** : avec les règles du 2026-12-04, les 4 défauts de la v4 ont disparu ou reculé, mais 5 autres apparaissent. Le total ne baisse donc pas (5 contre 4). Les nouveaux points touchent des textes que les règles ne visent pas encore : l'aide du moteur, la lecture d'un symbole, une phrase à trou qui contient sa réponse.

## 1. Résumé
- Fort : 15/15 du premier coup (10 questions de leçon, l'exemple guidé, 5 exercices), ne décroche jamais. Il note : « avec son signe » flou (écran 2), « deux bouts » alors qu'un seul est montré (écran 2), ≥ non rappelé (écran 6), « ouvert » non défini (aide de l'écran 15), et une phrase à trou qui contient la réponse (écran 13).
- Moyen : 15/15, mais il dit répondre « au feeling » à l'écran 6 (≥ inconnu) et « sans voir pourquoi » à l'écran 13. Il lit la règle 2 en diagonale (« incluse et exclue, je risque de les mélanger »). Il reprend « crochet ouvert », un mot pris à l'aide.
- Faible : 14/15. Au hasard à l'écran 6 (« je ne comprends pas le signe ⩾ »). Une erreur de signe à l'exercice 3 (]−∞ ; 4] pour x ≤ −4) : le message l'aide, il est débloqué (exercice suivant juste, il « recopie bien le −2 »). Il a ensuite deux exercices de plus (voir 2.V8). Il reprend « compris », un mot pris à l'aide.
- Dosage (`mesures.json`) : 21 écrans (moyenne 26,8), 643 mots (773,5), 10 questions (12,3), 7 notions (4,8). C'est léger en volume, mais chargé en notions : intervalle, borne, ∞, incluse, exclue, crochet et son sens, ∞ toujours exclue. Les notions restent bien découpées (une règle par partie).

## 2. Problèmes, du plus grave au moins grave

### P1 — L'aide de l'appli parle une autre langue que le cours 🟠
- Écran : 15 (exemple guidé, aide affichée d'office), et « Un indice » des exercices de fin : « Borne comprise (≤ ou ≥) : le crochet est tourné vers elle. Borne exclue (< ou >) : il s'en éloigne. Contre ∞, toujours ouvert. »
- Type : incohérence (mot utilisé sans être expliqué)
- Vu par : élève fort (« "ouvert" n'a pas été défini dans le cours ») ; sur les captures (22-partie-7)
- Élèves concernés : les 3. Après l'écran 15, le fort et le moyen disent « crochet ouvert » et le faible dit « compris ».
- Pourquoi orange : trois façons de dire la même chose (incluse / comprise, tourné à l'opposé / s'en éloigne / ouvert). C'est le défaut P2 de la v4, revenu par un texte que le cours ne remplace pas : `feedbackText` remplace les messages d'erreur du moteur, mais pas `intervalleHint` (`packages/engine/src/exercises/intervalle.ts:95`).
- Réécriture proposée (aide propre au cours) : « Borne incluse (≤ ou ≥) : crochet tourné vers elle. Borne exclue (< ou >) : crochet tourné à l'opposé. Contre −∞ ou +∞ : toujours à l'opposé. » Il faut un moyen pour le cours de donner son indice (comme `feedbackText`).

### P2 — Le signe ≥ n'est jamais lu 🟠
- Écran : 6 — « Le nombre 4 est-il solution de x ≥ 4 ? Et de x > 4 ? » (scène : « x ⩾ 4  x > 4 »)
- Type : trou (prérequis supposé)
- Vu par : élèves faible (« je ne comprends pas le signe ⩾… Je réponds au hasard »), moyen (« jamais expliqué, je suppose "ou égal" à l'intuition »), fort (« le cours n'a pas rappelé le sens de ≥ »)
- Pourquoi orange : `prerequis.md` le signale comme un trou (aucun `acquis.md` ne l'enseigne). L'élève ne l'apprend qu'au retour de l'écran 6 (« 4 ≥ 4 est vrai, car 4 est égal à 4 »), et la réponse donnée avant est un coup de chance. Les messages F et G (« Seul ≥ accepte l'égalité ») bloquent le faible : « je ne comprends pas bien "accepte l'égalité" ».
- Réécriture proposée : sous l'écran 6, « x ≥ 4 se lit : x plus grand ou égal à 4. x > 4 : x plus grand que 4. » Dans les messages F et G : « ≥ veut dire plus grand ou égal : 4 ≥ 4 est vrai. »

### P3 — L'écran 13 donne la réponse, et sa raison est floue 🟠
- Écran : 13 — « Le bout −∞ n'est pas un nombre qu'on atteint un jour. Sa borne est donc [ ? ], et son crochet est tourné à l'opposé. »
- Type : phrases et mots / maths (formulation)
- Vu par : élèves fort (« la phrase contient presque la réponse »), moyen (« je ne vois pas bien pourquoi, mais la phrase m'indique la réponse »), faible (« "qu'on atteint un jour" est un peu flou ») ; prof (« laisse croire que ∞ est un nombre, simplement hors d'atteinte »)
- Pourquoi orange : la question se résout sans comprendre, puisque « tourné à l'opposé » est le mot de « exclue » dans la règle 2. La raison donnée est inexacte : −∞ n'est pas un nombre du tout. Le même défaut est dans le message `crochet-infini` (« +∞ n'est pas un nombre qu'on atteint »), que le faible ne comprend pas (verdict « non »).
- Réécriture proposée : « −∞ n'est pas un nombre : ce n'est donc pas une solution. Sa borne est [ ? ]. » (la phrase sur le crochet passe dans le retour). Message `crochet-infini` : « +∞ n'est pas un nombre, sa borne est exclue : on écrit +∞[. »

### P4 — Les messages « tourne le crochet à l'opposé » ne disent pas quoi écrire 🟠
- Écran : exercices de fin et leçon. `crochet` (exclue) : « Le crochet de 9 est mal tourné : 9 < 9 est faux, la borne est exclue. Tourne le crochet à l'opposé de 9. » `crochet-infini` (voir P3). Écran 11 : « Le crochet de 6 se tourne à l'opposé de lui, vers la droite : 6 [. »
- Type : message d'erreur
- Vu par : élèves faible (N « un peu » : « je ne sais pas quelle forme faire sans regarder la règle » ; O « non » ; I « un peu » : « je ne vois pas quel côté est "droite" pour un crochet ; le "6 [" écrit à la fin m'aide »), moyen (I et O « un peu » : « je comprendrais mieux s'il montrait la bonne écriture »)
- Pourquoi orange : « tourné à l'opposé » reste abstrait pour les élèves faible et moyen (déjà relevé aux écrans 8 et 9 : « tourné vers elle n'est pas clair, je regarde le dessin »). Le seul message qui finit par l'écriture (écran 11) est celui qui aide. Le faible confond aussi « à l'opposé » avec « l'opposé » d'un nombre, vu dans un cours précédent.
- Réécriture proposée : finir chaque message de crochet par l'écriture attendue : « … Tourne le crochet à l'opposé de 9 : 9[. » ; « … Tourne le crochet vers 2 : 2]. ». Écran 11 : « Le 6 est exclu : 6 < 6 est faux. On écrit 6 [. »

### P5 — « c'est une borne, avec son signe » 🟠
- Écran : 2 — « Dans x < 3, les solutions s'arrêtent au 3 : c'est une borne, avec son signe. »
- Type : phrases et mots
- Vu par : élèves fort (« je ne vois pas de quel signe il s'agit, le < ou un + ou − devant le nombre ? »), faible (« je ne vois pas bien ce que "avec son signe" veut dire »), moyen (message E « un peu » : « "borne" et "avec son signe" sont des mots vus une seule fois ») ; prof (« s'arrêtent au 3 » laisse croire que 3 est solution ; « deux bouts » alors qu'un seul est montré)
- Pourquoi orange : dans x < 3, « son signe » n'a pas de sens (3 n'a pas de −). L'idée arrive avant tout exemple négatif, et le faible oublie justement le − de −4 à l'exercice 3.
- Réécriture proposée : « Dans x < 3, les solutions vont jusqu'au 3 sans l'atteindre : 3 est une borne. Une borne se recopie avec son signe : dans x < −3, la borne est −3. »

### Détails verts (rien d'obligatoire)
- V1. « Pas tout à fait. » ouvre 4 messages de leçon sur 5 (game designer). C'était déjà relevé en v4.
- V2. Écran 7 (capture 11-partie-4) : la droite graduée montre déjà le crochet [ au-dessus du 5. Les crochets ne sont expliqués qu'à l'écran 8 (règle du skill « rien d'affiché avant explication »).
- V3. Le même symbole a deux dessins : ⩾ ⩽ dans les scènes et les énoncés d'exercices (écrans 6, 15, 17 à 21), ≥ ≤ dans le texte (prof, élève fort).
- V4. Écrans 8, 9 et 10 : trois lectures d'affilée, dont la règle 2 qui redit les écrans 8 et 9. On peut placer une question après l'écran 8 (game designer). Les règles 1 et 3 redisent aussi l'écran d'avant, mais sont courtes.
- V5. Écran 1, retour : « après −10 vient −11, puis −12… » suppose des entiers alors que l'écran cite 1,5. Proposition : « il y en a toujours une plus petite : −11, −100, −1000… » (prof).
- V6. Écran 16 dense (4 justes sur 5, peu d'erreurs, sinon une autre série) : « 5 exercices. Objectif : 4 justes. Sinon, on réessaie, sans refaire la leçon. » (game designer). L'écran est aussi à moitié vide, sans scène (designer).
- V7. Les exercices sont tirés au hasard et peuvent retomber sur un cas de la leçon. Dans la partie en texte : x ≤ −4 (identique à l'exemple guidé), x > −2 (écran 5), x < 6 (écran 11). Une chance sur 9 pour x ≤ −4. On peut exclure les cas de la leçon.
- V8. Après l'erreur de signe du faible, le « calcul du même genre » rejoué est x < 6, une borne positive, qui ne reteste pas le signe : `errorOf('signe-borne', …)` sans forme négative (`inequations-intervalles-v5.ts`). Le calcul raté (x ≤ −4) revient bien ensuite.
- V9. Designer : texte d'explication gris clair, peu contrasté (captures 04, 06, 11, 15, 18). Crochets ]5 et 5[ petits dans la phrase de l'écran 9. Crochet de la droite graduée loin de la borne. Énoncé « x ⩾ 8 » des exercices petit, avec du vide au-dessus de la droite.

**Points relevés et jugés non fondés** : le « ; » demandé contre la virgule des écrans 14 et 15 (fort) vient de l'outil texte, l'écran réel a un clavier à crochets avec la virgule. « Les captures 02 et 26 dépassent 664 px » (designer) : ce sont des captures pleine page, le panneau de retour reste en bas sans masquer les choix sur les captures. Le prof demande « crochet ouvert / fermé » et « borne comprise » (mots du programme) : c'est un choix du skill (un seul couple de mots), à trancher par Clément, pas un défaut. « S non présenté comme intervalle » (prof) : S est connu depuis le cours 6, et l'écran 8 montre S = [5 , … ; c'est vert au plus.

## 3. Messages d'erreur
| Écran / question | Réponse fausse | Message (début) | Faible | Moyen | Verdict |
|---|---|---|---|---|---|
| 1 | 1 (trois solutions) | Il y en a d'autres : −1, −10 ou 1,5… | oui | oui | aide |
| 1 | 3 (grand tableau) | Aucun tableau n'est assez grand… | un peu | oui | aide |
| 3 | droite | …sur la droite graduée, ils sont à gauche du 3 | oui | oui | aide |
| 5 | −∞ , −2 | …le bout sans fin est +∞, pas −∞ | oui | oui | aide |
| 5 | 2 , +∞ | La borne est −2, le nombre de l'inégalité avec son signe… | un peu | un peu | aide à moitié (P5) |
| 6 | les deux oui | 4 > 4 est faux… Seul ≥ accepte l'égalité | un peu | oui | aide à moitié (P2) |
| 6 | les deux non | 4 ≥ 4 est vrai : le signe ≥ accepte l'égalité… | un peu | oui | aide à moitié (P2) |
| 7 | faux | 5 est égal à 5 : 5 ≥ 5 est vrai… | oui | oui | aide |
| 11 | 6 ] | Le 6 est exclu… à l'opposé de lui, vers la droite : 6 [ | un peu | un peu | aide à moitié (P4) |
| 13 | incluse | Incluse voudrait dire que −∞ est une solution… | un peu | un peu | aide à moitié (P3) |
| ex. `cote` | ]−∞ ; 3[ pour x > 3 | Dans x > 3, les nombres sont plus grands que 3… | oui | oui | aide |
| ex. `ordre` | ]7 ; −∞[ | Les bornes sont à l'envers… écris −∞ puis 7 | oui | oui | aide |
| ex. `signe-borne` | ]−∞ ; 4] pour x ≤ −4 | Le signe de la borne est faux… pas 4 | débloqué (vu en jeu) | — | aide |
| ex. `crochet` incluse | ]−∞ ; 2[ pour x ≤ 2 | Le crochet de 2 est mal tourné : 2 ≤ 2 est vrai… | oui | oui | aide |
| ex. `crochet` exclue | [4 ; +∞[ pour x > 4 | …Tourne le crochet à l'opposé de 4 | un peu | oui | aide à moitié (P4) |
| ex. `crochet-infini` | [1 ; +∞] | Le crochet de +∞ est mal tourné : +∞ n'est pas un nombre qu'on atteint… | **non** | un peu | n'aide pas le faible (P3, P4) |
| ex. `borne` | ]−∞ ; 5[ pour x < −3 | Les bornes ne sont pas les bonnes… −∞ et −3 | oui | oui | aide |

Sur les captures en réponses fausses : les retours rouges sont lisibles, avec le cas en toutes lettres (« −5 ≤ −5 est vrai, la borne est incluse »). L'exemple guidé faux a aussi un message concret.

## 4. Prérequis
- Manquants dans `prerequis.md` : rien de nouveau. Le trou des symboles ≤ ≥ et de leur lecture y est déjà signalé, mais le cours ne le comble pas (P2).
- Absents des acquis précédents : la lecture de ≤ et ≥ (collège supposé). Le faible et le moyen ne l'ont pas, et elle n'a pas été tirée dans leurs connaissances. S (cours 6) a été oublié par le faible et le moyen au tirage, sans blocage : S est écrit en entier dans la scène.

## 5. Avis du prof, du designer et du game designer
- Prof : « clair, progressif et exact dans l'ensemble ». À corriger : « ∞ n'est pas un nombre » (P3) ; l'exercice identique à l'exemple guidé (V7) ; nommer « crochet ouvert / fermé » (décision de Clément) ; la virgule entre les bornes n'est jamais nommée (vert). 7 notions : « dense mais acceptable, chaque idée a son écran ». Les messages `cote`, `ordre`, `signe-borne`, `crochet` et `borne` sont justes, et les 4 symboles sont couverts.
- Designer (14 captures sur 36) : couleurs conformes (jaune seulement en leçon, vert et rouge après une réponse, scène grise pendant une question, rien qui donne la réponse). Mise en page cohérente d'un écran à l'autre. Points mineurs en V6 et V9.
- Game designer : accroche bonne (écran 1, question sans note), consignes claires, messages variés qui ne jugent pas, pas d'impasse (« une autre série sans refaire la leçon »). Réserves : un seul exemple guidé puis 5 saisies (V7), le même geste 6 fois de suite, « Pas tout à fait. » (V1), écrans 8 à 10 (V4), écran 16 (V6).

## 6. Annexe
### Déroulé écran par écran
| Écran | Fort | Moyen | Faible |
|---|---|---|---|
| 1 Beaucoup de solutions (choix) | juste, clair | juste, facile | juste, facile |
| 2 Les deux bornes (lecture) | « avec son signe ? », « deux bouts » mais un seul | intervalle et borne vus une seule fois | « avec son signe ? », phrase longue |
| 3 gauche / droite (trou) | juste | juste, −∞ nouveau | juste, devine ∞ |
| 4 Règle 1 | clair, virgule devinée | exemples surlignés aident | règle longue, lue en deux fois |
| 5 bornes de x > −2 | juste | juste (a failli prendre 2 , +∞) | juste, « moins facile à cause du −2 » |
| 6 4 solution ? | juste, ≥ non rappelé | juste « au feeling » | **au hasard** (⩾ inconnu) |
| 7 5 ≥ 5 vrai (trou) | juste | juste, « incluse » nouveau | juste |
| 8 à 10 crochets, règle 2 | « vers elle » un peu abstrait | lu en diagonale, incluse et exclue mélangeables | « tourné vers » pas clair, « à l'opposé » confondu avec l'opposé d'un nombre |
| 11 crochet de x < 6 | juste | juste, pas sûr (recopie l'écran 9) | juste, pas sûr |
| 12 crochet contre ∞ | clair | clair | clair |
| 13 −∞ exclue (trou) | juste, « la phrase contient la réponse » | juste « sans voir pourquoi » | juste, « qu'on atteint un jour » flou |
| 14 Règle 3 | clair | clair | clair |
| 15 exemple guidé x ≤ −4 | juste, « ouvert » non défini | juste, aide trop longue, pas lue | juste |
| 16 annonce | clair | lu en diagonale | « ça me stresse un peu », « pas grave » rassure |
| 17 x ≥ 5 | juste | juste | juste |
| 18 x < 6 | juste | juste | juste |
| 19 x ≤ −4 | juste (« même cas que l'écran 15 ») | juste, recopié de mémoire | **faux** ]−∞ ; 4] → message aide, débloqué |
| 20 x > −2 | juste | juste | juste (recopie le −2) |
| 21 x ≤ 4 | juste | juste | juste |
| 22-23 (faible seul) x < 6, puis x ≤ −4 | — | — | juste, juste |

Ce qu'ils disent avoir appris : bornes de la plus petite à la plus grande, −∞ à gauche et +∞ à droite, le crochet vers une borne incluse et à l'opposé d'une borne exclue, ∞ toujours exclu (les 3) ; le sens de ≥ « grâce au retour de l'écran 6 » (moyen).

### Acquis oubliés (tirage)
- Fort : 9 lignes (rôle des deux « − », soustraire un négatif, etc.), sans lien avec ce cours.
- Moyen : 41 lignes, dont la définition de « nombre négatif » et « S : la liste de toutes les solutions ».
- Faible : 61 lignes, dont « nombre négatif », « S » et le placement des négatifs. Lien possible avec son oubli du − de −4.

## 7. Coût réel
| Étape | Poste | Tours | Lus | Cache | Écrits | Total |
|---|---|---|---|---|---|---|
| Audit | commandes (tests, parcours) | 60 | 153 k | 10,9 M | 26 k | 11,1 M |
| Audit | pilotage des sous-agents | 15 | 9487 | 3,2 M | 23 k | 3,2 M |
| Audit | sous-agent « Élève faible v5 » (general-purpose, sonnet) | 18 | 77 k | 1,2 M | 5506 | 1,3 M |
| Audit | sous-agent « Élève moyen v5 » (general-purpose, sonnet) | 17 | 77 k | 1,1 M | 5487 | 1,2 M |
| Audit | sous-agent « Élève fort v5 » (general-purpose, sonnet) | 15 | 76 k | 998 k | 4112 | 1,1 M |
| Audit | lecture (Read, Grep) | 4 | 6227 | 783 k | 329 | 790 k |
| Audit | réflexion et réponses | 3 | 4614 | 631 k | 790 | 636 k |
| Audit | sous-agent « Designer captures v5 » (general-purpose, sonnet) | 3 | 103 k | 125 k | 2648 | 231 k |
| Audit | sous-agent « Prof relit cours v5 » (general-purpose, sonnet) | 2 | 74 k | 61 k | 4794 | 140 k |
| Audit | sous-agent « Game designer v5 » (general-purpose, sonnet) | 2 | 72 k | 61 k | 1505 | 135 k |
| **Audit** | **total** | 139 | 653 k | 19,0 M | 75 k | **19,8 M** |

(Mesure prise avant l'écriture du rapport ; v4 : 15,2 M.)

Rapport seulement : aucune modification du cours ; Clément décide.
