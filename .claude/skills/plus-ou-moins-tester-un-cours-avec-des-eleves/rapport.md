# Modèle de rapport — `docs/modules/NN-nom/<cours>/tests/AAAA-MM-JJ.md`

```markdown
# Test élèves IA — <titre du cours> (`<courseId>`) — AAAA-MM-JJ

Graine : <n>. Élèves : fort, moyen, faible (`eleve-ia`, Sonnet). Prof : agent général, Sonnet.

## 0. Depuis le dernier test
(Seulement s'il y a un rapport précédent : `tests/<date>.md`.)
- Corrigé : …
- Encore là : …
- Nouveau : …

## 1. Résumé
- Fort : réussite x/y, a décroché à … (ou jamais).
- Moyen : …
- Faible : …
- Dosage : écrans E (moyenne M), mots …, questions …, notions nouvelles … → trop lourd / bien / trop léger, pourquoi.
- Grille (`docs/modules/norme-qualite.md`, si elle existe) : chaque critère respecté ou non.

## 2. Problèmes, du plus grave au moins grave
### P1 — <titre court>
- Écran : n — « phrase exacte »
- Type : phrases et mots | dosage | trou | message d'erreur | incohérence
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

## 5. Avis du prof
…

## 6. Annexe
### Parcours
| Écran | Fort | Moyen | Faible |
|---|---|---|---|
(une ligne par écran : réponse juste/fausse + ressenti en quelques mots)
### Acquis oubliés (tirage)
- Fort : … — Moyen : … — Faible : … (de `oublies-<profil>.md`)

## 7. Coût réel
| Sous-agent | Tokens | Actions (outils) |
|---|---|---|
Total : … tokens.
```

Rapport seulement : aucune modification du cours ; Clément décide.
