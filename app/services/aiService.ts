import Anthropic from "@anthropic-ai/sdk";
import type { MathQuestion } from "~/types";

function getClient() {
  return new Anthropic({
    apiKey: import.meta.env.VITE_ANTHROPIC_API_KEY,
  });
}

export async function getAIResponse(
  userMessage: string,
  points: number = 0
): Promise<string> {
  try {
    const client = getClient();
    const message = await client.messages.create({
      model: "claude-sonnet-4-5-20250929",
      max_tokens: 400,
      messages: [
        {
          role: "user",
          content: `Tu es Nova, un assistant IA éducatif pour enfants de 6-11 ans (niveau primaire).

CONTEXTE:
- L'élève a actuellement ${points} points
- Tu es dans une application d'apprentissage ludique appelée NovaLearn
- Tu dois \u00eatre encourageant, pédagogique et utiliser un langage simple

INSTRUCTIONS:
- Réponds de façon courte et claire (2-4 phrases maximum)
- Utilise des exemples concrets et visuels
- Sois toujours positif et encourageant
- Adapte ton langage \u00e0 un enfant de 6-11 ans
- N'hésite pas \u00e0 utiliser des emojis pour rendre tes réponses plus ludiques

QUESTION DE L'ENFANT:
${userMessage}

Réponds maintenant comme Nova, l'assistant IA bienveillant ! \ud83e\udd16`,
        },
      ],
    });

    const block = message.content[0];
    if (block.type === "text") {
      return block.text;
    }
    return "Je n'ai pas pu générer de réponse.";
  } catch (error) {
    console.error("Erreur API Claude:", error);
    return "\ud83d\ude0a Oups ! J'ai un petit souci technique. Peux-tu réessayer dans un instant ? En attendant, n'hésite pas \u00e0 continuer le quiz pour gagner des points ! \ud83d\udcaa";
  }
}

export async function getMathExplanation(
  question: MathQuestion
): Promise<string> {
  try {
    const client = getClient();
    const message = await client.messages.create({
      model: "claude-sonnet-4-5-20250929",
      max_tokens: 300,
      messages: [
        {
          role: "user",
          content: `Tu es Nova, un tuteur IA pour enfants de 6-11 ans.

Un enfant s'est trompé sur ce problème de maths :
${question.num1} ${question.operation} ${question.num2} = ?

La bonne réponse est ${question.answer}.

CONSIGNES:
- Explique de façon TR\u00c8S SIMPLE comment résoudre ce problème
- Utilise des exemples concrets (bonbons, jouets, pommes, etc.)
- Reste positif et encourageant
- Maximum 3-4 phrases
- Ajoute des emojis pour illustrer

Donne ton explication maintenant ! \ud83c\udfaf`,
        },
      ],
    });

    const block = message.content[0];
    if (block.type === "text") {
      return block.text;
    }
    return "Continue de t'entra\u00eener, tu vas y arriver !";
  } catch (error) {
    console.error("Erreur API Claude:", error);

    const explanations: Record<string, string> = {
      "+": `Pour additionner ${question.num1} + ${question.num2}, imagine que tu as ${question.num1} bonbons et qu'on t'en donne ${question.num2} de plus. Combien en as-tu maintenant ? ${question.answer} bonbons ! \ud83c\udf6c`,
      "-": `Pour soustraire ${question.num1} - ${question.num2}, imagine que tu as ${question.num1} jouets et que tu en donnes ${question.num2}. Il t'en reste ${question.answer} ! \ud83c\udfae`,
      "\u00d7": `Pour multiplier ${question.num1} \u00d7 ${question.num2}, c'est comme avoir ${question.num1} groupes de ${question.num2} objets. Total : ${question.answer} ! \ud83c\udfaf`,
    };

    return (
      explanations[question.operation] ||
      "Essaie de compter sur tes doigts ou avec des objets ! \ud83d\udcaa"
    );
  }
}
