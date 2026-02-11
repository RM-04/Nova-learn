import Anthropic from "@anthropic-ai/sdk";
import type { Question } from "~/types";

function getClient() {
  return new Anthropic({
    apiKey: import.meta.env.VITE_ANTHROPIC_API_KEY,
  });
}

const SUB_TOPICS: Record<string, string[]> = {
  maths: [
    "addition de nombres \u00e0 2 chiffres", "soustraction", "multiplication",
    "les doubles et moitiés", "compter de 5 en 5", "les formes géométriques",
    "plus grand / plus petit", "problème avec des fruits",
    "mesurer en centimètres", "lire l'heure", "les fractions simples",
    "suites logiques de nombres", "la monnaie et les euros",
  ],
  francais: [
    "le pluriel des noms", "les contraires", "les synonymes",
    "conjuguer au présent", "masculin / féminin", "les homophones",
    "compléter une phrase", "trouver le verbe dans une phrase",
    "l'accord des adjectifs", "les types de phrases", "le vocabulaire des animaux",
    "les mots invariables", "l'ordre alphabétique",
  ],
  sciences: [
    "le corps humain", "les planètes du système solaire", "les animaux et leur habitat",
    "le cycle de l'eau", "les saisons", "les états de la matière",
    "les 5 sens", "les plantes et la photosynthèse", "les volcans",
    "les dinosaures", "la cha\u00eene alimentaire", "flotter ou couler",
    "les énergies renouvelables",
  ],
  geographie: [
    "les continents", "les océans", "les capitales d'Europe",
    "les fleuves de France", "les pays voisins de la France",
    "les monuments célèbres", "les drapeaux du monde",
    "le relief montagneux", "les régions françaises", "les climats du monde",
    "les grandes villes de France", "Nord/Sud/Est/Ouest",
  ],
  histoire: [
    "la préhistoire", "les Gaulois", "les châteaux forts et le Moyen \u00c2ge",
    "la Révolution française", "les grandes inventions",
    "les rois de France", "l'\u00c9gypte ancienne et les pharaons",
    "la Seconde Guerre mondiale (simplifiée)", "les Jeux Olympiques anciens",
    "les grandes explorations", "l'invention de l'écriture",
  ],
  culture: [
    "les instruments de musique", "les couleurs en mélange",
    "les contes et légendes", "les f\u00eates en France",
    "les sports et leurs règles", "la cuisine française",
    "les animaux étonnants", "les records du monde",
    "les expressions françaises", "les super-héros et la mythologie",
    "les films d'animation célèbres", "les inventions du quotidien",
  ],
};

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export async function generateQuestion(topic: string): Promise<Question> {
  const subTopics = SUB_TOPICS[topic] ?? SUB_TOPICS.culture;
  const subTopic = pickRandom(subTopics);
  const seed = Math.floor(Math.random() * 100000);
  const correctPosition = Math.floor(Math.random() * 4);

  try {
    const client = getClient();
    const message = await client.messages.create({
      model: "claude-sonnet-4-5-20250929",
      max_tokens: 500,
      temperature: 1,
      messages: [
        {
          role: "user",
          content: `Génère UNE question éducative \u00e0 choix multiples pour un enfant de 6-11 ans.

SUJET : ${topic}
SOUS-TH\u00c8ME : ${subTopic}
GRAINE AL\u00c9ATOIRE : ${seed}
POSITION DE LA BONNE R\u00c9PONSE : index ${correctPosition} (0-3)

R\u00c8GLES :
- Question en français, originale et surprenante
- Adaptée au niveau primaire
- 4 choix plausibles, la bonne réponse DOIT \u00eatre \u00e0 l'index ${correctPosition}
- Inclus un indice qui aide sans révéler la réponse
- Utilise la graine ${seed} pour varier : ne répète JAMAIS une question classique

Réponds UNIQUEMENT en JSON valide (pas de markdown) :
{"text": "...", "choices": ["...", "...", "...", "..."], "correctIndex": ${correctPosition}, "hint": "..."}`,
        },
      ],
    });

    const block = message.content[0];
    if (block.type === "text") {
      let text = block.text.trim();
      // Strip markdown code fences if present
      if (text.startsWith("```")) {
        text = text.replace(/^```(?:json)?\n?/, "").replace(/\n?```$/, "").trim();
      }
      const parsed = JSON.parse(text);
      return {
        text: parsed.text,
        choices: parsed.choices,
        correctIndex: parsed.correctIndex,
        topic,
        hint: parsed.hint,
      };
    }
    return getRandomFallback(topic);
  } catch (error) {
    console.error("Erreur génération question:", error);
    return getRandomFallback(topic);
  }
}

