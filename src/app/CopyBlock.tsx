/** Text to paste elsewhere, with a button that copies it and says so. */

import React, { useEffect, useState } from "react";

const COPIED_MS = 2000;

type CopyState = "ready" | "copied" | "failed";

const STATUS: Readonly<Record<CopyState, string>> = {
  ready: "",
  copied: "Copied",
  failed: "Could not copy. Select the text instead.",
};

export const CopyBlock = ({
  label,
  text,
}: {
  /** What the text is, for the button's accessible name. */
  label: string;
  text: string;
}): React.JSX.Element => {
  const [state, setState] = useState<CopyState>("ready");

  useEffect(() => {
    if (state !== "copied") return;
    const timer = window.setTimeout(() => setState("ready"), COPIED_MS);
    return () => window.clearTimeout(timer);
  }, [state]);

  // Other text was not copied yet.
  useEffect(() => setState("ready"), [text]);

  const copy = () => {
    navigator.clipboard
      .writeText(text)
      .then(() => setState("copied"))
      .catch(() => setState("failed"));
  };

  return (
    <div className="copy-block">
      <pre className="copy-block__text">{text}</pre>
      <div className="copy-block__bar">
        <span className="copy-block__status" role="status">
          {STATUS[state]}
        </span>
        <button
          type="button"
          className="control__inline-button"
          aria-label={`Copy ${label}`}
          onClick={copy}
        >
          Copy
        </button>
      </div>
    </div>
  );
};
