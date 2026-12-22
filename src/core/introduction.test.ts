import { describe, expect, it } from "vitest";
import {
  INTRODUCTION_STEPS,
  isFirstStep,
  isLastStep,
  nextStep,
  previousStep,
} from "./introduction";

// spec: 2026-12-22-onboarding#3
describe("introduction steps", () => {
  it("run from welcome to privacy", () => {
    expect(INTRODUCTION_STEPS).toEqual([
      "welcome",
      "camera",
      "agent",
      "first-drawing",
      "privacy",
    ]);
  });

  it("move one slide at a time", () => {
    expect(nextStep("welcome")).toBe("camera");
    expect(nextStep("first-drawing")).toBe("privacy");
    expect(previousStep("agent")).toBe("camera");
  });

  it("stop at both ends", () => {
    expect(previousStep("welcome")).toBe("welcome");
    expect(nextStep("privacy")).toBe("privacy");
    expect(INTRODUCTION_STEPS.filter(isFirstStep)).toEqual(["welcome"]);
    expect(INTRODUCTION_STEPS.filter(isLastStep)).toEqual(["privacy"]);
  });
});
