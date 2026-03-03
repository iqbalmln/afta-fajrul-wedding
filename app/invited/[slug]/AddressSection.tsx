import Image from "next/image";
import Countdown from "./Countdown";

interface Props {
  mapsUrl?: string;
  targetDate: string;
}

export default function AddressSection({ mapsUrl, targetDate }: Props) {
  return (
    <section className="relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="/red-background.png"
          alt=""
          fill
          className="object-cover object-center"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center px-6 py-14 gap-8">
        {/* Address image (Akad Nikah + Resepsi card) */}
        <div className="relative w-full max-w-sm aspect-[3/4]">
          <Image
            src="/adress.png"
            alt="Akad Nikah & Resepsi"
            fill
            className="object-contain"
          />
        </div>

        {/* Map button */}
        {mapsUrl && (
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#760B05] text-white px-12 py-3 rounded-sm text-sm tracking-widest transition-all duration-200 active:scale-95"
            style={{ boxShadow: "0px 8px 12px 6px rgba(0,0,0,0.15), 0px 4px 4px 0px rgba(0,0,0,0.30)" }}
          >
            See the location map
          </a>
        )}

        {/* Countdown */}
        <Countdown targetDate={targetDate} />
      </div>
    </section>
  );
}
