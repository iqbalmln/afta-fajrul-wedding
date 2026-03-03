import { createServiceClient } from "@/lib/supabase/server";
import Link from "next/link";
import LogoutButton from "./LogoutButton";

export default async function AdminDashboard() {
  const supabase = await createServiceClient();

  const [{ count: totalGuests }, { count: totalWishes }, { data: wishes }] =
    await Promise.all([
      supabase.from("guests").select("*", { count: "exact", head: true }),
      supabase.from("wishes").select("*", { count: "exact", head: true }),
      supabase
        .from("wishes")
        .select("guest_name, message, attending, created_at")
        .order("created_at", { ascending: false })
        .limit(5),
    ]);

  const attending = wishes?.filter((w) => w.attending).length ?? 0;
  const notAttending = (totalWishes ?? 0) - attending;

  return (
    <main className="min-h-screen bg-[#FAF8F5]">
      <div className="max-w-3xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <p className="text-[#A07850] text-xs tracking-widest uppercase mb-1">
              Admin
            </p>
            <h1 className="font-cormorant text-[#5C4A3A] text-3xl">
              Dashboard
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/admin/guests"
              className="text-sm text-[#8B9E8C] hover:text-[#5C4A3A] transition-colors"
            >
              Kelola Tamu
            </Link>
            <LogoutButton />
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {[
            { label: "Total Tamu", value: totalGuests ?? 0 },
            { label: "Total Ucapan", value: totalWishes ?? 0 },
            { label: "Hadir", value: attending },
            { label: "Tidak Hadir", value: notAttending },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-white border border-[#EDE8E3] p-5 text-center"
            >
              <p className="font-cormorant text-[#5C4A3A] text-3xl font-semibold">
                {stat.value}
              </p>
              <p className="text-[#B5A898] text-xs mt-1 tracking-wide">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Recent wishes */}
        <div>
          <div className="flex items-center gap-4 mb-6">
            <div className="h-px flex-1 bg-[#D4C5B2]" />
            <span className="text-[#A07850] text-xs tracking-widest uppercase">
              Ucapan Terbaru
            </span>
            <div className="h-px flex-1 bg-[#D4C5B2]" />
          </div>

          {!wishes || wishes.length === 0 ? (
            <p className="text-center text-[#B5A898] text-sm py-8">
              Belum ada ucapan masuk.
            </p>
          ) : (
            <div className="space-y-3">
              {wishes.map((wish, i) => (
                <div
                  key={i}
                  className="bg-white border border-[#EDE8E3] p-4 flex items-start gap-4"
                >
                  <span
                    className={`text-xs px-2 py-1 shrink-0 mt-0.5 ${
                      wish.attending
                        ? "bg-[#E8F0E9] text-[#8B9E8C]"
                        : "bg-[#F5F0EB] text-[#B5A898]"
                    }`}
                  >
                    {wish.attending ? "Hadir" : "Tidak"}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[#5C4A3A] text-sm font-medium mb-1">
                      {wish.guest_name}
                    </p>
                    <p className="text-[#7A6A5A] text-sm leading-relaxed truncate">
                      {wish.message}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
