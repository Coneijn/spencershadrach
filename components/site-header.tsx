import { ProfilePhoto } from "@/components/profile-photo";

export function SiteHeader() {
  return (
    <header className="flex flex-col items-center gap-8">
      <ProfilePhoto />
      <div>
        <h1 className="text-[32px] font-bold tracking-[-0.5px] text-white">
          Spencer Shadrach
        </h1>
      </div>
    </header>
  );
}
