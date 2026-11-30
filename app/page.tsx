import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { TalkToSpencer } from "@/components/talk-to-spencer";

export default function Home() {
  return (
    <main className="flex w-full max-w-[420px] flex-col items-center gap-8 text-center">
      <SiteHeader />
      <TalkToSpencer />
      <SiteFooter />
    </main>
  );
}
