---
name: plus-ou-moins-ecrire-un-cours
description: Use when writing, rewriting or reviewing a course (« cours ») of the Plus ou moins app — its lesson screens, small questions, guided example, end exercises, error messages or feedback — for any module, or when a course feels empty, unclear, too long, repetitive, or "just shows examples without explaining". Reads one course sheet (fiche) and fills the app's existing screens; designs nothing visually.
---

# Écrire un cours (Plus ou moins)

## Principe

Un cours **explique juste ce qu'il faut, puis fait faire** : une idée par écran, de vraies phrases, un rythme lent choisi par l'élève (« Suite »), un retour précis sur chaque erreur. **On apprend surtout en faisant** : le cours est court, l'exemple guidé et les exercices de fin portent l'essentiel. L'élève : première spécialité maths, **dyslexique**, connaît les méthodes mais se trompe en calcul ; elle a **besoin des phrases** et de visuel, sans ton enfantin. **Tout se fait sur l'écran** : elle écrit ses étapes (calcul par lignes, résolution ligne par ligne) ; seul ce que l'appli ne sait pas encore lire reste sur brouillon.

Un cours est **du contenu**, pas du design : l'apparence (boutons, couleurs, scènes) est fixée par l'appli. On remplit les écrans existants du catalogue ; on ne touche pas à `apps/web`.

## Ce que tu lis, et rien d'autre

1. **La fiche du cours** (`docs/modules/NN-nom/<id>/fiche.md`, chemin donné dans la demande). Elle contient règles, erreurs, techniques, reprises, niveaux.
2. **Ce qui a déjà été vu** : le `module.md` de **chaque module précédent**, le `module.md` du module courant (**dont ses « Règles de rédaction »**) et les **`acquis.md` des cours précédents** (`docs/modules/NN-nom/<id>/acquis.md` ; pour un cours sans `acquis.md`, les 12 premières lignes de sa `fiche.md`). Adapter le cours à cela : vocabulaire déjà donné, techniques déjà connues.
   La **grille de qualité** `docs/modules/norme-qualite.md`, si elle existe : le cours doit respecter chaque critère.
3. `references/catalogue-ecrans.md` : tous les écrans, scènes, actions, questions, signatures.
4. `references/gabarit-cours-guide.ts.txt` : **le cours type** (cours 2 du module Équations, validé par le porteur du projet le 2026-11-26 avec les cours 1 à 6), à copier. `references/gabarit-cours.ts.txt` est l'**ancien déroulé** (série de pratique, deux exemples) des cours du module Relatifs : ne plus le copier pour un nouveau cours.

**Ne pas ouvrir** : `docs/validation/` (archives), maquettes, snapshots, `types.ts`, `shared.ts`, le code des cours précédents, autres skills. Un doute précis se règle par un `grep` ciblé, jamais par une lecture entière. Si la fiche manque ou contredit le catalogue, le dire au lieu de deviner.

## Déroulé guidé (le gabarit le respecte)

