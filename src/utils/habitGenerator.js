import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'demo-key',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export async function generateHabitSuggestion(energyLevel) {
  const energyContext = getEnergyContext(energyLevel);
  
  const prompt = `Generate a micro-habit suggestion for someone with ${energyContext.level} energy level (${energyLevel}/100).

Context: ${energyContext.description}

Requirements:
- Must be completable in 1-3 minutes
- Should match the energy level appropriately
- Be specific and actionable
- Focus on immediate benefit
- No equipment needed

Return a JSON object with:
{
  "name": "Brief, engaging name",
  "description": "Clear, actionable description (1-2 sentences)",
  "duration": number (1-3 minutes)
}`;

  try {
    const response = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: 'You are an expert in micro-habits and behavioral psychology. Generate practical, evidence-based micro-habits that can be immediately implemented.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      max_tokens: 200,
      temperature: 0.7,
    });

    const content = response.choices[0].message.content;
    return JSON.parse(content);
  } catch (error) {
    console.error('OpenAI API error:', error);
    throw error;
  }
}

function getEnergyContext(level) {
  if (level < 35) {
    return {
      level: 'low',
      description: 'Feeling tired, drained, or low motivation. Needs gentle, restorative activities.'
    };
  } else if (level < 70) {
    return {
      level: 'medium',
      description: 'Moderate energy, steady state. Can handle light activities and mindful practices.'
    };
  } else {
    return {
      level: 'high',
      description: 'High energy, motivated, and alert. Ready for more active or engaging activities.'
    };
  }
}