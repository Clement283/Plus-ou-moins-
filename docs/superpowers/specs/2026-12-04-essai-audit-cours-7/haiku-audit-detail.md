# Audit — détail (pour corriger) — Écrire un ensemble de solutions en intervalle (`inequations-intervalles`) — 2026-12-04

**Verdict : orange** — les maths des écrans sont justes et les trois élèves finissent, mais le séparateur d'intervalle change d'un écran à l'autre, le total de fin est faux, et les messages d'erreur ne disent pas quoi corriger.

Graine : 20261204. Élèves : joués un par un par moi-même dans cette session (fort, moyen, faible), sans sous-agent, sans avoir ouvert `cours.md`, la fiche ni le code avant le jeu. Prof, designer et game designer : relus par moi après les élèves, sur `cours.md`, la fiche, `prerequis.md`, `acquis.md` et les captures (planches réduites en deux images, pas une par une). Les `tests/` précédents n'ont été ouverts que pour la section 0 : `2026-12-03-relecture.md` (en-tête seulement).

## 0. Depuis le dernier test
- Corrigé depuis le 2026-12-03 (relecture) : phrases à trou sans « [ ? ] », mots définis avant usage, bonne réponse plus toujours en 1re place (constaté : oui, ici les bonnes réponses sont en 2e, 3e, 1re).
- Encore là : séparateur virgule / point-virgule ; messages génériques ; pas de reprise sur les choix.
- Nouveau : total « sur 10 » puis « sur 8 » ; `∪` évoqué sans être enseigné ; `prerequis.md` avec un exemple faux.

