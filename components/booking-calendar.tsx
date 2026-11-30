"use client";

import Script from "next/script";

const WIDGET_ID = "VAcgZ9C76unizhcgLI22_1796064363668";
const WIDGET_SRC =
  "https://api.leadconnectorhq.com/widget/booking/VAcgZ9C76unizhcgLI22";

export function BookingCalendar() {
  return (
    <section
      aria-label="Book a time with Spencer"
      className="w-full overflow-hidden rounded-[28px] border-4 border-[#F0C000] bg-white shadow-[0_8px_32px_rgba(240,192,0,0.22)]"
    >
      <iframe
        id={WIDGET_ID}
        src={WIDGET_SRC}
        title="Book a time with Spencer"
        allow="payment"
        scrolling="no"
        // The embed script writes height and overflow onto this frame after
        // load. Suppress the mismatch so that resize does not warn.
        suppressHydrationWarning
        className="block min-h-[480px] w-full border-0"
        style={{ width: "100%", overflow: "hidden" }}
      />
      <Script
        src="https://api.leadconnectorhq.com/js/form_embed.js"
        strategy="afterInteractive"
      />
    </section>
  );
}
