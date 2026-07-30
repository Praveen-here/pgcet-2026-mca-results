import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";

const ALLOWED_RATINGS = ["accurate", "inaccurate", "not_sure"] as const;
type Rating = (typeof ALLOWED_RATINGS)[number];

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { registerNumber, rating, comment, website } = body as Record<string, unknown>;

  // Honeypot: a real browser never fills this hidden field, only bots that
  // blindly fill every input do.
  if (typeof website === "string" && website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  if (typeof registerNumber !== "string" || !/^\d{9}$/.test(registerNumber)) {
    return NextResponse.json(
      { error: "Missing or invalid register number." },
      { status: 400 },
    );
  }

  if (typeof rating !== "string" || !ALLOWED_RATINGS.includes(rating as Rating)) {
    return NextResponse.json({ error: "Invalid rating." }, { status: 400 });
  }

  if (comment !== undefined && (typeof comment !== "string" || comment.length > 500)) {
    return NextResponse.json({ error: "Comment is too long." }, { status: 400 });
  }

  const db = await getDb();
  await db.collection("feedback").insertOne({
    registerNumber,
    rating: rating as Rating,
    comment: (comment as string | undefined)?.trim() || null,
    createdAt: new Date(),
  });

  return NextResponse.json({ ok: true });
}
