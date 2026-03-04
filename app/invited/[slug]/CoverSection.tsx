"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import gsap from "gsap";
import MusicPlayer from "./MusicPlayer";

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

  // Refs for cover text elements
  const bismillahRef = useRef<HTMLParagraphElement>(null);
  const weddingOfRef = useRef<HTMLParagraphElement>(null);
  const namesRef = useRef<HTMLHeadingElement>(null);
  const guestRowRef = useRef<HTMLDivElement>(null);

  // Cover text fade-in on mount
  useEffect(() => {
const ctx = gsap.context(() => {
      gsap.from(
        [
          bismillahRef.current,
          weddingOfRef.current,
          namesRef.current,
          guestRowRef.current,
        ],
        {
          opacity: 0,
          y: 28,
          duration: 1.4,
          ease: "power3.out",
          stagger: 0.3,
          delay: 0.6,
        }
      );
    });
    return () => ctx.revert();
  }, []);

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
        {/* Background photo */}
        <div className="absolute inset-2">
          <Image
            src="/couple.png"
            alt=""
            fill
            priority
            className="object-cover object-center"
          />
        </div>

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-linear-to-b from-black/50 via-black/10 to-transparent" />

        {/* Content */}
        <div className="relative z-10 flex flex-col min-h-svh px-8 pt-19.5 pb-14">
          {/* Bismillah */}
          <p
            ref={bismillahRef}
            className="font-inter text-white/80 text-xs italic text-center tracking-wide leading-relaxed"
          >
            In the Name of Allah, the Most Gracious, the Most Merciful
          </p>

          {/* Names */}
          <div className="flex flex-col items-center gap-2 mt-12">
            <p
              ref={weddingOfRef}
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
              ref={namesRef}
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
          <div ref={guestRowRef} className="flex flex-col items-center gap-9.5 mt-9.5">
            <p className="font-inter text-[#FFDCDC] text-base">
              To:{" "}
              <span className="not-italic border-b border-white/60 pb-0.5 min-w-32.5 inline-block text-center">
                {guestName}
              </span>
            </p>

            <button
              onClick={handleOpen}
              className="bg-[#760B05] text-white px-12 py-3 rounded-sm text-sm tracking-widest transition-all duration-200 active:scale-95 cursor-pointer"
              style={{ boxShadow: "0px 8px 12px 6px rgba(0,0,0,0.15), 0px 4px 4px 0px rgba(0,0,0,0.30)" }}
            >
              Open Invitation
            </button>
          </div>
        </div>
      </section>

      <MusicPlayer playing={opened} />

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
