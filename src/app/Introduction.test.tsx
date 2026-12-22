import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { addCamera, addNetworkCamera } from "../core/cameraSet";
import { INTRODUCTION_STEPS, IntroductionStep } from "../core/introduction";
import { Introduction } from "./Introduction";

const device = (deviceId: string, label: string): MediaDeviceInfo => ({
  deviceId,
  label,
  groupId: "",
  kind: "videoinput",
  toJSON: () => ({}),
});

const nothing = () => undefined;

const render = (
  step: IntroductionStep,
  props: Partial<React.ComponentProps<typeof Introduction>> = {},
): string =>
  renderToStaticMarkup(
    <Introduction
      step={step}
      cameras={[]}
      available={[]}
      mcpPort={41625}
      platform="macos"
      onStep={nothing}
      onAddCamera={nothing}
      onAddNetworkCamera={nothing}
      onClose={nothing}
      {...props}
    />,
  );

// spec: 2026-12-22-onboarding#4
describe("every slide", () => {
  it.each(INTRODUCTION_STEPS)(
    "%s has one title, a description and a hidden illustration",
    (step) => {
      const html = render(step);
      expect(html.match(/<h2[^>]*>[^<]{5,}<\/h2>/g)).toHaveLength(1);
      expect(html).toMatch(/introduction__description">[^<]{40,}/);
      expect(html).toMatch(/<svg[^>]*aria-hidden="true"/);
    },
  );

  it("offers a way out until the last one", () => {
    expect(render("welcome")).toContain(">Skip</button>");
    expect(render("welcome")).not.toContain(">Back</button>");
    expect(render("privacy")).not.toContain(">Skip</button>");
    expect(render("privacy")).toContain(">Start drawing</button>");
  });
});

// spec: 2026-12-22-onboarding#6
describe("the camera slide", () => {
  it("offers cameras to add and names the ones already added", () => {
    const html = render("camera", {
      cameras: addCamera([], "cam-1", "Desk camera"),
      available: [device("cam-2", "USB camera")],
    });
    expect(html).toContain("Desk camera</span>");
    expect(html).toContain("✓ Added");
    expect(html).toContain('aria-label="Add USB camera"');
    expect(html).not.toContain('aria-label="Add Desk camera"');
  });

  it("says what to do when there is no camera", () => {
    expect(render("camera")).toContain("If you declined camera access");
    expect(render("camera", { platform: "linux" })).toContain(
      "Connect a camera and it appears here.",
    );
  });

  it("takes a network address under a visible label", () => {
    const html = render("camera", {
      cameras: addNetworkCamera([], "http://192.168.1.23:8080/video"),
    });
    expect(html).toContain('<label for="introduction-url">');
    expect(html).toContain("192.168.1.23</span>");
  });
});

describe("the agent slide", () => {
  it("shows the snippet for the first app with the current port", () => {
    expect(render("agent", { mcpPort: 50123 })).toContain(
      "http://127.0.0.1:50123/mcp",
    );
  });
});
