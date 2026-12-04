# Coût des audits et qualité à la source (analyse du 2026-12-04)

Question de Clément : écrire un cours coûte environ 100 000 jetons, l'auditer environ 10 M. L'audit est utile (2 à 4 points sur 5 sont gardés), mais un vérificateur ne peut pas coûter 100 fois la création. Contraintes : tout passe par l'abonnement Claude (pas de clé API), le système doit être autonome et resservir pour d'autres niveaux ou d'autres matières.

## 1. Les deux chiffres ne sont pas dans la même unité

| Chiffre | Outil | Ce qu'il compte |
|---|---|---|
| « 100 000 jetons » pour un cours | compteur système (`subagent_tokens` de la notification de fin d'un agent) | la **taille du contexte au dernier tour** (ce que l'agent a en mémoire à la fin) |
| « 10 M » pour un audit | `scripts/jetons.ts` | la **somme de tous les tours** : à chaque tour, l'agent relit tout son contexte (en cache) |

Preuve (essai du 2026-12-04, audit du cours 7 par un agent Sonnet seul) : le compteur système affiche 146 121, soit exactement le dernier tour (144 745 de contexte + 1 376 écrits) ; `jetons.ts` compte 7 185 994 pour le même agent (75 tours, contexte moyen 95 000).

Règle de conversion, vérifiée à 7 % près sur les deux agents de l'essai : **total ≈ 0,93 × tours × (contexte de départ + contexte final) / 2**.

Création d'un cours dans l'unité de `jetons.ts` (estimation par cette règle, à mesurer à la prochaine création) :
- cours 5 et 6 par un agent (193 000 au compteur, 40 actions) : environ 4,8 M, soit **2,4 M par cours** ;
- cours 7 à 11 en une passe (271 723 au compteur, 51 actions) : environ 8 M, soit **1,6 M par cours**.

Donc, dans la même unité : **création ≈ 1,5 à 2,5 M par cours ; audit complet ≈ 10 M (session neuve) ; rapport ≈ 4 à 6, pas 100.** Au compteur système : audit par un agent Sonnet seul 146 000, création 100 000 à 200 000.

Le rapport reste trop élevé pour auditer chaque cours : l'intuition de départ est juste, l'échelle est plus petite.

Comment l'abonnement compte les relectures du cache (97 % des jetons d'un audit) : non documenté par Anthropic, rapports contradictoires. Seule comparaison fiable : la même unité pour la création et l'audit.

