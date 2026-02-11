import { getQuestionHint } from "~/services/aiService.server";

export async function action({ request }: { request: Request }) {
  const body = await request.json();
  const { question, topic, message } = body as {
    question: string;
    topic: string;
    message: string;
  };

  if (!question || !message) {
    return Response.json({ error: "Question et message requis" }, { status: 400 });
  }

  const reply = await getQuestionHint(question, topic, message);
  return Response.json({ reply });
}
