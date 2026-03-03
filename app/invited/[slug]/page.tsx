import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import CoverSection from "./CoverSection";
import QuoteSection from "./QuoteSection";
import CoupleSection from "./CoupleSection";
import AddressSection from "./AddressSection";
import GallerySection from "./GallerySection";
import GiftSection from "./GiftSection";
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
      <AddressSection mapsUrl="https://maps.app.goo.gl/Sj8jKv4HNc98j1yd6" targetDate="2026-04-03T09:00:00" />
      <WishForm
        guestId={guest.id}
        guestName={guest.name}
        existingWish={existingWish ?? null}
        initialWishes={allWishes ?? []}
      />
      <GallerySection />
      <GiftSection />
    </CoverSection>
  );
}
