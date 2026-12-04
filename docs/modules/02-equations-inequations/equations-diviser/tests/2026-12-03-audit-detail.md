# Audit — détail (pour corriger) — Diviser des deux côtés (`equations-diviser`) — 2026-12-03

**Verdict : orange** — pas d'erreur de maths grave, mais une incohérence de notation avec le clavier et une Règle 2 imprécise.

Branche auditée : `ccr-48c628bb-2mnflg` (réécriture des cours 3 à 11, commit 81243be pour le cours 3). Graine : 20261203. Parcours : 4 profils. Élèves : fort, moyen, faible (agents généraux Sonnet : l'agent `eleve-ia` n'a pas pu démarrer dans cet environnement, « zero tools » ; repli du skill). Prof, designer, game designer : agents généraux, Sonnet.

## 1. Résumé
- Parcours (4 profils) : verts (ne se trompe jamais, une fois sur deux, toujours, prof). Aucun débordement ; remarques de défilement (retour de l'écran 1 : 172 px, de l'écran 4 : 213 px).
- Fort, moyen, faible : 0 erreur sur 22 écrans. Le faible n'a décroché nulle part (1 phrase jugée « longue » : Règle 1).
- Dosage : 22 écrans (moyenne 29,2), 546 mots (810), 10 questions (12,8), 5 notions (4,6) → léger, bien.
- Grille `norme-qualite.md` : absente du dépôt, non évaluée.
- Limite de l'audit : parce que personne ne se trompe, les messages d'erreur sont jugés à froid (section 3), pas en situation.

## 2. Problèmes, du plus grave au moins grave
### P1 — Clavier sans parenthèses, cours avec parenthèses
- Écrans : 8, 9, 14, 18-22 — « −3x ÷ (−3) = 12 ÷ (−3) » (écran 8) ; clavier : chiffres, x, + − × ÷ =, pas de ( ).
- Type : incohérence | Vu par : fort (spontanément), moyen, faible, outil
- L'appli refuse « ÷ (−6) » (« Cette ligne est mal écrite ») ; il faut taper « ÷ −6 », deux signes qui se suivent, ce que les prérequis interdisent (« 4 × (−3), pas 4 × −3 »). Rien dans le cours ne le dit. Les 3 élèves ont écrit des parenthèses à l'écran 14.
- Correction proposée : ajouter ( ) au clavier de ligne, ou accepter les parenthèses au parseur (`parse-equation.ts`), ou une phrase à l'écran 14 : « au clavier, écris ÷ −6 ».

### P2 — Règle 2 : « x est positif / négatif »
- Écran 9, trou de l'écran 8 : « les signes sont contraires, donc x est [ ? ] ».
- Type : maths | Vu par : prof
- Le signe est celui du quotient, pas de x avant calcul ; c = 0 donne x = 0 (ni positif ni négatif).
- Réécriture : « Même signe : le résultat est positif. Signes contraires : le résultat est négatif » (ou « si c n'est pas 0 »).

### P3 — « 4x ÷ 4 » devient « x » sans explication
- Écrans 4 et 8 — « 4x ÷ 4 = 20 ÷ 4 », « −3x ÷ (−3) = 12 ÷ (−3) ».
- Type : trou | Vu par : fort, prof
- L'image des sacs ne couvre pas le cas négatif. 
- Réécriture : « 4 × x ÷ 4 : le 4 s'en va, il reste x. Pareil avec −3 ».

### P4 — « Diviser défait multiplier » jamais dit ; acquis non enseigné
- Écrans 3 et 6 ; `acquis.md`.
- Type : trou | Vu par : fort, prof
- Réécriture proposée à l'écran 6 : « Une multiplication se défait en divisant. Une addition se défait en retirant. » (cette phrase n'existe aujourd'hui que dans le message d'erreur du cas 8).

### P5 — Trois lectures d'affilée
- Écrans 15, 16, 17 (« 5 exercices sans aide » / « 4 sur 5 et 8 sur 10 » / « série de validation »).
- Type : intuitif et agréable | Vu par : game designer, faible (« je mélange les deux chiffres »)
- Réécriture : un écran : « 5 exercices sans aide. Il faut en réussir 4. Sinon, pas grave : une série de validation. »

### P6 — Messages d'erreur 2, 4, 8, 11, 12 (voir section 3)
- 2 : ne dit pas quoi faire. 4 : « 16x = 80 » fait décrocher le faible. 8 : deux idées dans une phrase. 11 : une vérification (6 × 3 = 18, pas −18) aiderait. 12 : la règle « deux négatifs, produit positif » n'est pas rappelée.

