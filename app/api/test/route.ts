import { NextResponse } from "next/server";
import { snap } from "@/lib/midtrans";

export async function GET() {
  return NextResponse.json({ ok: true });
}
