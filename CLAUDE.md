# Plus ou moins — consignes de session

## Travail
- **Une branche par activité** (`cours-8-priorites`, `fix-connexion`…), jamais sur `main`. En session cloud la branche est imposée (`ccr-…`) : le titre de la pull request nomme l'activité.
- Commiter et pousser sur la branche. `npm test` vert avant de proposer la fusion.
- **Pull request vers `main`, fusionnée par Clément seulement.** Ne jamais pousser ni fusionner sur `main` sans demande explicite.
- Cours à l'essai : module « Essais » (`packages/engine/src/courses/essais/index.ts`), visible des comptes « aperçu » seulement.

## Mise en ligne (GitHub Actions, `.github/workflows/deploy.yml`)
- Pull request : tests (`npm ci`, `npm test`).
- Fusion dans `main` : tests, puis si verts : migrations D1 + `npm run deploy` (Cloudflare). Secret GitHub : `CLOUDFLARE_API_TOKEN`.
- Pas de déploiement à la main depuis une session (réseau Cloudflare bloqué). Échec : lire l'étape rouge dans l'onglet *Actions*. Détails : `docs/deploiement.md`.
- Pull request touchant l'appli ou les cours : tous les tests e2e (chaque cours joué en entier, et parcours automatiques à 4 profils sur tous les cours : rapports sur la page du lancement) + captures des cours modifiés (lien en commentaire de la PR). Après la mise en ligne : vérification que le site répond. Bouton *Run workflow* de l'onglet Actions : « Captures d'un cours ».

## Modules et cours (organisation des documents)
- Registre : `docs/modules.md` (ordre des modules). Un module = `docs/modules/NN-nom/` avec `module.md` (descriptif global, points importants, liste des cours) et un sous-dossier par cours `<id>/` avec `fiche.md` (points importants en haut, fiche dessous), `acquis.md` (ce que l'élève a appris), `prerequis.md` (ce qu'il faut savoir avant) et `tests/` (rapports des élèves IA).
- Écrire un cours : lire `docs/modules.md`, le `module.md` de chaque module précédent et du module courant, l'`acquis.md` de chaque cours précédent (à défaut `head -n 12` de sa `fiche.md`), puis la fiche du cours. Skills : `plus-ou-moins-creer-un-module-de-cours`, `plus-ou-moins-ecrire-un-cours`.
- **Audit d'un cours, par échantillon** : `docs/audits.md` (court, à lire avant d'écrire un cours) donne le rythme : chaque cours au départ ; audit vert → 1 sur 2, puis 1 sur 4, 1 sur 8, 1 par module ; orange ou rouge → retour à chaque cours. Chaque nouveau cours y ajoute sa ligne (« audité » ou « pas d'audit »). Skill `plus-ou-moins-tester-un-cours-avec-des-eleves` ; rapport `docs/modules/NN-nom/<cours>/tests/AAAA-MM-JJ-audit.md` (résumé lisible en 30 s, détail dans `…-audit-detail.md`). Garde-fou GitHub : un nouveau cours sans sa ligne dans `docs/audits.md`, ou marqué « audité » sans rapport, rend la pull request rouge (étiquette `sans-audit` : contrôle sauté). Les tests automatiques tournent à chaque pull request. Rapport seulement : aucune correction sans le go de Clément. Jetons d'une session : `npx tsx scripts/jetons.ts --etapes "Nom@heure,…"`.
- Parcours automatiques d'un cours (4 profils : ne se trompe jamais, une fois sur deux, toujours, prof qui contrôle chaque écran) : `PARCOURS_COURSES=<cours> npm run parcours` → rapport `parcours/<cours>.md`. Pour juger un cours écrit par une autre IA ; détails en tête de `e2e/parcours.spec.ts`.
- `docs/validation/` = archives (plans d'origine des modules 3, 5, 7, décisions d'écrans) : ne pas les lire en entier.
- Avancement : `docs/superpowers/plans/2026-11-22-etape-1-avancement.md` (lire la fin).

## Économiser le contexte
- Gros fichiers : lecture ciblée (`grep -n`, `sed -n`), jamais en entier. Sorties de commandes : `| tail`, `grep`, pas de journaux complets.
