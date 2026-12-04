import type { CourseDef, ModuleDef } from '../types';
import { equationsTesterSolution } from './equations-tester-solution';
import { equationsAjouterRetirer } from './equations-ajouter-retirer';
import { equationsInconnueDeuxCotes } from './equations-inconnue-deux-cotes';
import { equationsProduitNul } from './equations-produit-nul';
import { inequationsIntervalles } from './inequations-intervalles';
import { inequationsIntervallesV3 } from './inequations-intervalles-v3';
import { inequationsIntervallesV1 } from './inequations-intervalles-v1';
import { inequationsIntervallesV4 } from './inequations-intervalles-v4';
import { inequationsIntervallesV5 } from './inequations-intervalles-v5';
import { inequationsIntervallesV6 } from './inequations-intervalles-v6';
import { inequationsResoudrePremierDegre } from './inequations-resoudre-premier-degre';
import { inequationsSigneAffine } from './inequations-signe-affine';
import { inequationsTableauSignesProduit } from './inequations-tableau-signes-produit';
import { inequationsQuotient } from './inequations-quotient';
import { c07b } from '../calculs/c07b-multiplier-plusieurs';
import { equationsDiviser } from '../equations/equations-diviser';
import { equationsResoudrePremierDegre } from '../equations/equations-resoudre-premier-degre';

/**
 * Module « Essais » : cours à l'essai, visibles seulement des comptes « aperçu » (relecture, « Tester les cours »).
 * Il n'est PAS dans MODULES : l'élève ne le voit jamais, il ne compte ni dans sa progression ni dans le suivi.
 * Tous les cours y sont ouverts (aucun ordre à respecter).
 */
export const ESSAIS_COURSES: CourseDef[] = [
  c07b,
  equationsTesterSolution,
  equationsAjouterRetirer,
  equationsDiviser,
  equationsResoudrePremierDegre,
  equationsInconnueDeuxCotes,
  equationsProduitNul,
  inequationsIntervallesV1,
  inequationsIntervalles,
  inequationsIntervallesV3,
  inequationsIntervallesV4,
  inequationsIntervallesV5,
  inequationsIntervallesV6,
  inequationsResoudrePremierDegre,
  inequationsSigneAffine,
  inequationsTableauSignesProduit,
  inequationsQuotient,
];

export const ESSAIS: ModuleDef = {
  id: 'essais',
  title: 'Essais',
  theme: 'cours à l\'essai, réservés au compte de relecture.',
  colorVar: '--module-calculs',
  courseIds: ESSAIS_COURSES.map((c) => c.id),
};
