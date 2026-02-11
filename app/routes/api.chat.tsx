import { getAIResponse } from "~/services/aiService.server";

export async function action({ request }: { request: Request }) {
  const body = await request.json();
  const { message, points } = body as { message: string; points?: number };

  if (!message || typeof message !== "string") {
    return Response.json({ error: "Message requis" }, { status: 400 });
  }

  const reply = await getAIResponse(message, points ?? 0);
  return Response.json({ reply });
}
