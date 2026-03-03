"use client";

import { useState } from "react";

type Guest = {
  id: string;
  name: string;
  slug: string;
  phone: string | null;
  created_at: string;
};

export default function GuestManager({ initialGuests }: { initialGuests: Guest[] }) {
  const [guests, setGuests] = useState<Guest[]>(initialGuests);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const baseUrl =
    typeof window !== "undefined" ? window.location.origin : "";

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;

    setLoading(true);
    setError("");

    const res = await fetch("/api/guests", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, phone }),
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.error || "Gagal menambah tamu");
    } else {
      setGuests([data, ...guests]);
      setName("");
      setPhone("");
    }

    setLoading(false);
  }

  async function handleDelete(id: string) {
    if (!confirm("Hapus tamu ini? Semua ucapannya juga akan terhapus.")) return;

    const res = await fetch(`/api/guests/${id}`, { method: "DELETE" });
    if (res.ok) {
      setGuests(guests.filter((g) => g.id !== id));
    }
  }

  async function copyLink(guest: Guest) {
    const link = `${baseUrl}/invited/${guest.slug}`;
    await navigator.clipboard.writeText(link);
    setCopiedId(guest.id);
    setTimeout(() => setCopiedId(null), 2000);
  }

  return (
    <div>
      {/* Form tambah tamu */}
      <div className="bg-white border border-[#EDE8E3] p-6 mb-8">
        <h2 className="font-cormorant text-[#5C4A3A] text-xl mb-5">
          Tambah Tamu
        </h2>
        <form onSubmit={handleAdd} className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nama tamu *"
            required
            className="flex-1 px-4 py-2.5 border border-[#D4C5B2] text-[#5C4A3A] placeholder-[#C4B5A5] focus:outline-none focus:border-[#A07850] text-sm transition-colors"
          />
          <input
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="No. HP (opsional)"
            className="flex-1 px-4 py-2.5 border border-[#D4C5B2] text-[#5C4A3A] placeholder-[#C4B5A5] focus:outline-none focus:border-[#A07850] text-sm transition-colors"
          />
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2.5 bg-[#8B9E8C] text-white text-sm tracking-wide hover:bg-[#7A8D7B] transition-colors disabled:opacity-50 shrink-0"
          >
            {loading ? "Menambah..." : "Tambah"}
          </button>
        </form>
        {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
      </div>

      {/* Daftar tamu */}
      {guests.length === 0 ? (
        <p className="text-center text-[#B5A898] text-sm py-12">
          Belum ada tamu. Tambah tamu pertama Anda.
        </p>
      ) : (
        <div className="space-y-3">
          <p className="text-[#B5A898] text-xs mb-4">
            Total: {guests.length} tamu
          </p>
          {guests.map((guest) => (
            <div
              key={guest.id}
              className="bg-white border border-[#EDE8E3] p-4 flex items-center justify-between gap-4"
            >
              <div className="min-w-0">
                <p className="text-[#5C4A3A] font-medium text-sm">
                  {guest.name}
                </p>
                <p className="text-[#B5A898] text-xs mt-0.5">
                  /invite/{guest.slug}
                  {guest.phone && ` · ${guest.phone}`}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => copyLink(guest)}
                  className="px-3 py-1.5 text-xs border border-[#D4C5B2] text-[#7A6A5A] hover:border-[#A07850] hover:text-[#A07850] transition-colors"
                >
                  {copiedId === guest.id ? "Tersalin!" : "Salin Link"}
                </button>
                <button
                  onClick={() => handleDelete(guest.id)}
                  className="px-3 py-1.5 text-xs border border-[#EDE8E3] text-[#B5A898] hover:border-red-300 hover:text-red-400 transition-colors"
                >
                  Hapus
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