**8 à 12 écrans pour apprendre** (tout ce qui précède l'annonce de la fin), **9 en visant**. **Jamais plus de 2 étapes de lecture d'affilée sans action**, **jamais plus de 2 écrans du même type d'affilée**. Le nombre de règles (1 à 3) change, la forme non.

1. **Accroche** (2 phrases) + question pour deviner (`decouverte`, ne compte pas). Court : elle donne envie et pose le problème.
2. **Par règle nouvelle** : explication pas à pas (2 ou 3 étapes, 5 au plus ; une action ; la dernière pose l'encadré). **Chaque règle montre un cas nouveau** : ne jamais refaire l'exemple de l'écran d'avant (balance, puis « opération contraire » sur les mêmes nombres).
3. **Petites questions** (`small`) : **une par règle nouvelle au plus, 2 en tout**, sur le cas nouveau de la règle. Pas de petite question qui redit l'écran précédent.
4. **Comparer deux cas** : **seulement si deux cas se confondent vraiment** et que la différence change quelque chose (x + 3 = 7 contre x − 3 = 7 : retirer ou ajouter). Jamais une comparaison décorative (un + contre un ×, un calcul à vérifier contre un calcul à trouver). **Pas d'écran non plus si les écrans de la règle ont déjà montré les deux cas l'un après l'autre** (x ≥ 6 puis x > 6, puis x > 7 contre x ≥ 7 : la même chose avec d'autres nombres) : le remplacer par une question pour deviner avant la règle. Sinon, pas d'écran. Toujours `inPlace: true`, une phrase d'introduction, `note: ''`, deux lignes de conclusion, messages d'option d'une phrase.
5. **Exemple guidé** : **l'écran des exercices de fin**, avec l'aide du cours affichée d'office (`guided: true`), non noté, **un seul**. Il montre un cas que les écrans de leçon n'ont pas montré (résultat négatif…).
6. **Annonce de la fin** (`annonceFin()`, texte fixe) puis **5 exercices de fin**, générés, niveau 1, **uniquement la méthode de ce cours**, **avec les écrans qui font écrire** : `resoudre` (équations et inéquations), `calculer` (remplacer x et calculer par lignes). Une saisie d'un seul coup n'est qu'un format de révision. Dans le `CourseDef` : `endExercises: { count: 5, kind: 'saisie', mix: ['resoudre', …5 fois] }` **et** `formats: ['saisie', 'resoudre', 'resoudre']` (ou `'calculer'`), sinon la révision, l'entraînement et le calcul « du même genre » après une erreur retombent sur une saisie ; `customQuestion` renvoie la bonne question pour chaque type.
7. **Fiche mémo** : règle, 1 ou 2 exemples, l'erreur à éviter, technique principale.

**Il n'y a plus** de série de pratique de 4 questions, de deuxième exemple guidé, ni d'« Autres façons de faire » : les exercices et l'indice jouent ce rôle. (Les cours du module Relatifs, déjà en ligne, gardent l'ancien déroulé : ne pas les « corriger » sans demande.)

**Répétition (règle dure)** : un même geste (« on retire le même nombre des deux côtés », « on compte les − ») est montré **2 ou 3 fois au plus dans tout le cours** : une fois au début, une fois au milieu, au plus une fois vers la fin. **Jamais 3 écrans d'affilée qui disent la même chose.** Avant de garder un écran, se demander ce qu'il apprend que les autres n'ont pas déjà appris ; sinon, le supprimer.

