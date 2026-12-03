---
name: plus-ou-moins-tester-un-cours-avec-des-eleves
description: Use when Clément asks to test a course or a module of the Plus ou moins app with AI students (« teste le cours X avec les élèves », « audit du module Y »), to check a new course before validating it, or to re-test a course after corrections. Three simulated students (fort, moyen, faible) follow the course as the app runs it, in text, a maths teacher reviews it, and a report is written in the course folder. Report only: never modifies a course.
---

# Tester un cours avec des élèves IA

Trois élèves (`eleve-ia` : fort, moyen, faible) suivent le cours **comme l'appli le déroule**, en texte : même ordre, mêmes questions, même correction, le vrai message d'erreur **juste après chaque réponse**. Un prof de maths relit le cours avec ses documents. On écrit un rapport. **Rapport seulement : on ne touche à aucun cours**, Clément décide (correction ensuite avec `plus-ou-moins-ecrire-un-cours`).

Ce qu'on cherche (les 5 points) : 1. phrases et mots difficiles ; 2. dosage trop lourd ou trop léger ; 3. trous (un exercice demande ce que ni le cours ni les prérequis ne donnent) ; 4. messages d'erreur qui ne permettent pas d'avancer ; 5. incohérences (mot ou notation qui change, mot utilisé avant d'être expliqué).

Fichiers : `profils.md` (les 3 élèves), `prof.md` (consigne du prof), `rapport.md` (modèle). Commandes : `npx tsx scripts/eleves/cli.ts …` (code dans `scripts/eleves/`).

## Marche à suivre

1. **Préparer.** Trouver le dossier du cours `docs/modules/NN-nom/<courseId>/`. Lire le dernier `tests/*.md` s'il existe (pour la section 0). Lire `docs/modules/norme-qualite.md` s'il existe. Dans le scratchpad (`D`) :
   ```bash
   npx tsx scripts/eleves/cli.ts preparer <courseId> --dossier D --graine <n>
   npx tsx scripts/eleves/cli.ts cours --dossier D <courseId> --graine <n>
   npx tsx scripts/eleves/cli.ts messages --dossier D <courseId> --graine <n>
   ```
   `preparer` écrit `connaissances-<profil>.md` (ce que l'élève sait : 90 / 50 / 25 % des `acquis.md` des cours précédents, tirés avec la graine), `oublies-<profil>.md` (pour le rapport seulement), `session-<profil>.json` et `mesures.json` (dosage du cours et moyenne de tous les cours). Graine : la date (ex. 20261203), notée dans le rapport.

2. **Lancer en parallèle** (un seul message, 4 appels Agent, en arrière-plan) :
   - 3 × `subagent_type: eleve-ia` : premier message = le profil de `profils.md` avec ses connaissances, puis le premier écran (`pas --profil <p>` sans réponse).
   - 1 prof : agent général, `model: sonnet`, message de `prof.md`.
   L'élève n'a aucun outil : il ne lit que ce qu'on lui envoie, jamais la fiche.

3. **Faire jouer chaque élève**, jusqu'à `FIN` :
   ```bash
   npx tsx scripts/eleves/cli.ts pas --dossier D --profil <p> --reponse "<sa ligne RÉPONSE>"
   ```
   Envoyer la sortie telle quelle par `SendMessage` (le « Retour de l'appli » puis l'écran suivant) ; recopier sa ligne RÉPONSE sans la corriger (« / » sépare les lignes d'un calcul : les remplacer par des retours à la ligne dans `--reponse`). Une réponse illisible n'avance pas : l'appli redemande, comme en vrai. Noter dans le scratchpad, par écran : réponse juste ou fausse, ressenti. Après un message d'erreur, noter : **débloqué** (juste ensuite et sait dire pourquoi), **par hasard**, **bloqué**. À la fin : « Qu'as-tu appris de nouveau dans ce cours ? ».
   Les trois élèves avancent chacun à leur rythme ; envoyer les pas des trois à la suite pour qu'ils travaillent en même temps.

4. **Tous les messages d'erreur.** Envoyer `messages.md` (par paquets de 5 questions) aux élèves **faible** et **moyen** : « Pour chaque cas : tu as répondu ceci, l'appli t'a dit cela. Comprends-tu pourquoi c'est faux et quoi faire ? oui / un peu / non, en citant ». Chaque message du cours reçoit un verdict.

5. **Rapport** : `docs/modules/NN-nom/<courseId>/tests/AAAA-MM-JJ.md` selon `rapport.md`, sections 0 à 7. Problèmes du plus grave au moins grave, chacun avec écran, phrase exacte, un des 5 types, élèves concernés, réécriture proposée. Dosage : comparer `mesures.json` (cours / moyenne ; une fois la norme écrite, ses repères). Prérequis : avis du prof + exercices où un élève a bloqué faute d'un savoir absent de `prerequis.md`. Coût réel : `total_tokens` et nombre d'outils de chaque sous-agent, lus dans les résultats de l'outil Agent.
   Commit du rapport seul, push ; à Clément : résumé (3 problèmes principaux) + chemin du rapport. `git diff --stat` ne doit toucher que `tests/`.

Module entier (« teste le module Y ») : les cours dans l'ordre de `module.md`, un rapport par cours, puis `docs/modules/NN-nom/tests-module-AAAA-MM-JJ.md` pour les problèmes qui traversent plusieurs cours.

## Pièges

- **Ne pas aider l'élève** : ne rien reformuler, ne rien expliquer, ne pas corriger sa réponse avant de la passer à `pas`. Le cours seul enseigne.
- Un élève faible qui réussit tout sans peine : vérifier qu'il suit sa règle stricte (le lui rappeler une fois, sans donner de réponse).
- Les choix sont dans l'ordre de l'appli (non mélangés) : si la bonne réponse est souvent la 1re, c'est un vrai problème du cours, à signaler.
- Coût : environ un appel par écran et par élève. Contexte de départ mesuré d'un `eleve-ia` : voir la ligne ci-dessous.

Contexte de départ d'un `eleve-ia`, mesuré le 2026-12-03 en session cloud : **environ 80 000 tokens** (dont l'essentiel en cache), avec `tools: ListAgents` comme avec une liste d'outils interdits. L'environnement cloud ajoute à tout sous-agent ses propres outils (MCP, Artifact…), quoi que dise le fichier de l'agent : le plancher n'est pas réductible depuis le projet. L'élève n'a ni Bash, ni lecture de fichiers. À remesurer sur un autre environnement (`subagent_tokens` du premier message court).

Si `eleve-ia` est introuvable (« Agent type not found ») : agent général, `model: sonnet`, avec le corps de `.claude/agents/eleve-ia.md` en tête du premier message. Plus cher (environ 75 000 tokens de départ, surtout en cache), même méthode.