## 1. Résumé
- Fort : 13 réponses, toutes justes, 0 erreur, aucun décrochage. Ressenti : clair, la règle 3 (crochet ouvert contre ∞) est nette. Exercices de fin trop répétitifs pour lui (cinq fois la même consigne).
- Moyen : 6 erreurs (écrans 1, 8, 10, 14, 16 guidé, 26). Rattrapées : écran 8 (reprise sur place), 10 et 14 (variantes, écrans 15 et 17), 16 (reprise écran 22), 26 (reprise écran 29). Non rattrapée : écran 1 (il passe sans reprise). Décroche à l'exemple guidé : « regarde le crochet », il ne sait pas quoi écrire.
- Faible : 9 erreurs. Rattrapées : écrans 4, 8 (par hasard), 10 (variante 15), 12, 14 (variante 17, par hasard), 16 guidé (reprise écran 22), 24 (reprise écran 29). Non rattrapées : écran 1 (« 5,5 » et « pour les écrire » incompris) et écran 15 (« Comparer deux cas », il passe). Termine avec tous les exercices justes sauf l'écran 24, rattrapé.
- Dosage : 16 écrans de leçon, 5 exercices, 3 écrans d'annonce, 1 écran de résultat. Mesures `mesures.json` non relues (le dosage semble raisonnable pour une seule notion, mais la règle 3 et les crochets reviennent 6 fois).
- Grille `docs/modules/norme-qualite.md` : non relue (hors de mon périmètre d'ordre).

## 2. Problèmes, du plus grave au moins grave

### P1 — Séparateur des intervalles
- Écran : 10 (`[−3 , +∞[`), 14 (`[−∞ , 6[`), 16 (consigne : « par exemple ]−∞ ; 3[ »), 20-29 (saisie : `S = [ ] , [ ]`) — « ]−∞ , 3[ » dans la fiche et dans `cours.md`.
- Type : incohérence (notation).
- Vu par : prof (ambiguïté avec la virgule décimale), designer (saisie avec virgule, consigne avec point-virgule), élève moyen et faible (aucune gêne vue, mais la consigne et la saisie ne disent pas la même chose).
- Élèves concernés : tous (le faible a tapé `]-∞ ; 5]` avec un point-virgule, accepté).
- Pourquoi : dans un même cours la virgule sépare les bornes et sert de décimale (« 5,5 », écran 1 : `6, 7, 100, 5,5…`). Un élève de 15 ans peut lire `]−∞ , 3[` comme un nombre. Le français utilise généralement le point-virgule pour séparer les bornes.
- Réécriture proposée : « Écris l'intervalle : ]−∞ ; 3[ » partout, et `S = ] ; ]`. Clément à trancher (la fiche se réfère à seconde 2026 p. 7, notation avec virgule).

### P2 — Total de fin de cours faux
- Écran : 18 — « Pour valider le cours : 4 exercices justes sur 5, et 8 bonnes réponses sur 10 en tout. » ; résultat (écran 39 de la planche, `39-resultat.png`) — « 8 bonnes réponses sur 8, dont 5 exercices de fin justes sur 5 ».
- Type : maths / forme (chiffre affiché).
- Vu par : prof, game designer.
- Élèves concernés : fort, moyen, faible (tous voient le résultat).
- Pourquoi : le texte annonce un total de 10 et le résultat compte 8 : l'élève ne sait pas quel seuil il a franchi.
- Réécriture proposée : aligner les deux (total compté = total annoncé). Vérifier dans le code le nombre de questions comptées.

### P3 — Messages « Regarde le crochet… » identiques pour deux erreurs
- Écran : 16 (exemple guidé x ≤ −4, réponse fausse `]−∞ ; −4[` pour le moyen) ; exercice x < 5 (faible : `]−∞ ; 5]`) et exercice x ≤ 2 (moyen : `]−∞ ; 2[`). Message : « Pas tout à fait. Regarde le crochet. Si la borne est comprise (≤ ou ≥), le crochet est tourné vers elle. Si elle est exclue (< ou >), il s'en éloigne. »
- Type : message d'erreur qui ne permet pas d'avancer.
- Vu par : élèves moyen et faible (verdict « bloqué » pour les deux cas), game designer.
- Élèves concernés : moyen, faible.
- Pourquoi : il ne dit pas quel crochet changer ni la réponse attendue ; « tourné vers elle » et « s'en éloigne » ne sont pas compris par l'élève faible. Il est identique pour deux erreurs différentes.
- Réécriture proposée (par cas) : « Pour x ≤ −4, −4 est compris : son crochet est fermé, ]−∞ ; −4] » ; « Pour x < 5, 5 est exclu : son crochet est ouvert, ]−∞ ; 5[ ».

### P4 — Pas de reprise immédiate après une erreur
- Écrans : 10 (choix `x > −3` pour `[−3 , +∞[`), 14 (choix `[−∞ , 6[`), 15 (« Comparer deux cas », choix 3 pour le faible), 16 (exemple guidé, reprise seulement après l'annonce des exercices, écran 22).
- Type : flux (message d'erreur sans reprise).
- Vu par : élèves moyen et faible, game designer.
- Pourquoi : l'élève reçoit le message et passe. Sur l'écran 8 (crochet 8), la même question revient et il peut réessayer ; sur les écrans 10 et 14, non (variante plus tard) ; sur 15, jamais. Le faible n'a donc pas de chance de réussir l'écran 15 à partir du message.
- Réécriture proposée : rendre le comportement uniforme : la même question revient tout de suite (ou une variante immédiate), y compris pour l'exemple guidé.

### P5 — Mot et symbole non enseignés
- Écrans : 16 et 20-29 (consigne : « ou deux intervalles reliés par ∪ » ; aucun écran du cours ne l'explique, `prerequis.md` non plus). Exercices affichés en `⩽` `⩾` (glyphe), leçon en `≤` `≥`.
- Type : trou (∪) et incohérence (glyphe).
- Vu par : prof (∪ hors programme de ce cours), designer (glyphe).
- Élèves concernés : tous (aucun n'a utilisé ∪ ; le faible n'a pas été gêné).
- Réécriture proposée : retirer « ou deux intervalles reliés par ∪ » de la consigne, ou l'ajouter à la leçon ; un seul glyphe pour ≤ et ≥.

## 3. Messages d'erreur
Verdict par message (joué par moyen et faible ; « vu en jeu » = déjà reçu pendant le déroulé). Table détaillée : `D/verdicts-messages.md`.

| Écran / question | Réponse fausse | Message (début) | Moyen | Faible | Verdict |
|---|---|---|---|---|---|
| 1 beaucoup de solutions | Oui 6, 7, 8 | Pas tout à fait. Et 9, 100, 5,5 ? Il y en a beaucoup trop… | un peu | un peu (5,5, « écrire ») | par hasard / partiel (vu en jeu) |
| 1 beaucoup de solutions | Oui, seulement 6 | Pas tout à fait. 6 est une solution, mais 7, 8 et 100 aussi : il y en a trop. | oui | un peu | débloqué (non vu en jeu) |
| 4 borne droite | −∞ | −∞ est tout à gauche. Pour x > 4, les valeurs vont vers la droite, donc vers +∞. | oui | oui | débloqué (vu en jeu) |
| 8 crochet de 8 (x < 8) | fermé | Un crochet fermé garde le 8 dans l'intervalle. Or 8 n'est pas une solution de x < 8. | un peu (« garde », « Or ») | non, changé par hasard | par hasard (vu en jeu) |
| 10 quelle inégalité | x > −3 | Avec > le crochet serait ouvert : ]−3 , +∞[. Ici il est fermé sur −3. | oui | un peu | débloqué (vu en jeu) |
| 10 quelle inégalité | x ≤ −3 | Les valeurs vont vers +∞, donc vers la droite : les nombres plus grands que −3. | oui | un peu | débloqué (non vu en jeu) |
| 12 crochet de +∞ | fermé | +∞ n'est pas un nombre : on ne peut pas le garder dans l'intervalle. Son crochet est ouvert. | oui | un peu (« garder ») | débloqué (vu en jeu) |
| 14 intervalle de x < 6 | [−∞ , 6[ | Contre −∞, le crochet est toujours ouvert : −∞ n'est pas un nombre. | un peu (« contre ») | un peu | débloqué partiel (vu en jeu) |
| 14 intervalle de x < 6 | ]−∞ , 6] | 6 n'est pas une solution de x < 6 : son crochet est ouvert. | oui | un peu | débloqué partiel (vu en jeu) |
| 15 comparer deux cas | Dans les deux | Le symbole change tout : > exclut 7, ≥ le garde. | un peu (« change tout ») | un peu (« exclut », « garde ») | débloqué partiel (vu en jeu) |
| 15 comparer deux cas | Dans A, x > 7 | Dans A, 7 n'est pas plus grand que 7 : il est exclu. | oui | un peu (« exclu ») | débloqué (non vu en jeu) |
| 16 exemple guidé | ]−∞ ; −4[ (moyen) | Regarde le crochet. Si la borne est comprise (≤ ou ≥), le crochet est tourné vers elle… | non | non | bloqué (vu en jeu, reprise écran 22 OK) |
| 16 exemple guidé | [−4 ; +∞[ (faible) | Pas tout à fait. C'est l'autre côté. Regarde le sens de l'inégalité : les valeurs sont-elles plus petites ou plus grandes que la borne ? | — | un peu (question utile, ne dit pas quoi écrire) | débloqué à la reprise (vu en jeu) |
| 24 exercice x < 5 | ]−∞ ; 5] (faible) | Pas tout à fait. Regarde le crochet… (même texte) | — | non | bloqué (reprise écran 29 : par hasard) |
| 26 exercice x ≤ 2 | ]−∞ ; 2[ (moyen) | Pas tout à fait. Regarde le crochet… (même texte) | non | — | bloqué (reprise écran 29 : débloqué par la répétition) |

Les 11 messages de `messages.md` sont couverts : vus en jeu, ou jugés dans le personnage (ligne « non vu en jeu »). Les messages de l'exemple guidé et des exercices ne figurent pas dans `messages.md` et ont été ajoutés ici.
Constat sur l'outil : la commande `messages` ne liste que la leçon. Les messages de l'exemple guidé et des exercices ne sont pas dans `messages.md`.

## 4. Prérequis
- Manquants dans `prerequis.md` : rien de précis pour la leçon. Le ∪ est évoqué par la consigne mais n'est nulle part dans le cours ni dans les prérequis (P5).
- Erreur dans `prerequis.md` (non visible des élèves) : « étendue ici aux inégalités : 2 est une solution de x ≥ 6 » est faux (2 n'est pas supérieur ou égal à 6). Exemple à remplacer, par exemple « 7 est une solution de x ≥ 6 ».
- Absents des acquis précédents : aucun constaté par les élèves.

## 5. Avis du prof, du designer et du game designer
- Prof (lecture de `cours.md`, fiche, prérequis, acquis) : les règles sont justes (pas d'abus, crochets corrects, −∞ et +∞ corrects, Règle 3 juste). À corriger : séparateur (P1), total (P2), ∪ (P5), exemple faux dans `prerequis.md`. Le cours enseigne ses acquis, ni plus ni moins, à quelques exceptions près (la lecture d'un intervalle en inégalité, écran 10, n'a qu'une question). Mots : « garde », « Or », « contre », « tourné vers elle » difficiles pour une élève dyslexique.
- Designer (planches des captures, lecture réduite) : style cohérent (jaune = regarde ici, vert / rouge après réponse, scène grise pendant la question). Petit texte gris « Question pour découvrir : elle ne compte pas dans la note » (écrans 1, 15) peu lisible sur 390 px. Saisie `S = [ ] , [ ]` : virgule entre les cases (P1). Glyphes ⩽ ⩾ (P5). Écran 39 : chiffre faux (P2). Rien de coupé, rien qui chevauche.
- Game designer : accroche forte (écran 1, « Peut-on écrire toutes les solutions ? » — l'élève veut répondre). Rythme : lecture et question alternent, pas plus de deux lectures d'affilée. Répétitions : la règle des crochets et « ∞ n'est pas un nombre » reviennent quatre fois ; les cinq exercices sont tous au même format, sans variation ; l'exemple guidé revient à l'identique (écrans 16 et 22). Fin : réassurante (« ce n'est pas grave : série de validation »). Messages : repris à l'identique (P3), et l'élève n'a pas de reprise (P4).

## 6. Annexe
### Déroulé écran par écran (tool numbering)
| Écran | Fort | Moyen | Faible |
|---|---|---|---|
| 1 Beaucoup de solutions | juste (3) | faux (1), passé | faux (1), passé |
| 2-3 bornes | suite | suite | suite |
| 4 borne droite | juste (2) | juste (2) | faux (1), juste (2) |
| 5 Règle 1 | suite | suite | suite |
| 6-7 crochets | suite | suite | suite |
| 8 crochet de 8 | juste (2) | faux (1), juste (2) | faux (1), juste (2) par hasard |
| 9 Règle 2 | suite | suite | suite |
| 10 quelle inégalité | juste (1) | faux (2), passé ; 15 juste (3) | faux (2), passé ; 15 juste (3) |
| 11 crochet contre ∞ | suite | suite | suite |
| 12 crochet de +∞ | juste (2) | juste (2) | faux (1), juste (2) |
| 13 Règle 3 | suite | suite | suite |
| 14 intervalle de x < 6 | juste (2) | faux (1), 17 juste (3) | faux (3), 17 juste (3) par hasard |
| 15 comparer deux cas | juste (1) | juste (1) | faux (3), passé |
| 16 exemple guidé | juste (]−∞ ; −4]) | faux (]−∞ ; −4[), passé ; 22 juste | faux ([−4 ; +∞[), passé ; 22 juste |
| 17-19 annonce exercices | suite | suite | suite |
| 20 x ≤ 4 | juste | juste | juste |
| 21 x < 5 | juste | juste | faux (]−∞ ; 5]), passé ; 29 juste par hasard |
| 22 x ≥ −5 | juste | juste | juste |
| 23 x ≤ 2 | juste | faux (]−∞ ; 2[), passé ; 29 juste | juste |
| 24 x ≤ 8 | juste | juste | juste |
| 25-28 (exercices restants) | — | 27 juste (x ≤ 8), 28 juste (x > 5) | 27 juste (x ≥ 2), 28 juste (x ≤ 8) |
| 29 reprise | — | juste (x ≤ 2) | juste (x < 5) |
| FIN | oui | oui | oui |

Numéros d'écrans : ceux renvoyés par la commande `pas` (les captures portent d'autres numéros : `01-partie-0.png` = écran 1, etc.).

Ressentis résumés : fort, clair et sans piège ; moyen, long pour un élève qui skime, la phrase « Regarde le crochet » ne suffit pas ; faible, phrases trop longues (« Or », « garde », « tourné vers elle », « il s'en éloigne ») et le message « 5,5 » incompris.

Ce que chacun a appris de nouveau : fort, la règle 3 (crochet toujours ouvert contre ∞) et l'écriture `]−∞ ; a]` ; moyen, crochet fermé pour ≤ ≥, ouvert pour < >, et toujours ouvert contre ∞ ; faible, −∞ à gauche, +∞ à droite, crochet de l'infini ouvert.

Acquis oubliés (tirage) : non relus ici (`oublies-<profil>.md`, pour le rapport seulement).

## 7. Coût réel
Une seule session, pas de sous-agent : jetons non mesurés par `scripts/jetons.ts` (à relever si besoin).

Rapport seulement : aucun fichier du dépôt modifié, aucun commit. Captures non annotées (demande).
