"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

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
  const introRef = useRef<HTMLDivElement>(null);
  const bridePhotoRef = useRef<HTMLDivElement>(null);
  const brideInfoRef = useRef<HTMLDivElement>(null);
  const groomInfoRef = useRef<HTMLDivElement>(null);
  const groomPhotoRef = useRef<HTMLDivElement>(null);
  const brideBounceTweenRef = useRef<gsap.core.Tween | null>(null);
  const groomBounceTweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Intro text — fade + slide up
      gsap.from(introRef.current, {
        opacity: 0,
        y: 30,
        duration: 1.6,
        ease: "power3.out",
        scrollTrigger: {
          trigger: introRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      // Bride: photo slides from left, info slides from right — simultaneously
      gsap.from(bridePhotoRef.current, {
        opacity: 0,
        x: -60,
        duration: 1.6,
        ease: "power3.out",
        onComplete: () => {
          brideBounceTweenRef.current?.kill();
          brideBounceTweenRef.current = gsap.to(bridePhotoRef.current, {
            y: -12,
            duration: 1.5,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
          });
        },
        scrollTrigger: {
          trigger: bridePhotoRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
          onLeaveBack: () => {
            brideBounceTweenRef.current?.kill();
            brideBounceTweenRef.current = null;
            gsap.set(bridePhotoRef.current, { y: 0 });
          },
        },
      });

      gsap.from(brideInfoRef.current, {
        opacity: 0,
        x: 60,
        duration: 1.6,
        ease: "power3.out",
        scrollTrigger: {
          trigger: bridePhotoRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      // Groom: info slides from left, photo slides from right — simultaneously
      gsap.from(groomInfoRef.current, {
        opacity: 0,
        x: -60,
        duration: 1.6,
        ease: "power3.out",
        scrollTrigger: {
          trigger: groomInfoRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.from(groomPhotoRef.current, {
        opacity: 0,
        x: 60,
        duration: 1.6,
        ease: "power3.out",
        onComplete: () => {
          groomBounceTweenRef.current?.kill();
          groomBounceTweenRef.current = gsap.to(groomPhotoRef.current, {
            y: -12,
            duration: 1.5,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
          });
        },
        scrollTrigger: {
          trigger: groomInfoRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
          onLeaveBack: () => {
            groomBounceTweenRef.current?.kill();
            groomBounceTweenRef.current = null;
            gsap.set(groomPhotoRef.current, { y: 0 });
          },
        },
      });
    });

    return () => {
      ctx.revert();
      brideBounceTweenRef.current?.kill();
      groomBounceTweenRef.current?.kill();
    };
  }, []);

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
      <div ref={introRef} className="relative z-10 text-center mb-12 px-4">
        <p className="font-inter italic text-[#5C2A2A] text-sm leading-relaxed">
          Dengan memohon rahmat dan ridho Allah SWT,
          <br />
          kami bermaksud menyelenggarakan pernikahan kami
        </p>
      </div>

      {/* Bride — photo kiri, info kanan */}
      <div className="relative z-10 flex items-center gap-5 mb-14">
        {/* Photo + flower */}
        <div ref={bridePhotoRef} className="relative shrink-0" style={{ width: 200, height: 350 }}>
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
        <div ref={brideInfoRef} className="flex-1 min-w-0">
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
        <div ref={groomInfoRef} className="flex-1 min-w-0">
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
        <div ref={groomPhotoRef} className="relative shrink-0" style={{ width: 200, height: 350 }}>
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
