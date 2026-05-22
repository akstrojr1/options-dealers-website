import { NextRequest, NextResponse } from 'next/server';
import { enrichLead } from '@/lib/leadAgent';
import type { LeadData } from '@/types/lead';

export async function POST(req: NextRequest) {
  try {
    const lead: LeadData = await req.json();

    if (!lead.nombre || !lead.telefono) {
      return NextResponse.json({ error: 'Nombre y teléfono son requeridos.' }, { status: 400 });
    }

    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json({ summary: '' });
    }

    const summary = await enrichLead(lead);
    return NextResponse.json({ summary });
  } catch {
    // Silently fall back — the form still works without AI enrichment
    return NextResponse.json({ summary: '' });
  }
}
