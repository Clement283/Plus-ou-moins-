---
name: plus-ou-moins-tester-un-cours-avec-des-eleves
description: Use when auditing a course of the Plus ou moins app before its pull request, when docs/audits.md asks for it (step of plus-ou-moins-ecrire-un-cours), when Clément asks to test or audit a course or a module (« teste le cours X avec les élèves », « audit du module Y »), or to re-test a course after corrections. Automated runs (4 profiles), three simulated students, a maths teacher (correct, on programme, readable at 15), a designer (screenshots) and a game designer (intuitive, pleasant) review it; a report with a verdict is written in the course folder. Report only: never modifies a course.
---

# Auditer un cours (élèves IA, prof, designer, game designer)

L'audit **confirme** qu'un cours déjà écrit selon `plus-ou-moins-ecrire-un-cours` est bon : le plus souvent, il revient **vert**. Il juge tout le cours :
- **le fond** : 3 élèves (`eleve-ia` : fort, moyen, faible) suivent le cours **comme l'appli le déroule**, en texte, avec le vrai message d'erreur juste après chaque réponse ; un **prof de maths** vérifie que c'est juste, conforme à la fiche et au programme, à la portée d'un élève de 15 ans ;
- **la forme** : un **designer** relit les captures (couleurs, lisibilité, mise en page) ; un **game designer** dit si c'est intuitif et agréable.

**Rapport seulement : on ne touche à aucun cours**, Clément décide (correction ensuite avec `plus-ou-moins-ecrire-un-cours`).

Ce qu'on cherche : 1. phrases et mots difficiles ; 2. dosage trop lourd ou trop léger ; 3. trous (un exercice demande ce que ni le cours ni les prérequis ne donnent) ; 4. messages d'erreur qui ne permettent pas d'avancer ; 5. incohérences (mot ou notation qui change, mot utilisé avant d'être expliqué) ; 6. erreurs de maths ; 7. forme (couleurs, lisibilité, écran trop long) ; 8. cours peu intuitif ou décourageant.

Fichiers : `profils.md` (les 3 élèves), `prof.md`, `designer.md`, `game-designer.md` (consignes), `rapport.md` (modèle). Commandes : `npx tsx scripts/eleves/cli.ts …` (code dans `scripts/eleves/`).