**Exercices de fin variés** : lister les formes de la fiche (chaque symbole, un +∞, une borne négative, x des deux côtés…) ; le générateur les **fait tourner** (la forme dépend du rang de l'exercice) au lieu de tirer au hasard : les 5 exercices ne sont jamais tous du même cas, et chaque forme est entraînée au moins une fois.

Le niveau du générateur agrandit les nombres **et** allonge le calcul quand le cours s'y prête, sans dépasser la largeur d'un téléphone (en cas de conflit, la largeur gagne : le dire dans « Choix faits »).

## Étapes interactives

Une action remplace « Suite » : erreur → message court, elle réessaie, rien n'est noté.
- **Phrase à trous** : remplace une phrase de l'explication, **un seul trou**, des choix qui se lisent dans la phrase (« Un bond de −3 va vers la [gauche | droite]. »), jamais des valeurs nues ; **la phrase ne contient pas la réponse ni ce qui la donne** (« Contre ∞, le crochet tourné à l'opposé est [ouvert | fermé] » donne la réponse : écrire « −∞ n'est pas un nombre : son crochet est [ ? ] »).
- **Ce qui se touche se voit** : pastilles visibles, consigne écrite au-dessus, cibles de 44 px au moins.
- **Une phrase à la fois** (`unePhrase: true`, toujours) : « Suite » remplace la phrase ; **la scène porte la continuité**, chaque phrase se comprend seule ; ce dont la phrase parle est surligné (`hl`) dans la scène.

## Règles de forme (toutes obligatoires)

| Sujet | Règle |
|---|---|
| Écran | Jamais vide : une **scène** occupe le haut dès la 1re étape et se transforme. |
| Texte | Phrases courtes et complètes, **gras** sur l'idée clé. **Chaque règle est expliquée** (d'où elle vient, ce qu'elle évite, une image…), jamais posée seule. **Mots simples, avec un exemple concret** (test : un adulte qui ne fait pas de maths comprend) : **chaque phrase qui donne une règle est suivie, sur le même écran, d'un exemple avec de vrais nombres** (« C'est une borne, avec son signe : dans x < −3, la borne est −3, pas 3. ») ; à la relecture, une phrase de règle sans nombre à côté est à compléter. **Un mot est défini avant d'être demandé** : jamais un mot nouveau (fermé, ouvert, borne…) dans une question ou un trou avant l'écran qui l'explique ; la définition ne vient pas dans le retour qui suit la réponse. **Une idée, un seul mot : celui du programme** (borne incluse / exclue, pas « comprise », « gardée », « fermé »…). Quand plusieurs mots disent la même chose, on garde le mot mathématique et on s'y tient dans tout le cours ; une image est permise en plus (« le crochet se tourne vers le 6 »), jamais à la place du mot. Si la fiche impose plusieurs mots pour une idée, en choisir un et le dire dans « Choix faits ». **On n'annonce pas l'écran suivant** (« les crochets viennent à l'écran suivant » peut être faux : écrire « plus loin ») et **la scène n'affiche rien qui n'est pas encore expliqué** (pas de crochets, de signe, de notation avant l'écran qui les explique). **Un même verbe ne désigne jamais deux actions** (« enlever » pour retirer et pour ajouter : dire « annuler », puis retirer ou ajouter). **Varier les tournures** d'un écran à l'autre et d'un cours à l'autre : l'élève fait des dizaines de cours, une même formule (« parce que… », « Pas tout à fait »…) répétée partout lasse. Titre, phrase et encadré ne se répètent pas ; **un message n'est écrit qu'une fois par écran** (pas de « Juste » dans l'écran puis encore en bas). Pas d'abréviation (« ex. », « cf. »). **Pas de phrase « … se lit … »**, sauf une fois pour prononcer un symbole qui ne se devine pas (−∞ : « moins l'infini »). **Le sens d'un symbole est donné la première fois qu'il sert**, dans une phrase normale avec un exemple (« Dans x ≥ 4, le 4 est une solution : ≥ veut dire plus grand ou égal. »). |
| Rythme | L'élève avance avec « Suite » ; rien ne défile seul. |
| Couleurs | Jaune = « regarde ici » (leçon seulement). Vert / rouge **seulement après une réponse**, **jamais d'indice par la couleur pendant une question**. Une scène affichée pendant une question est neutre (grise). Négatifs orange, positifs bleu dans les calculs de nombres ; **dans les équations, tout reste noir** (indigo pour l'opération faite, orange pour un sens d'inégalité qui change). |
| Réponses | **Choix dans l'ordre naturel** (A avant B, 2 avant 3) : seule la bonne réponse change de place, jamais l'ordre des cas. Tout ce qu'on touche est **en bas de l'écran** ; la manière de répondre est **écrite dans la consigne**. **Chaque exercice est résolvable avec ce que l'appli donne à l'élève** (clavier, boutons, écrans) : relire la réponse attendue, touche par touche. |
| Écrire ses étapes | Les exercices de fin acceptent **toute ligne juste**, quelle que soit la méthode (plusieurs opérations d'un coup, x à droite…) ; seule une ligne recopiée est refusée. L'opération faite s'affiche sous la ligne, la méthode du cours est donnée par l'indice (marqué « avec aide ») et par « Voir la méthode du cours ». |
| Retours d'erreur | **Chaque mauvaise réponse prévisible a son message**, qui **montre l'écriture juste** (« 9[ », « +∞[ », « x = −4 »), à la place qui sonne le mieux dans la phrase, et qui **nomme ce qui est faux** (la valeur, le signe, le crochet…) et **dit quoi faire** ; jamais la règle générale seule, jamais « Regarde… » sans dire quoi. **Vérifier aussi le message affiché quand l'erreur n'est pas reconnue** (message de secours du moteur) : il doit être vrai dans tous les cas. Exemple : « Le crochet de −5 doit être fermé : −5 est compris. » Question pour deviner ratée : titre « Pas tout à fait, et c'est normal. », puis un message qui ne le répète pas. **Un retour est concret** : il nomme le cas en toutes lettres (« Seul le crochet de 7 change : > l'ouvre, ≥ le ferme »), jamais un mot abstrait sans exemple (« elles montent vers +∞ »). **Les débuts de message varient** : deux messages sur six au plus commencent par les mêmes mots (« Pas tout à fait… »). **Chaque message de retour est relu avec sa réponse** : un « Oui » sur une réponse fausse, un « Non » sur la bonne, un « seuls » ou « toujours » abusif sont des fautes (relire chaque option d'une question à choix, une par une : le message dit-il la même chose que la réponse ?). |
| Tolérance | Dans le cours qui enseigne une règle, aucune erreur sur cette règle n'est tolérée. |
| Fin ratée | Dit **quoi** a manqué et **quoi relire** : `ErrorDef.rule` rempli pour chaque erreur reconnue (`partIndex` = place de l'écran d'étapes de la règle dans `parts`). |
| Déjà codé | Repassage des questions ratées, sons, notation : ne rien réinventer. |
| Écriture des calculs | Un nombre négatif est entre parenthèses, sauf s'il est le premier terme : −3 + (−5), 4 × (−7). |
| Niveaux | Propres à chaque cours : même méthode, plus difficile (nombres plus grands, plus de termes…). Le cours dit ce qui change. |
| Calcul-piège | Un par erreur reconnue, **sans sortir des nombres du niveau**. |
| Réponse hors liste | Classée « autre », avec l'explication générale du cours. Deux erreurs possibles : la première de la liste gagne. Les erreurs d'écriture (moins après le nombre, double signe…) sont vérifiées avant. |

À ne pas faire : un écran sans phrase ; un exemple guidé sans le calcul de départ ; un calcul découpé en boutons ; un cours où elle lit plus qu'elle ne fait ; trois écrans qui disent la même chose ; une comparaison où rien ne se confond ; une phrase à deux trous.


## Ce que l'audit vérifiera (à respecter dès l'écriture)

Un cours est audité quand `docs/audits.md` le demande (étape 8 de la Méthode). L'audit **confirme** : un cours écrit selon ce skill doit revenir **vert**. Vérifier soi-même, avant l'audit :
- **Ça marche** : sans erreur, le cours finit « validé » ; en se trompant toujours, jamais ; chaque mauvaise réponse a son message (parcours automatiques à 4 profils).
- **Juste dans tous les cas** : lister les formes que prennent les exercices (signes, zéro, place ou nombre d'inconnues…) ; essayer chaque règle et chaque phrase sur chacune ; chaque forme des exercices est montrée au moins une fois dans la leçon. Chaque phrase, exemple, encadré et message est exact, sans abus.
- **Conforme** : le cours enseigne ses acquis (fiche), ni plus ni moins, avec les mots et notations du programme de seconde ; rien d'utilisé avant d'être expliqué.
- **À la portée d'un élève de 15 ans**, dyslexique : phrases courtes ; **un mot nouveau par écran au plus**, expliqué à sa première apparition ; **tout ce que fait le cours est dit en clair** (chaque passage d'une ligne à la suivante, chaque changement d'idée : rien ne se fait « dans la tête »).
- **Écran de téléphone** (390 × 664) : rien ne déborde en largeur ; un écran de leçon tient sans faire défiler (40 px au plus) ; **90 mots au plus par écran** ; la bonne réponse des questions à choix **change de place** d'une question à l'autre.
- **Couleurs** : la règle du tableau ci-dessus, sans exception (aucune couleur qui donne la réponse pendant une question).
- **Intuitif et agréable** : à chaque écran on sait quoi faire sans réfléchir ; l'accroche donne envie ; un message d'erreur aide, ne juge pas, et **ne se répète pas à l'identique** d'un exercice de fin à l'autre quand l'erreur diffère ; l'élève qui se trompe souvent repart toujours.
- **Pas de design nouveau** : on réutilise les écrans du catalogue. Le coût d'un cours est de l'écriture, pas du design.

## Méthode

La qualité d'abord, mais **court** : un cours compte une quinzaine d'écrans, exercices compris.

**Modèle : Sonnet.** Si la conversation tourne sur un autre modèle (Opus, par exemple), **confier l'écriture à un assistant lancé avec l'outil Agent, `model: "sonnet"`**. Si la conversation est déjà sur Sonnet, écrire le cours directement.

- **Un assistant peut écrire deux cours à la suite** : le 2e coûte moins (documents lus une fois). Le coût se mesure avec `scripts/jetons.ts` (étape 9), pas avec le compteur affiché à la fin d'un assistant (il ne donne que la taille de sa mémoire au dernier tour).
- **Plusieurs assistants en parallèle** : possible si chacun a **son propre espace de travail** (`isolation: "worktree"`) et **part de la branche en cours** (leur message demande `git merge --ff-only <branche>` avant tout, puis `npm ci`) ; chacun commite sur sa branche sans pousser ; la conversation principale fusionne et résout à la main les conflits de `essais/index.ts`.
- Son message contient : le chemin de la fiche (ou la demande de l'écrire), les chemins des `module.md` et des cours précédents à lire, la consigne d'appliquer ce skill, les décisions du porteur du projet déjà prises, la consigne de ne pas toucher aux fichiers communs (ou de le dire), et de rendre un compte rendu court. La conversation principale relit le compte rendu, lance `npm test` et décide de la suite.

1. Lire la fiche, le catalogue, le gabarit guidé.
2. Écrire `packages/engine/src/courses/<module>/nom-du-cours.ts` en **un seul `Write`**, copié du gabarit guidé.
3. L'inscrire dans l'`index.ts` du dossier (import + liste).
4. Écrire `packages/engine/test/courses/nom-du-cours.test.ts`, court : seulement ce qui dépend des maths du cours (`propertyChecks` pour le générateur et les calculs-pièges ; un test par message de `feedbackText`). La **forme** (nombre d'écrans, lectures d'affilée, règles des erreurs, pastille, exemple guidé, exercices de fin) est vérifiée **automatiquement** par `test/courses/contract.test.ts` pour tout cours `unePhrase`. **Aucun test de texte, aucun instantané** : le porteur du projet relit chaque cours.
5. `cd packages/engine && npx vitest run test/courses/nom-du-cours.test.ts test/courses/contract.test.ts 2>&1 | tail -15` ; corriger ; recommencer.
6. **Acquis et prérequis**, dans le dossier du cours (formats ci-dessous) :
   - `acquis.md` : ce que l'élève sait faire à la fin, une compétence vérifiable par ligne avec un exemple (« ## Je sais faire »), puis « ## Mots nouveaux » (mot : sens en mots simples).
   - `prerequis.md` : ce que le cours utilise **sans l'enseigner**. Reprendre **chaque exercice** (leçon, exemple guidé, exercices de fin, tous niveaux) et se demander « que faut-il savoir faire pour réussir ça ? ». Une ligne par point, avec un exemple et l'origine : `— *Module › titre du cours*` (une ligne d'un `acquis.md` précédent) ou `— *collège*`. **Un prérequis qui n'est dans aucun `acquis.md` précédent ni du collège est un trou** : le rappeler dans le cours ou le signaler au porteur du projet.
   - Compléter la section « Points importants » en haut de la fiche (pièges, écarts et choix, « Dans l'appli » ; format dans `modele-fiche.md`) ; si c'est le dernier cours du module, compléter aussi le `module.md`.
6 ter. **Captures du téléphone avant le go** : `CAPTURE_COURSES=<id> npx playwright test captures`, puis regarder **chaque** écran (390 × 664) : la phrase clé et les choix tiennent sans passer sous le bouton, rien ne déborde ; **regarder aussi les écrans de retour** (le bandeau vert ou rouge reste dans l'écran de 664 px). Les images sont dans `captures/`, ignoré par git : ne pas les commiter. Corriger avant d'écrire au porteur du projet ; l’audit de la v2 du cours 7 a trouvé deux débordements (écrans 1 et 12) faute de cette étape.
6 bis. **Go du porteur du projet sur le contenu, avant tout test du cours** : lui envoyer un résumé de 10 lignes au plus, puis **s'arrêter et attendre sa réponse** :
   - ce qu'on apprend (les règles, en une phrase chacune) ;
   - ce qu'on retient (la fiche mémo) ;
   - le déroulé (accroche, nombre d'écrans, petites questions, exercices de fin) ;
   - les choix faits sans document.
   Il corrige ou valide ; sans son go, ne lancer ni parcours ni audit.
7. Après le go, la suite complète une fois : `npm test 2>&1 | tail -8`. Si le cours allonge le calcul, vérifier la largeur du téléphone comme `apps/web/test/c05.test.tsx`. Puis les **parcours automatiques** du cours : `PARCOURS_COURSES=<id> npm run parcours 2>&1 | grep -E "✓|✘|passed|failed"` (4 profils verts ; lire `parcours/<id>.md` : défilement, mots, place de la bonne réponse, messages répétés) ; corriger avant l'audit.
8. **Audit, si `docs/audits.md` le demande** (lire son en-tête : rythme et compteur). Pas d'audit demandé : ajouter la ligne « pas d'audit » du cours et le compteur + 1, puis passer à l'étape 9. Audit demandé : appliquer `plus-ou-moins-tester-un-cours-avec-des-eleves` sur le cours, **depuis la conversation principale**, avec des sous-agents neufs (jamais l'assistant qui a écrit le cours : un œil neuf). Rapport `docs/modules/NN-nom/<id>/tests/AAAA-MM-JJ-audit.md` (résumé de 30 secondes pour le porteur du projet) et `…-audit-detail.md` (détail pour corriger). Verdict vert : continuer. Orange ou rouge, deux go du porteur du projet :
   1. **Avant de corriger** : le résumé de l'audit (captures annotées des écrans à modifier) ; il dit oui ou non pour chaque écran. Ne corriger **que ce qu'il valide**.
   2. **Après avoir corrigé, avant tout push** : lui montrer la capture de chaque écran modifié (`CAPTURE_COURSES=<id> npx playwright test captures`, seulement les écrans touchés). **Rien n'est poussé sur GitHub sans ce go.** Puis relancer les parcours, commit, push. **On ne refait pas l'audit** (élèves, prof, designer, game designer) après les corrections, sauf demande : GitHub rejoue tous les cours à la pull request. **Sans ce rapport, les tests de la pull request sont rouges** (garde-fou GitHub).
9. **Jetons** : noter l'heure (`date -u +%FT%TZ`) **au début** du travail, **au début de l'audit** et **au début des corrections** ; à la fin :
   ```bash
   npx tsx scripts/jetons.ts --etapes "Écriture@<h1>,Audit@<h2>,Corrections@<h3>"
   ```
   Le tableau (par étape : lecture, écriture, commandes, chaque sous-agent) va dans le compte rendu au porteur du projet et dans la section 7 du détail de l'audit (une ligne de coût dans le résumé).
10. Rendre compte en quelques lignes : écrans, choix faits sans document, verdict de l'audit, jetons, reste à faire. Mise en ligne **par lot** de cours. Même échec 3 fois de suite : s'arrêter et le dire.
11. **Avant de dire qu'une pull request est « à jour », lire son état** (`merged`). Si elle a été fusionnée, tout ce qui est poussé ensuite sur la branche n'est dans aucune pull request : remettre la branche à jour avec `main` (`git merge origin/main`) et ouvrir une **nouvelle** pull request. Un cours n'est « en ligne » que lorsque le commit du build, affiché en bas du suivi, est celui de `main`.

## Mode maquette (rare)

Seulement si la fiche signale un **nouveau type d'écran** (« Hors catalogue ») ou si le porteur du projet le demande. Copier la plus récente maquette de `docs/design/ecrans/` (`equations-resolution-ligne.html` : états du clavier, de la feuille de lignes, de l'indice), ne rien coder avant validation, puis coder la brique (`apps/web/src/components`, design system `docs/design/design-system/README.md`) avec ses tests **et** ajouter une ligne au catalogue, pour que les cours suivants la réutilisent. Pour **voir** un cours ou une maquette : monter les vrais écrans sur une page de test temporaire (`ActivityScreen` avec `courseRunItems`), prendre des captures avec Playwright (bonne réponse cochée à chaque écran), les assembler dans une page de comparaison ; supprimer la page de test ensuite.
