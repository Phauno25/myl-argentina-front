import { NextResponse } from "next/server";
import { getEntityByName } from "@/services";

const DEFAULT_LIMIT = 8;
const MAX_LIMIT = 20;
const MIN_QUERY_LENGTH = 2;

function parseLimit(rawLimit: string | null): number {
  if (!rawLimit) {
    return DEFAULT_LIMIT;
  }

  const limit = Number(rawLimit);

  if (!Number.isFinite(limit) || limit < 1) {
    return DEFAULT_LIMIT;
  }

  return Math.min(limit, MAX_LIMIT);
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q")?.trim() ?? "";
  const limit = parseLimit(searchParams.get("limit"));

  if (query.length < MIN_QUERY_LENGTH) {
    return NextResponse.json({ data: [] });
  }

  try {
    const data = await getEntityByName(query, limit);
    return NextResponse.json({ data });
  } catch (error) {
    console.error("Error while searching entities", error);

    return NextResponse.json(
      { error: "No fue posible buscar entidades en este momento." },
      { status: 500 },
    );
  }
}
