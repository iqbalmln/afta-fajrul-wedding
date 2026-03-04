import Image from "next/image";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#590106] overflow-hidden flex items-center justify-center">
      {/* Background texture */}
      <div className="absolute inset-0">
        <Image
          src="/background.png"
          alt=""
          fill
          className="object-cover object-center"
          priority
        />
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-linear-to-b from-black/40 via-black/10 to-black/40" />

      {/* Content */}
      <div className="relative z-10 text-center px-8">
        <p
          className="font-inter text-[#FFDCDC]/70 text-xs italic tracking-wide mb-8"
        >
          In the Name of Allah, the Most Gracious, the Most Merciful
        </p>

        <p
          className="font-swirly text-[#FFDCDC]"
          style={{ fontSize: "36px", lineHeight: 1.2, WebkitTextStroke: "1px #28230050" }}
        >
          Undangan Pernikahan
        </p>

        <h1
          className="font-swirly text-[#FFDCDC] leading-none mt-2"
          style={{ fontSize: "64px", WebkitTextStroke: "1px #28230050" }}
        >
          Andi Nurul Afta <br /> & <br /> Fajriansyah Nadir
        </h1>

        <div className="mt-10 w-16 h-px bg-[#FFDCDC]/30 mx-auto" />

        <p className="font-inter text-[#FFDCDC]/60 text-sm mt-6 max-w-xs mx-auto leading-relaxed">
          Silakan buka link undangan personal Anda yang telah kami kirimkan.
        </p>
      </div>
    </main>
  );
}