function getRandomFallback(topic: string): Question {
  const pools: Record<string, Question[]> = {
    maths: [
      { text: "Combien font 7 + 8 ?", choices: ["13", "14", "15", "16"], correctIndex: 2, topic: "maths", hint: "Commence par 7, puis ajoute 8." },
      { text: "Combien font 12 - 5 ?", choices: ["6", "7", "8", "9"], correctIndex: 1, topic: "maths", hint: "Retire 5 de 12 en comptant \u00e0 rebours." },
      { text: "Combien font 6 \u00d7 3 ?", choices: ["15", "18", "21", "12"], correctIndex: 1, topic: "maths", hint: "C'est 6 + 6 + 6." },
      { text: "Quel nombre vient apr\u00e8s 49 ?", choices: ["48", "50", "51", "59"], correctIndex: 1, topic: "maths", hint: "C'est un nombre rond." },
      { text: "Combien de côtés a un triangle ?", choices: ["2", "3", "4", "5"], correctIndex: 1, topic: "maths", hint: "Son nom contient un indice !" },
    ],
    francais: [
      { text: "Quel est le pluriel de \u00ab cheval \u00bb ?", choices: ["chevals", "chevaux", "chevales", "chevauxs"], correctIndex: 1, topic: "francais", hint: "Pluriel irrégulier en -aux." },
      { text: "Quel est le contraire de \u00ab grand \u00bb ?", choices: ["gros", "petit", "large", "mince"], correctIndex: 1, topic: "francais", hint: "C'est quand quelque chose n'est pas haut." },
      { text: "Quel mot est un verbe ?", choices: ["maison", "courir", "bleu", "chaise"], correctIndex: 1, topic: "francais", hint: "C'est une action qu'on peut faire." },
      { text: "Comment s'écrit le féminin de \u00ab boulanger \u00bb ?", choices: ["boulangeur", "boulangere", "bourang\u00e8re", "boulang\u00e8re"], correctIndex: 3, topic: "francais", hint: "On ajoute -\u00e8re \u00e0 la fin." },
      { text: "Quelle phrase est une question ?", choices: ["Le chat dort.", "Viens ici !", "Quel âge as-tu ?", "Il pleut."], correctIndex: 2, topic: "francais", hint: "Elle se termine par un point d'interrogation." },
    ],
    sciences: [
      { text: "Quelle plan\u00e8te est la plus proche du Soleil ?", choices: ["Vénus", "Mars", "Mercure", "Jupiter"], correctIndex: 2, topic: "sciences", hint: "Son nom rappelle un métal liquide." },
      { text: "Combien de pattes a une araignée ?", choices: ["6", "8", "10", "4"], correctIndex: 1, topic: "sciences", hint: "Plus qu'un insecte (6), mais pas 10." },
      { text: "Quel gaz respirons-nous ?", choices: ["L'azote", "Le CO2", "L'oxyg\u00e8ne", "L'hélium"], correctIndex: 2, topic: "sciences", hint: "Les arbres le produisent." },
      { text: "L'eau qui g\u00e8le devient...", choices: ["de la vapeur", "de la glace", "de la pluie", "de la neige fondue"], correctIndex: 1, topic: "sciences", hint: "\u00c0 0\u00b0C, l'eau change d'état." },
      { text: "Combien de sens avons-nous ?", choices: ["3", "4", "5", "6"], correctIndex: 2, topic: "sciences", hint: "Vue, ou\u00efe, toucher, go\u00fbt et..." },
    ],
    geographie: [
      { text: "Quelle est la capitale de la France ?", choices: ["Lyon", "Marseille", "Paris", "Toulouse"], correctIndex: 2, topic: "geographie", hint: "La ville de la Tour Eiffel." },
      { text: "Combien y a-t-il de continents ?", choices: ["5", "6", "7", "8"], correctIndex: 2, topic: "geographie", hint: "Europe, Asie, Afrique, Amériques (2), Océanie, Antarctique." },
      { text: "Quel océan borde la côte ouest de la France ?", choices: ["Méditerranée", "Atlantique", "Pacifique", "Indien"], correctIndex: 1, topic: "geographie", hint: "C'est le deuxi\u00e8me plus grand océan du monde." },
      { text: "Quel fleuve traverse Paris ?", choices: ["La Loire", "Le Rhône", "La Seine", "La Garonne"], correctIndex: 2, topic: "geographie", hint: "On y trouve des bateaux-mouches." },
      { text: "Quel pays est voisin de la France au sud ?", choices: ["Belgique", "Allemagne", "Espagne", "Angleterre"], correctIndex: 2, topic: "geographie", hint: "On y parle espagnol." },
    ],
    histoire: [
      { text: "En quelle année a eu lieu la Révolution française ?", choices: ["1689", "1789", "1889", "1589"], correctIndex: 1, topic: "histoire", hint: "Prise de la Bastille, 18\u00e8me si\u00e8cle." },
      { text: "Comment s'appelle l'écriture des \u00c9gyptiens ?", choices: ["L'alphabet", "Les runes", "Les hiéroglyphes", "Le morse"], correctIndex: 2, topic: "histoire", hint: "Des dessins gravés sur les pyramides." },
      { text: "Qui était le chef des Gaulois face \u00e0 César ?", choices: ["Clovis", "Napoléon", "Vercingétorix", "Charlemagne"], correctIndex: 2, topic: "histoire", hint: "Il a déposé les armes \u00e0 Alésia." },
      { text: "Au Moyen \u00c2ge, o\u00f9 vivaient les seigneurs ?", choices: ["Des igloos", "Des châteaux forts", "Des tentes", "Des grottes"], correctIndex: 1, topic: "histoire", hint: "Avec des tours, des remparts et un pont-levis." },
      { text: "Qui a inventé l'imprimerie ?", choices: ["Léonard de Vinci", "Gutenberg", "Pasteur", "Edison"], correctIndex: 1, topic: "histoire", hint: "C'est un Allemand du 15\u00e8me si\u00e8cle." },
    ],
    culture: [
      { text: "Combien de couleurs dans un arc-en-ciel ?", choices: ["5", "6", "7", "8"], correctIndex: 2, topic: "culture", hint: "Rouge, Orange, Jaune, Vert, Bleu, Indigo, Violet." },
      { text: "Quel instrument a des touches noires et blanches ?", choices: ["La guitare", "Le piano", "La fl\u00fbte", "Le tambour"], correctIndex: 1, topic: "culture", hint: "On le trouve souvent dans un salon." },
      { text: "Dans quel conte trouve-t-on un loup et une grand-m\u00e8re ?", choices: ["Cendrillon", "Le Petit Chaperon rouge", "Blanche-Neige", "Pinocchio"], correctIndex: 1, topic: "culture", hint: "La héro\u00efne porte un v\u00eatement de couleur." },
      { text: "Quel sport se joue avec une raquette et un volant ?", choices: ["Le tennis", "Le badminton", "Le ping-pong", "Le squash"], correctIndex: 1, topic: "culture", hint: "Le volant a des plumes." },
      { text: "Quel mélange de couleurs donne du vert ?", choices: ["Rouge + bleu", "Jaune + bleu", "Rouge + jaune", "Blanc + noir"], correctIndex: 1, topic: "culture", hint: "Une couleur primaire chaude + une froide." },
    ],
  };
  const pool = pools[topic] ?? pools.culture;
  return pickRandom(pool);
}