### P7 — Détails de forme (designer ; à vérifier)
- Écrans 8 et 22 (retours) : ligne grise sur fond gris, contraste faible. Écran 22 : « −4 × (−7) = 28 » sans les couleurs négatif orange / positif bleu. Écran 23 : pas de scène ? Écrans 1 et 4 : retour qui défile (172 / 213 px).
- Rejeté : le designer signale du jaune « pendant une question » aux écrans 12-14 ; ces écrans sont des étapes d'explication (pas de question), le jaune y est conforme.

### P8 — Prérequis et écriture
- « membres » (écrans 3-4) et « des deux côtés » (écran 1) pour la même chose ; tables de 12 et 15 non citées en prérequis (exercices jusqu'à 12 et 15 possibles) ; « nombre devant x » à remplacer à terme par « coefficient ».
- Règle 3 (vérifier) n'est jamais exigée dans les exercices : enseignée sans pratique.

## 3. Messages d'erreur (jugés à froid par le moyen et le faible)
| Cas | Réponse fausse | Message (début) | Faible | Moyen | Verdict |
|---|---|---|---|---|---|
| 1 (écran 1) | 16 | Tu as retiré 4 de 20… | oui | oui | débloqué |
| 2 (écran 1) | 80 | 80, c'est 20 × 4… | un peu | un peu | pas aidé : ne dit pas quoi faire |
| 3 (écran 3) | soustrait | Soustraire 4 enlèverait… | oui | oui | débloqué |
| 4 (écran 3) | multiplie | Multiplier par 4 ferait 16x = 80… | un peu | un peu | trop long |
| 5 (écran 5) | x = 48 | 48, c'est 56 − 8… | oui | oui | débloqué |
| 6 (écran 5) | x = 448 | 448, c'est 56 × 8… | oui | oui | débloqué |
| 7 (écran 6) | B | Dans B, 5 est ajouté… | oui | oui | débloqué |
| 8 (écran 6) | Dans les deux | une addition se défait en retirant… | un peu | oui | deux idées |
| 9 (écran 8) | positif | Des signes contraires donnent… | oui | oui | débloqué |
| 10 (écran 10) | −24 | −24, c'est −18 − 6… | oui | oui | débloqué |
| 11 (écran 10) | 3 | −18 est négatif et 6 est positif… | un peu | un peu | pas de vérification |
| 12 (écran 12) | −28 | Deux nombres négatifs ont… | oui | oui | débloqué (règle plus en tête pour le faible) |
| 13 (écran 12) | −11 | −11, c'est −4 + (−7)… | oui | oui | débloqué |

Les messages des exercices de fin n'ont pas été testés (aucune erreur commise) ; le parcours « se trompe toujours » les a affichés sans impasse.

## 4. Prérequis
- Manquants dans `prerequis.md` : tables de 12 et 15 (collège) ; « opération contraire » de multiplier (voir P4).
- Absents des acquis précédents : aucun relevé.

## 5. Avis
- Prof : cours clair et bien ordonné ; corriger la Règle 2, justifier −3x ÷ (−3) = x et enseigner (ou retirer des acquis) « on ne retire pas / ne multiplie pas ».
- Designer : aucun problème bloquant, 14 captures sur 37 vues ; lisibilité du texte gris et couleurs du calcul à l'écran 22 à revoir.
- Game designer : intuitif, bon rythme sauf les écrans 15-17 ; cinq exercices de fin identiques (−ax = c) sans variété ; message d'erreur final du parcours « se trompe toujours » répété à l'identique ; pas de récap de réussite à l'écran 22.

## 6. Annexe
Parcours : les 3 élèves ont répondu juste à tous les écrans (choix : 2, 1, 2, 1, 1, 3, 2 ; résolutions : 6 lignes correctes), après traduction des parenthèses (voir P1). Acquis oubliés (tirage) : voir `oublies-*.md` du dossier de travail (non conservé).

## 7. Coût réel
| Poste | Total |
|---|---|
| Parcours des 9 cours, commandes et captures | 10,3 M |
| Conversation principale (pilotage, réflexion) | 5,9 M |
| 3 élèves (général, sonnet) | 2,8 M |
| Designer, prof, game designer | 0,7 M |
| **Total** | **20,2 M** |
