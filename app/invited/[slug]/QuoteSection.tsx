import Image from "next/image";

export default function QuoteSection() {
  return (
    <section className="relative bg-[#590106] overflow-hidden flex flex-col">
      {/* Background texture */}
      <div className="absolute inset-0">
        <Image
          src="/background.png"
          alt=""
          fill
          className="object-cover object-center"
        />
      </div>

      {/* Quranic verse */}
      <div className="relative z-10 px-8 pt-20 text-center">
        <p className="font-inter font-light italic text-[#FFDCDC] text-sm leading-relaxed">
          &ldquo;Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan
          pasangan-pasangan untukmu dari jenismu sendiri, agar kamu merasa
          tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan
          sayang. Sungguh, pada yang demikian itu benar-benar terdapat
          tanda-tanda bagi kaum yang berpikir.&rdquo;
        </p>
        <p className="font-inter font-semibold text-[#FFDCDC] text-sm mt-3">
          (QS. Ar-Rum: 21)
        </p>
      </div>

      {/* Photo + Envelope — centered as a unit */}
      <div className="relative z-10 flex justify-center mt-10 mb-6">
        {/* Group container: photo (left) + envelope (right) */}
        <div className="relative" style={{ width: 330, height: 310 }}>

          {/* Envelope — behind photo, right side */}
          <div
            className="absolute"
            style={{
              right: 0,
              top: 30,
              zIndex: 1,
              transform: "rotate(8deg) scale(1.35)",
            }}
          >
            <Image
              src="/envelope.png"
              alt=""
              width={227}
              height={272}
              className="object-contain"
            />
          </div>

          {/* Oval photo with lace border — left side, on top */}
          <div className="absolute" style={{ left: 0, top: 0, zIndex: 2 }}>
            {/* Lace border: layered rings */}
            <div
              style={{
                width: 250,
                height: 322
              }}
            >
              <div
                  style={{
                    width: "100%",
                    height: "100%",
                    borderRadius: "50%",
                    overflow: "hidden",
                    position: "relative",
                  }}
                >
                  <Image
                    src="/photo-1.png"
                    alt="Couple photo"
                    fill
                    className="object-cover object-center"
                  />
                </div>
            </div>
          </div>

        </div>
      </div>

      {/* Flower decorations — bottom left & right */}
      <div className="relative z-10 w-full flex justify-between items-end" style={{ height: 180 }}>
        <div className="relative" style={{ width: 275, height: 275 }}>
          <Image
            src="/flower.png"
            alt=""
            fill
            className="object-contain object-bottom-left"
          />
        </div>
        <div
          className="relative"
          style={{ width: 275, height: 275, transform: "scaleX(-1)" }}
        >
          <Image
            src="/flower.png"
            alt=""
            fill
            className="object-contain object-bottom-left"
          />
        </div>
      </div>
    </section>
  );
}
