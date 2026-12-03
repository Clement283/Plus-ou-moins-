import { useEffect, useRef, type ReactNode } from 'react';
import { prefersReducedMotion } from '../reducedMotion';
import { Bold } from '../Bold';
import { Math as MathView } from '../../ui/Math';
import type { Activity, Answer, CourseDef, Outcome, PartTexts, Question } from '@pom/engine';

export type QProps<K extends Question['kind']> = {
  q: Extract<Question, { kind: K }>;
  course: CourseDef;
  /** Après la réponse : plus de saisie, les marques de correction se posent sur la question. */
  locked: boolean;
  onAnswer: (a: Answer, o: Outcome) => void;
  /** En tête du corps (la pastille du cours et de l'exercice, posée par l'écran). */
  header?: ReactNode;
  /** En bas une fois la question verrouillée (explication et « Continuer », posés par l'écran). */
  footer?: ReactNode;
  /** Sous le champ de réponse, question encore ouverte (retour « Simplifie »). */
  notice?: ReactNode;
  /** Titre, sous-titre et consigne d'un écran de leçon (doc 09). */
  texts?: PartTexts;
  /** Activité de la question (`decouverte` : elle ne compte pas dans la note). */
  activity?: Activity;
  /** Deux questions par écran (`joinPrevious`) : la question juste avant, avec la réponse donnée. */
  previous?: PreviousChoix;
};

/** Une petite question déjà répondue, résumée en haut de l'écran de la suivante. */
export interface PreviousChoix {
  question: Extract<Question, { kind: 'choix' }>;
  choice: number;
  correct: boolean;
}

/**
 * La consigne d'une question : celle de l'écran de leçon (`texts.consigne`) ou la générique. Avec un titre (doc 09,
 * maquette « La leçon »), le titre remplace la consigne : h1 et sous-titre en tête de l'écran.
 */
export function Prompt({ texts, fallback, cls }: { texts?: PartTexts; fallback: string; cls: string }) {
  if (texts?.title) return <LessonHeading title={texts.title} subtitle={texts.subtitle} />;
  return (
    <p className={cls}>
      <Bold text={texts?.consigne ?? fallback} />
    </p>
  );
}

/** Titre d'un écran de leçon et son sous-titre (maquette cours.html : `t-h3` puis `t-body2` en gris). */
export function LessonHeading({ title, subtitle }: { title: string; subtitle?: string | undefined }) {
  return (
    <>
      <h1 className="t-h3">{title}</h1>
      {subtitle && <p className="t-body2 lesson-sub">{subtitle}</p>}
    </>
  );
}

/**
 * Cadre commun d'une question : le corps (`.q-body`) puis, en bas, le clavier ou « Valider » tant qu'elle est ouverte,
 * le pied de l'écran (`footer`) une fois verrouillée. `answer` : ce qu'on touche pour répondre (choix, cases, calculs à
 * ranger), dans une zone collée en bas du corps (`.answer-zone`, doc 08 n° 28) ; le calcul et les consignes restent en haut.
 */
export function QFrame({ header, footer, locked, foot, notice, answer, follow, children }: { header?: ReactNode; footer?: ReactNode; locked: boolean; foot?: ReactNode; notice?: ReactNode; answer?: ReactNode; /** Écran à clavier : à chaque changement de cette valeur, la zone de travail descend jusqu'à la ligne en cours. */ follow?: unknown; children: ReactNode }) {
  const sheet = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  // écran à clavier : la zone de travail défile seule (le clavier reste fixe), et montre toujours la ligne qu'on écrit
  useEffect(() => {
    const b = body.current;
    if (follow !== undefined && b) b.scrollTo?.({ top: b.scrollHeight, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }, [follow]);
  // le volet du retour apparaît : la page descend jusqu'en bas, pour que la réponse donnée (choix, lignes) reste visible juste au-dessus du volet
  useEffect(() => {
    if (!locked || !sheet.current) return;
    const page = document.scrollingElement;
    page?.scrollTo?.({ top: page.scrollHeight, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }, [locked]);
  return (
    <>
      <div ref={body} className={answer ? 'q-body is-scroll' : 'q-body'}>
        {header}
        {children}
        {!locked && notice}
        {answer && <div className="answer-zone stack">{answer}</div>}
      </div>
      {/* verrouillée : le retour et « Continuer » montent du bas dans un volet collé au bas de l'écran, toujours visible sans défiler */}
      {locked ? footer && <div ref={sheet} className="q-foot q-sheet">{footer}</div> : foot}
    </>
  );
}

/** Bouton « Valider » plein largeur des questions qu'on touche (étiquettes, classer). */
export function ValidateFoot({ enabled, onSubmit }: { enabled: boolean; onSubmit: () => void }) {
  return (
    <div className="q-foot">
      <button className="btn btn--contained btn--block" type="button" disabled={!enabled} onClick={() => enabled && onSubmit()}>
        Valider
      </button>
    </div>
  );
}

/** Série de pratique : « Question n sur N » et un point par question (`data-speak-skip` : « Écouter » ne les lit pas). */
export function SeriesCounter({ series, locked }: { series: { n: number; of: number }; locked: boolean }) {
  const done = series.n - 1 + (locked ? 1 : 0);
  return (
    <div className="series-counter" data-speak-skip>
      <span className="series-counter__n">
        Question <b>{series.n} sur {series.of}</b>
      </span>
      <div className="series-dots" aria-hidden="true">
        {Array.from({ length: series.of }, (_, j) => (
          <i key={j} className={j < done ? 'on' : ''} />
        ))}
      </div>
    </div>
  );
}

/**
 * Exemple guidé : lignes de résolution déjà posées (`above`) puis l'aide de la ligne en cours (`help`). Le calcul de départ reste
 * au-dessus. `part` ne montre que l'un des deux (la case d'un « Compléter » se glisse entre les lignes et l'aide).
 */
export function Resolution({ texts, part }: { texts?: PartTexts | undefined; part?: 'above' | 'help' }) {
  const above = part !== 'help' && texts?.above && texts.above.length > 0 ? texts.above : null;
  const help = part !== 'above' ? texts?.help : undefined;
  if (!above && !help) return null;
  return (
    <>
      {above && (
        <div className="resolution" data-copie>
          {above.map((l, i) => (
            <p key={i} className="resolution__line t-math-md">
              <MathView latex={l} />
            </p>
          ))}
        </div>
      )}
      {help && (
        <div className="help-box">
          <Bold text={help} />
        </div>
      )}
    </>
  );
}

/** Mention sous la question (« ne compte pas ») ; vide ou absente : rien. */
export function Mention({ text }: { text?: string | undefined }) {
  return text ? <p className="t-caption">{text}</p> : null;
}
