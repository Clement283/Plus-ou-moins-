# Élèves IA — tester la compréhension d'un cours (conception)

Date : 2026-11-27, révisée le 2026-12-03 après le premier essai (`docs/modules/02-equations-inequations/tests/equations-tester-solution-2026-11-27.md`, à déplacer, voir « Dossiers »). Décidé avec Clément en séance de questions.

## Pourquoi

Les nouveaux cours sont parfois difficiles à comprendre : phrases compliquées, mots trop difficiles, cours trop lourd ou trop léger, messages d'erreur qui ne font pas avancer. Clément veut que **plusieurs élèves différents** essaient chaque cours et qu'un **prof de maths** le relise, pour juger si le cours est logique et compréhensible, puis décider lui-même quoi corriger.

But à terme : une **norme qualitative des cours**. On l'établit en testant et corrigeant des cours jusqu'à **2 modules entiers validés** ; ensuite chaque nouveau cours est testé contre cette norme. Le qualitatif prime : chaque écran doit valider quelque chose, chaque message d'erreur doit permettre d'avancer.

Ce n'est **pas** un test « le cours est-il cassé » : ce rôle reviendra plus tard à des bots programmés (sans IA) lancés par `npm test`. Hors de ce document.

## Objectifs

- Faire suivre un cours par **3 élèves IA** (fort, moyen, faible) **comme dans l'appli**, et le faire relire par **un prof de maths IA**.
- Donner à chaque cours **deux documents** : ce qu'on y apprend (`acquis.md`) et ce qu'il faut savoir avant (`prerequis.md`).
- Produire **un rapport par cours**, gardé dans son dossier, avec l'historique des tests.
- Construire une **grille de qualité** (la norme), validée par Clément, à partir des tests.

## Hors objectifs

- Vérifier l'exactitude des calculs ou que le cours fonctionne (tests du moteur, futurs bots programmés).
- Juger le visuel. Tester dans le navigateur. Faire tourner les élèves IA sur GitHub.

## À éviter absolument

- **Un élève faible qui comprend tout** parce qu'une IA fait semblant d'être faible : connaissances écrites, règle stricte.
- **Un élève qui apprend ailleurs que dans le cours** : il ne lit jamais la fiche.
- **Modifier un cours sans le go de Clément.** Le rapport propose ; Clément décide ; la correction se fait avec `plus-ou-moins-ecrire-un-cours`.
- **Une norme figée sur des cours défectueux** : la grille et les repères ne viennent que de cours corrigés et validés.

## Dossiers (décision de Clément)

Un dossier par module, un sous-dossier par cours, qui contient **tous** ses documents :

```
docs/modules/02-equations-inequations/
  module.md
  equations-tester-solution/
    fiche.md        ← ancien docs/modules/02-equations-inequations/equations-tester-solution.md
    acquis.md
    prerequis.md
    tests/AAAA-MM-JJ.md
docs/modules/norme-qualite.md   ← la grille (quand elle existe)
```