## 2. Ce qui fait le coût
- **Le nombre de tours** : chaque tour relit tout le contexte. Un élève joué écran par écran : 15 à 17 tours. Le relais des élèves par la conversation principale : 45 à 70 tours (77 % de l'audit du cours 6, 2026-12-04).
- **Le plancher par tour** en session cloud : 61 000 jetons au premier tour d'un sous-agent, 92 000 pour une conversation principale (consignes et outils des connecteurs), avant tout travail.
- Prof, designer, game designer : 0,13 à 0,36 M chacun (2 à 4 tours). Ce sont les rôles les moins chers.

## 3. Les audits trouvent presque toujours les mêmes défauts

Six audits (cours 3, 4, 5, 6 deux fois, 7) :

| Défaut | Audits où il revient | Où le corriger une fois pour toutes |
|---|---|---|
| Trois écrans de lecture d'affilée avant les exercices | 6 sur 6 | gabarit du cours (un seul écran) + vérificateur |
| Message d'erreur vague (« Pas tout à fait », « Regarde le crochet… ») ou qui ne dit pas quoi faire | 6 sur 6 | règle d'écriture + vérificateur |
| Règle fausse ou incomplète dans un cas des exercices (c = 0, nombre seul négatif, sens de la règle, message faux du moteur) | 4 | relecture à la création (prof) |
| Étape sautée ou « pourquoi » absent | 4 | liste de contrôle de la skill d'écriture |
| Trop de mots nouveaux sur un écran | 3 à 4 | vérificateur (glossaire du module) |
| Texte gris peu contrasté | 3 | thème de l'appli |
| Total « sur 10 » puis « sur 8 » | 2 à 3 | moteur |
| Formule coupée en fin de ligne | 2 | style de l'appli (formule insécable) |
| Retour ou carte qui dépasse de l'écran | 2 | mesure automatique sur les captures |
| Notation incohérente (parenthèses absentes du clavier, virgule ou point-virgule, ≤ ou ⩽, ∪ non enseigné) | 2 | vérificateur |

La plupart des points ne viennent pas d'un cours en particulier. Ils viennent du gabarit, de l'appli ou des règles d'écriture. Les corriger à la source les fait disparaître de tous les cours à venir, pour zéro jeton par cours.

Ce que seuls les élèves IA ont trouvé : surtout l'élève **faible** (cours 4 : message faux qui le bloque ; cours 5 : Règle 3 fausse pour − 4 ; cours 6 : S incompris). L'élève fort ne trouve presque rien que le prof n'ait vu.

## 4. Proposition : la qualité à la source, l'audit en échantillon

**Couche 0, corrections une fois pour toutes** (code et gabarit) : un seul écran avant les exercices, total cohérent, formules insécables, contraste, débordements. Coût par cours ensuite : 0.

**Couche 1, vérificateur automatique** (script, dans `npm test` et la CI, aucun jeton) : écrans de lecture consécutifs, mots nouveaux par écran (glossaire du module), cohérence des symboles et notations, messages génériques interdits, débordements mesurés sur les captures. Les parcours automatiques à 4 profils (déjà en CI) restent la vérification de la mécanique.

**Couche 2, relecture à la création** (contexte déjà chargé, peu cher) : liste de contrôle tirée du tableau ci-dessus dans `plus-ou-moins-ecrire-un-cours` (chaque règle vraie dans tous les cas des exercices, aucune étape sautée, un « pourquoi » par règle, chaque message dit quoi faire) ; puis un sous-agent **prof** neuf (environ 0,2 M), regard extérieur sur le texte du cours, la fiche et le programme. Surcoût estimé : 0,3 à 0,5 M par cours.

**Couche 3, audit complet en échantillon** : premier cours de chaque module, cours qui introduit un nouveau type d'écran, et un cours sur quatre tiré au hasard. Version allégée : prof, designer, game designer et l'élève faible seulement (l'élève fort n'apporte presque rien).

**Boucle d'apprentissage, sans document à part** : chaque point d'audit devient l'une de trois choses : une correction du code partagé (une fois pour toutes), un test qui refuse le défaut, ou une ligne de la skill d'écriture (remplacer plutôt qu'ajouter, pour qu'elle reste courte). La skill et les tests sont la mémoire du système ; leur historique Git suffit. Indicateur : le nombre de points nouveaux par audit. S'il baisse, on espace les audits.

Deux constats du 2026-12-04 :
- « Trois lectures d'affilée » (6 audits sur 6) et « sur 10 » contre « sur 8 » viennent de `annonceFin()` (`packages/engine/src/courses/calculs/shared.ts`) : un texte fixe en 3 étapes que la skill interdit de réécrire. Aucune amélioration de la skill ne peut le corriger ; une seule modification du code le corrige pour tous les cours.
- « Chaque mauvaise réponse prévisible a son message, précis » est déjà dans la skill (ligne 59), et les messages vagues reviennent pourtant dans 6 audits sur 6 : une règle écrite n'est pas toujours suivie. Quand une règle se vérifie mécaniquement, un test qui échoue est plus sûr qu'une phrase de plus.

Coût visé (estimation) : création + 20 à 25 % pour chaque cours, plus un audit complet amorti sur 4 à 5 cours, soit environ **1,5 fois la création** au lieu de 5 à 6 fois.

## 5. Autres leviers dans l'abonnement
- **Élève autonome sans relais** (à tester) : l'agent `eleve-ia` reçoit Bash, et un crochet `PreToolUse` du projet (`.claude/settings.json`) ne laisse passer que `npx tsx scripts/eleves/cli.ts pas`. Les crochets du projet s'appliquent aux sous-agents et leur entrée nomme l'agent. Les crochets écrits dans le fichier de l'agent ont un bogue signalé. L'élève joue seul, sans lire aucun fichier, et la conversation principale ne relaie plus rien.
- **Plancher par tour** : les connecteurs et extensions inutiles à ces sessions alourdissent chaque tour. Lancer création et audits depuis Claude Code sur l'ordinateur (même abonnement), ou couper ces connecteurs, pourrait réduire le plancher. À mesurer avec `jetons.ts`.
- **Mesurer pareil** : `jetons.ts` pour la création comme pour l'audit, et ne plus mélanger avec le compteur système.

## 6. Pour d'autres niveaux ou d'autres matières
Les couches 0 et 1 sont générales : structure des écrans, messages, vocabulaire, mise en page. Le prof devient « l'expert de la matière » et lit le programme officiel de la matière. Les élèves IA restent les mêmes.

## Essai du 2026-12-04 (cours 7, un agent seul)
Rapports dans `2026-12-04-essai-audit-cours-7/`. Sonnet : 75 tours, 7,2 M. Haiku : 109 tours, 11,8 M. Même verdict (orange), mais 2 points communs seulement sur 5. Haiku a trouvé une vraie erreur de maths dans `prerequis.md` (« 2 est une solution de x ≥ 6 »). Un audit unique ne voit pas tout, ce qui confirme qu'il vaut mieux corriger à la source que multiplier les audits.