**Couleur de chaque point** (trois questions, dans l'ordre ; noter la couleur et sa raison dans le rapport) : 🔴 **rouge** : un élève peut-il apprendre une chose fausse, ou rester bloqué ? (erreur de maths à l'écran, cours qui plante, élève faible sans issue) ; 🟠 **orange** : un élève risque-t-il de se tromper ou de mal comprendre à cause du cours ? (message qui n'aide pas, étape sautée, mot pas expliqué, règle incomplète) ; 🟢 **vert** : la correction rendrait-elle seulement le cours plus agréable ? (répétition, écran un peu long, couleur). **Verdict** en tête du rapport = la couleur du point le plus grave. Le fichier du rapport finit par `-audit.md` : le garde-fou GitHub le cherche quand `docs/audits.md` marque le cours « audité ».

**Jetons** : noter l'heure de début (`date -u +%FT%TZ`) ; à la fin, `npx tsx scripts/jetons.ts --etapes "Audit@<heure>"` donne le détail (par sous-agent) ; le recopier en section 7.

## Marche à suivre

1. **Préparer.** Trouver le dossier du cours `docs/modules/NN-nom/<courseId>/`. Lire le dernier `tests/*.md` s'il existe (pour la section 0). Lire `docs/modules/norme-qualite.md` s'il existe. Dans le scratchpad (`D`) :
   ```bash
   npx tsx scripts/eleves/cli.ts preparer <courseId> --dossier D --graine <n>
   npx tsx scripts/eleves/cli.ts cours --dossier D <courseId> --graine <n>
   npx tsx scripts/eleves/cli.ts messages --dossier D <courseId> --graine <n>
   ```
   Puis les captures (le cours doit être inscrit dans l'appli) :
   ```bash
   CAPTURE_COURSES=<courseId> CAPTURE_DIR=D/captures npx playwright test captures --trace off 2>&1 | tail -3
   ```
   Les captures échouent (cours qui casse) : verdict **rouge**, le dire tout de suite, inutile de lancer les agents.
   `preparer` écrit `connaissances-<profil>.md` (ce que l'élève sait : 90 / 50 / 25 % des `acquis.md` des cours précédents, tirés avec la graine), `oublies-<profil>.md` (pour le rapport seulement), `session-<profil>.json` et `mesures.json` (dosage du cours et moyenne de tous les cours). Graine : la date (ex. 20261203), notée dans le rapport.

2. **Lancer en parallèle** (un seul message, 6 appels Agent, en arrière-plan) :
   - 3 × `subagent_type: eleve-ia` : premier message = le profil de `profils.md` avec ses connaissances, puis le premier écran (`pas --profil <p>` sans réponse).
   - 1 prof : agent général, `model: sonnet`, message de `prof.md`.
   - 1 designer : agent général, `model: sonnet`, message de `designer.md`.
   - 1 game designer : agent général, `model: sonnet`, message de `game-designer.md`.
   L'élève n'a aucun outil : il ne lit que ce qu'on lui envoie, jamais la fiche.

3. **Faire jouer chaque élève**, jusqu'à `FIN` :
   ```bash
   npx tsx scripts/eleves/cli.ts pas --dossier D --profil <p> --reponse "<sa ligne RÉPONSE>"
   ```
   Envoyer la sortie telle quelle par `SendMessage` (le « Retour de l'appli » puis l'écran suivant) ; recopier sa ligne RÉPONSE sans la corriger (« / » sépare les lignes d'un calcul : les remplacer par des retours à la ligne dans `--reponse`). Une réponse illisible n'avance pas : l'appli redemande, comme en vrai. Noter dans le scratchpad, par écran : réponse juste ou fausse, ressenti. Après un message d'erreur, noter : **débloqué** (juste ensuite et sait dire pourquoi), **par hasard**, **bloqué**. À la fin : « Qu'as-tu appris de nouveau dans ce cours ? ».
   Les trois élèves avancent chacun à leur rythme ; envoyer les pas des trois à la suite pour qu'ils travaillent en même temps.

4. **Tous les messages d'erreur.** Envoyer `messages.md` (par paquets de 5 questions) aux élèves **faible** et **moyen** : « Pour chaque cas : tu as répondu ceci, l'appli t'a dit cela. Comprends-tu pourquoi c'est faux et quoi faire ? oui / un peu / non, en citant ». Chaque message du cours reçoit un verdict.

5. **Deux fichiers** (modèle `rapport.md`) :
   - `tests/AAAA-MM-JJ-audit.md` : **le résumé pour Clément, lisible en 30 secondes** (15 lignes au plus) : verdict, **5 points à corriger au plus** (une ligne chacun : écran, problème, correction proposée), puis **la capture de chaque écran cité** (une ligne d'images, `width="150"`), une ligne pour les détails mineurs, une ligne élèves + coût. Rien d'autre : pas de jargon.
   - Captures **annotées** : chaque image porte son problème, pour que Clément juge en regardant les images seules. Bandeau (numéro du point et écran, problème, correction) et cadre rouge autour de l'endroit en cause :
     ```bash
     python3 .claude/skills/plus-ou-moins-tester-un-cours-avec-des-eleves/annoter.py <capture.png> tests/AAAA-MM-JJ-captures/ecran-NN.png "3. Écran 6" "<problème>" "<correction>" x,y,l,h
     ```
     Cadres en pixels de 390 × 664. Assembler les images annotées en une planche et l'ouvrir pour vérifier que chaque cadre tombe au bon endroit. Un problème de message d'erreur se **montre** : refaire les captures en se trompant exprès (`CAPTURE_FAUX=<n° des questions de leçon>` ou `CAPTURE_FAUX_FIN=<n° des exercices de fin>`, mêmes autres variables) et annoter l'écran de retour, cadre sur la réponse fausse et sur le message. Les noms du dossier des captures (`08-partie-2`…) ne sont pas les numéros d'écran : ouvrir l'image pour vérifier (une planche de plusieurs captures réduites coûte moins cher qu'une image par écran). Vérifier aussi sur les captures tout problème qui ne vient que du rendu texte des élèves.
   - `tests/AAAA-MM-JJ-audit-detail.md` : le détail, pour l'IA qui corrigera (sections 0 à 7 : problèmes avec phrase exacte et réécriture, messages d'erreur, prérequis, avis, déroulé écran par écran, tableau de `scripts/jetons.ts`). Dosage : `mesures.json` ; prérequis : avis du prof + blocages faute d'un savoir absent de `prerequis.md`.
6. **Suivi** : ajouter la ligne du cours dans `docs/audits.md` (date, cours, « audité », verdict, nombre de points orange et rouge) et mettre à jour le rythme en tête du fichier (vert : un cran plus espacé ; orange ou rouge : retour à chaque cours).
   Commit des fichiers du rapport et de `docs/audits.md`, push ; à Clément : le contenu du résumé, tel quel. `git diff --stat` ne doit toucher que `tests/` et `docs/audits.md`.

7. **Trier avec Clément, puis améliorer le skill d'écriture** (l'audit sert d'abord à ça : un défaut trouvé une fois ne doit plus revenir). Présenter les points **par gravité** (rouge, orange, vert), **un à la fois, au format le plus court** : la capture annotée (problème écrit dessus, cadre rouge sur l'endroit), puis deux lignes : **Problème** (une phrase) et **Solution** (le texte proposé), et rien d'autre. Clément demande plus de détails s'il en a besoin. Pour chaque point, Clément décide : (a) **réel ou pas** ; (b) **propre à ce cours** (correction du cours seulement) ou **valable pour tous les cours** (esthétique, rythme, formulation, message d'erreur, etc.). Seuls les points « valables pour tous » entrent dans `plus-ou-moins-ecrire-un-cours` (règle ou piège, une ligne, avec un exemple). **Ne jamais modifier ce skill sans la validation explicite de Clément** : il touche tous les cours et tous les modules. Si un défaut déjà inscrit dans le skill d'écriture revient à l'audit suivant, le signaler : la règle est mal formulée ou n'est pas appliquée.

Module entier (« teste le module Y ») : les cours dans l'ordre de `module.md`, un rapport par cours, puis `docs/modules/NN-nom/tests-module-AAAA-MM-JJ.md` pour les problèmes qui traversent plusieurs cours.

## Pièges

- **Lancer l'audit depuis une session neuve** (ou juste après l'écriture, contexte court) : la conversation principale relit tout son contexte à chaque tour. C'est elle qui coûte le plus.
- **C'est la conversation principale qui pilote** : un sous-agent ne peut pas lancer d'autres agents (pas d'agent « chef d'audit »).
- **Enchaîner les écrans « suite »** : passer à `pas` la réponse puis les écrans sans question dans le même appel Bash, et envoyer le tout à l'élève en un seul message (un tour par question, pas par écran).
- Le texte d'un message d'erreur envoyé à l'élève (étape 4) se copie de `messages.md` jamais de mémoire.
- Le clavier de saisie des lignes de calcul n'a pas de parenthèses (chiffres, x, + − × ÷ =) : l'outil texte n'en accepte pas non plus (« ÷ (−6) » refusé, « ÷ −6 » accepté). Ne pas compter le refus comme erreur de l'élève ; lui dire d'écrire sans parenthèses.
- Rendu texte de l'outil, connu : les accolades de S = {…} sont perdues, et les cartes A / B de « Comparer deux cas » ne sont pas affichées. Ne pas compter ces deux points comme défauts du cours sans vérifier sur les captures.
- **Ne pas aider l'élève** : ne rien reformuler, ne rien expliquer, ne pas corriger sa réponse avant de la passer à `pas`. Le cours seul enseigne.
- Un élève faible qui réussit tout sans peine : vérifier qu'il suit sa règle stricte (le lui rappeler une fois, sans donner de réponse).
- Les choix sont dans l'ordre de l'appli (non mélangés) : si la bonne réponse est souvent la 1re, c'est un vrai problème du cours, à signaler.
- Coût : environ un appel par écran et par élève, et chaque appel relit tout le contexte de l'agent. Le mesurer à chaque audit avec `scripts/jetons.ts`.

L'environnement cloud ajoute à tout sous-agent ses propres outils (MCP, Artifact…), quoi que dise le fichier de l'agent : le contexte de départ d'un élève ne se réduit pas depuis le projet. L'élève n'a ni Bash, ni lecture de fichiers.

Si `eleve-ia` est introuvable (« Agent type not found ») ou refusé (« would be spawned with zero tools », vu en session cloud : c'est le cas courant) : agent général, `model: sonnet`, avec le corps de `.claude/agents/eleve-ia.md` en tête du premier message. Même méthode.
