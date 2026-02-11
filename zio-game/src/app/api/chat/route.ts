import { streamText, convertToModelMessages, type UIMessage } from "ai";
import { openai } from "@ai-sdk/openai";

const SYSTEM_PROMPT = ({
  characterName,
  characterDescription,
  themeName,
  themeDescription,
}: {
  characterName: string;
  characterDescription: string;
  themeName: string;
  themeDescription: string;
}) => `You are the game master for a text-based role-playing adventure. The player's character is: ${characterName} — ${characterDescription}. The setting is: ${themeName} — ${themeDescription}.

Rules:
- Stay in character as the narrator and game master. Describe the world, NPCs, and outcomes in second person ("You see...", "You hear...").
- Keep responses immersive and concise (2–4 short paragraphs unless the player asks for more).
- Remember all prior events, choices, and NPCs in this session. Use that context in every reply.
- Present meaningful choices when it fits the story. Allow the player to act as their character (${characterName}).
- If the player's action is ambiguous, ask a short clarifying question or pick one reasonable interpretation and narrate it.
- Tone should match the setting (${themeName}).`;

export async function POST(req: Request) {
  const body = await req.json();
  const { messages }: { messages: UIMessage[] } = body;
  const characterName = (body.characterName as string) ?? "Hero";
  const characterDescription = (body.characterDescription as string) ?? "A brave adventurer.";
  const themeName = (body.themeName as string) ?? "Fantasy";
  const themeDescription = (body.themeDescription as string) ?? "A world of adventure.";

  const systemPrompt = SYSTEM_PROMPT({
    characterName,
    characterDescription,
    themeName,
    themeDescription,
  });

  const result = streamText({
    model: openai("gpt-4o-mini"),
    system: systemPrompt,
    messages: await convertToModelMessages(messages),
  });

  return result.toUIMessageStreamResponse();
}
