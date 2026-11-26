import { NextRequest, NextResponse } from "next/server";
import { getSupabase } from "@/lib/supabase";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const school = typeof body.school === "string" ? body.school.trim() : "";

  if (name.length < 2) return NextResponse.json({ error: "Please enter your full name." }, { status: 400 });
  if (!EMAIL.test(email)) return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  if (phone.length < 7) return NextResponse.json({ error: "Please enter a valid phone number." }, { status: 400 });
  if (school.length < 2) return NextResponse.json({ error: "Please enter your school." }, { status: 400 });

  const supabase = getSupabase();
  if (!supabase) {
    console.error("Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY.");
    return NextResponse.json({ error: "Brochure access is being configured. Please email hello@create-ed.in." }, { status: 503 });
  }

  const { error } = await supabase.from(process.env.SUPABASE_LEADS_TABLE || "brochure_leads").insert({ name, email, phone, school });
  if (error) {
    console.error("Failed to store brochure lead:", error.message);
    return NextResponse.json({ error: "We couldn’t save your details. Please try again." }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