export async function getQuestionHint(
  questionText: string,
  topic: string,
  userMessage: string
): Promise<string> {
  try {
    const client = getClient();
    const message = await client.messages.create({
      model: "claude-sonnet-4-5-20250929",
      max_tokens: 300,
      messages: [
        {
          role: "user",
          content: `Tu es Nova, un assistant IA éducatif bienveillant pour enfants de 6-11 ans.

L'enfant est en train de répondre \u00e0 cette question de ${topic} :
"${questionText}"

L'enfant te demande : "${userMessage}"

R\u00c8GLES IMPORTANTES :
- Réponds TOUJOURS en français
- NE DONNE JAMAIS la réponse directement
- Donne un indice ou une explication qui aide l'enfant \u00e0 trouver par lui-m\u00eame
- Sois encourageant et positif
- Utilise un langage simple adapté aux enfants
- Maximum 3 phrases
- Utilise des emojis pour rendre la réponse ludique

Réponds maintenant :`,
        },
      ],
    });

    const block = message.content[0];
    if (block.type === "text") {
      return block.text;
    }
    return "Réfléchis bien, tu peux y arriver !";
  } catch (error) {
    console.error("Erreur hint:", error);
    return "Réfléchis bien et prends ton temps. Tu peux y arriver !";
  }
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
- Réponds TOUJOURS en français
- Réponds de façon courte et claire (2-4 phrases maximum)
- Utilise des exemples concrets et visuels
- Sois toujours positif et encourageant
- Adapte ton langage \u00e0 un enfant de 6-11 ans
- Utilise des emojis pour rendre tes réponses plus ludiques

QUESTION DE L'ENFANT:
${userMessage}

Réponds maintenant comme Nova, l'assistant IA bienveillant !`,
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
    return "Oups ! J'ai un petit souci technique. Peux-tu réessayer dans un instant ?";
  }
}
