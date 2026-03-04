"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function QuoteSection() {
  const verseRef = useRef<HTMLDivElement>(null);
  const sourceRef = useRef<HTMLParagraphElement>(null);
  const photoGroupRef = useRef<HTMLDivElement>(null);
  const photoContainerRef = useRef<HTMLDivElement>(null);
  const envelopeContainerRef = useRef<HTMLDivElement>(null);
  const flowerLeftRef = useRef<HTMLDivElement>(null);
  const flowerRightRef = useRef<HTMLDivElement>(null);
  const flowerAssetRef = useRef<HTMLDivElement>(null);
  const bounceTweenRef = useRef<gsap.core.Tween | null>(null);
  const isSwappingRef = useRef(false);

  // true = photo in front, false = envelope in front
  const [photoInFront, setPhotoInFront] = useState(true);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Verse text
      gsap.from([verseRef.current, sourceRef.current], {
        opacity: 0,
        y: 30,
        duration: 2,
        ease: "power3.out",
        stagger: 0.4,
        scrollTrigger: {
          trigger: verseRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      // Photo + envelope entrance, then start bounce
      gsap.from(photoGroupRef.current, {
        opacity: 0,
        scale: 0.88,
        duration: 2,
        ease: "power3.out",
        onComplete: () => {
          bounceTweenRef.current?.kill();
          bounceTweenRef.current = gsap.to(photoGroupRef.current, {
            y: -14,
            duration: 1.5,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
          });
        },
        scrollTrigger: {
          trigger: photoGroupRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
          onLeaveBack: () => {
            bounceTweenRef.current?.kill();
            bounceTweenRef.current = null;
            gsap.set(photoGroupRef.current, { y: 0 });
          },
        },
      });

      // Flowers slide in from sides
      gsap.from(flowerLeftRef.current, {
        opacity: 0,
        x: -60,
        duration: 2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: flowerLeftRef.current,
          start: "top 95%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.from(flowerRightRef.current, {
        opacity: 0,
        x: 60,
        duration: 2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: flowerRightRef.current,
          start: "top 95%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.from(flowerAssetRef.current, {
        opacity: 0,
        y: 20,
        duration: 2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: flowerAssetRef.current,
          start: "top 95%",
          toggleActions: "play none none reverse",
        },
      });
    });

    return () => {
      ctx.revert();
      bounceTweenRef.current?.kill();
    };
  }, []);

  const handleSwap = () => {
    if (isSwappingRef.current) return;
    isSwappingRef.current = true;

    // Photo goes right, envelope goes left simultaneously — z-index swaps at peak
    gsap.timeline({
      onComplete: () => { isSwappingRef.current = false; },
    })
      .to(photoContainerRef.current, { x: 150, duration: 0.3, ease: "power2.out" }, 0)
      .to(envelopeContainerRef.current, { x: -150, duration: 0.3, ease: "power2.out" }, 0)
      .call(() => setPhotoInFront((prev) => !prev))
      .to(photoContainerRef.current, { x: 0, duration: 0.45, ease: "power3.inOut" }, "+=0")
      .to(envelopeContainerRef.current, { x: 0, duration: 0.45, ease: "power3.inOut" }, "<");
  };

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
        <p
          ref={verseRef}
          className="font-inter font-light italic text-[#FFDCDC] text-sm leading-relaxed"
        >
          &ldquo;Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan
          pasangan-pasangan untukmu dari jenismu sendiri, agar kamu merasa
          tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan
          sayang. Sungguh, pada yang demikian itu benar-benar terdapat
          tanda-tanda bagi kaum yang berpikir.&rdquo;
        </p>
        <p
          ref={sourceRef}
          className="font-inter font-semibold text-[#FFDCDC] text-sm mt-3"
        >
          (QS. Ar-Rum: 21)
        </p>
      </div>

      {/* Photo + Envelope — centered as a unit */}
      <div className="relative z-10 flex justify-center mt-10 mb-6">
        <div ref={photoGroupRef} className="relative" style={{ width: 330, height: 310 }}>

          {/* Envelope — positioning wrapper (no transform, so GSAP x works cleanly) */}
          <div
            ref={envelopeContainerRef}
            className="absolute cursor-pointer"
            style={{ right: 0, top: 30, zIndex: photoInFront ? 1 : 3 }}
            onClick={handleSwap}
          >
            <div style={{ transform: "rotate(8deg) scale(1.35)" }}>
              <Image
                src="/envelope.png"
                alt=""
                width={227}
                height={272}
                className="object-contain"
              />
            </div>

            {/* Flower asset — inside envelope so it follows the swap animation */}
            <div
              ref={flowerAssetRef}
              className="absolute pointer-events-none"
              style={{ right: 40, bottom: -50, width: 120, height: 120 }}
            >
              <Image
                src="/flower-asset.png"
                alt=""
                fill
                className="object-contain"
              />
            </div>
          </div>

          {/* Oval photo — left side */}
          <div
            ref={photoContainerRef}
            className="absolute cursor-pointer"
            style={{ left: 0, top: 0, zIndex: photoInFront ? 3 : 1 }}
            onClick={handleSwap}
          >
            <div
              style={{
                width: 250,
                height: 322,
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

      {/* Flower decorations — bottom left & right */}
      <div className="relative z-10 w-full flex justify-between items-end" style={{ height: 180 }}>
        <div ref={flowerLeftRef} className="relative" style={{ width: 275, height: 275 }}>
          <Image
            src="/flower.png"
            alt=""
            fill
            className="object-contain object-bottom-left"
          />
        </div>
        <div
          ref={flowerRightRef}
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
