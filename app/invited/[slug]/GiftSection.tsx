"use client";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type BankAccount = {
  bank: string;
  name: string;
  number: string;
};

const ACCOUNTS: BankAccount[] = [
  { bank: "Bank BCA", name: "a.n. Andi Nurul Afta", number: "8735363111" },
  { bank: "Bank BRI", name: "a.n. Andi Nurul Afta", number: "3155-01-031411-53-3" },
];

function CopyButton({ number }: { number: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(number.replace(/-/g, ""));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button
      onClick={handleCopy}
      className="w-full font-inter py-3 rounded-sm text-sm tracking-widest border transition-all"
      style={{ borderColor: "#360103", color: "#360103", backgroundColor: "transparent" }}
    >
      {copied ? "Copied!" : "Copy Number"}
    </button>
  );
}

export default function GiftSection() {
  const flowerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const accountsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Flower — fade + scale
      gsap.from(flowerRef.current, {
        opacity: 0,
        scale: 0.6,
        rotate: -20,
        duration: 1.4,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: flowerRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      // Text — fade + slide up
      gsap.from(textRef.current, {
        opacity: 0,
        y: 30,
        duration: 1.4,
        ease: "power3.out",
        scrollTrigger: {
          trigger: textRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      // Each bank account card — stagger fade + slide up
      const accountEls = gsap.utils.toArray<HTMLElement>(
        accountsRef.current?.children ?? []
      );
      accountEls.forEach((el) => {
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
    <section className="relative overflow-hidden bg-[#FAF8F5]">
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="/background-flower.png"
          alt=""
          fill
          className="object-cover object-center"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center px-8 pt-10 pb-14 gap-14">
        {/* Top flower */}
        <div ref={flowerRef} className="relative w-24 h-24">
          <Image
            src="/white-flower.png"
            alt=""
            fill
            className="object-contain"
          />
        </div>

        {/* Text */}
        <div ref={textRef} className="flex flex-col gap-5 text-center">
          <p
            className="font-inter italic leading-snug"
            style={{ color: "#670102", fontSize: 14 }}
          >
            Doa restu Anda merupakan karunia yang sangat berarti bagi kami.
          </p>
          <p
            className="text-sm leading-relaxed"
            style={{ color: "#670102", fontSize: 14 }}
          >
            Namun, apabila ingin memberikan tanda kasih, dapat melalui:
          </p>
        </div>

        {/* Bank accounts */}
        <div ref={accountsRef} className="flex flex-col gap-14 w-full">
          {ACCOUNTS.map((acc) => (
            <div key={acc.bank} className="flex flex-col items-center gap-4">
              <div className="flex flex-col items-center gap-1">
                <p className="font-bold text-sm" style={{ color: "#590105" }}>
                  {acc.bank}
                </p>
                <p className="text-sm font-bold" style={{ color: "#590105" }}>
                  {acc.name}
                </p>
                <p className="font-bold text-sm" style={{ color: "#590105" }}>
                  {acc.number}
                </p>
              </div>
              <CopyButton number={acc.number} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
