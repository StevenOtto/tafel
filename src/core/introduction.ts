/**
 * The introduction's slides and the order they run in. Each slide prepares
 * the next: a camera to see the desk, an agent to receive it, a first
 * drawing, and what the agent can see from then on.
 */

export type IntroductionStep =
  "welcome" | "camera" | "agent" | "first-drawing" | "privacy";

export const INTRODUCTION_STEPS: readonly IntroductionStep[] = [
  "welcome",
  "camera",
  "agent",
  "first-drawing",
  "privacy",
];

const stepAt = (index: number): IntroductionStep =>
  INTRODUCTION_STEPS[
    Math.min(Math.max(index, 0), INTRODUCTION_STEPS.length - 1)
  ];

/** The slide after this one; the last slide stays put. */
export const nextStep = (step: IntroductionStep): IntroductionStep =>
  stepAt(INTRODUCTION_STEPS.indexOf(step) + 1);

/** The slide before this one; the first slide stays put. */
export const previousStep = (step: IntroductionStep): IntroductionStep =>
  stepAt(INTRODUCTION_STEPS.indexOf(step) - 1);

export const isFirstStep = (step: IntroductionStep): boolean =>
  step === INTRODUCTION_STEPS[0];

export const isLastStep = (step: IntroductionStep): boolean =>
  step === INTRODUCTION_STEPS[INTRODUCTION_STEPS.length - 1];
