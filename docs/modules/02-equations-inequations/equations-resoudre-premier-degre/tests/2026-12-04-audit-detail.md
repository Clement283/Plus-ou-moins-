# Audit — détail (pour corriger) — Résoudre ax + b = c (`equations-resoudre-premier-degre`) — 2026-12-04

**Verdict : orange** — pas d'erreur de maths, mais un message d'erreur faux dans la saisie en lignes et des points d'explication à renforcer.

Branche auditée : `ccr-48c628bb-2mnflg` (commit 8d4926a). Graine : 20261204. Pas de parcours automatiques (retirés du skill). Élèves : fort, moyen, faible, chacun un agent général Sonnet qui joue le cours seul, du début à la fin, avec la commande `cli.ts pas`. Prof, designer, game designer : agents généraux, Sonnet.

## 1. Résumé
- Fort : 0 erreur sur 23 écrans. Moyen : 1 erreur (écran 1, hors note). Faible : 4 erreurs, dont 2 sur l'écran 15 (voir P1), 1 sur l'écran 11 et 1 sur l'écran 1.
- Dosage : 23 écrans (moyenne 29,2), 611 mots (810), 10 questions (12,8), 6 notions (4,6) → léger, bien.
- Les trois élèves n'ont lu que leur fichier de connaissances (déclaré, non vérifiable).

## 2. Problèmes, du plus grave au moins grave
### P1 — Message faux : « Tu as changé un seul membre »
- Écran : 15 (exemple guidé −5x − 3 = 12) ; vaut pour toute la saisie en lignes (exercices de fin, autres cours).
- Type : message d'erreur / bug | Vu par : élève faible ; reproduit dans le moteur (`judgeTypedLine`)
- Lignes : « −5x − 3 + 3 = 12 + 3 » juste, « −5x = 15 » juste, « −5x ÷ −5 = 15 ÷ −5 » juste, puis « x = 3 » → « Tu as changé un seul membre. Ce que tu fais à un membre, fais-le à l'autre. » Les deux membres ont changé : seul le signe du résultat est faux. L'élève faible n'a pas compris, a essayé « au hasard » et a trouvé −3.
- Correction proposée : détecter que la ligne a la bonne valeur absolue et un signe faux : « Regarde le signe : 15 ÷ −5, les signes sont contraires, donc le résultat est négatif. »

### P2 — Verbe « enlever » et rappel dense
- Écrans 3 à 7 — « On enlève le 2 », « Je commence par enlever le nombre seul », « on ajoute 4 » ; rappel « Soustraire ». « Le nombre seul » : avec ou sans son signe ? (écran 7 dit « 4 », la règle dit « le nombre seul »).
- Type : phrases et mots / incohérence | Vu par : prof, faible (rappel dense)
- Réécriture : « Je commence par annuler le nombre seul, avec son signe : −4 s'annule en ajoutant 4. »

### P3 — Division par un nombre négatif mal préparée
- Écrans 10 et 11 — l'écran 10 ne montre que 5x = 35 ; l'écran 11 pose −4x = 8.
- Type : trou | Vu par : faible (faux à l'écran 11 : x = 2), moyen (« le signe n'est pas traité »)
- Réécriture du message : « Pas tout à fait. 8 ÷ −4 : les signes sont contraires, donc le résultat est négatif : −2. »

### P4 — L'ordre n'est pas justifié ; exemple guidé trop chargé
- Écran 1 (« tu apprends à défaire ces deux étapes dans le bon ordre »), écran 5, écran 15.
- Type : trou / dosage | Vu par : prof
- Phrase à ajouter à l'écran 5 : « Si on divise d'abord par 3, il faut aussi diviser le + 2 : on garde le nombre seul pour la fin. » L'exemple de l'écran 15 cumule coefficient négatif, nombre seul négatif, x négatif et division par un négatif.

### P5 — Trois lectures d'affilée
- Écrans 16, 17, 18 — « 5 exercices sans aide » / « 4 sur 5 et 8 sur 10 » / « série de validation ».
- Type : intuitif et agréable | Vu par : game designer, fort, moyen
- Réécriture : un écran : « 5 exercices sans aide. Il faut en réussir 4. Sinon, pas grave : une série de validation. »

