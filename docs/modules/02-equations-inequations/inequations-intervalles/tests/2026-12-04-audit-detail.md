# Audit — détail (pour corriger) — Écrire un ensemble de solutions en intervalle, version 1 (`inequations-intervalles-v1`) — 2026-12-04

**Verdict : orange** — 3 points orange (mots posés d'un coup, notation montrée avant d'être expliquée, règle 2 confuse) ; aucune erreur de maths ; aucun élève bloqué.

Graine : 20261204. Élèves : fort, moyen, faible (agents généraux Sonnet : `eleve-ia` refusé en cloud, même consigne ; ils ont lu seuls leur fichier de connaissances). Prof, designer, game designer : agents généraux, Sonnet. Cours audité : version 1 du fichier `essais/inequations-intervalles-v1.ts` (branche `claude/cours-7-module-2-skill-5wjjqi`, fusionnée dans la branche de travail). `fiche.md`, `acquis.md` et `prerequis.md` décrivent la version 2 : le prof a jugé la v1 sur `cours.md`.

## 0. Depuis le dernier test
Rapport précédent : `2026-12-03-relecture.md` (relecture sans élèves).
- Corrigé : phrases à trou sans « [ ? ] » dans le texte, mots définis avant usage (ensemble des solutions, intervalle, bornes…) — **ce dernier point revient** : les 3 élèves ne comprennent pas ces mots à l'écran 1.
- Encore là : bonne réponse en 1re position à deux écrans sur sept (10 et 15), les autres à des places variées : acceptable.
- Nouveau : points 1 à 3 ci-dessous.

## 1. Résumé
- Fort : 12/12 réponses justes (7 questions de leçon, écran de guidage, 5 exercices), jamais décroché ; remarque : « ]−∞ , 4[ » avant les crochets, « ; » et « ∪ » (voir note ci-dessous).
- Moyen : tout juste ; lit la règle 2 « en diagonale » ; mélange comprise/exclue, fermé/ouvert ; « pilote automatique » aux exercices 3 à 5.
- Faible : tout juste ; « ensemble des solutions, intervalle, bornes me font peur » ; « tourné à l'opposé du 6 m'embrouille » ; règle 2 « dépasse 15 mots avec deux idées ».
- Dosage (`mesures.json`) : 22 écrans (moyenne 27,5), 629 mots (moyenne 794), 10 questions (moyenne 12,7), 7 notions nouvelles (moyenne 4,6) → mots et écrans légers, mais **notions nouvelles élevées** (7 contre 4,6) : intervalle, bornes, ±∞, crochet ouvert/fermé, comprise/exclue, lecture inverse, règle de la borne infinie.
- Grille : `docs/modules/norme-qualite.md` n'existe pas.
- Limite de l'audit : les 3 élèves n'ont fait aucune erreur, donc l'enchaînement erreur → message n'a pas été joué ; il a été testé par la liste des messages (section 3). Les 5 exercices de fin sont tirés au hasard à chaque partie : la remarque « 4 sur 5 en ≤ » du game designer et du prof ne vaut que pour ce tirage.

**Notes sur ce qui n'est pas un défaut** (rendu texte de l'outil, vérifié sur les captures) :
- Écran 15 : le prof et les élèves ne voyaient pas les cartes « Inégalité A : x > 7 » et « Inégalité B : x ≥ 7 » ; elles existent bien à l'écran (capture 21).
- Écrans 16 et 18 à 22 : l'outil texte demande « ]−∞ ; 3[ (ou deux intervalles reliés par ∪) » ; dans l'appli, l'élève utilise des crochets à toucher et une virgule (capture 27). Le « ; » et le « ∪ » vus par le fort et le prof ne sont donc pas à l'écran.
- Écran 16 « une aide te dit quoi faire » : l'aide existe dans l'appli (« Un indice », capture 27).

## 2. Problèmes, du plus grave au moins grave
### P1 — 🟠 Trois mots nouveaux d'un coup à l'écran 1
- Écran : 1 — « On écrit l'**ensemble des solutions** avec un **intervalle** : ses deux bouts, ou **bornes**, entre crochets. »
- Type : phrases et mots
- Vu par : fort, moyen, faible, prof
- Pourquoi : trois mots techniques dans une phrase, avant tout exemple ; le fort remarque que x > 5 « n'a qu'un seul bout ». La v2 (fiche) les étale, ce qui répond à ce point.
- Réécriture proposée : « Pour x > 5, il y a une infinité de solutions : 6, 7, 100, 5,5… On les écrit toutes en une fois avec un **intervalle**. » (reporter « bornes » à l'écran 3 et « ensemble des solutions » à un écran où l'élève en a besoin).

