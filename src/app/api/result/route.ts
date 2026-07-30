import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";

export async function GET(request: NextRequest) {
  const registerNumber = request.nextUrl.searchParams.get("registerNumber")?.trim();

  if (!registerNumber || !/^\d{9}$/.test(registerNumber)) {
    return NextResponse.json(
      { error: "Enter a valid 9-digit register number." },
      { status: 400 },
    );
  }

  const db = await getDb();
  const result = await db
    .collection("results")
    .findOne({ registerNumber }, { projection: { _id: 0 } });

  if (!result) {
    return NextResponse.json(
      { error: "No result found for this register number." },
      { status: 404 },
    );
  }

  return NextResponse.json(result);
}
