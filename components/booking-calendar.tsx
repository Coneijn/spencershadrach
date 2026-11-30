"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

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

export function BookingCalendar() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (!mounted) return;
    const frame = requestAnimationFrame(() => resizeBookingFrame());
    return () => cancelAnimationFrame(frame);
  }, [mounted]);

  return (
    <div className="flex w-full flex-col items-center">
      <button
        type="button"
        className="book-button inline-flex max-w-full items-center justify-center rounded-[50px] border-2 border-[#F0C000] bg-transparent px-8 py-4 text-[17px] font-bold tracking-[-0.2px] text-[#F0C000] sm:px-10"
        aria-expanded={open}
        aria-controls="booking-calendar"
        onClick={() => {
          setMounted(true);
          setOpen((current) => !current);
        }}
      >
        Book a 1 on 1 with Spencer
      </button>

      <div
        id="booking-calendar"
        className={`grid w-full transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          {mounted ? (
            <div className="bg-[#141414] pt-8">
              <div className="overflow-hidden rounded-[28px] bg-[#141414]">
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
          ) : null}
        </div>
      </div>

      <Script
        src={EMBED_SCRIPT}
        strategy="afterInteractive"
        onLoad={resizeBookingFrame}
      />
    </div>
  );
}
