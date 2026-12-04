# Audit détaillé — cours 7 version 4 (`inequations-intervalles-v4`) — 2026-12-04

Graine 20261204. Ce cours est dans le module Essais ; pour calculer les connaissances des élèves, la ligne 7 de `module.md` a été remplacée un temps par `inequations-intervalles-v4` (non commité). Pas de `fiche.md` : le prof a lu la fiche du cours 7 d'origine.

## 0. Précédent audit
Aucun rapport dans `tests/` pour ce cours (seulement `acquis.md` et `prerequis.md`). Le cours 7 d'origine a une relecture du 2026-12-03.

## 1. Problèmes (phrase exacte, réécriture)
1. 🟠 **Écran 3** — « Les crochets viennent à l'écran suivant. » Faux : l'écran 4 parle de −∞, les crochets sont expliqués aux écrans 6-7. Et `S = ]2 , +∞[` est affiché dès l'écran 3. Fort et moyen l'ont noté (« je ne sais pas encore pourquoi ils sont tournés »). Réécriture : « Les crochets viennent plus loin. » ; n'afficher que les bornes 2 et +∞.
2. 🟠 **Écrans 6, 7, 9** — « Borne comprise : on **ferme** le crochet, ses bras se tournent vers le nombre : 5]. Borne exclue : on l'**ouvre**, ses bras s'en éloignent : 5[. » Deux couples de mots pour une idée (comprise/exclue, fermé/ouvert) ; le moyen « mélange un peu », le faible juge « bras » trop imagé, les deux lisent la Règle 2 en diagonale. Réécriture : « Borne comprise : crochet fermé. Borne exclue : crochet ouvert. » La phrase des bras peut rester sur la droite graduée, pas en texte.
3. 🟠 **Écrans 18 à 22** — 5 exercices : x ≤ 4, x < 5, x ≥ −5, x ≤ 2, x ≤ 8. Seul x ≥ −5 monte ; aucun « x > a » ; ]a , +∞[ (écrans 2-3) n'est jamais entraîné en saisie. Fort : « ça teste peu la règle 2 côté > ». Moyen et faible : « ça devient mécanique ». Réécriture : garantir au moins un > avec +∞ et un ≥ avec borne négative.
4. 🟠 **Écrans 10 et 14** (retours) — E (« elles montent vers +∞ ») est abstrait (faible : « un peu ») ; I (« Seul le symbole décide : > exclut 7, ≥ le garde ») ne dit pas quel cas est fermé (faible et moyen : « un peu »). Réécriture de I : « Seul le crochet de 7 change : > l'ouvre, ≥ le ferme. »
5. 🟢 Écran 14 : les choix sont dans l'ordre B, A, Les deux (A d'abord serait plus naturel) ; la bonne réponse est la 1re.
6. 🟢 « Pas tout à fait. » ouvre 6 messages sur 11.
7. 🟢 Droite graduée (écrans 3, 7) : le crochet est au-dessus de la droite, loin de la borne ; points de pagination (4) ≠ étapes (7).
8. 🟢 Captures hautes (écrans retour des exercices) : le designer n'a pas pu confirmer que le bandeau reste dans l'écran de 664 px ; à vérifier à la main.

**Points relevés par le prof et jugés non fondés** (rendu texte de l'outil, confirmé sur les captures) : « ∪ cité sans être enseigné » et séparateur « ; » contre « , » (l'écran réel est un clavier à crochets avec « , » et la consigne texte n'y apparaît pas) ; « cas A / cas B non définis » (les cartes A et B existent à l'écran) ; « phrase à trou [ ? ] » (rendu texte).

## 2. Messages d'erreur (relus par moyen et faible)
Choix : 11 cas A à K, tous « oui » sauf : moyen D, I (« un peu ») ; faible E, I (« un peu »). Saisie des exercices : 5 messages relevés à la main (non listés par `messages`) : crochet fermé contre ∞, mauvais côté, crochet de la borne, signe de la borne, bornes à l'envers. Tous clairs et complets.

## 3. Prérequis (avis du prof)
`prerequis.md` ne cite que le nombre négatif ; « ≥ » et « ≤ » ne sont pas lus à voix haute dans le cours (collège supposé). Pas de blocage constaté chez les élèves.

## 4. Avis
- Prof : fond juste, règles claires et progressives ; 7 notions nouvelles, lourd mais découpé. 
- Designer (15 captures sur 37) : couleurs correctes ; lien « Relire le début » collé aux points (écran 11) ; jaune pâle sur « ] ».
- Game designer : accroche bonne (écran 1), fin non punitive ; écran 16 : « une aide te dit quoi faire » non vérifié en texte ; rythme limite mais respecté (jamais plus de 2 lectures d'affilée).

## 5. Déroulé élèves
Fort, moyen, faible : 100 % juste du premier coup sur les 15 questions de leçon et les 5 exercices. Aucun message d'erreur reçu en jeu. Le faible n'a fait aucune erreur de signe : sa règle stricte n'a pas été rappelée (limite).

## 6. Dosage
Voir `mesures.json` (non joint). Notions nouvelles : intervalle, borne, ±∞, comprise/exclue, fermé/ouvert, orientation des crochets, ∞ toujours ouvert.

## 7. Jetons
Total 15,2 M (593 k lus, 14,5 M cache, 64 k écrits). Commandes 6,2 M ; pilotage 2,5 M ; réflexion 2,5 M ; élèves ≈ 0,93 M chacun ; designer 0,23 M ; prof 0,21 M ; game designer 0,13 M.
