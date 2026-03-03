"use client";

import { useState } from "react";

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

export default function WishForm({
  guestId,
  guestName,
  existingWish,
  initialWishes,
}: Props) {
  const [wishes, setWishes] = useState<Wish[]>(initialWishes);
  const [attending, setAttending] = useState<boolean>(true);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(!!existingWish);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const myWish = existingWish ?? wishes.find((w) => w.guest_name === guestName);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!message.trim()) return;

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/wishes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ guest_id: guestId, guest_name: guestName, message, attending }),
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

  return (
    <div className="w-full max-w-xl mx-auto">
      {/* RSVP & Ucapan Form */}
      <section className="mb-16">
        <div className="flex items-center gap-4 mb-8">
          <div className="h-px flex-1 bg-[#D4C5B2]" />
          <span className="font-cormorant text-[#A07850] text-lg tracking-widest uppercase text-sm">
            Konfirmasi & Ucapan
          </span>
          <div className="h-px flex-1 bg-[#D4C5B2]" />
        </div>

        {submitted ? (
          <div className="text-center py-6">
            <p className="text-[#8B9E8C] font-medium mb-1">
              {myWish?.attending ? "Sampai jumpa di hari istimewa kami ✦" : "Terima kasih atas doanya ✦"}
            </p>
            <p className="text-[#5C4A3A] italic text-sm mt-3 max-w-xs mx-auto">
              &ldquo;{myWish?.message}&rdquo;
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Attending toggle */}
            <div className="flex gap-3 justify-center">
              <button
                type="button"
                onClick={() => setAttending(true)}
                className={`px-6 py-2.5 text-sm border transition-all ${
                  attending
                    ? "bg-[#5C4A3A] text-[#FAF8F5] border-[#5C4A3A]"
                    : "bg-transparent text-[#5C4A3A] border-[#D4C5B2] hover:border-[#5C4A3A]"
                }`}
              >
                Hadir
              </button>
              <button
                type="button"
                onClick={() => setAttending(false)}
                className={`px-6 py-2.5 text-sm border transition-all ${
                  !attending
                    ? "bg-[#5C4A3A] text-[#FAF8F5] border-[#5C4A3A]"
                    : "bg-transparent text-[#5C4A3A] border-[#D4C5B2] hover:border-[#5C4A3A]"
                }`}
              >
                Tidak Hadir
              </button>
            </div>

            {/* Message */}
            <div>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tulis ucapan dan doa Anda..."
                rows={4}
                required
                className="w-full px-4 py-3 text-sm bg-white border border-[#D4C5B2] text-[#5C4A3A] placeholder-[#C4B5A5] focus:outline-none focus:border-[#A07850] resize-none transition-colors"
              />
            </div>

            {error && (
              <p className="text-red-500 text-sm text-center">{error}</p>
            )}

            <div className="text-center">
              <button
                type="submit"
                disabled={loading || !message.trim()}
                className="px-10 py-3 bg-[#8B9E8C] text-white text-sm tracking-widest uppercase hover:bg-[#7A8D7B] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Mengirim..." : "Kirim Ucapan"}
              </button>
            </div>
          </form>
        )}
      </section>

      {/* Wishes Wall */}
      <section>
        <div className="flex items-center gap-4 mb-8">
          <div className="h-px flex-1 bg-[#D4C5B2]" />
          <span className="text-[#A07850] text-sm tracking-widest uppercase">
            Ucapan & Doa
          </span>
          <div className="h-px flex-1 bg-[#D4C5B2]" />
        </div>

        {wishes.length === 0 ? (
          <p className="text-center text-[#B5A898] text-sm py-8">
            Belum ada ucapan. Jadilah yang pertama!
          </p>
        ) : (
          <div className="space-y-4">
            {wishes.map((wish) => (
              <div
                key={wish.id}
                className="bg-white border border-[#EDE8E3] p-5"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-[#5C4A3A] text-sm">
                    {wish.guest_name}
                  </span>
                  <span
                    className={`text-xs px-2 py-0.5 ${
                      wish.attending
                        ? "bg-[#E8F0E9] text-[#8B9E8C]"
                        : "bg-[#F5F0EB] text-[#B5A898]"
                    }`}
                  >
                    {wish.attending ? "Hadir" : "Tidak Hadir"}
                  </span>
                </div>
                <p className="text-[#7A6A5A] text-sm leading-relaxed">
                  {wish.message}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
