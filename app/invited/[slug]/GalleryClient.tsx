"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type GalleryImage = { src: string; ar: number };

type Row =
  | { type: "pair"; left: GalleryImage; right?: GalleryImage }
  | { type: "full"; img: GalleryImage };

interface Props {
  rows: Row[];
}

export default function GalleryClient({ rows }: Props) {
  const titleRef = useRef<HTMLDivElement>(null);
  const rowsContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title
      gsap.from(titleRef.current, {
        opacity: 0,
        y: 30,
        duration: 1.4,
        ease: "power3.out",
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      // Each row fades + slides up individually as it enters viewport
      const rowEls = gsap.utils.toArray<HTMLElement>(
        rowsContainerRef.current?.children ?? []
      );
      rowEls.forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 40,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        });
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="relative z-10 px-4 py-14">
      {/* Title */}
      <div ref={titleRef} className="text-center mb-10">
        <p className="font-swirly text-[#8B1A1A]" style={{ fontSize: 36 }}>
          Gallery of
        </p>
        <h2
          className="font-swirly text-[#8B1A1A] leading-tight"
          style={{ fontSize: 52 }}
        >
          Afta &amp; Fajri
        </h2>
      </div>

      {/* Rows */}
      <div ref={rowsContainerRef} className="flex flex-col gap-2">
        {rows.map((row, rowIdx) =>
          row.type === "full" ? (
            <div
              key={rowIdx}
              className="relative w-full rounded-lg overflow-hidden"
              style={{ aspectRatio: row.img.ar }}
            >
              <Image
                src={row.img.src}
                alt=""
                fill
                className="object-cover"
                sizes="100vw"
              />
            </div>
          ) : (
            <div key={rowIdx} className="flex gap-2">
              <div
                className="relative rounded-lg overflow-hidden"
                style={{
                  flexGrow: row.left.ar,
                  flexShrink: 0,
                  flexBasis: 0,
                  aspectRatio: row.left.ar,
                }}
              >
                <Image
                  src={row.left.src}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="50vw"
                />
              </div>
              {row.right ? (
                <div
                  className="relative rounded-lg overflow-hidden"
                  style={{
                    flexGrow: row.right.ar,
                    flexShrink: 0,
                    flexBasis: 0,
                    aspectRatio: row.right.ar,
                  }}
                >
                  <Image
                    src={row.right.src}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="50vw"
                  />
                </div>
              ) : (
                <div style={{ flexGrow: row.left.ar }} />
              )}
            </div>
          )
        )}
      </div>
    </div>
  );
}
