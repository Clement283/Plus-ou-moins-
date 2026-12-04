# Audit — détail (pour corriger) — Résoudre ax + b = cx + d (`equations-inconnue-deux-cotes`) — 2026-12-05

**Verdict : orange.**

Branche auditée : `ccr-2c7a57bb-6wlv1d`. Graine : 20261205. Pas de parcours automatiques. Méthode : un agent général Sonnet autonome par élève (fort, moyen, faible), qui joue tout le cours seul avec `cli.ts pas`, puis messages d'erreur renvoyés au moyen et au faible ; prof, designer, game designer en agents généraux Sonnet. Captures : `e2e/captures.spec.ts` (**pleine page** : plusieurs captures dépassent 664 px de haut, ce n'est pas un défaut). Dosage : voir section 1.

## 1. Résumé
- Fort : 0 erreur sur 22 écrans. Moyen : 0 erreur (aucun message d'erreur vu en jeu : le profil « distrait » n'a pas été mis à l'épreuve ; à noter). Faible : 3 erreurs (écran 1 hors note, écran 13, exercice 3 = 4x − 4 = x + 14 puis juste au 2e essai).
- Dosage (`mesures.json`) : 22 écrans (moyenne 29,2), 613 mots (810), 10 questions (12,8), 5 notions (4,6) → léger, bien.
- Les élèves déclarent n'avoir lu que leur fichier de connaissances et n'avoir exécuté que `cli.ts pas` (22, 22 et 24 appels) : déclaré, non vérifiable.
- Les exercices de fin sont tirés au hasard : les élèves et les captures n'ont pas eu les mêmes équations.

## 2. Problèmes, du plus grave au moins grave
### P1 — Règle 3 fausse pour un nombre seul négatif
- Écran 12 : « Règle 3 — Je finis comme avant : je retire le nombre seul, puis je divise par le nombre devant x. » Les écrans 10-12 ne montrent que + 4. Les exercices de fin (4x − 4, 3x − 9, 5x − 2 de l'exemple guidé) demandent d'ajouter. Vu par : prof ; faible (« J'ai ajouté 4 au lieu de retirer », faux au 1er essai sur 4x − 4 = x + 14, puis juste « par chance » : « je ne saurais pas l'expliquer »).
- Correction : « je fais l'opération contraire du nombre seul » + exemple avec « − » à l'écran 10 ou 11.
- Le message d'erreur vu en jeu emploie « terme » (« Un terme a changé de côté sans changer de signe », `packages/engine/src/exercises/resoudre.ts`), mot que la faible ne connaît pas.

### P2 — Regroupement des x non dit
- Écrans 6-8 : « il reste 7x − x » alors que 7x et − x sont séparés par « + 3 » ; « je soustrais les nombres devant x » sans raison. Vu par : prof. Fort : « 3 écrans pour 7 − 1 », rythme lent.
- Correction : une phrase « je regroupe les x » et l'image des sacs.

### P3 — Règle 1 présentée comme générale
- Écran 4 (et 5) : seul le cas « plus de x à gauche » est traité ; pourquoi à droite jamais dit ; 2x + 1 = 5x + 10 donnerait un coefficient négatif. Vu par : fort, prof (l'acquis dit « à gauche »).
- Correction : « on garde les x du côté où il y en a le plus » ou « dans ce cours ».

### P4 — Trois lectures d'affilée
- Écrans 15, 16, 17 : « 5 exercices sans aide » / « 4 exercices justes sur 5, 8 bonnes réponses sur 10 en tout » / « série de validation ». Vu par : game designer, prof, moyen (« sautés en diagonale, aucun critère retenu »), faible.
- Correction : un écran : « 5 exercices, il en faut 4 justes. Sinon, on refait une série. »

### P5 — Négatifs non préparés à l'écran 13
- « 2x + 6 = 2. Que vaut 2x ? » Faible : choisit 2x = 4 (6 − 2, signe oublié). Message « 2 − 6 passe sous zéro : le résultat est négatif, −4 » : « je ne sais pas pourquoi −4 et pas −8 ». Réussi ensuite à l'exercice par mémoire, pas confirmé sur un cas nouveau.
- Correction : ligne de rappel (2 − 6 : on recule de 6 depuis 2).

## 3. Messages d'erreur (`messages.md`, 11 cas ; moyen et faible)
| Cas | Réponse fausse | Faible | Moyen | Verdict |
|---|---|---|---|---|
| 1 | 9 (écran 1) | un peu | un peu | ne dit pas quoi faire ensuite (hors note) |
| 2 | 2 | un peu | un peu | idem |
| 3 | ajoute | oui | oui | bon |
| 4 | A | un peu (« retire 5 tout de suite » perd) | oui | phrase à reformuler |
| 5 | Dans les deux | un peu (« pourquoi seulement la droite ») | un peu | idem |
| 6 | 8 | oui | oui | bon |
| 7 | 9x | oui (« aussi retiré à gauche » flou) | oui | bon |
| 8 | 13x | oui | oui | bon |
| 9 | diviser par 2 | **non** (« trop abstrait ») | un peu | remplacer par un exemple chiffré |
| 10 | 2x = 8 | un peu (2 − 6 seul) | oui | bon |
| 11 | 2x = 4 | un peu (« pourquoi −4 et pas −8 ») | oui | ajouter un repère |
Messages des saisies en lignes vus en jeu (non listés dans `messages.md`) : « Un terme a changé de côté sans changer de signe… » (faible : débloquée, explication fragile), « Cette ligne n'a plus les mêmes solutions… » (vu en capture). `messages.md` ne couvre que les QCM et les trous : les écrans 14 et 18-22 (saisie) n'y sont pas. « Pas tout à fait » ouvre 6 messages sur 10.

## 4. Prérequis
- `prerequis.md` couvre les exercices (retirer/ajouter, relatifs, diviser, 1x « dit dans ce cours »). Le prof signale que le cours 1 (tester une solution, écran 1) et le réordonnancement ne sont pas listés : le premier est faible (l'écran 1 donne lui-même le calcul), le second voir P2. Sa remarque sur « x veut dire 1x » est rejetée : `prerequis.md` dit déjà que c'est dit dans ce cours.
- Mineur : l'`acquis.md` cite « 3x + 3 = 18 », absent du cours (c'est 2x + 4 = 14).
- Le faible n'a que des positifs : le passage sous zéro (écran 13) n'est couvert que par le cours « Relatifs ».

## 5. Avis
- Prof : cours sobre et exact (calculs, retours, distracteurs corrects), mais Règle 3 fausse pour − 4 et étape sautée aux écrans 6-8 ; 14 écrans de leçon pour ~10 recommandés (non vérifié).
- Designer : voir 6. Game designer : rythme 1-13 bon, accroche bonne ; saut brutal à l'écran 14 (3 lignes à écrire), cinq saisies identiques sans repère de progression, « Pas tout à fait » répété.
- Fort : méthode très courte pour lui ; se demande « et si c'est plus grand à droite ? » ; pas de vérification de la solution ; une seule solution négative.
- Moyen : tout juste, textes d'intro sautés ; exercices mécaniques (« ils ne testent pas l'inattention »).

## 6. Affirmations des agents vérifiées
- Designer, « captures plus hautes que l'écran (02, 06, 08, 12, 18, 22) » : **rejeté**. `e2e/captures.spec.ts` prend la page entière (`fullPage`), les tailles 1170 × 2055-2655 sont des pleines pages.
- « Équation B coupée à droite » (capture 08) : **rejeté** : « 5x + 5 = 2x + 17 » tient dans sa carte, marge serrée mais rien de coupé.
- « Panneau Juste ! cache les boutons » (02, 08, 22) : **non confirmé** : c'est le bandeau de retour en bas de la page entière ; à mesurer sur écran réel de 664 px.
- « Phrase de l'écran 1 coupée au milieu de la formule » (« 5x / + 1 = 2x + 10 ») : **confirmé** sur la capture 01, détail.
- « Jaune sur la ligne de résultat » : **rejeté** (jaune = « regarde ici », leçon seulement : règle respectée). « Texte gris peu contrasté » : subjectif, non mesuré.
- Game designer, « aucun message pour 14 et 18-22 » : **partiellement faux** : les messages de saisie existent (vus en jeu et en capture), seul `messages.md` ne les liste pas.
- Prof, « 1x absent des prérequis » : **rejeté** (voir 4). « Règle 3 fausse pour − 4 » : **confirmé** par l'erreur de la faible.

## 7. Coût réel (`scripts/jetons.ts --etapes "Audit cours 5@2026-12-04T07:18:22Z"`, avant écriture des rapports)
| Poste | Total |
|---|---|
| Élèves faible / moyen / fort | 1,9 M / 1,8 M / 1,7 M = 5,4 M |
| Designer, prof, game designer | 0,57 M |
| Conversation principale (commandes, réflexion, lecture, pilotage) | 3,8 M, 29 tours |
| **Total** | **9,8 M** (114 tours au total) |
