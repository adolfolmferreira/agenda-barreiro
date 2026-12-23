import { NextResponse } from 'next/server';
import { readFileSync } from 'fs';
import { join } from 'path';

export async function GET() {
  try {
    const data = readFileSync(join(process.cwd(), 'data/editions.json'), 'utf-8');
    const currentYear = new Date().getFullYear();
    const yearOf = (e: any) => Number(e.title.match(/20\d{2}/)?.[0] || 0);
    const editions = JSON.parse(data).filter((e: any) => e.img && e.pdf);
    // Mostra as do ano actual em diante. Enquanto não houver nenhuma (início de
    // Janeiro), mantém as do último ano com edições.
    const latestYear = Math.max(0, ...editions.map(yearOf));
    const fromYear = Math.min(currentYear, latestYear);
    return NextResponse.json(editions.filter((e: any) => yearOf(e) >= fromYear));
  } catch {
    return NextResponse.json([]);
  }
}
