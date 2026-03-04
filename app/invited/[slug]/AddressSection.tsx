"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Countdown from "./Countdown";

gsap.registerPlugin(ScrollTrigger);

interface Props {
  mapsUrl?: string;
  targetDate: string;
}

export default function AddressSection({ mapsUrl, targetDate }: Props) {
  const addressCardRef = useRef<HTMLDivElement>(null);
  const mapBtnRef = useRef<HTMLAnchorElement>(null);
  const countdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Address card — fade + scale up
      gsap.from(addressCardRef.current, {
        opacity: 0,
        scale: 0.88,
        y: 30,
        duration: 1.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: addressCardRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      // Map button — fade + slide up
      gsap.from(mapBtnRef.current, {
        opacity: 0,
        y: 24,
        duration: 1.4,
        ease: "power3.out",
        scrollTrigger: {
          trigger: mapBtnRef.current,
          start: "top 90%",
          toggleActions: "play none none reverse",
        },
      });

      // Countdown — fade + slide up
      gsap.from(countdownRef.current, {
        opacity: 0,
        y: 24,
        duration: 1.4,
        ease: "power3.out",
        scrollTrigger: {
          trigger: countdownRef.current,
          start: "top 90%",
          toggleActions: "play none none reverse",
        },
      });
    });

    return () => ctx.revert();
  }, []);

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
        <div ref={addressCardRef} className="relative w-full max-w-sm aspect-3/4">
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
            ref={mapBtnRef}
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
        <div ref={countdownRef}>
          <Countdown targetDate={targetDate} />
        </div>
      </div>
    </section>
  );
}
