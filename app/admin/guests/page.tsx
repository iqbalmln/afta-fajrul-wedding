import { createServiceClient } from "@/lib/supabase/server";
import Link from "next/link";
import GuestManager from "./GuestManager";

export default async function AdminGuestsPage() {
  const supabase = await createServiceClient();

  const { data: guests } = await supabase
    .from("guests")
    .select("*")
    .order("created_at", { ascending: false });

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
              Daftar Tamu
            </h1>
          </div>
          <Link
            href="/admin"
            className="text-sm text-[#8B9E8C] hover:text-[#5C4A3A] transition-colors"
          >
            ← Dashboard
          </Link>
        </div>

        <GuestManager initialGuests={guests ?? []} />
      </div>
    </main>
  );
}
