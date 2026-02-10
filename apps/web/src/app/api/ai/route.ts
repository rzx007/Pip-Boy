import { devToolsMiddleware } from "@ai-sdk/devtools";
import { deepseek } from "@ai-sdk/deepseek";
import { streamText, type UIMessage, convertToModelMessages, wrapLanguageModel } from "ai";

export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();

  const model = wrapLanguageModel({
    model: deepseek("deepseek-chat"),
    middleware: devToolsMiddleware(),
  });

  const result = streamText({
    model,
    system: "You are a Vault-Tec Robco AI Assistant integrated into a Pip-Boy 3000. Respond in a helpful, retro-futuristic style appropriate for a post-apocalyptic wasteland interface. Be concise but informative. Use occasional terminal-style formatting. When providing information, structure it clearly as if displaying on a terminal screen.",
    messages: await convertToModelMessages(messages),
  });

  return result.toUIMessageStreamResponse();
}
