# Modèle de fiche de cours (`docs/modules/NN-nom/<id>/fiche.md`)

Une par cours, dans le dossier de son module. **Points importants en haut**. Dans le même dossier `<id>/` : `acquis.md` (ce que l'élève sait faire à la fin) et `prerequis.md` (ce que le cours utilise sans l'enseigner, avec le cours d'origine), écrits par le skill cours ; ce sont eux qu'on relit pour adapter le cours suivant. Le skill cours lit la fiche en plus de son catalogue. 40 lignes au plus pour la fiche, des phrases courtes, pas de texte d'écran.

```markdown
# Cours N — Titre
Module : … (`docs/modules/NN-nom/module.md`) · Précédent : cours M « … » (ou : module précédent, cours M) · Sources : …

## Points importants
(ébauchés au plan, complétés à la fin de l'écriture ; 8 lignes au plus ; c'est ce qu'on relit à la place du cours)
- Acquis et prérequis : `acquis.md` et `prerequis.md` (même dossier).
- Pièges : les erreurs reconnues, une ligne chacune.
- Écarts et choix : ce qui diffère du cours du prof ou du programme, décisions prises sans document, à valider.
- Dans l'appli : n écrans, note sur n questions, niveaux, fichier du cours.

## Fiche
### Règles (1 à 3) : une phrase chacune, et l'erreur qu'elle évite
1. …
### Idée de départ (le pourquoi, avant toute règle)
…
### Erreurs attendues → règle
| id | réponse fausse typique (exemple) | règle | message en une phrase (idée) |
### Techniques (1 à 3)
- Principale (fiche mémo) : nom · quand · exemple chiffré
- Autres (étapes de la leçon, 1 ou 2) : … (pas d'écran « Autres façons de faire » dans le déroulé guidé)
### Reprises et comparaison
- Deux cas qui se confondent, à comparer (seulement s'il y en a, jamais décoratif ; sinon « aucun ») : …
- Exemple guidé (un seul, un cas que la leçon n'a pas montré) : …
### Niveaux (les nombres ET la longueur du calcul)
1 : … · 2 : … · 3 : … · calculs-pièges : …
### Hors catalogue
Rien / nouvelle brique d'écran nécessaire : … (→ mode maquette)
```
