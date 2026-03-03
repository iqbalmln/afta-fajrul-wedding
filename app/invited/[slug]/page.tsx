import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import CoverSection from "./CoverSection";
import QuoteSection from "./QuoteSection";
import CoupleSection from "./CoupleSection";
import WishForm from "./WishForm";

// =============================================
// Update these values for the actual wedding
const WEDDING = {
  groomName: "Fajri",
  brideName: "Afta",
  groomFullName: "Fajriansyah Nadir (Fajri)",
  groomTitle: "Putra kedua dari",
  groomParents: "H.Darwis, S.H., M.M & Hj. Nurhaedah, S.Pd",
  brideFullName: "Andi Nurul Afta (Afta)",
  brideTitle: "Putri Kedua dari",
  brideParents: "Alm. Andi Moch Atafip, S.H & Andi Siti Arafah",
  date: "Jumat, 03 April 2026",
  time: "08.00 WIB",
  venue: "Gedung Kandang / Lokasi",
  address: "Alamat lengkap lorem ipsum dolor sit Amet",
};
// =============================================

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function InvitePage({ params }: Props) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: guest } = await supabase
    .from("guests")
    .select("*")
    .eq("slug", slug)
    .single();

  if (!guest) notFound();

  const { data: existingWish } = await supabase
    .from("wishes")
    .select("*")
    .eq("guest_id", guest.id)
    .single();

  const { data: allWishes } = await supabase
    .from("wishes")
    .select("id, guest_name, message, attending, created_at")
    .order("created_at", { ascending: false });

  return (
    <CoverSection
      guestName={guest.name}
      groomName={WEDDING.groomName}
      brideName={WEDDING.brideName}
    >
      <QuoteSection />
      <CoupleSection
        brideFullName={WEDDING.brideFullName}
        brideTitle={WEDDING.brideTitle}
        brideParents={WEDDING.brideParents}
        groomFullName={WEDDING.groomFullName}
        groomTitle={WEDDING.groomTitle}
        groomParents={WEDDING.groomParents}
      />
      <main className="bg-[#FAF8F5]">
        <div className="px-6 py-16 space-y-16">
          {/* Header personal */}
          <div className="text-center space-y-3">
            <p className="text-[#A07850] text-xs tracking-[0.3em] uppercase">
              Undangan Pernikahan
            </p>
            <p className="font-cormorant text-[#7A6A5A] text-lg italic">
              Dear,
            </p>
            <h2 className="font-cormorant text-[#5C4A3A] text-3xl font-semibold">
              {guest.name}
            </h2>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-4">
            <div className="h-px flex-1 bg-[#D4C5B2]" />
            <span className="text-[#D4C5B2]">✦</span>
            <div className="h-px flex-1 bg-[#D4C5B2]" />
          </div>

          {/* Couple info */}
          <div className="text-center space-y-3">
            <p className="text-[#7A6A5A] text-sm leading-relaxed">
              Dengan penuh rasa syukur dan kebahagiaan,
              <br />
              kami mengundang Anda untuk hadir dalam
              <br />
              pernikahan kami
            </p>
            <div className="py-6">
              <p className="font-cormorant text-[#5C4A3A] text-2xl">
                {WEDDING.groomName}
              </p>
              <p className="text-[#A07850] text-sm my-3 tracking-widest">
                &amp;
              </p>
              <p className="font-cormorant text-[#5C4A3A] text-2xl">
                {WEDDING.brideName}
              </p>
            </div>
          </div>

          {/* Event details */}
          <div className="bg-white border border-[#EDE8E3] p-8 text-center space-y-4">
            <p className="text-[#A07850] text-xs tracking-widest uppercase">
              Tanggal &amp; Waktu
            </p>
            <p className="font-cormorant text-[#5C4A3A] text-xl">
              {WEDDING.date}
            </p>
            <p className="text-[#7A6A5A] text-sm">{WEDDING.time}</p>
            <div className="h-px bg-[#EDE8E3]" />
            <p className="text-[#A07850] text-xs tracking-widest uppercase">
              Lokasi
            </p>
            <p className="font-cormorant text-[#5C4A3A] text-xl">
              {WEDDING.venue}
            </p>
            <p className="text-[#7A6A5A] text-sm">{WEDDING.address}</p>
          </div>

          {/* RSVP + Wishes Wall */}
          <WishForm
            guestId={guest.id}
            guestName={guest.name}
            existingWish={existingWish ?? null}
            initialWishes={allWishes ?? []}
          />

          {/* Footer */}
          <div className="text-center pt-8 border-t border-[#EDE8E3]">
            <p className="text-[#B5A898] text-xs tracking-wide">
              Merupakan kehormatan dan kebahagiaan bagi kami
              <br />
              apabila Anda berkenan hadir
            </p>
            <p className="text-[#D4C5B2] mt-4 text-lg">✦</p>
          </div>
        </div>
      </main>
    </CoverSection>
  );
}