Tous les cours existants sont déplacés (Relatifs compris ; les cours 0 à 3 sans fiche n'ont que `acquis.md`). Les références aux anciens chemins sont mises à jour : `CLAUDE.md`, `docs/modules.md`, les skills `plus-ou-moins-creer-un-module-de-cours` et `plus-ou-moins-ecrire-un-cours` (et son modèle de fiche), les commentaires d'en-tête des fichiers de cours (`// Fiche : …`), la note de `contract.test.ts`, le plan d'avancement.

## Les deux documents d'un cours

- **`acquis.md` — ce que j'ai appris** : ce que l'élève sait faire à la fin, en phrases courtes et vérifiables, une par ligne (« Je remplace x par le nombre, entre parenthèses s'il est négatif. »). Mots nouveaux du cours listés à part.
- **`prerequis.md` — ce qu'il faut savoir avant** : ce que le cours utilise sans l'enseigner, une ligne par point, **avec le cours d'origine** (« Soustraire un négatif : 9 − (−28) = 9 + 28 — *Relatifs › Soustraire* ») ou « collège ».

Écrits et tenus à jour **pendant la création du cours** (skill d'écriture). Pour comprendre un cours, ou écrire le suivant, on lit ces deux documents en premier. La partie « Points importants » de la fiche ne garde que les pièges et les choix d'écriture (les acquis ne sont pas écrits deux fois).

Règle de cohérence : **chaque prérequis doit se trouver dans les acquis d'un cours précédent, ou être du niveau collège** ; sinon c'est un trou. Pour écrire les prérequis, on reprend chaque exercice du cours et on se demande « que faut-il savoir faire pour réussir ça ? » ; le prof IA vérifie la liste.

## Ce qu'on teste

1. **Phrases et mots difficiles** : phrase trop longue, deux idées, mot inconnu ou trop compliqué, consigne ambiguë.
2. **Dosage : trop lourd ou trop léger** : trop de choses nouvelles ou d'écrans — ou presque rien appris.
3. **Trous** : un exercice demande ce que ni la leçon ni les prérequis ne donnent.
4. **Messages d'erreur** : est-ce que le message permet d'avancer ?
5. **Incohérences** : mot ou notation qui change, mot utilisé avant d'être expliqué, règle contredite.

## Approches envisagées

| Approche | Pour | Contre |
|---|---|---|
| Jouer dans la vraie appli (navigateur) | Le plus proche du réel | Millions de tokens, lent |
| Lire tout le cours d'un coup, messages à la fin (premier essai) | Bon marché | Ne montre pas si un message fait avancer à l'écran suivant |
| **Suivre le déroulé de l'appli en texte, message juste après chaque réponse** — **choisie** | Fidèle là où ça compte (qualitatif) ; moteur réel pour l'ordre et les corrections | Un aller-retour par question : il faut un élève léger pour tenir le coût |

## Comment ça marche

### Le cours en texte et le déroulé réel

Un script (`scripts/eleves/`, TypeScript, `tsx`, tests Vitest dans `npm test`) **pilote le vrai déroulé de l'appli** : `createActivity` / `current` / `answer` sur `courseRunItems(course, rng)`. À chaque pas il écrit l'écran courant **en texte** (titres, consignes, blocs, choix **mélangés comme dans l'appli**, dessins décrits en une ligne), sans jamais la bonne réponse. Après une erreur, la question « du même type » revient plus loin, comme pour un vrai élève : on voit si le message a fait comprendre.

La réponse de l'élève (texte) est convertie au format `Answer` et jugée par la correction de l'appli (`checkAnswer`, `feedbackFor`, `feedbackText`, juges des tableaux, `judgeTypedCalcLine` ligne par ligne pour « Calculer par lignes ») : l'élève reçoit **le vrai message**.

### Le déroulé d'un élève, pour un cours

1. L'élève reçoit l'écran courant. Écran d'explication : il dit en une ligne ce qu'il a compris (ou pas, en citant), puis « suite ». Question : il répond, plus une ligne de ressenti.
2. Faux : il reçoit le vrai message, dit s'il l'aide (oui / un peu / non, en citant ce qui coince), et le déroulé continue comme dans l'appli.
3. On note pour chaque message : **débloqué** (juste ensuite et sait dire pourquoi), **juste par hasard**, **toujours bloqué**.
4. Fin du cours : « ce que j'ai appris de nouveau ».

Chaque élève passe **une fois**. Les 3 élèves et le prof travaillent en parallèle.

### Vérifier tous les messages

Les élèves ne déclenchent que les erreurs qu'ils font. En fin de cours, on montre à l'élève **faible** et à l'élève **moyen** chaque erreur typique connue de chaque question (`errors`/`wrongValues`, erreurs prévues des étapes) : « tu as répondu −5, voici le message : comprends-tu pourquoi c'est faux et quoi faire ? ». Chaque message du cours reçoit un verdict.

### Les personnages

Sous-agents **légers** : un type d'agent du projet (`.claude/agents/`), **sans outils**, consigne courte, modèle **Sonnet**. L'orchestrateur leur donne le texte ; ils ne lisent aucun fichier. Le prof, lui, a la lecture de fichiers.

Ce que l'élève sait déjà : les **acquis des cours précédents** (`acquis.md`), tirés au hasard avec une graine notée dans le rapport :
- **Fort** : 90 %. Lit vite et bien, repère les ambiguïtés. S'il bloque, c'est le cours.
- **Moyen et distrait** : 50 %. Saute les longs textes, répond vite ; pas les mots techniques vus une seule fois.
- **Faible** : 25 % + bases du collège ; erreurs de signes, priorités floues ; décroche au-delà de ~15 mots ou de deux idées par phrase.

Règle stricte : tout mot ou notion ni retenu ni expliqué plus tôt dans ce qu'il a lu est inconnu, et il le signale en citant la phrase. Dans le cours testé, il n'apprend **que par ce qu'il lit**.

**Prof de maths** : lit le cours en texte avec `fiche.md`, `acquis.md`, `prerequis.md` et `module.md`, sans le jouer, sans les rapports des élèves. Il juge : le cours enseigne-t-il ses acquis, ni plus ni moins ; les prérequis sont-ils complets (chaque exercice repris) et tous dans des acquis précédents ; mots et notations conformes au programme de seconde ; ordre logique ; nombre de notions nouvelles.

### Le dosage

Le script compte écrans, mots et questions ; les notions nouvelles se comptent dans `acquis.md`. Repère : la moyenne de **tous** les cours, recalculée à chaque lancement — jusqu'à ce que la norme existe ; ensuite, les repères de la norme.

### Le rapport

Un par cours : `docs/modules/NN-nom/<cours>/tests/AAAA-MM-JJ.md`, commité ; pour un lancement de module, plus `docs/modules/NN-nom/tests-module-AAAA-MM-JJ.md` (problèmes qui traversent plusieurs cours). Avant un nouveau test, la méthode lit le dernier rapport du cours.

Contenu, dans l'ordre :
0. **Depuis le dernier test** (s'il y en a un) : corrigé, encore là, nouveau.
1. **Résumé** : chaque élève (réussite, où il a décroché) ; dosage comparé aux repères ; une fois la norme écrite, **critères de la grille respectés ou non**.
2. **Problèmes, du plus grave au moins grave** : écran, phrase exacte, type (un des 5 points), élèves concernés, pourquoi, réécriture proposée.
3. **Messages d'erreur** : tableau message par message (débloqué / par hasard / bloqué / pas aidé).
4. **Prérequis** : manquants, ou absents des acquis précédents.
5. **Avis du prof.**
6. **Annexe** : parcours de chaque élève (une ligne par écran), acquis précédents oubliés par chacun.
7. **Coût réel** : tokens et actions de chaque sous-agent.

### La norme (grille de qualité)

`docs/modules/norme-qualite.md` : critères tirés de ce que les tests montrent (exemples du premier essai : tout mot technique expliqué avant usage ; tout ce que demandent les exercices est enseigné ou en prérequis ; un message d'erreur dit ce qui est faux et quoi faire, pour la bonne opération ; une question ne se réussit pas en recopiant la phrase d'au-dessus ; dosage dans une fourchette), avec les **valeurs repères** des cours validés. Validée par Clément, enrichie à chaque cours validé, figée quand 2 modules entiers sont validés. La skill de test vérifie chaque critère ; la skill d'écriture la lit.

### La méthode enregistrée

Skill `.claude/skills/plus-ou-moins-tester-un-cours-avec-des-eleves/`. Clément dit « teste le cours X avec les élèves » ou « teste le module Y ». Rapport seulement. Ligne dans `CLAUDE.md`. La skill `plus-ou-moins-ecrire-un-cours` est mise à jour : écrire `acquis.md` et `prerequis.md` pendant la création, les lire en premier, lire la grille.

## Ordre de travail (décision de Clément)

1. **Le cours 1 du module 2** (« Tester si un nombre est solution ») : acquis des 9 cours Relatifs (rédigés à partir de leurs fiches et de leur code, relus par Clément) ; les deux documents du cours 1 ; corrections du cours d'après le premier rapport, avec son go ; nouveau test. Si l'outil dit « c'est bon » et que Clément est d'accord, **l'outil est validé**. Coût réel mesuré sur ce cours.
2. **2 cours**, relecture.
3. **Un peu plus de cours**, jusqu'à **2 modules entiers validés** : la skill est alors presque parfaite et la norme figée.

## Laissé au constructeur

- La forme exacte du texte d'écran et des descriptions de dessins.
- Le découpage des scripts et leurs tests.
- Le texte précis des consignes de rôle, dans le respect des profils et de la règle stricte.
