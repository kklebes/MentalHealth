
import { GoogleGenAI } from "@google/genai";
import { MoodEntry, HabitEntry } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export const getWellnessSuggestion = async (
  moods: MoodEntry[],
  habits: HabitEntry[]
): Promise<string> => {
  try {
    const latestMood = moods.length > 0 ? moods[moods.length - 1].mood : 'não registrado';
    const latestHabits = habits.length > 0 ? habits[habits.length-1] : {sleep: 0, exercise: 0};

    const prompt = `
      Baseado nos seguintes dados recentes de um usuário de um app de saúde mental:
      - Humor mais recente: ${latestMood}
      - Horas de sono: ${latestHabits.sleep}
      - Minutos de exercício: ${latestHabits.exercise}

      Forneça uma sugestão de bem-estar concisa, solidária e acionável para hoje. A resposta deve ser em português do Brasil e enquadrada como uma sugestão gentil. Não deve ser conselho médico.
      O tom deve ser encorajador e positivo. Formate em markdown simples.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    return response.text;
  } catch (error) {
    console.error("Error fetching wellness suggestion:", error);
    return "Desculpe, não consegui gerar uma sugestão no momento. Tente novamente mais tarde.";
  }
};

export const getEmpatheticResponse = async (vent: string): Promise<string> => {
  try {
    const prompt = `
      Um usuário está desabafando seus sentimentos. Aqui está o que ele escreveu: "${vent}".

      Por favor, forneça uma resposta empática, sem julgamentos e de apoio em português do Brasil.
      Valide seus sentimentos e ofereça encorajamento gentil.
      NÃO dê conselhos médicos ou de diagnóstico.
      Mantenha a resposta concisa e reconfortante.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text;
  } catch (error) {
    console.error("Error fetching empathetic response:", error);
    return "Sinto muito, não consegui processar sua mensagem agora. Por favor, saiba que seus sentimentos são válidos.";
  }
};
