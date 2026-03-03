"use client";

import { useState, useRef } from "react";
import Image from "next/image";

interface Props {
  guestName: string;
  groomName: string;
  brideName: string;
  children: React.ReactNode;
}

export default function CoverSection({
  guestName,
  groomName,
  brideName,
  children,
}: Props) {
  const [opened, setOpened] = useState(false);
  const inviteRef = useRef<HTMLDivElement>(null);

  const handleOpen = () => {
    setOpened(true);
    setTimeout(() => {
      inviteRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <div>
      {/* Cover */}
      <section className="relative min-h-svh bg-[#590106] overflow-hidden">
        {/* Background photo — 8px inset from top and sides */}
        <div className="absolute inset-2">
          <Image
            src="/couple.png"
            alt=""
            fill
            priority
            className="object-cover object-center"
          />
        </div>

        {/* Gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/10 to-transparent" />

        {/* Content */}
        <div className="relative z-10 flex flex-col min-h-svh px-8 pt-[78px] pb-14">
          {/* Bismillah */}
          <p className="font-cormorant text-white/80 text-sm italic text-center tracking-wide leading-relaxed">
            In the Name of Allah, the Most Gracious, the Most Merciful
          </p>

          {/* Names */}
          <div className="flex flex-col items-center gap-2 mt-12">
            <p
              className="font-swirly text-center"
              style={{
                fontSize: "40px",
                lineHeight: 1.2,
                color: "#FFDCDC",
                WebkitTextStroke: "1px #282300",
              }}
            >
              The Wedding of
            </p>
            <h1
              className="font-swirly text-center leading-none"
              style={{
                fontSize: "70px",
                color: "#FFDCDC",
                WebkitTextStroke: "1px #282300",
              }}
            >
              {groomName} &amp; {brideName}
            </h1>
          </div>

          {/* Guest + Button */}
          <div className="flex flex-col items-center gap-[38px] mt-[38px]">
            <p className="font-cormorant text-white/90 text-base italic">
              To:{" "}
              <span className="not-italic border-b border-white/60 pb-0.5 min-w-[130px] inline-block text-center">
                {guestName}
              </span>
            </p>

            <button
              onClick={handleOpen}
              className="bg-[#760B05] text-white px-12 py-3 rounded-sm text-sm tracking-widest transition-all duration-200 active:scale-95"
              style={{ boxShadow: "0px 8px 12px 6px rgba(0,0,0,0.15), 0px 4px 4px 0px rgba(0,0,0,0.30)" }}
            >
              Open Invitation
            </button>
          </div>
        </div>
      </section>

      {/* Invitation content — revealed when opened */}
      <div
        ref={inviteRef}
        className={`transition-opacity duration-700 ${
          opened ? "opacity-100" : "opacity-0 max-h-0 overflow-hidden pointer-events-none"
        }`}
      >
        {children}
      </div>
    </div>
  );
}
