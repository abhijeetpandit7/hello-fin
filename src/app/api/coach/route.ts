import { NextResponse } from 'next/server';
import { model } from '@/lib/gemini';

export async function POST(req: Request) {
  try {
    const { totalDebt, monthlyIncome } = await req.json();

    const prompt = `
      The user has $${totalDebt} in debt and $${monthlyIncome} monthly income.
      They want to find an extra $50 a month to accelerate their debt payoff.
      Suggest 3 conversational, personalized, and painless lifestyle questions to help them identify where they could cut $50 without feeling the pinch.
      Formatting: Return a short intro and the 3 questions as a bulleted list.
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    
    return NextResponse.json({ advice: response.text() });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to get coaching' }, { status: 500 });
  }
}
