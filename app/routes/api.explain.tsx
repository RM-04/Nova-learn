import { getMathExplanation } from "~/services/aiService.server";
import type { MathQuestion } from "~/types";

export async function action({ request }: { request: Request }) {
  const body = await request.json();
  const { question } = body as { question: MathQuestion };

  if (!question || typeof question.num1 !== "number") {
    return Response.json({ error: "Question requise" }, { status: 400 });
  }

  const explanation = await getMathExplanation(question);
  return Response.json({ explanation });
}
