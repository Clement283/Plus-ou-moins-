# Audit — détail (pour corriger) — Écrire un ensemble de solutions en intervalle, version 2 (`inequations-intervalles`) — 2026-12-04

**Verdict : orange** — 4 points où un élève peut mal comprendre (message contradictoire, mot utilisé avant sa définition, phrase clé coupée, bonne réponse hors écran) ; rien de rouge.

Graine : 20261204. Élèves : fort, moyen, faible (agents généraux Sonnet : `eleve-ia` non utilisé, on leur a seulement donné à lire leur fichier de connaissances). Prof, designer, game designer : agents généraux, Sonnet. Branche auditée : `claude/cours-7-module-2-skill-5wjjqi` (commit 34f9ce5). Le cours 7 version 1 (`inequations-intervalles-v1`) n'a pas été audité.

## 0. Depuis le dernier test
Dernier rapport : `2026-12-03-relecture.md` (relecture, pas un audit). Non comparé point par point.

## 1. Résumé
- Fort : 17 réponses justes sur 17, jamais bloqué ; gêné par « ouvert / fermé » défini après la question et par les crochets de ]−∞ , 4[ montrés avant explication.
- Moyen : tout juste ; devine +∞ « par symétrie » (écran 4), devine ouvert = « tourne le dos » (écran 9) ; lit la Règle 2 en diagonale.
- Faible : tout juste, sans hésiter (il suit sa règle) ; décroche sur « comprise », « exclue » ; « ne voit pas pourquoi ça compte même quand on garde le 9 » (écran 12).
- Dosage (`mesures.json`) : 22 écrans (moyenne des cours 27,5), 629 mots (793), 10 questions (12,7), **7 notions nouvelles (4,6)** : léger en texte, lourd en notions.
- Les trois élèves ont tout juste : les messages d'erreur n'ont été vus que par l'étape 4.

## 2. Problèmes (phrase exacte, réécriture)
🟠 **P1 — Écran 6, retour de la bonne réponse.** Texte : « Juste ! Oui : 2 n'est pas plus grand que 2. Seuls 3, 2,5… conviennent. » Le « Oui » suit la réponse « Non, il faut un nombre plus grand » ; « Seuls 3, 2,5… » est faux (2,01, 100 conviennent). Réécriture : « Juste ! Non : 2 n'est pas plus grand que 2. Par exemple 3, 2,5 ou 2,01 conviennent. » (Prof, vérifié sur la capture `ecran-06.png`.)
🟠 **P2 — Écran 9 (trou « crochet de la borne 8 est… fermé / ouvert »).** « Fermé » et « ouvert » ne sont définis nulle part avant : la définition (« Un crochet tourné vers la borne est fermé, l'autre est ouvert ») n'arrive que dans le retour. Moyen et faible devinent ; fort : « ça coince un peu ». Réécriture : mettre cette phrase à l'écran 8, avant la question. Les écrans 7-8 disent « comprise / exclue » et « tourné vers / tourne le dos » : relier explicitement à fermé / ouvert.
🟠 **P3 — Écran 12.** (a) La fin de la phrase est coupée sous le bouton : « …qui garde le 9, le crochet de +∞ » (`ecran-12.png`) ; (b) « on s'en approche sans jamais l'atteindre » : flou (moyen « je ne comprends pas vraiment », prof : « on ne s'approche pas de l'infini comme d'un point ») ; (c) faible : « je ne vois pas pourquoi ça compte même quand on garde le 9 ». Réécriture : « **∞ n'est pas un nombre** : il ne peut pas être une solution. Son crochet est donc toujours ouvert, même pour x ≥ 9. » Le retour de l'écran 13 pourrait redire « −∞ n'est pas un nombre, donc crochet ouvert » (déjà le cas dans `messages.md`, pas dans le retour de la bonne réponse : « Pour x ≤ 2, … le 2 est compris », qui ne parle pas du crochet de −∞).
🟠 **P4 — Écran 1.** Texte du haut trop long : les choix 2 et 3 sont sous l'écran, et le 3 est la bonne réponse (`ecran-01.png`, téléphone 390 × 664). Fusionner les deux paragraphes ou retirer la scène.
🟠 **P5 — Écran 10, Règle 2.** « Borne comprise (≤ ou ≥) : crochet fermé, tourné vers la borne. Borne exclue (< ou >) : crochet ouvert, tourné à l'opposé. » : 4 mots + « à l'opposé » (faible : « je décroche » ; moyen : « lue en diagonale »). 7 notions nouvelles pour 4,6 en moyenne. Garder « fermé / ouvert » (le mot de l'intervalle) et dire « comprise / exclue » une seule fois en passant.
🟢 **P6 — Écrans 2-3 et 5.** ]−∞ , 4[ et ]5 , +∞[ sont affichés avant l'explication des crochets (écrans 7-10) ; fort : « les crochets tournés vers l'extérieur ne sont pas expliqués » ; moyen/faible : « le crochet me paraît à l'envers ». Écran 3 : ajouter « les crochets : on les explique plus loin ». Les écrans 2 et 3 portent le même titre « Les bornes et ∞ », presque le même dessin (game designer : les fusionner).
🟢 **P7 — Écran 11 (« Quelle inégalité donne [−3 , +∞[ ? »).** « Lire un intervalle » est un acquis, testé une fois, jamais enseigné avant (prof). Ajouter une phrase d'amorce.
🟢 **P8 — Réussites froides.** Les écrans 4, 9, 13 répondent « Juste. » sans phrase d'encouragement (game designer). Les messages d'erreur commencent 6 fois sur 8 par « Pas tout à fait. » (la version affichée dans l'appli ajoute « et c'est normal », voir captures).
🟢 **P9 — Exercices de fin.** Les deux tirages vus (graine texte et captures) ont 3 « ≤ » sur 5 ; aucun « > » vers +∞ (donc jamais ]a , +∞[ ). À surveiller : forcer au moins un cas « > » dans le tirage (prof : « ]a , +∞[ jamais testé »).
🟢 **P10 — Lisibilité.** « Question pour découvrir : elle ne compte pas dans la note. » en gris clair, petite taille, répétée à chaque question (designer). Écrans 1, 2 (retour), 9 (retour) et 16 plus hauts que 664 px : il faut défiler (plein écran).
🟢 **P11 — Prérequis.** L'usage de la lettre x comme inconnue dans une inégalité n'est pas dans `prerequis.md` (prof). Tous les acquis sont enseignés ou testés (sauf lire un intervalle : P7).

**Faux positifs écartés (rendu texte, pas l'appli)** : le prof et les élèves ont signalé « ; » contre « , », « (ou deux intervalles reliés par ∪) » et « ⩽ » contre « ≤ » : ces trois éléments viennent du rendu texte des élèves (`scripts/eleves/rendu.ts`), pas de l'appli. Les captures montrent une virgule, aucun « ∪ », et le même « ≤ » partout. Le designer a vu « texte coupé » sur `21-partie-6` : c'est P3 sur l'écran 12 (vérifié).

## 3. Messages d'erreur (11 cas, `messages.md`)
Faible : A, B, C, D, H, I, J, K = oui ; E, F, G = un peu. Moyen : A, B, C, D, H, J, K = oui ; E, F, G, I = un peu. Rien « non ».
- E (« Oui, comme 3 » : « 3 est plus grand que 2, mais 2 n'est pas plus grand que 2 ») : « un peu long, reste flou sur ce qu'on a mal vu ».
- F (« fermé » : « Un crochet fermé garde le 8… ») : « ouvert / fermé appris par cœur » → P2.
- G (« x ≤ −3 » : « Les valeurs vont vers +∞, donc vers la droite… ») : ne dit pas quoi regarder entre ≥ et > ; faible : « pas pourquoi le signe de −3 ne change rien ».
- I (« fermé » : « −∞ n'est pas un nombre… ») : « je ne le retiens pas en lisant vite » (moyen).
- **Non couverts** : les messages d'erreur des 5 exercices de fin (et de l'exemple guidé) ne figurent pas dans `messages.md` : ni les élèves ni le game designer n'ont pu les juger. Les élèves ayant tout juste, aucun n'a été vu en direct.

## 4. Prérequis (prof)
Complets pour les exercices (comparer, relatifs, notion de solution). Un manque : la lettre x dans une inégalité (P11). Le prof n'a pas relu les `acquis.md` des cours précédents un par un.

## 5. Avis
- Prof : « les règles sont mathématiquement justes et l'ordre est globalement bon ; défauts : un retour contradictoire à l'écran 6 et des mots trop nombreux ». (Ses reproches sur ∪, « ; » et ⩽ sont des artefacts du rendu texte, voir plus haut.)
- Designer (13 captures) : respecte les règles de couleur (vert / rouge seulement après la réponse, scène grise pendant la question, boutons en bas, cohérence) ; problèmes : texte coupé écran 12, écrans qui défilent, contraste de « Question pour découvrir », touches −∞ / +∞ peu distinguées des blanches, étoile dorée (jaune hors « regarde ici »), à valider.
- Game designer : intuitif ; trop de lectures d'affilée (écrans 2-3, 7-8-10 : fusionner 2-3 et 7-8) ; première saisie (écran 16) après un QCM : saut un peu brusque ; réussites froides (P8) ; fin non punitive (« une autre série de 5, sans refaire la leçon : bien »).

## 6. Déroulé écran par écran (graine 20261204, mêmes réponses pour les 3 élèves)
Écran 1 : 3 (juste) · 4 : 2 (juste) · 6 : 2 · 9 : 2 · 11 : 3 · 13 : 2 · 15 : 1 · 16 : ]−∞ ; −4] · 18 : ]−∞ ; 4] · 19 : ]−∞ ; 5[ · 20 : [−5 ; +∞[ · 21 : ]−∞ ; 2] · 22 : ]−∞ ; 8]. Tout juste pour les 3. Fort et moyen disent avoir deviné +∞ et ouvert à partir de −∞ et de « tourne le dos » (écrans 4 et 9) : la bonne réponse s'obtient sans le cours dans ces deux cas. La bonne réponse est en position 2 aux écrans 4, 6, 9 et 13 (4 questions sur 7) et jamais en 1re position sauf à l'écran 15 : à surveiller. Fin : « Qu'as-tu appris ? » : fort, moyen, faible énoncent les 3 règles ; aucun ne cite l'« ensemble des solutions ».

## 7. Jetons
Session fc827f37 (lus = hors cache ; cache = relus du cache ; écrits = produits par le modèle).

| Étape | Poste | Tours | Lus | Cache | Écrits | Total |
|---|---|---|---|---|---|---|
| Audit | commandes (tests, parcours) | 32 | 80 k | 5,4 M | 11 k | 5,5 M |
| Audit | réflexion et réponses | 17 | 35 k | 2,9 M | 1213 | 2,9 M |
| Audit | pilotage des sous-agents | 14 | 17 k | 2,4 M | 22 k | 2,4 M |
| Audit | lecture (Read, Grep) | 5 | 8193 | 1,1 M | 4676 | 1,2 M |
| Audit | sous-agents élèves (3) | 46 | 81 k | 3,1 M | 11,8 k | 3,2 M |
| Audit | sous-agents prof, designer, game designer | 7 | 102 k | 387 k | 9,5 k | 498 k |
| **Audit** | **total** | 121 | 324 k | 15,3 M | 60 k | **15,7 M** |
