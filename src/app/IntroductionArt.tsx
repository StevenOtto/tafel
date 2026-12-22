/**
 * The introduction's illustrations: the desk from the website's hero, seen
 * from above, with one thing added per slide. They are decoration; the text
 * beside them says the same, so they are hidden from screen readers.
 */

import React from "react";
import { IntroductionStep } from "../core/introduction";

const MARK = "M21 71V29H79V71H52M33 41L45 53L33 65";

const THUMB =
  "M-26 4h16v44h-16zM-10 8c10-8 15-20 16-38 1-11 17-10 18 3 1 9-1 17-4 24h22c10 0 13 12 6 17 5 5 3 13-3 15 3 6 0 12-6 14 1 6-3 10-10 10H8C0 53-4 49-10 46z";

interface Placed {
  readonly x: number;
  readonly y: number;
  readonly turn: number;
  readonly scale?: number;
}

const Desk = ({ children }: { children: React.ReactNode }) => (
  <svg
    className="introduction-art"
    viewBox="0 0 340 480"
    preserveAspectRatio="xMidYMid slice"
    aria-hidden="true"
    focusable="false"
  >
    <rect className="introduction-art__wood" width="340" height="480" />
    <path
      className="introduction-art__grain"
      d="M0 38c80-12 190 14 340-4M0 118c90 14 210-18 340 4M0 206c80-14 200 14 340-6M0 292c110 12 220-14 340 4M0 372c70-12 210 12 340-4M0 446c100 10 220-12 340 2"
    />
    {children}
  </svg>
);

/** A sheet with a hand-drawn page: heading, picture, text and a button. */
const Sketch = ({ x, y, turn, scale = 1 }: Placed) => (
  <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${scale})`}>
    <rect
      className="introduction-art__shade"
      x="-60"
      y="-79"
      width="130"
      height="170"
      rx="2"
    />
    <rect
      className="introduction-art__sheet"
      x="-65"
      y="-85"
      width="130"
      height="170"
      rx="2"
    />
    <path
      className="introduction-art__ink"
      d="M-48-64c22-3 40 2 62-1M-48-44h96v52h-96zM-48-44l96 52M48-44l-96 52M-48 24c30-3 62 3 94-1M-48 38c20 2 44-2 66 0M-48 54h40v16h-40z"
    />
  </g>
);

const Pen = ({ x, y, turn, scale = 1 }: Placed) => (
  <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${scale})`}>
    <rect
      className="introduction-art__shade"
      x="4"
      y="5"
      width="104"
      height="9"
      rx="4.5"
    />
    <path className="introduction-art__pen-tip" d="M2-4l-16 4 16 4z" />
    <rect
      className="introduction-art__pen"
      y="-4.5"
      width="104"
      height="9"
      rx="4.5"
    />
  </g>
);

const Thumb = ({ x, y, scale }: { x: number; y: number; scale: number }) => (
  <path
    className="introduction-art__hand"
    d={THUMB}
    transform={`translate(${x} ${y}) scale(${scale})`}
  />
);

const Mug = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle className="introduction-art__shade" cx="5" cy="6" r="32" />
    <rect
      className="introduction-art__mug"
      x="22"
      y="-7"
      width="24"
      height="14"
      rx="7"
    />
    <circle className="introduction-art__mug" r="32" />
    <circle className="introduction-art__coffee" r="25" />
  </g>
);

const WelcomeArt = () => (
  <Desk>
    <g transform="translate(98 98) rotate(-6) scale(1.15)">
      <rect
        className="introduction-art__shade"
        x="-46"
        y="-45"
        width="104"
        height="104"
      />
      <rect
        className="introduction-art__note"
        x="-52"
        y="-52"
        width="104"
        height="104"
      />
      <path
        className="introduction-art__mark"
        d={MARK}
        transform="translate(-40 -40) scale(.8)"
      />
    </g>
    <Sketch x={186} y={286} turn={4} scale={1.5} />
    <Pen x={40} y={440} turn={-22} scale={1.3} />
    <Mug x={272} y={88} />
  </Desk>
);

const CameraArt = () => (
  <Desk>
    <path className="introduction-art__view" d="M196 70L46 480H346z" />
    <Sketch x={196} y={344} turn={0} scale={1.25} />
    <g transform="translate(196 62) scale(1.2)">
      <path className="introduction-art__arm" d="M0-4h160" />
      <rect
        className="introduction-art__device"
        x="-34"
        y="-22"
        width="68"
        height="40"
        rx="12"
      />
      <circle className="introduction-art__lens" cy="-2" r="12" />
      <circle className="introduction-art__glint" cx="-4" cy="-6" r="3" />
      <circle className="introduction-art__live" cx="23" cy="-11" r="3.5" />
    </g>
    <g transform="translate(66 196) rotate(-8)">
      <rect
        className="introduction-art__shade"
        x="-27"
        y="-52"
        width="66"
        height="118"
        rx="10"
      />
      <rect
        className="introduction-art__device"
        x="-33"
        y="-59"
        width="66"
        height="118"
        rx="10"
      />
      <circle className="introduction-art__lens" cx="-14" cy="-40" r="9" />
      <path
        className="introduction-art__signal"
        d="M-16 8a22 22 0 0 1 32 0M-9 17a12 12 0 0 1 18 0M0 26v.1"
      />
    </g>
  </Desk>
);

