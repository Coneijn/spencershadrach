"use client";

import Script from "next/script";
import { useEffect, useId, useRef, useState } from "react";
import { goldButtonClassName } from "@/components/gold-button";

const WIDGET_ID = "VAcgZ9C76unizhcgLI22_1796064363668";
const WIDGET_SRC =
  "https://api.leadconnectorhq.com/widget/booking/VAcgZ9C76unizhcgLI22";
const EMBED_SCRIPT = "https://api.leadconnectorhq.com/js/form_embed.js";

type IFrameResize = (
  options: { log?: boolean; enablePublicMethods?: boolean },
  target?: HTMLElement | string,
) => void;

function resizeBookingFrame() {
  const frame = document.getElementById(WIDGET_ID);
  if (!(frame instanceof HTMLIFrameElement)) return;
  if (frame.dataset.resizeBound === "true") return;

  const resize = (window as Window & { iFrameResize?: IFrameResize })
    .iFrameResize;
  if (!resize) return;

  resize({ log: false, enablePublicMethods: true }, frame);
  frame.dataset.resizeBound = "true";
}

function focusableIn(dialog: HTMLElement) {
  return [
    ...dialog.querySelectorAll<HTMLElement>(
      'button, [href], iframe, input, select, textarea, [tabindex]:not([tabindex="-1"])',
    ),
  ].filter((element) => !element.hasAttribute("disabled"));
}

export function BookingCalendar() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();

  function closeModal() {
    setOpen(false);
    triggerRef.current?.focus();
  }

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        closeModal();
        return;
      }
      if (event.key !== "Tab") return;

      const dialog = dialogRef.current;
      if (!dialog) return;
      const items = focusableIn(dialog);
      if (items.length === 0) return;

      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && (active === first || !dialog.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    if (!open || !mounted) return;
    const frame = requestAnimationFrame(() => resizeBookingFrame());
    return () => cancelAnimationFrame(frame);
  }, [open, mounted]);

  return (
    <div className="flex w-full flex-col items-center">
      <button
        ref={triggerRef}
        type="button"
        className={goldButtonClassName}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="booking-dialog"
        onClick={() => {
          setMounted(true);
          setOpen(true);
        }}
      >
        Book a 1 on 1 with Spencer
      </button>

      {mounted ? (
        <div className={open ? "fixed inset-0 z-50" : "hidden"} inert={!open}>
          <div
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            onClick={closeModal}
          />
          <div className="pointer-events-none relative z-10 flex h-full items-center justify-center p-2 sm:p-6">
            <div
              ref={dialogRef}
              id="booking-dialog"
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              className="pointer-events-auto flex h-[calc(100dvh-1rem)] w-full max-w-[720px] flex-col overflow-hidden rounded-[28px] bg-[#141414] shadow-[0_24px_80px_rgba(0,0,0,0.45)] sm:h-auto sm:max-h-[90vh]"
            >
              <div className="flex items-center justify-end px-3 py-3">
                <h2 id={titleId} className="sr-only">
                  Book a 1 on 1 with Spencer
                </h2>
                <button
                  ref={closeRef}
                  type="button"
                  aria-label="Close"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full text-white hover:bg-white/10"
                  onClick={closeModal}
                >
                  <CloseIcon />
                </button>
              </div>
              <div className="min-h-0 flex-1 overflow-y-auto">
                <iframe
                  id={WIDGET_ID}
                  src={WIDGET_SRC}
                  title="Book a time with Spencer"
                  allow="payment"
                  scrolling="no"
                  suppressHydrationWarning
                  className="block min-h-[480px] w-full border-0 bg-[#141414]"
                  style={{ width: "100%", overflow: "hidden" }}
                />
              </div>
            </div>
          </div>
        </div>
      ) : null}

      <Script
        src={EMBED_SCRIPT}
        strategy="afterInteractive"
        onLoad={resizeBookingFrame}
      />
    </div>
  );
}

function CloseIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    >
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}
