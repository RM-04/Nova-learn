import { generateQuestion } from "~/services/aiService.server";

export async function action({ request }: { request: Request }) {
  const body = await request.json();
  const { topic } = body as { topic: string };

  if (!topic || typeof topic !== "string") {
    return Response.json({ error: "Sujet requis" }, { status: 400 });
  }

  const question = await generateQuestion(topic);
  return Response.json({ question });
}
