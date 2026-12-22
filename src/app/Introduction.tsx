/**
 * The introduction: five slides over the control window, shown on a first
 * launch and again from Settings. A native <dialog>, like ConfirmDialog, so
 * focus is trapped and Escape skips. The camera and agent slides do the real
 * thing, so what is set up here is set up for good.
 */

import React, { useEffect, useRef, useState } from "react";
import { agentApps } from "../core/agentApps";
import { Camera, isLocalCameraUrl } from "../core/cameraSet";
import {
  INTRODUCTION_STEPS,
  IntroductionStep,
  isFirstStep,
  isLastStep,
  nextStep,
  previousStep,
} from "../core/introduction";
import { Platform } from "../core/platform";
import { CopyBlock } from "./CopyBlock";
import { IntroductionArt } from "./IntroductionArt";

const FIRST_PROMPT =
  "Look at my latest drawing in Tafel and build what I sketched.";

interface Slide {
  readonly title: string;
  readonly description: string;
}

const SLIDES: Readonly<Record<IntroductionStep, Slide>> = {
  welcome: {
    title: "Welcome to Tafel",
    description:
      "Draw on paper, arrange sticky notes or hold up a book. A camera watches your desk, and a thumbs up sends what it sees to your AI agent as a prompt. Setting up takes a camera and an agent app.",
  },
  camera: {
    title: "Point a camera at your desk",
    description:
      "Use a webcam, your built-in camera or a phone. Place it above or in front of your paper, so the whole sheet is in view.",
  },
  agent: {
    title: "Connect your agent",
    description:
      "Tafel runs a small server on this computer that your agent app connects to. Choose your app and copy the text.",
  },
  "first-drawing": {
    title: "Send your first drawing",
    description:
      "Draw something, then hold a thumbs up to the camera until the ring around your hand is full. Tafel saves the drawing. Now paste this in a chat with your agent:",
  },
  privacy: {
    title: "You decide what your agent sees",
    description:
      "While a camera is watching, a connected agent can look at your desk at any time, also without a gesture. Hold up an open hand or choose Pause all to stop that. A peace sign resumes.",
  },
};

const cameraHint = (platform: Platform): string =>
  platform === "macos"
    ? "Connect a camera, or bring an iPhone nearby. If you declined camera access, allow Tafel in System Settings → Privacy & Security → Camera."
    : "Connect a camera and it appears here.";

const CameraSetup = ({
  cameras,
  available,
  platform,
  onAddCamera,
  onAddNetworkCamera,
}: {
  cameras: readonly Camera[];
  available: readonly MediaDeviceInfo[];
  platform: Platform;
  onAddCamera: (deviceId: string) => void;
  onAddNetworkCamera: (url: string) => void;
}): React.JSX.Element => {
  const [url, setUrl] = useState("");
  const [urlRefused, setUrlRefused] = useState(false);
  const urlRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const submitUrl = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = url.trim();
    if (!isLocalCameraUrl(trimmed)) {
      setUrlRefused(true);
      return;
    }
    onAddNetworkCamera(trimmed);
    setUrl("");
    // The Add button goes disabled; keep the focus where the next URL goes.
    urlRef.current?.focus();
  };

  return (
    <>
      <ul
        className="introduction__cameras"
        aria-label="Cameras"
        ref={listRef}
        tabIndex={-1}
      >
        {cameras.map((camera) => (
          <li className="introduction__camera" key={camera.deviceId}>
            <span className="introduction__camera-name">{camera.name}</span>
            <span className="introduction__added">✓ Added</span>
          </li>
        ))}
        {available.map((device) => (
          <li className="introduction__camera" key={device.deviceId}>
            <span className="introduction__camera-name">
              {device.label || "Unnamed camera"}
            </span>
            <button
              type="button"
              className="control__inline-button"
              aria-label={`Add ${device.label || "unnamed camera"}`}
              onClick={() => {
                onAddCamera(device.deviceId);
                // This button disappears; its focus moves to the list, which
                // now says the camera is added.
                listRef.current?.focus();
              }}
            >
              Add
            </button>
          </li>
        ))}
      </ul>
      {cameras.length === 0 && available.length === 0 && (
        <p className="control__hint">{cameraHint(platform)}</p>
      )}
      <form className="introduction__network" onSubmit={submitUrl} noValidate>
        <label htmlFor="introduction-url">Phone or IP camera</label>
        <div className="introduction__network-row">
          <input
            id="introduction-url"
            ref={urlRef}
            className="introduction__url"
            type="url"
            value={url}
            placeholder="http://192.168.1.23:8080/video"
            aria-describedby="introduction-url-hint"
            aria-invalid={urlRefused}
            onChange={(event) => {
              setUrl(event.target.value);
              setUrlRefused(false);
            }}
          />
          <button
            type="submit"
            className="control__inline-button"
            disabled={url.trim() === ""}
          >
            Add
          </button>
        </div>
        <p
          id="introduction-url-hint"
          className={
            urlRefused ? "control__hint introduction__error" : "control__hint"
          }
          aria-live="polite"
        >
          {urlRefused
            ? "That address is not on your local network. Use one that starts with http://192.168, http://10 or ends in .local."
            : "Run an IP-camera app on the phone and enter the stream address it shows. Both devices must be on the same network."}
        </p>
      </form>
    </>
  );
};

