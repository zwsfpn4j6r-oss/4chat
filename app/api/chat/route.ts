import { streamText, UIMessage, convertToModelMessages } from "ai"
import { createOpenRouter } from "@openrouter/ai-sdk-provider"
import { SYSTEM_PROMPT } from "@/lib/system-prompt"

export const maxDuration = 30

const openrouter = createOpenRouter({
  apiKey: process.env.OPENROUTER_API_KEY,
})

export async function POST(req: Request) {
  const {
    model,
    messages,
    webSearch,
  }: {
    messages: UIMessage[]
    model: string
    webSearch?: boolean
  } = await req.json()

  const result = streamText({
    model: openrouter(webSearch ? "perplexity/sonar" : model),
    messages: await convertToModelMessages(messages),
    system: SYSTEM_PROMPT,
  })

  return result.toUIMessageStreamResponse({
    sendSources: true,
    sendReasoning: true,
  })
})