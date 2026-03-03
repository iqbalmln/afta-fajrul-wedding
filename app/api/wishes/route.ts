import { NextRequest, NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";
import { containsProfanity } from "@/lib/profanity";

export async function GET() {
  const supabase = await createServiceClient();

  const { data, error } = await supabase
    .from("wishes")
    .select("id, guest_name, message, attending, created_at")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}

export async function POST(request: NextRequest) {
  const { guest_id, guest_name, message, attending } = await request.json();

  if (!guest_id || !guest_name || !message || attending === undefined) {
    return NextResponse.json({ error: "Data tidak lengkap" }, { status: 400 });
  }

  if (containsProfanity(message)) {
    return NextResponse.json(
      { error: "Ucapan mengandung kata yang tidak pantas. Mohon gunakan kata yang sopan." },
      { status: 422 }
    );
  }

  const supabase = await createServiceClient();

  // Cek apakah tamu sudah submit sebelumnya
  const { data: existing } = await supabase
    .from("wishes")
    .select("id")
    .eq("guest_id", guest_id)
    .single();

  if (existing) {
    return NextResponse.json(
      { error: "Anda sudah mengirim ucapan sebelumnya" },
      { status: 409 }
    );
  }

  const { data, error } = await supabase
    .from("wishes")
    .insert({ guest_id, guest_name, message, attending })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data, { status: 201 });
}
