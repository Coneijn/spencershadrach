import { BookingCalendar } from "@/components/booking-calendar";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { TalkToSpencer } from "@/components/talk-to-spencer";

export default function Home() {
  return (
    <main className="flex w-full max-w-3xl flex-col items-center gap-8">
      <div className="flex w-full max-w-[420px] flex-col items-center gap-8 text-center">
        <SiteHeader />
        <TalkToSpencer />
      </div>
      <BookingCalendar />
      <SiteFooter />
    </main>
  );
}
