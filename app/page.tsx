import { BookingCalendar } from "@/components/booking-calendar";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <main className="flex w-full max-w-3xl flex-col items-center gap-8">
      <div className="flex w-full max-w-[420px] flex-col items-center text-center">
        <SiteHeader />
      </div>
      <BookingCalendar />
      <SiteFooter />
    </main>
  );
}
