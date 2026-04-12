import { NextResponse } from 'next/server';
import { model } from '@/lib/gemini';

export async function POST(req: Request) {
  try {
    const { debt, rate } = await req.json();

    const prompt = `
      The user owes $${debt} at a ${rate}% interest rate. 
      Generate a professional, persuasive, and word-for-word negotiation script they can read over the phone to their bank's customer service to request a lower interest rate.
      Focus on their loyalty and the existence of better offers elsewhere.
      Keep it concise and tactical.
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    
    return NextResponse.json({ script: response.text() });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to generate script' }, { status: 500 });
  }
}
