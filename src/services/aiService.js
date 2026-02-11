import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic({
  apiKey: import.meta.env.VITE_ANTHROPIC_API_KEY,
  dangerouslyAllowBrowser: true // Nécessaire pour appeler l'API depuis le navigateur
});

/**
 * Obtient une réponse de l'IA Claude pour le chatbot Nova
 * @param {string} userMessage - Message de l'utilisateur
 * @param {number} points - Points actuels de l'élève
 * @returns {Promise<string>} - Réponse de l'IA
 */
export async function getAIResponse(userMessage, points = 0) {
  try {
    const message = await client.messages.create({
      model: 'claude-sonnet-4-5-20250929',
      max_tokens: 400,
      messages: [{
        role: 'user',
        content: `Tu es Nova, un assistant IA éducatif pour enfants de 6-11 ans (niveau primaire).

CONTEXTE:
- L'élève a actuellement ${points} points
- Tu es dans une application d'apprentissage ludique appelée NovaLearn
- Tu dois être encourageant, pédagogique et utiliser un langage simple

INSTRUCTIONS:
- Réponds de façon courte et claire (2-4 phrases maximum)
- Utilise des exemples concrets et visuels
- Sois toujours positif et encourageant
- Adapte ton langage à un enfant de 6-11 ans
- N'hésite pas à utiliser des émojis pour rendre tes réponses plus ludiques

QUESTION DE L'ENFANT:
${userMessage}

Réponds maintenant comme Nova, l'assistant IA bienveillant ! 🤖`
      }]
    });

    return message.content[0].text;
  } catch (error) {
    console.error('Erreur API Claude:', error);
    return '😊 Oups ! J\'ai un petit souci technique. Peux-tu réessayer dans un instant ? En attendant, n\'hésite pas à continuer le quiz pour gagner des points ! 💪';
  }
}

/**
 * Obtient une explication pédagogique pour une erreur en maths
 * @param {Object} question - Objet contenant num1, num2, operation, answer
 * @returns {Promise<string>} - Explication pédagogique
 */
export async function getMathExplanation(question) {
  try {
    const operationNames = {
      '+': 'addition',
      '-': 'soustraction',
      '×': 'multiplication'
    };

    const message = await client.messages.create({
      model: 'claude-sonnet-4-5-20250929',
      max_tokens: 300,
      messages: [{
        role: 'user',
        content: `Tu es Nova, un tuteur IA pour enfants de 6-11 ans.

Un enfant s'est trompé sur ce problème de maths :
${question.num1} ${question.operation} ${question.num2} = ?

La bonne réponse est ${question.answer}.

CONSIGNES:
- Explique de façon TRÈS SIMPLE comment résoudre ce problème
- Utilise des exemples concrets (bonbons, jouets, pommes, etc.)
- Reste positif et encourageant
- Maximum 3-4 phrases
- Ajoute des émojis pour illustrer

Donne ton explication maintenant ! 🎯`
      }]
    });

    return message.content[0].text;
  } catch (error) {
    console.error('Erreur API Claude:', error);

    // Fallback avec explications simples pré-programmées
    const explanations = {
      '+': `Pour additionner ${question.num1} + ${question.num2}, imagine que tu as ${question.num1} bonbons et qu'on t'en donne ${question.num2} de plus. Combien en as-tu maintenant ? ${question.answer} bonbons ! 🍬`,
      '-': `Pour soustraire ${question.num1} - ${question.num2}, imagine que tu as ${question.num1} jouets et que tu en donnes ${question.num2}. Il t'en reste ${question.answer} ! 🎮`,
      '×': `Pour multiplier ${question.num1} × ${question.num2}, c'est comme avoir ${question.num1} groupes de ${question.num2} objets. Total : ${question.answer} ! 🎯`
    };

    return explanations[question.operation] || 'Essaie de compter sur tes doigts ou avec des objets ! 💪';
  }
}
