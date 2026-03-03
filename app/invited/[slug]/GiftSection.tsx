"use client";

import Image from "next/image";
import { useState } from "react";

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
        <div className="relative w-24 h-24">
          <Image
            src="/white-flower.png"
            alt=""
            fill
            className="object-contain"
          />
        </div>

        {/* Text */}
        <div className="flex flex-col gap-5 text-center">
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
        <div className="flex flex-col gap-14 w-full">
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
