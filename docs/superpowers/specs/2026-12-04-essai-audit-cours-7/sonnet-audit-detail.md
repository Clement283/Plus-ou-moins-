# Audit — détail (pour corriger) — Écrire un ensemble de solutions en intervalle (`inequations-intervalles`) — 2026-12-04

**Verdict : orange** — pas d'erreur de maths ; trois élèves finissent ; mais la règle 2 (crochets) est abstraite, plusieurs messages d'erreur n'aident pas l'élève faible, et la fin de leçon (écrans 17-19, exemple guidé) est mal découpée.

Graine : 20261204. Un seul agent (Sonnet) a joué les trois élèves (fort, moyen, faible), puis le prof, le designer et le game designer, dans cet ordre (élèves avant d'ouvrir cours.md, fiche ou code). Dossier de travail : `/tmp/claude-0/s/094490891546/scratchpad/sonnet`. Captures : `/tmp/claude-0/s/094490891546/scratchpad/captures/inequations-intervalles/` (39 images). Pas de passe de parcours automatiques relancée.

## 0. Depuis le dernier test
Dernier rapport : `tests/2026-12-03-relecture.md` (non relu ici, consignes). Rien comparé.

## 1. Résumé
- Fort : 13 réponses sur 13 justes du premier coup ; aucun décrochage. Écran 11 et règle 3 comprises tout de suite.
- Moyen : 2 erreurs. (a) écran 12 (« x ≥ 9, crochet de +∞ » : répond « fermé » parce que ≥ ; message clair, juste ensuite). (b) exemple guidé x ≤ −4 : écrit ]−∞ ; −4[ (applique « ∞ toujours ouvert » aux deux crochets) ; message « Regarde le crochet… tourné vers elle » peu parlant mais il retrouve ; puis exercice x ≥ −5 : écrit [−5 ; +∞] (crochet fermé contre ∞) ; message « Contre ∞… toujours ouvert » clair ; refait juste à la reprise.
- Faible : 9 erreurs sur 22 réponses (écrans 8, 10, 12, 14, 15, 16, 19 et deux fois l'exercice x ≥ −5). Il avance surtout en copiant la phrase du message (« son crochet est ouvert ») ; il a fallu trois passages sur « [−3 , +∞[ → x ≥ −3 » et trois sur l'exercice x ≥ −5. Il finit le cours, sans avoir su expliquer la règle 2.
- Dosage (`mesures.json`) : 24 écrans (moyenne 29,1), 617 mots (moyenne 811), 10 questions (12,8), 7 notions nouvelles (moyenne 4,6) → court, mais trop dense en notions : intervalle, bornes, ensemble des solutions, ±∞, comprise/exclue, crochet fermé/ouvert, trois règles.
- Grille `norme-qualite.md` : non lue (instructions de la mission).

## 2. Problèmes, du plus grave au moins grave

### P1 — Règle 2 : trop de mots et une image abstraite
- Écran : 6, 7, 9 — « Dans x ≥ 6 (x plus grand ou égal à 6), 6 est une solution : la borne est comprise. Son crochet est fermé, tourné vers le 6. » / « Règle 2 — Borne comprise (≤ ou ≥) : crochet fermé, tourné vers la borne. Borne exclue (< ou >) : crochet ouvert, tourné à l'opposé. »
- Type : phrases et mots
- Vu par : élève faible, élève moyen, game designer
- Pourquoi : cinq mots techniques (comprise, exclue, fermé, ouvert, tourné vers / à l'opposé) en deux écrans, puis une règle de 25 mots à deux idées. Le faible a répondu « fermé » à x < 8 (écran 8), ne sait pas dire quel crochet va avec quel symbole, et n'a progressé qu'en copiant les messages. L'idée « tourné vers la borne » ne se vérifie pas sur le dessin des écrans (le petit crochet est dessiné au-dessus de la droite, pas dans la formule).
- Réécriture proposée : écran 6 « x ≥ 6 : 6 est une solution. On met [ devant le 6 (le crochet « ferme » le 6). » ; écran 7 « x > 6 : 6 n'est pas une solution. On met ] devant le 6 (le 6 reste dehors). » ; règle 2 : « ≥ ou ≤ : crochet fermé. > ou < : crochet ouvert. » Ne garder « comprise / exclue » que si une question les réutilise.

### P2 — Messages d'erreur qui ne disent pas quoi corriger
- Écrans : 10 (réponse « x ≤ −3 »), 14 (« [−∞ , 6[ »), exercices de fin (mauvais crochet).
- Type : message d'erreur
- Vu par : élève faible, élève moyen
- Pourquoi : (a) écran 10, choix 3 : « Les valeurs vont vers +∞, donc vers la droite : ce sont les nombres plus grands que −3. » élimine « ≤ » mais ne départage pas x ≥ −3 et x > −3 ; le faible a choisi x > −3 (reprenant « plus grands que »). (b) Exercices, mauvais crochet : « Regarde le crochet. Si la borne est comprise (≤ ou ≥), le crochet est tourné vers elle. Si elle est exclue (< ou >), il s'en éloigne. » : abstrait, ne dit pas quel crochet (faible : pas aidé, a re-tenté « [−5 ; +∞] » au lieu de [−5 ; +∞[). (c) Dans l'exercice, après une erreur, la réponse juste n'est jamais montrée : la phrase « retourne ce crochet » ne sert que si l'élève peut corriger (il passe à l'exercice suivant, la reprise vient plus tard). Remarque : le code (`inequations-intervalles.ts` l. 60-61) contient des messages un peu différents (« Un crochet est faux. Avec ≤ ou ≥… »), à comparer à ce que montre l'appli.
- Réécriture proposée : « Le crochet de −5 est faux : −5 est une solution (≥), il faut un crochet fermé [. » ; « Contre +∞ le crochet est toujours ouvert : ]. » ; après erreur, afficher l'intervalle juste.

### P3 — Écrans 17 à 19 : trois écrans d'une phrase, sans scène
- Écrans : 17, 18, 19 — « Maintenant, 5 exercices sans aide, comme en contrôle. » / « Pour valider le cours : 4 exercices justes sur 5, et 8 bonnes réponses sur 10 en tout. » / « Sinon, ce n'est pas grave : tu feras une série de validation… »
- Type : intuitif et agréable (rythme)
- Vu par : game designer, designer (captures 23-25 : titre, une phrase, grand vide)
- Pourquoi : trois lectures de suite, écran presque vide (pas de scène en haut), contraire à la règle « jamais plus de 2 écrans du même type d'affilée ». Après une erreur à l'exemple guidé, ces trois écrans réapparaissent puis l'exemple est redonné (moyen, écrans 17-20) : le « sans aide » vient avant une question avec aide.
- Réécriture proposée : un seul écran : « 5 exercices, comme en contrôle. 4 justes sur 5 pour valider. Sinon : une série de validation. » ; rejouer l'exemple raté avant cet écran.

### P4 — Exemple guidé qui n'en est pas un ; exercices tous identiques
- Écran : 16 — « Écris l'intervalle des solutions de x ≤ −4. À chaque étape, une aide te dit quoi faire. »
- Type : intuitif et agréable / dosage
- Vu par : élèves moyen et faible, game designer
- Pourquoi : une seule question de saisie (capture 27), avec le texte de règle 2 affiché sous le clavier ; pas d'étapes. Les 5 exercices sont de la même forme (inégalité → intervalle, un seul bout infini). L'acquis « je lis un intervalle comme une inégalité » n'est testé qu'une fois (écran 10) et pas dans les exercices.
- Réécriture proposée : « Écris l'intervalle de x ≤ −4. Une aide t'est donnée en bas. » ou vraies étapes (1. de quel côté ? 2. crochet de −4 ? 3. crochet de ∞ ?) ; ajouter un exercice « intervalle → inégalité ».

### P5 — Écran 1 : quatre mots d'un coup, avant toute explication
- Écran : 1 — « On écrit l'ensemble des solutions avec un intervalle : ses deux bouts, ou bornes, entre crochets. »
- Type : phrases et mots
- Vu par : prof, élève moyen (lecture en diagonale), élève faible
- Pourquoi : « ensemble des solutions », « intervalle », « bornes », « crochets » en une phrase ; « ensemble des solutions » n'est pas défini (l'acquis le définit : toutes les solutions rangées ensemble) ; la question suit tout de suite (elle ne compte pas, mais le faible n'a pas décroché car la bonne réponse est évidente).
- Réécriture proposée : « Toutes les solutions de x > 5, rangées ensemble, s'appellent l'ensemble des solutions. On l'écrit avec un intervalle. » (bornes et crochets vus aux écrans 3 et 6).

### P6 à P11 — Détails mineurs
- P6 Forme (captures 04, 05, 09…) : petit crochet bleu dessiné au-dessus du point sur la droite, très petit et décalé de la formule ; peu lisible pour une élève dyslexique. → l'agrandir ou le retirer de la droite.
- P7 Forme (captures 27-38) : le texte « Touche un crochet pour le retourner. » et « Question pour découvrir : elle ne compte pas dans la note. » sont en petit gris ; les deux crochets de la saisie sont fermés par défaut (S = [ □ , □ ]) : l'élève doit penser à les retourner, ce qui n'est expliqué que par ce petit texte. → texte plus grand à la 1re question de saisie.
- P8 Rythme : écrans 2-3 (lecture, lecture), 5-6-7 (règle, lecture, lecture) : trois lectures de suite sans question.
- P9 Trou de couverture : aucun intervalle borné [a , b] ; le titre du cours « ensemble de solutions en intervalle » laisse penser qu'il en existe de plus larges (à dire dans module.md ou à l'écran 19-20).
- P10 Répétition : la phrase « Contre ∞, le crochet est toujours ouvert » apparaît 4 fois : écran 11, règle 3, message écran 14, message exercice, plus le texte sous le clavier de l'exemple.
- P11 Maths, formulation : « ∞ n'est pas un nombre : on s'en approche sans jamais l'atteindre » est imprécis (on n'« approche » pas ∞) mais acceptable en seconde ; préférer « on peut aller aussi loin qu'on veut, sans jamais arriver à ∞ ».

Hors défaut (outil texte) : le séparateur « ; » et « ∪ » de la ligne « Réponds : », les cartes A / B de l'écran 15 et le clavier n'existent que dans le rendu texte ; l'appli montre la virgule et les cartes (captures 21-22). Les captures de retour « faux » ne sont pas dans le lot (seulement « Juste ! ») : les cadres de message d'erreur n'ont pas été vus à l'image.

## 3. Messages d'erreur
(Faible / moyen : lus dans `messages.md`, avec ce que l'élève a vu pendant le déroulé. Débloqué = juste ensuite et sait dire pourquoi.)

| Écran / question | Réponse fausse | Message (début) | Faible | Moyen | Verdict |
|---|---|---|---|---|---|
| 1 (découvrir) | « 1 » | Et 9, 100, 5,5 ? Il y en a beaucoup trop… | oui | oui | bon |
| 1 | « 2 » | 6 est une solution, mais 7, 8 et 100 aussi… | oui | oui | bon |
| 4 (borne de droite) | −∞ | −∞ est tout à gauche. Pour x > 4… vers +∞ | oui | oui | bon |
| 8 (x < 8, crochet) | fermé | Un crochet fermé garde le 8 dans l'intervalle. Or 8 n'est pas une solution… | un peu : deux idées, ne conclut pas « donc ouvert » ; faible débloqué (2 choix : par hasard possible) | oui | à compléter : finir par « donc ouvert » |
| 10 ([−3 , +∞[) | x > −3 | Avec > le crochet serait ouvert : ]−3 , +∞[. Ici il est fermé sur −3. | un peu : débloqué à la 3e passe | oui | acceptable |
| 10 | x ≤ −3 | Les valeurs vont vers +∞… plus grands que −3. | non : faible a choisi x > −3 ensuite | un peu | à corriger : ne départage pas ≥ et > |
| 12 (crochet de +∞) | fermé | +∞ n'est pas un nombre : on ne peut pas le garder… Son crochet est ouvert. | copie la réponse écrite, ne sait pas dire pourquoi | oui, débloqué | donne la réponse : débloque sans faire comprendre |
| 14 (x < 6) | [−∞ , 6[ | Contre −∞, le crochet est toujours ouvert… | un peu (pas vu en jeu : faible a fait l'autre erreur) | oui | bon |
| 14 | ]−∞ , 6] | 6 n'est pas une solution de x < 6 : son crochet est ouvert. | oui à la reprise | oui | bon |
| 15 (comparer) | Dans A | Dans A, 7 n'est pas plus grand que 7 : il est exclu. | un peu (ne dit pas que B le garde) | oui | acceptable |
| 15 | Dans les deux | Le symbole change tout : > exclut 7, ≥ le garde. | oui, mais « exclut / garde » = mots nouveaux | oui | acceptable |
| 16 / exemple | ]−∞ ; −4[ ou [−∞ ; −4] | Contre ∞, le crochet est toujours ouvert… retourne ce crochet. | oui (a corrigé le bon crochet) | oui | bon, mais « retourne » suppose de pouvoir corriger |
| Exercices | mauvais crochet de la borne (]−5…) | Regarde le crochet. Si la borne est comprise (≤ ou ≥), le crochet est tourné vers elle… | non : re-tente au hasard | un peu | à corriger (P2) |
| Exercices | [−5 , +∞] | Contre ∞, le crochet est toujours ouvert. On n'atteint jamais l'infini… | oui | oui | bon |
Messages « mauvais côté », « bornes à l'envers », « signe de la borne » : non provoqués pendant le déroulé (réponses d'élèves jamais de cette forme) ; non vérifiés.

## 4. Prérequis
- Manquants dans `prerequis.md` : aucun bloquant. Le geste « toucher un crochet pour le retourner » n'est expliqué que par un petit texte gris (P7). « Plus petit / plus grand que », comparer des négatifs : collège ; le faible n'a pas buté sur −3 / −5.
- Absents des acquis précédents : la « notion de solution » est rattachée au cours « Tester si un nombre est solution » (acquis du cours 1) : le moyen et le faible l'avaient dans leurs connaissances (le faible : seulement le test d'une valeur, sans le mot) et n'ont pas été gênés.

## 5. Avis du prof, du designer et du game designer
- Prof : (relu `cours.md`, `fiche.md`, `acquis.md`, `prerequis.md`, `module.md`) Maths exactes : aucune erreur, tous les cas de l'écran 14 et 15 corrects. Acquis tous enseignés ; « je lis un intervalle comme une inégalité » seulement par une question (écran 10). 7 notions nouvelles : beaucoup pour un cours à 24 écrans (moyenne du module 4,6). « Ensemble des solutions » et « intervalle » sont définis l'un par l'autre à l'écran 1 ; « ∞ n'est pas un nombre : on s'en approche » imprécis. Notation : le programme (2nde 2026 p. 7) écrit la virgule, cohérente avec les écrans ; à 15 ans l'image « tourné vers la borne » est plus difficile que la règle.
- Designer (planches de 39 captures, 0,2×) : couleurs conformes (jaune en leçon seulement ; vert après réponse ; scène grise pendant une question). Points : petit crochet au-dessus de la droite très petit ; texte d'aide et texte « elle ne compte pas dans la note » en petit gris ; larges vides entre la question et les choix sur les écrans de question ; écrans 17-19 sans scène. Boutons de choix à 3 en ligne : lisibles mais le texte se casse en deux lignes (« Dans B, x ≥ 7 »). Rien à signaler : formule jamais coupée, boutons au pouce, cohérence d'un écran à l'autre. Retours « faux » non capturés.
- Game designer : accroche correcte (question simple d'entrée, « elle ne compte pas dans la note » rassurant) ; geste évident à chaque écran ; alternance lire / faire correcte sauf écrans 2-3, 5-7 et 17-19 ; réussite sentie (écran « Cours validé »). Élève qui se trompe : le cours la fait repasser les questions ratées (choix mélangés, bonne réponse plus toujours en 1re position) sans la bloquer, mais trois erreurs sur la même question fait passer par 3 messages dont deux identiques (exercice x ≥ −5 pour le faible : « Contre ∞… » deux fois). Répétition de la règle 3 (P10).

## 6. Annexe
### Déroulé écran par écran
| Écran | Fort | Moyen | Faible |
|---|---|---|---|
| 1 (découvrir) | juste, évident | juste | juste |
| 2-3 (≤ 4, −∞) | clair | lu vite | « −∞ » nouveau mais compris |
| 4 (borne de droite) | juste | juste | juste |
| 5 (règle 1) | ok | ok | ok |
| 6-7 (comprise / exclue) | clair | lu en diagonale | décroche : mots nouveaux |
| 8 (x < 8) | juste | juste | faux (fermé), message puis juste |
| 9 (règle 2) | ok | ok | trop long pour lui |
| 10 ([−3 , +∞[) | juste | juste | faux (x ≤ −3), repris 2 fois |
| 11-12 (∞ crochet) | juste | faux (fermé), débloqué | faux (fermé), copie du message |
| 13 (règle 3) | ok | ok | ok |
| 14 (x < 6) | juste | juste | faux (]−∞,6]), repris |
| 15 (comparer) | juste | juste | faux (dans les deux), message puis repris |
| 16 (exemple x ≤ −4) | juste | faux (]−∞ ; −4[), réessai juste | faux ([−∞ ; −4]), réessai juste |
| 17-19 (intro exercices) | trois lectures de trop | idem | idem |
| Exercices : x ≤ 4, x < 5, x ≥ −5, x ≤ 2, x ≤ 8 | 5 justes | x ≥ −5 faux ([−5 ; +∞]), repris juste | x ≥ −5 faux deux fois, 3e passage juste ; autres justes |
| Résultat | 4/5 (cours validé) | idem | passe après reprises |
### Acquis oubliés (tirage)
- Fort, moyen, faible : `oublies-*.md` non ouverts (rapport seulement, consigne de ne pas aider l'élève).
- Qu'ont-ils appris de nouveau ? Fort : écrire un intervalle ; ∞ toujours un crochet ouvert ; la virgule. Moyen : idem, mais ne retient « tourné vers » que par les exemples. Faible : x < a donne ]−∞ , a[ et x > a donne ]a , +∞[ ; ne sait pas encore expliquer ≥ / ≤ ; la règle « contre ∞, ouvert » est la seule qu'il retient.

## 7. Coût réel
Non mesuré : audit mené par une seule session (élèves, prof, designer, game designer joués à la suite). `npx tsx scripts/jetons.ts` non lancé.
