import { readFile } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";
import type { PhotoItem } from "@/data/portfolio";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const filePath = path.join(process.cwd(), "src", "data", "photos.json");
    const raw = await readFile(filePath, "utf-8");
    const photos = JSON.parse(raw) as PhotoItem[];

    return NextResponse.json({ photos }, { status: 200 });
  } catch (error) {
    console.error("Erro ao carregar fotos no backend:", error);
    return NextResponse.json(
      { photos: [], error: "Não foi possível carregar as fotos." },
      { status: 500 }
    );
  }
}
