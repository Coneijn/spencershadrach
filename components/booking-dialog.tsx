"use client";

import { useEffect, type ReactNode } from "react";
import { ghlBookingSrc } from "@/lib/ghl";

type ResizableFrame = HTMLIFrameElement & {
  iFrameResizer?: { resize: () => void };
};

const OPEN_BOOKING = "open-booking";

function resizeBookingFrame(frameId: string) {
  let tries = 0;
  const tick = () => {
    const frame = document.getElementById(frameId);
    if (!(frame instanceof HTMLIFrameElement)) return;
    const resizable = frame as ResizableFrame;
    if (resizable.iFrameResizer?.resize) {
      resizable.iFrameResizer.resize();
      return;
    }
    if (tries++ < 24) window.setTimeout(tick, 150);
  };
  tick();
}

export function BookingLink({
  href,
  dialogId,
  className,
  children,
}: {
  href: string;
  dialogId: string;
  className: string;
  children: ReactNode;
}) {
  return (
    <a
      className={className}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-haspopup="dialog"
      aria-controls={dialogId}
      onClick={(event) => {
        if (
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey
        ) {
          return;
        }
        event.preventDefault();
        window.dispatchEvent(
          new CustomEvent(OPEN_BOOKING, { detail: dialogId }),
        );
      }}
    >
      {children}
    </a>
  );
}

export function BookingDialog({
  id,
  title,
  subtitle,
  calendarId,
}: {
  id: string;
  title: string;
  subtitle: string;
  calendarId: string;
}) {
  const frameId = `booking-${calendarId}`;
  const titleId = `${id}-title`;
  const src = ghlBookingSrc(calendarId);

  useEffect(() => {
    const dialog = document.getElementById(id);
    if (!(dialog instanceof HTMLDialogElement)) return;
    const modal: HTMLDialogElement = dialog;

    function onOpen(event: Event) {
      if ((event as CustomEvent<string>).detail !== id) return;
      if (!modal.open) modal.showModal();
      resizeBookingFrame(frameId);
    }

    function onClick(event: MouseEvent) {
      if (event.target === modal) modal.close();
    }

    function onToggle() {
      if (modal.open) resizeBookingFrame(frameId);
    }

    window.addEventListener(OPEN_BOOKING, onOpen);
    modal.addEventListener("click", onClick);
    modal.addEventListener("toggle", onToggle);

    return () => {
      window.removeEventListener(OPEN_BOOKING, onOpen);
      modal.removeEventListener("click", onClick);
      modal.removeEventListener("toggle", onToggle);
    };
  }, [id, frameId]);

  return (
    <dialog id={id} className="cal" aria-labelledby={titleId}>
      <div className="dhead">
        <div>
          <h2 id={titleId}>{title}</h2>
          <p className="dsub">{subtitle}</p>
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
          id={frameId}
          src={src}
          title={title}
          allow="payment *; fullscreen *"
        />
      </div>
    </dialog>
  );
}