### P2 — 🟠 ]−∞ , 4[ affiché avant l'explication des crochets
- Écran : 3 — « Vers la gauche, il n'y a pas de dernier nombre : on écrit **−∞**… Le 4 est l'autre borne. » avec ]−∞ , 4[ sur l'écran
- Type : incohérence (notation utilisée avant d'être expliquée)
- Vu par : fort, moyen, faible
- Pourquoi : les crochets ne sont expliqués qu'aux écrans 6 et 7 ; « je ne vois pas pourquoi le crochet est tourné vers l'extérieur ». Même chose à l'écran 5 : +∞[ avec crochet ouvert, que le fort ne comprend qu'à l'écran 11.
- Réécriture proposée : écran 3 : afficher « de −∞ jusqu'à 4 » (sans crochets) ; écran 5 idem ; écrire les crochets seulement à partir de l'écran 6.

### P3 — 🟠 Règle 2 : « tourné vers / à l'opposé de la borne », 4 mots pour 2 idées
- Écrans : 6, 7, 9 — « Son crochet est **fermé**, tourné vers le 6 » ; « **ouvert**, tourné à l'opposé du 6 » ; Règle 2 « Borne comprise (≤ ou ≥) : crochet fermé, tourné vers la borne. Borne exclue (< ou >) : crochet ouvert, tourné à l'opposé. »
- Type : phrases et mots
- Vu par : faible, moyen, prof, designer (indirect)
- Pourquoi : comprise/exclue (compris/exclu : 2 mots) + fermé/ouvert (2 mots) + tourné vers/à l'opposé : le faible et le moyen mélangent encore (cas 4 « je mélangeais fermé et ouvert », cas 9 « j'avais mis fermé »). Le sens visuel de [ et ] est difficile pour une élève dyslexique.
- Réécriture proposée : « Dans x ≥ 6, le 6 est une solution : le crochet **enferme** le 6 : [6 ». « Dans x > 6, le 6 n'est pas une solution : le crochet **laisse le 6 dehors** : ]6 ». Règle 2 en deux lignes : « ≤ ou ≥ : crochet fermé. < ou > : crochet ouvert. »

### P4 — 🟢 Écran 11 : « on s'en approche sans jamais l'atteindre. Un crochet fermé le garderait »
- Vu par : prof, moyen, faible (« un peu flou mais ça va »)
- Pourquoi : « garderait » suppose ce qu'on veut montrer. Les trois élèves répondent juste à l'écran 12.
- Réécriture proposée : « ∞ n'est pas un nombre : il ne peut pas être une solution. Son crochet est donc ouvert. »

### P5 — 🟢 Lecture [−3 , +∞[ → x ≥ −3 (écran 10) jamais expliquée
- Vu par : prof. Les 3 élèves réussissent en appliquant les règles 1 à 3. L'exercice de fin ne redemande jamais ce sens (selon le tirage).
- Proposition : un exercice de fin dans ce sens.

### P6 — 🟢 Crochet bleu flottant au-dessus de la droite graduée (écrans 3, 5, 7, 9, 12)
- Vu par : designer
- Pourquoi : un crochet isolé est posé au-dessus de la droite, pas collé au point de la borne (captures 03, 05, 07, 09, 11). Plus dérangeant pour une élève qui apprend justement le sens des crochets.
- Proposition : le coller au point ou le supprimer (le crochet est déjà dans la ligne d'écriture).

### P7 — 🟢 Messages d'erreur : « Pas tout à fait. » ouvre 8 messages sur 12
- Vu par : game designer
- Proposition : alterner avec « Presque. » / une phrase qui donne directement l'indice ; cas 11 « Le symbole change tout » vague → « > exclut 7, ≥ le garde ».

### P8 — 🟢 Écran 17 (« Place aux 5 exercices ») : vide au milieu ; accroche de l'écran 1 neutre
- Vu par : designer, game designer
- Proposition : cinq pastilles ou une phrase d'accroche concrète (« Combien de nombres sont plus grands que 5 ? »).

## 3. Messages d'erreur
Seuls le faible et le moyen les ont lus (ils n'ont fait aucune erreur en jouant).

| Écran / question | Réponse fausse | Message (début) | Faible | Moyen | Verdict |
|---|---|---|---|---|---|
| 1 | 1 | « Pas tout à fait. Et 9, 100, 5,5 ? » | oui | oui | débloqué |
| 1 | 2 | « Pas tout à fait. 6 est une solution, mais… » | oui | oui | débloqué |
| 4 (trou) | −∞ | « −∞ est tout à gauche… » | oui | oui | débloqué |
| 8 (trou) | fermé | « Un crochet fermé garde le 8… » | oui | un peu | débloqué |
| 10 | x > −3 | « Avec > le crochet serait ouvert… » | un peu | oui | débloqué |
| 10 | x ≤ −3 | « Les valeurs vont vers +∞… » | oui | oui | débloqué |
| 12 (trou) | fermé | « +∞ n'est pas un nombre… » | oui | oui | débloqué |
| 14 | [−∞ , 6[ | « Contre −∞, le crochet est toujours ouvert… » | oui | oui | débloqué |
| 14 | ]−∞ , 6] | « 6 n'est pas une solution de x < 6… » | oui | un peu | débloqué |
| 15 | dans A | « Dans A, 7 n'est pas plus grand que 7… » | oui | oui | débloqué |
| 15 | les deux | « Le symbole change tout… » | un peu | oui | débloqué (message vague) |
| Fin | borne −4 au lieu de 4 | « La borne est… 4, pas −4. » | oui | oui | débloqué |
| Fin | côté faux | « Le côté est faux… » | oui | oui | débloqué |
| Fin | bornes à l'envers | « Les bornes sont à l'envers… » | un peu (« bornes » fait peur) | oui | débloqué |
| Fin | mauvais crochet | « Un crochet est faux… » | un peu (tout retenir d'un coup) | oui | débloqué |
| Fin | crochet fermé contre ∞ | « Le crochet contre ∞ est faux… » | oui | oui | débloqué |

## 4. Prérequis
- Manquants dans `prerequis.md` (fiche v2) : aucun relevé par le prof pour les exercices (la lecture d'inégalités ≥, ≤, <, > est enseignée au collège et rappelée à l'écran 1).
- Absents des acquis précédents : le prof n'a relu que `prerequis.md`, pas les `acquis.md` des cours 1 à 6 ; à vérifier à la correction. Les élèves, avec 25 à 90 % des acquis précédents, n'ont jamais manqué d'un savoir antérieur.

## 5. Avis du prof, du designer et du game designer
- Prof : cours juste, court, bien découpé en trois règles ; aucune erreur de maths. Problèmes : écran 15 (ambigu en rendu texte, écarté ici), « ∞ n'est pas un nombre » à clarifier, formule visuelle « tourné vers », écran 1 trop de mots, exercices de fin uniformes (selon tirage), « , » du cours contre « ; » du champ (rendu texte, écarté). Avis : relecture légère avant essai.
- Designer : couleurs conformes (jaune en leçon seulement, vert/rouge après réponse, scène grise pendant les questions), boutons au pouce. Réserves : crochet flottant au-dessus de la droite ; écran 1 chargé ; champ de saisie petit (capture 27). Certains points cités (09 « parle de x < 8 alors que la scène montre x ≥ 6 ») viennent d'un mélange de captures, non retenus.
- Game designer : bon rythme général ; pic de difficulté écran 14 (non constaté : les 3 élèves réussissent) ; deux lectures d'affilée aux écrans 2-3 et 6-7 ; accroche neutre ; messages variés et utiles sauf la formule « Pas tout à fait ».

## 6. Annexe
### Déroulé écran par écran
| Écran | Fort | Moyen | Faible |
|---|---|---|---|
| 1 | juste ; mots nouveaux | juste ; « intervalle, bornes » inconnus | juste ; « ces mots me font peur » |
| 2-3 | compris ; crochets non expliqués | idem ; crochet « vers l'extérieur » sans raison | idem |
| 4 | juste par symétrie (+∞ non vu) | juste par déduction | juste par déduction |
| 5-7 | compris ; +∞[ ouvert interrogé | mélange comprise/exclue | « exclue », « à l'opposé » embrouillent |
| 8 | juste | juste | juste |
| 9 | règle claire | règle lue en diagonale | règle longue, décroche |
| 10 | juste | juste | juste (hésite sur −3) |
| 11-12 | compris ; levait un doute | « un peu flou » ; failli répondre fermé | « un peu flou » ; failli répondre fermé |
| 13-14 | juste | juste | juste |
| 15 | juste | juste | juste |
| 16 | juste | juste | juste |
| 18-22 | juste ; remarque : exercices très ressemblants | juste ; « pilote automatique » | juste ; « j'ai le réflexe » |

### Acquis oubliés (tirage)
Voir `oublies-<profil>.md` (scratchpad de la session, non conservés dans le dépôt).

## 7. Coût réel
| Étape | Poste | Tours | Lus | Cache | Écrits | Total |
|---|---|---|---|---|---|---|
| Audit | commandes (tests, parcours) | 33 | 79 k | 5,2 M | 11 k | 5,3 M |
| Audit | réflexion et réponses | 16 | 35 k | 3,0 M | 675 | 3,0 M |
| Audit | pilotage des sous-agents | 15 | 29 k | 2,7 M | 24 k | 2,8 M |
| Audit | sous-agent « Élève fort » | 17 | 75 k | 1,1 M | 3822 | 1,2 M |
| Audit | sous-agent « Élève faible » | 17 | 73 k | 1,1 M | 3320 | 1,2 M |
| Audit | sous-agent « Élève moyen » | 16 | 74 k | 1,0 M | 3660 | 1,1 M |
| Audit | lecture (Read, Grep) | 4 | 13 k | 905 k | 4049 | 922 k |
| Audit | sous-agent « Designer captures » | 3 | 100 k | 125 k | 2471 | 228 k |
| Audit | sous-agent « Prof de maths » | 3 | 76 k | 130 k | 2615 | 209 k |
| Audit | sous-agent « Game designer » | 2 | 69 k | 61 k | 1571 | 132 k |
| **Audit** | **total** | 126 | 622 k | 15,4 M | 57 k | **16,1 M** |
