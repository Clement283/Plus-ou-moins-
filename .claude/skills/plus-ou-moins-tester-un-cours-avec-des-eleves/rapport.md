# Modèles de rapport

## 1. Résumé pour Clément — `docs/modules/NN-nom/<cours>/tests/AAAA-MM-JJ-audit.md`

Lisible en 30 secondes : 15 lignes au plus, 5 points à corriger au plus, une ligne chacun. Verdict vert : « À corriger : rien » et les détails mineurs.

```markdown
# Audit cours N — <titre> — AAAA-MM-JJ

**🟢 Vert | 🟠 Orange | 🔴 Rouge** : <une phrase>.

À corriger :
1. **Écran n** : <problème en quelques mots>. → <correction proposée>.
2. …

| 1. Écran n | 2. Écran m |
|---|---|
| <img src="AAAA-MM-JJ-captures/ecran-NN.png" width="150"> | <img src="AAAA-MM-JJ-captures/ecran-MM.png" width="150"> |

Détails mineurs : <nombre> (<thèmes en quelques mots>). Tout est dans `AAAA-MM-JJ-audit-detail.md`.

Élèves IA : <x> sur 3 réussissent (<une précision>). Coût : <n> M jetons.
```

## 2. Détail pour corriger — `…/tests/AAAA-MM-JJ-audit-detail.md`

```markdown
# Audit — détail (pour corriger) — <titre du cours> (`<courseId>`) — AAAA-MM-JJ

**Verdict : vert | orange | rouge** — <une phrase : pourquoi>.

Graine : <n>. Parcours : 4 profils. Élèves : fort, moyen, faible (`eleve-ia`, Sonnet). Prof, designer, game designer : agents généraux, Sonnet.

## 0. Depuis le dernier test
(Seulement s'il y a un rapport précédent : `tests/<date>.md`.)
- Corrigé : …
- Encore là : …
- Nouveau : …

## 1. Résumé
- Parcours : ne se trompe jamais / une fois sur deux / toujours → résultat de chacun ; prof : débordement, défilement, mots, place de la bonne réponse.
- Fort : réussite x/y, a décroché à … (ou jamais).
- Moyen : …
- Faible : …
- Dosage : écrans E (moyenne M), mots …, questions …, notions nouvelles … → trop lourd / bien / trop léger, pourquoi.
- Grille (`docs/modules/norme-qualite.md`, si elle existe) : chaque critère respecté ou non.

## 2. Problèmes, du plus grave au moins grave
### P1 — <titre court>
- Écran : n — « phrase exacte »
- Type : phrases et mots | dosage | trou | message d'erreur | incohérence | maths | forme | intuitif et agréable
- Vu par : élève … | prof | designer | game designer | parcours
- Élèves concernés : …
- Pourquoi : …
- Réécriture proposée : « … »

## 3. Messages d'erreur
| Écran / question | Réponse fausse | Message (début) | Faible | Moyen | Verdict |
|---|---|---|---|---|---|
Verdicts : débloqué (juste ensuite et sait dire pourquoi) / par hasard / bloqué / pas aidé. Chaque message du cours a une ligne (ceux vus pendant le parcours et ceux de `messages.md`).

## 4. Prérequis
- Manquants dans `prerequis.md` : …
- Absents des acquis précédents : …

## 5. Avis du prof, du designer et du game designer
- Prof : …
- Designer : …
- Game designer : …

## 6. Annexe
### Parcours
| Écran | Fort | Moyen | Faible |
|---|---|---|---|
(une ligne par écran : réponse juste/fausse + ressenti en quelques mots)
### Acquis oubliés (tirage)
- Fort : … — Moyen : … — Faible : … (de `oublies-<profil>.md`)

## 7. Coût réel
(tableau de `npx tsx scripts/jetons.ts --etapes "Audit@<heure de début>"`)
```

Rapport seulement : aucune modification du cours ; Clément décide.
