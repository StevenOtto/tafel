/**
 * The attention point: a spot on the desk the user pointed at, which travels
 * with the next snapshot of that camera. Pointing is seen in the whole frame,
 * while a snapshot may be a crop of it, so everything the agent gets is
 * expressed in the crop.
 */

import { Rect } from "./cameraSet";

export interface Point {
  readonly x: number;
  readonly y: number;
}

/** The close-up's side, as a fraction of the frame's longest side. */
const CLOSE_UP_SIDE = 0.25;

const clamp = (value: number, min: number, max: number): number =>
  Math.min(Math.max(value, min), max);

/**
 * A point of the whole frame as a fraction of the crop, or null when it lies
 * outside: the snapshot does not show that spot.
 */
export const pointInCrop = (point: Point, crop: Rect): Point | null => {
  const x = (point.x - crop.x) / crop.width;
  const y = (point.y - crop.y) / crop.height;
  return x >= 0 && x <= 1 && y >= 0 && y <= 1 ? { x, y } : null;
};

/**
 * The close-up around a point, in fractions of the whole frame: square in
 * pixels, and never outside the crop, which the user chose not to send.
 */
export const closeUpRegion = (
  point: Point,
  crop: Rect,
  frame: { readonly width: number; readonly height: number },
): Rect => {
  const side = Math.min(
    CLOSE_UP_SIDE * Math.max(frame.width, frame.height),
    crop.width * frame.width,
    crop.height * frame.height,
  );
  const width = side / frame.width;
  const height = side / frame.height;
  return {
    x: clamp(point.x - width / 2, crop.x, crop.x + crop.width - width),
    y: clamp(point.y - height / 2, crop.y, crop.y + crop.height - height),
    width,
    height,
  };
};
