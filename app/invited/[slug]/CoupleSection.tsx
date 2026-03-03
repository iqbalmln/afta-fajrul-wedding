import Image from "next/image";

interface Props {
  brideFullName: string;
  brideTitle: string;
  brideParents: string;
  groomFullName: string;
  groomTitle: string;
  groomParents: string;
}

export default function CoupleSection({
  brideFullName,
  brideTitle,
  brideParents,
  groomFullName,
  groomTitle,
  groomParents,
}: Props) {
  return (
    <section className="relative bg-white overflow-hidden py-14 px-6">
      {/* Background flower pattern */}
      <div className="absolute inset-0">
        <Image
          src="/background-flower.png"
          alt=""
          fill
          className="object-cover object-center"
        />
      </div>

      {/* Intro text */}
      <div className="relative z-10 text-center mb-12 px-4">
        <p className="font-inter italic text-[#5C2A2A] text-sm leading-relaxed">
          Dengan memohon rahmat dan ridho Allah SWT,
          <br />
          kami bermaksud menyelenggarakan pernikahan kami
        </p>
      </div>

      {/* Bride — photo kiri, info kanan */}
      <div className="relative z-10 flex items-center gap-5 mb-14">
        {/* Photo + flower */}
        <div className="relative shrink-0" style={{ width: 200, height: 350 }}>
          {/* Red flower — top left, behind photo */}
          <div
            className="absolute"
            style={{
              top: -45, left: -40, zIndex: 0, width: 130, height: 130, transform: 'scale(1.75)'
            }}
          >
            <Image
              src="/red-flower-woman.png"
              alt=""
              fill
              className="object-contain"
            />
          </div>
          {/* Photo */}
          <div className="relative z-10 w-full h-full">
            <Image
              src="/left-woman.png"
              alt="Bride"
              fill
              className="object-contain"
              style={{
                left: 4,
                top: -8,
                transform: 'scale(1.5)',
              }}
            />
          </div>
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <h2
            className="font-swirly text-[#8B1A1A] leading-tight"
            style={{ fontSize: 34 }}
          >
            {brideFullName}
          </h2>
          <p className="text-[#5C2A2A] text-sm mt-3 leading-relaxed">
            {brideTitle}
            <br />
            {brideParents}
          </p>
        </div>
      </div>

      {/* Groom — info kiri, photo kanan */}
      <div className="relative z-10 flex items-center gap-5">
        {/* Info */}
        <div className="flex-1 min-w-0">
          <h2
            className="font-swirly text-[#8B1A1A] leading-tight"
            style={{ fontSize: 34 }}
          >
            {groomFullName}
          </h2>
          <p className="text-[#5C2A2A] text-sm mt-3 leading-relaxed">
            {groomTitle}
            <br />
            {groomParents}
          </p>
        </div>

        {/* Photo + flower */}
        <div className="relative shrink-0" style={{ width: 200, height: 350 }}>
          {/* Red flower — bottom right, behind photo */}
          <div
            className="absolute"
            style={{ bottom: -45, right: -40, zIndex: 0, width: 130, height: 130, transform: 'scale(1.75)' }}
          >
            <Image
              src="/red-flower-man.png"
              alt=""
              fill
              className="object-contain"
            />
          </div>
          {/* Photo */}
          <div className="relative z-10 w-full h-full">
            <Image
              src="/right-man.png"
              alt="Groom"
              fill
              className="object-contain"
              style={{
                right: 4,
                bottom: -8,
                transform: 'scale(1.5)',
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
