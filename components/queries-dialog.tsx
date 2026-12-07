"use client";

import Script from "next/script";
import { useEffect, type ReactNode } from "react";
import {
  GHL_FORM_EMBED_SCRIPT,
  GHL_QUERIES_FORM_ID,
  ghlQueriesFormSrc,
} from "@/lib/ghl";

const QUERIES_FRAME_ID = `inline-${GHL_QUERIES_FORM_ID}`;

type ResizableFrame = HTMLIFrameElement & {
  iFrameResizer?: { resize: () => void };
};

type IFrameResize = (
  options: {
    log?: boolean;
    enablePublicMethods?: boolean;
    heightCalculationMethod?: string;
    minHeight?: number;
  },
  target?: HTMLElement | string,
) => void;

function queriesFrame() {
  const frame = document.getElementById(QUERIES_FRAME_ID);
  return frame instanceof HTMLIFrameElement ? (frame as ResizableFrame) : null;
}

function resizeQueriesFrame() {
  const frame = queriesFrame();
  if (!frame) return;

  if (frame.iFrameResizer?.resize) {
    frame.iFrameResizer.resize();
    return;
  }

  const resize = (window as Window & { iFrameResize?: IFrameResize })
    .iFrameResize;
  if (!resize || frame.dataset.resizeBound === "true") return;

  resize(
    {
      log: false,
      enablePublicMethods: true,
      heightCalculationMethod: "offset",
      minHeight: 520,
    },
    frame,
  );
  frame.dataset.resizeBound = "true";
}

export function openQueriesDialog() {
  const dialog = document.getElementById("queries");
  if (!(dialog instanceof HTMLDialogElement) || dialog.open) return;
  dialog.showModal();
  window.requestAnimationFrame(resizeQueriesFrame);
}

export function QueriesButton({ children }: { children: ReactNode }) {
  return (
    <button
      className="card query"
      type="button"
      aria-haspopup="dialog"
      aria-controls="queries"
      onClick={openQueriesDialog}
    >
      {children}
    </button>
  );
}

export function QueriesDialog() {
  useEffect(() => {
    const dialog = document.getElementById("queries");
    if (!(dialog instanceof HTMLDialogElement)) return;
    const modal: HTMLDialogElement = dialog;

    function onClick(event: MouseEvent) {
      if (event.target === modal) modal.close();
    }

    function onToggle() {
      if (modal.open) resizeQueriesFrame();
    }

    modal.addEventListener("click", onClick);
    modal.addEventListener("toggle", onToggle);
    if (window.location.hash === "#queries") openQueriesDialog();

    return () => {
      modal.removeEventListener("click", onClick);
      modal.removeEventListener("toggle", onToggle);
    };
  }, []);

  return (
    <dialog id="queries" aria-labelledby="q-title">
      <div className="dhead">
        <div>
          <h2 id="q-title">Queries</h2>
          <p className="dsub">Send me your question.</p>
        </div>
        <button
          className="x"
          type="button"
          aria-label="Close"
          onClick={(event) => {
            const dialog = event.currentTarget.closest("dialog");
            if (dialog instanceof HTMLDialogElement) dialog.close();
          }}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
      </div>
      <div className="qembed">
        <iframe
          id={QUERIES_FRAME_ID}
          src={ghlQueriesFormSrc()}
          title="Queries"
          data-form-id={GHL_QUERIES_FORM_ID}
          scrolling="no"
        />
      </div>
      <Script
        src={GHL_FORM_EMBED_SCRIPT}
        strategy="afterInteractive"
        onLoad={resizeQueriesFrame}
      />
    </dialog>
  );
}