### P6 — Messages d'erreur vagues (section 3)
- Cas 1 : « Le cours t'explique quoi faire » ne dit rien. Cas 4 : « ça se complique » flou. Cas 6 : « Non : » sans dire que B est la bonne. Cas 10 : le signe n'est pas traité.

### P7 — Détails de forme
- Texte gris sur fond gris peu contrasté (rappel, ligne du résultat) ; étoile jaune sur l'écran de résultat (jaune réservé à « regarde ici ») ; question de l'écran 1 dense.
- Rejeté : le designer signale des écrans « qui dépassent 664 px » (390×908, 390×715, 390×775) : ce sont des captures de page entière ; défilement réel à mesurer à part.

### P8 — Autres
- Règle 3 : « si tu ne retrouves pas le membre de droite, recommence » absent ; « Pas tout à fait » ouvre quatre messages ; consigne de l'écran 15 sans exemple de format ; « Rappel du cours Soustraire » (ni lien, ni nom de cours clair) ; l'élève faible n'est jamais testé sur les priorités (QCM seulement).

## 3. Messages d'erreur
| Cas | Réponse fausse | Message (début) | Faible | Moyen | Verdict |
|---|---|---|---|---|---|
| 1 (écran 1) | 9 | Pas tout à fait. 9, c'est 11 − 2… | débloqué | débloqué | ok, mais « le cours t'explique » ne dit pas quoi faire |
| 2 | 13 | 13, c'est 11 + 2… | un peu | oui | idem |
| 3 (trou) | à gauche seul. | À gauche seulement, la balance penche… | oui | oui | débloqué |
| 4 | à droite seul. | idem | oui | oui | message identique au 3 (seul le mot change) |
| 5 | On divise par 4 | Si on divise par 4, il faut aussi diviser le + 1… | un peu | un peu | « ça se complique » flou |
| 6 | On retire 4 | 4 est devant x : il multiplie x… | oui | oui | débloqué |
| 7 | Dans les deux | le signe devant le 4 change l'opération… | un peu | un peu | « Non : » ne dit pas où est la bonne |
| 8 | A | Dans A, il y a « + 4 » : on retire 4. | oui | oui | débloqué |
| 9 | 1 | 1 est le nombre qu'on a déjà enlevé… | oui | oui | débloqué |
| 10 | 35 | 35 est le nombre de droite… | oui | oui | débloqué |
| 11 | x = 8 | il reste à diviser par −4 | un peu | un peu | pas de signe (P3) |
| 12 | 13 | 13 viendrait de 6 + 7… | un peu | oui | image « on recule de 6 » absente de la liste du faible |
| 13 | −13 | −13 viendrait de −6 − 7… | oui | oui | débloqué |
| 14 (écran 11, vu) | x = 2 | 2 a le bon chiffre, mais on divise 8 par −4… | débloqué | – | ok |
| 15 (écran 15, vu) | x = 3 | Tu as changé un seul membre… | bloqué (par hasard) | – | faux : voir P1 |

Les messages des exercices de fin n'ont pas été testés en situation (aucune erreur sur les 5).

## 4. Prérequis
- Prof : complets pour les exercices ; les relatifs (−22 + 2, −3 − 3) ne sont couverts que par le rappel d'une ligne de l'écran 4 et par le cours « Relatifs ».
- Absents des acquis précédents : aucun relevé.

## 5. Avis
- Prof : cours solide et juste ; justifier l'ordre des opérations, unifier le verbe, préparer les relatifs avant les exercices.
- Designer : 12 captures sur 38 ouvertes ; texte gris peu contrasté, étoile jaune du résultat, question de l'écran 1 dense.
- Game designer : accroche rassurante ; écrans 16-18 en trop ; cinq exercices identiques sans repère de progression ; « Pas tout à fait » répété.

## 6. Outil (pas le cours)
- `cli.ts pas --reponse="1"` échoue (« option --reponse=1 sans valeur ») : il faut `--reponse "1"`. À corriger dans le script.
- Le clavier de saisie n'a pas de parenthèses : l'élève fort relève encore la contradiction avec « jamais deux signes qui se suivent » (écran 15), même constat qu'au cours 3.

## 7. Coût réel
| Poste | Total |
|---|---|
| 3 élèves (un agent chacun, ~26 à 30 tours) | 5,7 M |
| Conversation principale (pilotage, lecture, rapport) | 3,7 M |
| Designer, prof, game designer | 0,6 M |
| **Total** | **9,9 M** |
