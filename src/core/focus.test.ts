import { describe, expect, it } from "vitest";
import { FULL_FRAME } from "./cameraSet";
import { closeUpRegion, pointInCrop } from "./focus";

const CROP = { x: 0.5, y: 0.25, width: 0.5, height: 0.5 };
const LANDSCAPE = { width: 1920, height: 1080 };
const PORTRAIT = { width: 1080, height: 1920 };

describe("pointInCrop", () => {
  // spec: 2026-12-22-pointing#1
  it("expresses the point in the image that is sent", () => {
    expect(pointInCrop({ x: 0.75, y: 0.375 }, CROP)).toEqual({
      x: 0.5,
      y: 0.25,
    });
    expect(pointInCrop({ x: 0.3, y: 0.7 }, FULL_FRAME)).toEqual({
      x: 0.3,
      y: 0.7,
    });
  });

  // spec: 2026-12-22-pointing#2
  it("has no point for a spot the image does not show", () => {
    expect(pointInCrop({ x: 0.4, y: 0.5 }, CROP)).toBeNull();
    expect(pointInCrop({ x: 0.75, y: 0.8 }, CROP)).toBeNull();
  });
});

// spec: 2026-12-22-pointing#3
describe("closeUpRegion", () => {
  it.each([
    ["landscape", LANDSCAPE],
    ["portrait", PORTRAIT],
  ])("is a 480 px square centred on the point in %s", (_name, frame) => {
    const region = closeUpRegion({ x: 0.5, y: 0.5 }, FULL_FRAME, frame);
    expect(region.width * frame.width).toBeCloseTo(480);
    expect(region.height * frame.height).toBeCloseTo(480);
    expect(region.x + region.width / 2).toBeCloseTo(0.5);
    expect(region.y + region.height / 2).toBeCloseTo(0.5);
  });

  it("moves inside the crop when the point is near its edge", () => {
    const region = closeUpRegion({ x: 0.5, y: 0.74 }, CROP, LANDSCAPE);
    expect(region.x).toBeCloseTo(CROP.x);
    expect(region.y + region.height).toBeCloseTo(CROP.y + CROP.height);
  });

  it("shrinks, still square, to fit a narrow crop", () => {
    const narrow = { x: 0, y: 0, width: 1, height: 0.25 };
    const region = closeUpRegion({ x: 0.5, y: 0.1 }, narrow, LANDSCAPE);
    expect(region.height * LANDSCAPE.height).toBeCloseTo(270);
    expect(region.width * LANDSCAPE.width).toBeCloseTo(270);
    expect(region.y).toBeCloseTo(0);
  });
});
