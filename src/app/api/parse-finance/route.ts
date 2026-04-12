import { NextResponse } from 'next/server';
import { model } from '@/lib/gemini';

export async function POST(req: Request) {
  try {
    const { text } = await req.json();

    const prompt = `
      Extract financial data from the following text into a valid JSON object.
      The object MUST follow this schema strictly:
      {
        "debt": number,
        "rate": number (as a decimal where 24% is 24),
        "payment": number
      }
      If a value is missing, use a reasonable default or null.
      Text: "${text}"
      JSON:
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const jsonText = response.text().replace(/```json|```/g, '').trim();
    
    return NextResponse.json(JSON.parse(jsonText));
  } catch (error) {
    console.error('Parsing error:', error);
    return NextResponse.json({ error: 'Failed to parse' }, { status: 500 });
  }
}
