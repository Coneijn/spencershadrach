import Image from "next/image";

export function ProfilePhoto() {
  return (
    <div className="relative h-[220px] w-[220px]">
      <Image
        src="/spencer-photo.jpg"
        alt="Spencer Shadrach"
        width={220}
        height={220}
        priority
        unoptimized
        className="block h-[220px] w-[220px] rounded-full border-4 border-[#F0C000] object-cover object-top"
      />
    </div>
  );
}