const AgentArt = () => (
  <Desk>
    <Sketch x={112} y={122} turn={-4} scale={1.1} />
    <path
      className="introduction-art__cable"
      d="M186 128c66 0 76 24 76 66v72"
    />
    <g transform="translate(262 192)">
      <rect
        className="introduction-art__note"
        x="-26"
        y="-26"
        width="52"
        height="52"
        rx="12"
      />
      <path
        className="introduction-art__mark"
        d={MARK}
        transform="translate(-20 -20) scale(.4)"
      />
    </g>
    <g transform="translate(40 264) scale(1.32)">
      <rect
        className="introduction-art__shade"
        x="6"
        y="7"
        width="196"
        height="172"
        rx="10"
      />
      <rect
        className="introduction-art__screen"
        width="196"
        height="172"
        rx="10"
      />
      <path className="introduction-art__rule" d="M0 24h196" />
      <circle className="introduction-art__dot" cx="14" cy="12" r="3.5" />
      <circle className="introduction-art__dot" cx="26" cy="12" r="3.5" />
      <circle className="introduction-art__dot" cx="38" cy="12" r="3.5" />
      <rect
        className="introduction-art__note"
        x="76"
        y="38"
        width="106"
        height="50"
        rx="8"
      />
      <path
        className="introduction-art__ink"
        d="M88 52c26-2 50 2 78 0M88 64h38v14H88zM136 66c10-1 20 1 30 0M136 76c8 1 14-1 22 0"
      />
      <path
        className="introduction-art__text"
        d="M16 106h126M16 120h150M16 134h92"
      />
      <rect
        className="introduction-art__field"
        x="14"
        y="148"
        width="168"
        height="14"
        rx="7"
      />
    </g>
  </Desk>
);

const FirstDrawingArt = () => (
  <Desk>
    <Sketch x={104} y={114} turn={-4} />
    <Pen x={196} y={66} turn={-62} />
    <g transform="translate(214 232)">
      <circle className="introduction-art__ring-track" r="62" />
      <circle
        className="introduction-art__ring"
        r="62"
        pathLength="100"
        strokeDasharray="74 100"
        transform="rotate(-90)"
      />
      <Thumb x={-8} y={-10} scale={0.92} />
    </g>
    <path
      className="introduction-art__arrow"
      d="M140 268c-20 8-30 20-34 36M94 292l11 14 15-9"
    />
    <g transform="translate(118 388) rotate(3)">
      <rect
        className="introduction-art__shade"
        x="-41"
        y="-63"
        width="92"
        height="138"
        rx="8"
      />
      <rect
        className="introduction-art__screen"
        x="-46"
        y="-69"
        width="92"
        height="138"
        rx="8"
      />
      <path className="introduction-art__heading" d="M-34-52h48" />
      <rect
        className="introduction-art__picture"
        x="-34"
        y="-40"
        width="68"
        height="42"
        rx="3"
      />
      <path className="introduction-art__text" d="M-34 16h68M-34 27h46" />
      <rect
        className="introduction-art__note"
        x="-34"
        y="40"
        width="34"
        height="14"
        rx="4"
      />
    </g>
  </Desk>
);

const PrivacyArt = () => (
  <Desk>
    <g transform="translate(164 132) rotate(-4) scale(1.3)">
      <rect
        className="introduction-art__shade"
        x="-79"
        y="-56"
        width="170"
        height="126"
        rx="8"
      />
      <path
        className="introduction-art__folder"
        d="M-85-54q0-8 8-8h46l14 14h94q8 0 8 8v96q0 8-8 8H-77q-8 0-8-8z"
      />
      <rect
        className="introduction-art__sheet"
        x="-70"
        y="-38"
        width="140"
        height="70"
        rx="2"
      />
      <path
        className="introduction-art__ink"
        d="M-56-22h44v34h-44zM-56-22l44 34M-12-22l-44 34M2-20c18-2 34 2 54 0M2-6c14 2 28-2 44 0"
      />
      <path
        className="introduction-art__note"
        d="M-85-18H85v74q0 8-8 8H-77q-8 0-8-8z"
      />
      <path
        className="introduction-art__mark"
        d={MARK}
        transform="translate(-22 0) scale(.44)"
      />
    </g>
    <Mug x={70} y={320} />
    <g transform="translate(212 360)">
      <rect
        className="introduction-art__shade"
        x="-60"
        y="-46"
        width="132"
        height="106"
        rx="24"
      />
      <rect
        className="introduction-art__device"
        x="-66"
        y="-53"
        width="132"
        height="106"
        rx="24"
      />
      <circle className="introduction-art__lens" r="34" />
      <path className="introduction-art__pause" d="M-9-13v26M9-13v26" />
    </g>
  </Desk>
);

const ART: Readonly<Record<IntroductionStep, () => React.JSX.Element>> = {
  welcome: WelcomeArt,
  camera: CameraArt,
  agent: AgentArt,
  "first-drawing": FirstDrawingArt,
  privacy: PrivacyArt,
};

export const IntroductionArt = ({
  step,
}: {
  step: IntroductionStep;
}): React.JSX.Element => {
  const Art = ART[step];
  return <Art />;
};
