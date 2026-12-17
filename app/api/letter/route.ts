import { NextResponse } from "next/server";

const UNLOCK = new Date(
  process.env.UNLOCK_AT ?? "2027-01-01T00:00:00+04:00",
).getTime();

export async function GET() {
  const now = Date.now();
  const headers = { "Cache-Control": "no-store" };

  if (now < UNLOCK) {
    return NextResponse.json({ status: "Locked", now, unlockAt: UNLOCK }, { headers });
  }

  return NextResponse.json(
    { status: "opened", now, unlockAt: UNLOCK, letter: process.env.NEXT_PUBLIC_LETTER_TEXT ?? " " },
    { headers },
  );
}
