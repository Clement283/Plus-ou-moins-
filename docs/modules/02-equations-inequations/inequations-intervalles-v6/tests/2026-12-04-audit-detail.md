# Audit — détail (pour corriger) — Écrire un ensemble de solutions en intervalle, version 6 (`inequations-intervalles-v6`) — 2026-12-04

**Verdict : orange.** 5 points orange, aucun rouge. Pas d'erreur de maths, personne ne bloque, et 16 réponses justes sur 16 pour les 3 élèves. Les points orange : une image qui manque (« tourné vers »), des messages qui ne montrent pas l'écriture juste, un exercice qui peut redonner la question de l'exemple guidé, un ordre inversé à l'écran 3, et un écran d'exercice plus haut que le téléphone.

Graine : 20261204. Élèves : fort, moyen, faible (agents généraux Sonnet avec le corps de `eleve-ia.md` ; l'agent `eleve-ia` est refusé en session cloud). Prof, designer, game designer : agents généraux, Sonnet. Même méthode que pour la v4 et la v5, avec trois écarts :
- **Lecture par fichier.** Après le redémarrage de la session (écran 5), chaque sortie de `pas` a été écrite dans un fichier que l'élève lisait, au lieu d'être recopiée dans le message. Le texte est le même, mot pour mot. L'élève n'avait le droit de lire que ce fichier.
- **Aide affichée.** L'outil texte ne montre pas l'aide de l'exemple guidé (écran 17). Elle a été ajoutée telle que l'appli l'affiche : « Touche un crochet pour le retourner. » et le texte de `intervalleHint`.
- **Messages des exercices de fin.** `messages.md` ne contient pas les messages des exercices de fin. Ils ont été pris en jouant une copie de la session avec des réponses fausses (7 messages réels, cas N à T).

Le cours est dans le module Essais. Pour tirer les connaissances des élèves, la ligne 7 de `module.md` a été remplacée un temps par `inequations-intervalles-v6` (rien n'est commité). Le cours n'a pas de `fiche.md` : le prof a lu la fiche du cours 7 d'origine. Captures : pleine page (39 écrans), avec réponses fausses (`CAPTURE_FAUX=1..12`, `CAPTURE_FAUX_FIN=1..5`, 57 écrans) et **écran seul** (`CAPTURE_FULLPAGE=0`, ce qu'on voit sans faire défiler ; utilisé pour le point P5).

## 0. Depuis le dernier test (v5, 2026-12-04, orange, 5 points)
La v6 a été écrite avec les règles ajoutées au skill d'écriture après l'audit de la v5 (commit ce4d61b) : pas de « se lit », sens de chaque symbole, phrase à trou qui ne contient pas sa réponse, message qui montre l'écriture juste, exemple chiffré à chaque règle. Les mots de l'intervalle ont aussi été mis dans le moteur (incluse / exclue, tourné vers / à l'opposé).
- **v5 P1** (l'aide du moteur dit « comprise », « s'en éloigne », « ouvert ») : **corrigé**. `intervalleHint` dit maintenant « incluse », « exclue », « tourné vers », « tourné à l'opposé » (capture de l'écran 17). Aucun élève ne reprend un autre mot.
- **v5 P2** (≥ jamais lu) : **corrigé**. L'écran 7 lit ≤ (« plus petit ou égal »), l'écran 8 lit ≥, l'écran 10 lit >. Le faible : « le "ou égal" veut dire que le nombre lui-même passe ».
- **v5 P3** (l'écran 13 donnait la réponse dans la phrase à trou) : **corrigé**. L'écran 13 est devenu une lecture, et la question de l'écran 14 ne contient pas sa réponse. Reste en vert : « aucun nombre ne l'atteint » est vague (prof), et le faible ne voit pas « ce que "pas un nombre" change » (V5).
- **v5 P4** (« tourne le crochet à l'opposé » ne dit pas quoi écrire) : **corrigé pour les messages de crochet**. Ils finissent tous par l'écriture (« comme dans 6[ », « il faut +∞[ et non +∞] »), et les élèves faible et moyen répondent « oui » à 9 de ces messages sur 10. Mais **la règle n'est pas appliquée aux autres messages** (bornes, côté, ordre) : voir P2. Règle du skill bien écrite, mais appliquée en partie.
- **v5 P5** (« avec son signe ») : **en partie**. La règle 1 (écran 5) est montrée sur x > −2, avec −2 surligné. Le faible dit encore « "chacune avec son signe", je ne vois pas bien », mais il garde le − à chaque fois (écrans 6, 21, 22). Passe en vert (V1).
- **Nouveaux** : P1 (image du crochet), P2 (messages des bornes, du côté et de l'ordre), P3 (exercice 3 = exemple guidé), P4 (ordre de l'écran 3), P5 (hauteur des écrans d'exercice).
- **Bilan pour Clément** : v4 4 points, v5 5 points, v6 5 points. Les 5 défauts de la v5 ont disparu ou presque : les règles ajoutées au skill marchent pour ce qu'elles visent. Les 5 nouveaux points sont plus légers : aucun élève ne s'est trompé (en v5, le faible avait fait une erreur et répondu au hasard une fois). Deux points ne viennent pas du texte du cours : P3 (tirage des exercices) et P5 (hauteur de l'écran d'exercice, que la v5 avait jugée non fondée sans regarder l'écran seul).

## 1. Résumé
- Fort : 16/16 (11 questions de leçon avec l'exemple guidé, 5 exercices). Ne décroche jamais. Il note : « tourné vers 6 » ambigu (écran 8 : « [6 s'ouvre vers la droite ») et compris seulement à l'écran 11 ; l'ordre « 3 et −∞ » à l'écran 3 ; la forme de S jamais annoncée avant l'écran 13 ; ≤ et ⩽ ; l'exercice 3 « exactement la même question que l'écran 17 ».
- Moyen : 16/16, sans hésiter. Il lit en diagonale les écrans 3 et 8 (« je regarde surtout la forme du crochet »). Il demande trois fois « comment on écrit l'intervalle complet » (écrans 3, 5 et 11) : il ne le voit qu'à l'écran 13. Exercice 3 : « je remets ce que j'avais écrit ».
- Faible : 16/16. Il dit « je ne vois pas bien ce que veut dire "tourné vers" sans le dessin » (écran 8) et « trop de mots d'un coup » (incluse, crochet, rond plein). Il comprend la règle 2 grâce à [6 et ]8 côte à côte (écran 11). Exercice 3 : « même exercice que l'écran 17, je me rappelle la réponse ». En fin de cours : « ça devient plus facile à force ».
- Dosage (`mesures.json`) : 23 écrans (moyenne 26,6), 722 mots (771,4), 11 questions (12,3), 7 notions (4,9). C'est léger en volume, et chargé en notions (intervalle, borne, −∞ et +∞, incluse, exclue, crochet et son sens, ∞ jamais solution). Comme en v5, les notions sont bien découpées, une règle par partie. Le prof trouve le cours « un peu dense, mais raisonnable ».

## 2. Problèmes, du plus grave au moins grave

### P1 — « Crochet tourné vers elle » : l'image manque aux écrans 8 et 9 🟠
- Écran : 8 — « La borne 6 est **incluse** : son rond est plein et son **crochet**, [6, est tourné vers elle. » ; 9 — « son crochet, 4[, est tourné à l'opposé. »
- Type : phrases et mots
- Vu par : élèves fort (« dans [6, le crochet s'ouvre vers la droite, on ne voit pas ce que "tourné vers 6" veut dire » ; « compris enfin à l'écran 11 : l'ouverture du crochet regarde la borne »), moyen (« un peu perdu sur "tourné vers elle", je regarde la forme du crochet » ; message H « opposé à quoi ? »), faible (« je ne vois pas bien ce que veut dire "tourné vers" sans le dessin ») ; prof (« ambigu : ] à gauche de 4 est-il tourné vers 4 ? »)
- Pourquoi orange : c'est le mot de la règle 2, que tous les messages de crochet reprennent. Les élèves l'apprennent par cœur, à partir de la forme, sans l'image (« je retiens inclus = [6 ; exclu = 4[ »). Ils le comprennent seulement à l'écran 11, en voyant [6 et ]8 côte à côte. Avec un autre exemple, un élève risque de tourner le crochet du mauvais côté. Le fort note aussi que la borne change de côté (]8 contre 4[).
- Réécriture proposée : écran 8 : « La borne 6 est **incluse** : son crochet ouvre ses bras vers elle, [6. » ; écran 9 : « La borne 4 est **exclue** : son crochet lui tourne le dos, 4[. » Garder « tourné vers / à l'opposé » dans la règle 2, et dire « ouvre ses bras » / « tourne le dos » une fois comme image. Le faible signale aussi trop de mots nouveaux à l'écran 8 (incluse, rond plein, crochet) : « rond plein » peut attendre l'écran 11, ou rester dans le dessin seulement.

### P2 — Les messages des bornes, du côté et de l'ordre ne montrent pas l'intervalle à écrire 🟠
- Écran : exercices de fin (`feedbackText`, cas `borne`, `cote`, `ordre`) et leçon, écran 6 (choix 3).
  - `borne` : « Une borne doit être −8, le nombre de x < −8. L'autre borne est −∞. »
  - `cote` : « Les nombres de x > 5 vont vers la droite : l'infini est +∞, écrit après 5 (5 , +∞). »
  - `ordre` : « La plus petite borne s'écrit à gauche, la plus grande à droite : ici −7 , +∞. »
  - écran 6, choix 3 : « Les nombres plus grands que −2 vont vers la droite : le bout sans fin est +∞, écrit après −2. »
- Type : message d'erreur
- Vu par : élève faible (« un peu » aux 4 : S « on ne me dit pas comment placer les crochets… c'est ]−∞ ; −8[ ? » ; T « on ne dit pas les crochets » ; Q « entre +∞ et −7, je ne vois pas lequel est le plus petit » ; E « je ne comprends pas pourquoi −∞ et −2 est faux »), élève moyen (« un peu » à Q, S, E : « je ne vois pas les crochets corrects, je dois les retrouver moi-même »)
- Pourquoi orange : la règle du skill « le message montre l'écriture juste » est appliquée aux messages de crochet (9 « oui » sur 10), pas aux trois autres. L'élève qui s'est trompé de borne doit encore trouver les crochets seul, et il peut se tromper une seconde fois. « 5 , +∞ » sans crochets ressemble aussi à une réponse complète.
- Réécriture proposée : finir chaque message par l'intervalle juste. `borne` : « … L'autre borne est −∞. On écrit ]−∞ , −8[. » ; `cote` : « … On écrit ]5 , +∞[. » ; `ordre` : « −7 est plus petit que +∞, il s'écrit à gauche : ]−7 , +∞[. » ; écran 6 : « −∞ sert quand les nombres vont vers la gauche (x < …). Ici ils vont vers la droite : −2 et +∞. »

### P3 — L'exercice de fin 3 peut redonner la question de l'exemple guidé 🟠
- Écran : 21 (exercice 3), x ≤ −4, la même question que l'écran 17 (exemple guidé, x ≤ −4, avec l'aide).
- Type : dosage (exercice qui ne vérifie rien)
- Vu par : les 3 élèves. Faible : « c'est le même exercice que l'écran 17, je me rappelle la réponse de tout à l'heure ». Moyen : « je remets ce que j'avais écrit, sans l'aide ». Fort : « je ne le vis pas comme un nouvel exercice ».
- Pourquoi orange : l'exercice 3 est le seul exercice de fin avec ≤ et une borne négative, et il est fait sans aide. Quand il tombe sur x ≤ −4, il se réussit de mémoire, sans appliquer les règles. Il faut 4 exercices justes sur 5 pour valider, donc un exercice sur cinq ne mesure plus rien. Dans le code, `FIN[2]` tire `{ rel: '<=', negative: true }` avec une borne de 1 à 9 : x ≤ −4 sort 1 fois sur 9. C'est arrivé avec la graine 20261204, mais pas avec celle des captures (x ≤ −6).
- Réécriture proposée : dans `forIndex`, tirer pour l'exercice 3 une borne différente de celle de `exGuide` (−4), ou changer la borne de l'exemple guidé pour une valeur que l'exercice 3 ne peut pas tirer.

### P4 — Écran 3 : « ici 3 et −∞ », l'ordre à l'envers 🟠
- Écran : 3 — « Un intervalle se donne par ses deux **bornes**, ses deux bouts : ici 3 et −∞ » (la scène affiche « bornes : −∞ et 3 »)
- Type : incohérence
- Vu par : élèves fort (« l'écran affiche −∞ et 3, alors que le texte dit 3 et −∞ »), faible (« je ne vois pas pourquoi on dit "3 et −∞" dans ce sens-là ») ; prof (« le premier exemple contredit la règle suivante ») ; game designer
- Pourquoi orange : deux écrans plus loin, la règle 1 dit « la plus petite borne s'écrit à gauche ». Le premier exemple donne l'ordre inverse, et le texte ne suit pas la scène. Le fort ne retrouve l'ordre qu'avec la règle 1. Un élève qui retient « 3 et −∞ » écrira ]3 ; −∞[, l'erreur `ordre`.
- Réécriture proposée : « … ses deux bouts : ici −∞ et 3. −∞ se lit « moins l'infini ». Vers la droite, le bout sans fin s'écrit +∞. » (une idée par phrase : le faible décroche sur la phrase actuelle)

### P5 — Écrans d'exercice plus hauts que le téléphone 🟠
- Écran : exercices de fin (19 à 23), exemple guidé (17) ; leçon, écrans 7 et 12.
- Type : forme
- Vu par : designer (sur les captures pleine page : 796 px de haut pour les exercices, 741 px pour l'écran 7, 692 px pour l'écran 12, pour un téléphone de 664 px) ; vérifié sur les captures « écran seul » (`CAPTURE_FULLPAGE=0`).
- Pourquoi orange : sans faire défiler, l'élève voit le clavier jusqu'à la rangée 4 5 6, mais ni la rangée 1 2 3 0 ni « Valider ». Pour x ≥ 1, il doit faire défiler pour trouver le 1, puis encore pour valider, et cela à chacun des 5 exercices. À l'écran 7, le choix « Dans les deux » est sous le bord : un élève qui ne fait pas défiler croit qu'il n'y a que deux choix. Dans l'audit v5, ce point avait été jugé « non fondé » sur les seules captures pleine page : c'est faux, l'écran seul le montre.
- Réécriture proposée : la plus grande part vient de l'écran d'exercice de l'appli (droite graduée, « Touche un crochet », « Un indice », clavier), pas du texte du cours. Proposition : droite graduée moins haute, « Un indice » sur la ligne de S, clavier fixé en bas avec « Valider » toujours visible. Côté cours, à l'écran 7 : raccourcir le texte (« Le signe ≤ veut dire « plus petit ou égal » : x ≤ 5 accepte 5. ») pour que les 3 choix tiennent. À décider par Clément : correction de l'appli, valable pour tous les cours à saisie d'intervalle.

### Détails mineurs (vert)
- V1. Écran 5 : « chacune avec son signe » reste flou pour le faible (« je ne vois pas bien »), mais il recopie bien −2 et −4 ensuite. Reste du point v5 P5.
- V2. ≤ et ⩽ (≥ et ⩾) alternent : texte en ≤, scène et énoncés en ⩽ (écrans 7, 16, exercices). Relevé par le fort, le prof et le designer, et le faible dit « ⩽ ressemble à < ». Déjà vu en v5. Ça vient du moteur (rendu des énoncés).
- V3. Coupures de ligne : le message de l'écran 16 (choix 3) coupe « comme dans ] / −∞. », c'est-à-dire juste l'écriture à lire ; le titre de l'écran 7 coupe « Le nombre 3 est- / il une solution ? » (designer). → espace insécable entre le crochet et la borne ; titre « 3 est-il une solution ? ».
- V4. Retours hors sujet : écran 10 « Dans x > 8, le signe > veut dire « plus grand que » » (le moyen : « une répétition, je la saute ») ; écran 14 « la borne +∞ s'écrit après 6 » (la question portait sur le crochet). → reprendre la raison : « 8 n'est pas une solution, le crochet lui tourne le dos : ]8. »
- V5. Écran 13 : « aucun nombre ne l'atteint » est vague (prof) ; le faible comprend la conclusion « mais pas pourquoi "n'est pas un nombre" » (et répond « un peu » au message M). → « −∞ n'est pas un nombre : on peut toujours aller plus à gauche. »
- V6. Écran 16, retour : « 7 est incluse, son crochet est tourné vers lui » mélange le féminin (la borne) et le masculin (7). → « la borne 7 est incluse, son crochet est tourné vers elle ».
- V7. « Intervalle » est en gras à l'écran 1 sans être expliqué (les 3 élèves), et la forme complète de S n'apparaît qu'à l'écran 13 (le moyen la cherche trois fois). Ne pas la montrer plus tôt (c'était le défaut v4 P1), mais on peut dire à l'écran 1 : « un intervalle : une écriture avec deux bornes, que tu vas construire pas à pas ».
- V8. Message F (écran 7, choix 2) : « C'est l'inverse » : le faible demande « l'inverse de quoi ? ». → « Tu as inversé < et ≤ : … ».
- V9. Rythme (game designer) : lectures d'affilée aux écrans 2-3 et 8-9, et les écrans 13, 14 et 15 disent trois fois « contre ∞, à l'opposé ». Déjà vu en v5 (V4).
- V10. Les 5 exercices de fin suivent le même schéma (fort, game designer) : cela vient de `FIN` (les 4 symboles, les 2 côtés), c'est voulu.
- V11. Écran 1 : la virgule décimale de « 1,5 ; 0 ; −100 » et la virgule de « ]−∞ , 3[ » se ressemblent (designer).
- V12. Designer : étiquette « Cours 7 · … » rose saumon, graduations et liens « Revoir » petits et pâles, points de pagination qui bougent : design général de l'appli, pas ce cours.

**Points relevés et jugés non fondés** : « saut de −8 depuis 3 » (les 3 élèves) est un texte de l'outil qui décrit la scène, pas l'écran. Le « ; » de l'exemple de réponse et le symbole ∪ (fort, moyen, prof) viennent aussi de l'outil texte : l'écran réel a des cases avec la virgule et un clavier à crochets. Le prof demande « crochet ouvert / fermé » (mots du manuel) : c'est le choix du skill (un seul couple de mots), à trancher par Clément. Comme en v5, « S = {…} et l'intervalle ne sont pas reliés » (fort, prof) reste vert au plus.

## 3. Messages d'erreur
Cas A à M : `messages.md` (leçon). Cas N à T : messages réels des exercices de fin, pris en jouant une copie de la session.

| Cas | Écran / question | Réponse fausse | Message (début) | Faible | Moyen | Verdict |
|---|---|---|---|---|---|---|
| A | 1 (découverte) | Quatre | Il y en a bien plus : 1,5 ou −100… | oui | oui | aide |
| B | 1 (découverte) | Cent | Même cent ne suffit pas : entre 2 et 3… | oui | oui | aide |
| C | 4 (trou) | gauche | Les nombres plus grands que 5 (6, 7, 8…) sont à droite… | oui | oui | aide |
| D | 6 | 2 et +∞ | La borne garde son signe : dans x > −2, c'est −2… | oui | oui | aide |
| E | 6 | −∞ et −2 | Les nombres plus grands que −2 vont vers la droite… | un peu | un peu | n'aide pas assez (P2) |
| F | 7 (découverte) | x < 3 seulement | C'est l'inverse : 3 n'est pas plus petit que 3… | un peu | oui | aide (V8) |
| G | 7 (découverte) | Dans les deux | Dans x < 3, le 3 est refusé… | oui | oui | aide |
| H | 10 (trou) | vers 8 | 8 n'est pas plus grand que 8… tourné à l'opposé, ]8 | oui | un peu | aide (P1 pour le moyen) |
| I | 12 (découverte) | −100 | −101 est plus petit que −100… | oui | oui | aide |
| J | 12 (découverte) | −1 000 000 | −1 000 001 est encore plus petit… | oui | oui | aide |
| K | 14 (trou) | vers +∞ | +∞ n'est jamais une solution… comme dans +∞[ | oui | oui | aide |
| L | 16 | ]−∞ , 7[ | Avec ≤, 7 est une solution… comme dans 7] | oui | oui | aide |
| M | 16 | [−∞ , 7] | −∞ n'est pas un nombre… comme dans ]−∞ | un peu | oui | aide (V5) |
| N | exercice (x ≥ 5) | [5 ; +∞] | Le crochet de +∞ est mal tourné… +∞[ et non +∞] | oui | oui | aide |
| O | exercice (x < 6) | ]−∞ ; 6] | Avec <, 6 n'est pas une solution… comme dans 6[ | oui | oui | aide |
| P | exercice (x ≤ −4) | ]−∞ ; 4] | La borne garde son signe : dans x ≤ −4, c'est −4… | oui | oui | aide |
| Q | exercice (x > −7) | ]+∞ ; −7[ | La plus petite borne s'écrit à gauche… ici −7 , +∞ | un peu | un peu | n'aide pas assez (P2) |
| R | exercice (x ≤ 5) | [−∞ ; 5] | Le crochet de −∞ est mal tourné… ]−∞ et non [−∞ | oui | oui | aide |
| S | exercice (x < −8) | ]5 ; +∞[ | Une borne doit être −8… L'autre borne est −∞ | un peu | un peu | n'aide pas assez (P2) |
| T | exercice (x > 5) | ]−∞ ; 5[ | Les nombres de x > 5 vont vers la droite… (5 , +∞) | un peu | oui | n'aide pas assez pour le faible (P2) |

Pendant le déroulé, aucun élève ne s'est trompé : aucun message n'a été vu en situation (pas de « débloqué / par hasard » à noter). Les messages ne jugent pas et changent selon l'erreur (game designer). « Pas tout à fait. » ouvre toujours les messages de choix (déjà vu en v4 et v5, vert).

## 4. Prérequis
- Manquants dans `prerequis.md` : aucun bloquant. Le sens de ≤ et ≥ est maintenant redonné par le cours (écrans 7 et 8), comme `prerequis.md` l'annonce.
- Absents des acquis précédents : la droite graduée et l'ordre des négatifs (−101 < −100) sont du collège, notés comme tels. « S = {…} » vient bien de *Équation produit nul* (prof).
- Prof : l'acquis « les nombres vont vers la gauche pour < et ≤ » n'est testé que dans le sens « droite » (écran 4) ; les exercices le testent ensuite (x < 6, x ≤ −4, x ≤ 5).

## 5. Avis du prof, du designer et du game designer
- Prof : « mathématiquement juste et bien ordonné ». Points : P1 (« tourné vers » ambigu, « rond plein / vide » jamais expliqué), V5 (« aucun nombre ne l'atteint »), P4 (ordre de l'écran 3), V2 (⩽ et ≤), « fermé / ouvert » absents (choix du skill). Il trouve le cours un peu dense (7 à 9 notions).
- Designer (12 captures) : couleurs conformes (jaune seulement en leçon, vert et rouge après une réponse, scène grise pendant les questions, aucune couleur qui donne la réponse). Problèmes : hauteur des écrans (P5), ⩾ et ≥ (V2), virgule (V11), « est- / il » (V3), V12.
- Game designer : consignes claires, messages variés qui ne jugent pas, pas d'impasse (« une autre série, sans refaire la leçon »). Réserves : saut entre l'exemple guidé et 5 saisies sans aide, annonce de l'écran 18 un peu stressante (« il en faut 4 justes, et peu d'erreurs »), lectures d'affilée (V9), retours « Juste. » secs et parfois hors sujet (V4), écrans 13 à 15 répétitifs (V9). Il n'avait pas les messages des exercices de fin (absents de `messages.md`).

## 6. Annexe
### Déroulé écran par écran
| Écran | Fort | Moyen | Faible |
|---|---|---|---|
| 1 (découverte) | juste ; « intervalle » pas expliqué | juste ; idem | juste ; « intervalle, mot qui fait peur » |
| 2 | lecture claire | lecture claire | clair |
| 3 | ordre « 3 et −∞ » inversé ; forme de S ? | en diagonale ; oubliera « moins l'infini » | décroche sur la phrase longue ; « pourquoi ce sens ? » |
| 4 (trou) | juste, facile | juste, facile | juste, facile |
| 5 (règle 1) | corrige l'ordre de l'écran 3 | les exemples aident ; forme de S ? | « chacune avec son signe » flou |
| 6 | juste | juste, garde le − | juste, « je fais souvent des erreurs de signe » |
| 7 (découverte) | juste ; ⩽ contre ≤ | juste, facile | juste ; « ⩽ ressemble à < » |
| 8 | « tourné vers 6 » ambigu ; virgule de « [6, » | « un peu perdu », regarde la forme | trop de mots ; « tourné vers » flou sans dessin |
| 9 | retient par cœur, sans image | « l'inverse de l'écran d'avant » | risque de confondre incluse et exclue |
| 10 (trou) | juste, par déduction | juste | juste, « à peu près sûr » |
| 11 (règle 2) | comprend enfin « tourné vers » ; ]8 contre 4[ | retient grâce à [6 et ]8 | [6 à côté de ]8 aide |
| 12 (découverte) | juste | juste | juste |
| 13 | S complet sans annonce ; {…} contre [ ] | « je vois enfin l'intervalle complet » | conclusion comprise, pas « pas un nombre » |
| 14 (trou) | juste | juste, confiant | juste |
| 15 (règle 3) | claire | claire | claire, exemples côte à côte |
| 16 | juste | juste, confiant | juste, « compliqué à visualiser » |
| 17 (exemple guidé) | juste | juste, suit l'aide | juste, suit l'aide |
| 18 | rassurant | « pas grave » rassure | un peu de pression |
| 19 (ex. 1, x ≥ 5) | juste | juste | juste |
| 20 (ex. 2, x < 6) | juste | juste | juste |
| 21 (ex. 3, x ≤ −4) | juste ; « même question que l'écran 17 » | juste, de mémoire | juste, « je me rappelle la réponse » |
| 22 (ex. 4, x > −2) | juste | juste | juste |
| 23 (ex. 5, x ≤ 5) | juste ; exercices tous pareils | juste | juste, « plus facile à force » |

Ce qu'ils disent avoir appris : les 3 citent l'intervalle à deux bornes, la plus petite à gauche, le crochet vers la borne incluse et à l'opposé de la borne exclue, ∞ toujours à l'opposé, et le signe de la borne.

### Acquis oubliés (tirage)
- Fort : 8 acquis oubliés. Moyen : 40. Faible : 60 (dont les règles d'écriture des négatifs et le sens du mot « positif »). Aucun ne sert dans ce cours, sauf la définition de S (oubliée en partie par le moyen, entièrement par le faible), sans effet sur leurs réponses.

## 7. Coût réel
| Étape | Poste | Tours | Lus | Cache | Écrits | Total |
|---|---|---|---|---|---|---|
| Audit | commandes (tests, parcours) | 70 | 259 k | 13,4 M | 37 k | 13,7 M |
| Audit | sous-agent « Élève IA moyen » (general-purpose, sonnet) | 35 | 104 k | 2,5 M | 7407 | 2,6 M |
| Audit | lecture (Read, Grep) | 10 | 13 k | 2,6 M | 1471 | 2,6 M |
| Audit | sous-agent « Élève IA faible » (general-purpose, sonnet) | 35 | 101 k | 2,4 M | 7071 | 2,5 M |
| Audit | sous-agent « Élève IA fort » (general-purpose, sonnet) | 29 | 103 k | 2,1 M | 7744 | 2,2 M |
| Audit | pilotage des sous-agents | 10 | 7057 | 1,8 M | 7218 | 1,8 M |
| Audit | sous-agent « Designer relit captures v6 » (general-purpose, sonnet) | 5 | 68 k | 374 k | 5878 | 447 k |
| Audit | sous-agent « Prof de maths relit v6 » (general-purpose, sonnet) | 3 | 28 k | 177 k | 2285 | 207 k |
| Audit | sous-agent « Game designer relit v6 » (general-purpose, sonnet) | 2 | 23 k | 107 k | 1503 | 132 k |
| **Audit** | **total** | 202 | 707 k | 25,4 M | 78 k | **26,2 M** |

Plus que la v5 (19,8 M) : trois séries de captures au lieu de deux, une copie de session jouée pour les messages de fin, et un redémarrage de la session en cours d'audit. Le poste « commandes » (conversation principale) reste le plus cher.

Rapport seulement : aucune modification du cours ; Clément décide.
