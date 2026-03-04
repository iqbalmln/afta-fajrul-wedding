"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Wish = {
  id: string;
  guest_name: string;
  message: string;
  attending: boolean;
  created_at: string;
};

type Props = {
  guestId: string;
  guestName: string;
  existingWish: Wish | null;
  initialWishes: Wish[];
};

function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function WishForm({
  guestId,
  guestName,
  existingWish,
  initialWishes,
}: Props) {
  const [wishes, setWishes] = useState<Wish[]>(initialWishes);
  const [name, setName] = useState(guestName);
  const [attending, setAttending] = useState<boolean>(true);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(!!existingWish);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const titleRef = useRef<HTMLHeadingElement>(null);
  const formCardRef = useRef<HTMLDivElement>(null);
  const wishesListRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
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

      gsap.from(formCardRef.current, {
        opacity: 0,
        y: 40,
        scale: 0.95,
        duration: 1.4,
        ease: "power3.out",
        scrollTrigger: {
          trigger: formCardRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.from(wishesListRef.current, {
        opacity: 0,
        y: 30,
        duration: 1.4,
        ease: "power3.out",
        scrollTrigger: {
          trigger: wishesListRef.current,
          start: "top 90%",
          toggleActions: "play none none reverse",
        },
      });
    });

    return () => ctx.revert();
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!message.trim() || !name.trim()) return;

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/wishes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ guest_id: guestId, guest_name: name, message, attending }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Terjadi kesalahan, coba lagi.");
        return;
      }

      setWishes([data, ...wishes]);
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  }

  const myWish = existingWish ?? wishes.find((w) => w.guest_name === guestName);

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
      <div className="relative z-10 flex flex-col px-5 pt-12 pb-10 gap-8">
        {/* Title */}
        <h2
          ref={titleRef}
          className="font-swirly text-[#FFDCDC] text-center"
          style={{ fontSize: 40 }}
        >
          Send Your Wishes
        </h2>

        {/* Form card */}
        <div
          ref={formCardRef}
          className="rounded-2xl p-6 flex flex-col gap-6"
          style={{ backgroundColor: "#4F0703" }}
        >
          {submitted ? (
            <div className="py-6 text-center">
              <p className="text-[#FFDCDC] font-medium">
                {myWish?.attending ? "Sampai jumpa di hari istimewa kami ✦" : "Terima kasih atas doanya ✦"}
              </p>
              <p className="text-white/70 italic text-sm mt-3">
                &ldquo;{myWish?.message}&rdquo;
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              {/* Full Name */}
              <div className="flex flex-col gap-1">
                <label className="text-white/90 text-sm">Full Name:</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-lg text-sm text-white placeholder-white/40 focus:outline-none"
                  style={{ backgroundColor: "rgba(40, 3, 3, 0.7)" }}
                />
              </div>

              {/* Attendance */}
              <div className="flex flex-col gap-1">
                <label className="text-white/90 text-sm">
                  Attendance (Will Attend / Unable to Attend):
                </label>
                <select
                  value={attending ? "true" : "false"}
                  onChange={(e) => setAttending(e.target.value === "true")}
                  className="w-full px-4 py-3 rounded-lg text-sm text-white focus:outline-none appearance-none"
                  style={{ backgroundColor: "rgba(40, 3, 3, 0.7)" }}
                >
                  <option value="true">Will Attend</option>
                  <option value="false">Unable to Attend</option>
                </select>
              </div>

              {/* Message */}
              <div className="flex flex-col gap-1">
                <label className="text-white/90 text-sm">Your Message / Prayer:</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={5}
                  required
                  className="w-full px-4 py-3 rounded-lg text-sm text-white placeholder-white/40 focus:outline-none resize-none"
                  style={{ backgroundColor: "rgba(40, 3, 3, 0.7)" }}
                />
              </div>

              {error && (
                <p className="text-red-300 text-sm text-center">{error}</p>
              )}

              <button
                type="submit"
                disabled={loading || !message.trim() || !name.trim()}
                className="w-full py-3 rounded-lg text-white text-sm tracking-widest transition-all disabled:opacity-50"
                style={{ backgroundColor: "#760B05" }}
              >
                {loading ? "Sending..." : "Send"}
              </button>
            </form>
          )}
        </div>

        {/* Wishes list */}
        <div ref={wishesListRef} className="flex flex-col rounded-xl overflow-y-auto" style={{ maxHeight: 340 }}>
          {wishes.length === 0 ? (
            <p className="text-center text-white/50 text-sm py-6">
              No wishes yet. Be the first!
            </p>
          ) : (
            wishes.map((wish, i) => (
              <div key={wish.id}>
                <div
                  className="p-4 flex flex-col gap-3"
                  style={{ backgroundColor: "#4F0703" }}
                >
                  <div className="flex flex-col gap-2">
                    <span className="text-[#FFDCDC] font-bold text-sm">
                      {wish.guest_name}
                    </span>
                    <p className="text-[#FFDCDC] text-sm leading-relaxed">
                      {wish.message}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 mt-1">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white/50">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                    <span className="text-[#FFDCDC] font-light text-xs">
                      {formatDate(wish.created_at)}
                    </span>
                  </div>
                </div>
                {i < wishes.length - 1 && (
                  <div className="h-px mx-2" style={{ backgroundColor: "#400602" }} />
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