const AgentSetup = ({ port }: { port: number }): React.JSX.Element => {
  const apps = agentApps(port);
  const [chosenId, setChosenId] = useState(apps[0].id);
  const chosen = apps.find((app) => app.id === chosenId) ?? apps[0];

  return (
    <>
      <fieldset className="introduction__apps">
        <legend className="tile__sr">Your agent app</legend>
        {apps.map((app) => (
          <label className="introduction__app" key={app.id}>
            <input
              type="radio"
              name="introduction-app"
              className="introduction__app-input"
              value={app.id}
              checked={app.id === chosen.id}
              onChange={() => setChosenId(app.id)}
            />
            <span className="introduction__app-name">{app.name}</span>
          </label>
        ))}
      </fieldset>
      <p className="introduction__instruction">{chosen.instruction}</p>
      <CopyBlock label={`text for ${chosen.name}`} text={chosen.snippet} />
    </>
  );
};

export const Introduction = ({
  step,
  cameras,
  available,
  mcpPort,
  platform,
  onStep,
  onAddCamera,
  onAddNetworkCamera,
  onClose,
}: {
  step: IntroductionStep;
  cameras: readonly Camera[];
  available: readonly MediaDeviceInfo[];
  mcpPort: number;
  platform: Platform;
  onStep: (step: IntroductionStep) => void;
  onAddCamera: (deviceId: string) => void;
  onAddNetworkCamera: (url: string) => void;
  /** Finished or skipped; Escape counts as skipping. */
  onClose: () => void;
}): React.JSX.Element => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const slide = SLIDES[step];
  const last = isLastStep(step);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  // A new slide starts at its title, for screen readers and the keyboard.
  useEffect(() => titleRef.current?.focus(), [step]);

  // Closing the dialog itself lets the browser hand focus back.
  const close = () => dialogRef.current?.close();

  return (
    <dialog
      ref={dialogRef}
      className="introduction"
      aria-labelledby="introduction-title"
      onClose={onClose}
    >
      <IntroductionArt step={step} />
      <div className="introduction__main">
        <div className="introduction__content">
          <p className="introduction__progress">
            Step {INTRODUCTION_STEPS.indexOf(step) + 1} of{" "}
            {INTRODUCTION_STEPS.length}
          </p>
          <h2
            id="introduction-title"
            className="introduction__title"
            ref={titleRef}
            tabIndex={-1}
          >
            {slide.title}
          </h2>
          <p className="introduction__description">{slide.description}</p>
          {step === "camera" && (
            <CameraSetup
              cameras={cameras}
              available={available}
              platform={platform}
              onAddCamera={onAddCamera}
              onAddNetworkCamera={onAddNetworkCamera}
            />
          )}
          {step === "agent" && <AgentSetup port={mcpPort} />}
          {step === "first-drawing" && (
            <CopyBlock label="first prompt" text={FIRST_PROMPT} />
          )}
          {step === "privacy" && (
            <p className="introduction__description">
              Snapshots are stored on this computer until you delete them.
              Images your agent looks at also go to the company behind it, like
              anything else in that chat. You can open this introduction again
              from Settings.
            </p>
          )}
        </div>
        <div className="introduction__actions">
          {!last && (
            <button
              type="button"
              className="introduction__skip"
              onClick={close}
            >
              Skip
            </button>
          )}
          <span className="introduction__spacer" />
          {!isFirstStep(step) && (
            <button
              type="button"
              className="control__watch-button"
              onClick={() => onStep(previousStep(step))}
            >
              Back
            </button>
          )}
          <button
            type="button"
            className="control__watch-button control__watch-button--resume"
            onClick={last ? close : () => onStep(nextStep(step))}
          >
            {last ? "Start drawing" : "Next"}
          </button>
        </div>
      </div>
    </dialog>
  );
};
