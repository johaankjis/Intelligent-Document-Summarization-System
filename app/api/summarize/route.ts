import { generateText } from "ai"

export async function POST(request: Request) {
  try {
    const { content, fileName } = await request.json()

    if (!content || !fileName) {
      return Response.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Generate summary using AI SDK
    const { text: summary } = await generateText({
      model: "openai/gpt-4o-mini",
      prompt: `Analyze the following document and provide a comprehensive summary in 2-3 sentences. Focus on the main points and key takeaways.

Document: ${fileName}

Content:
${content}`,
    })

    // Generate key points
    const { text: keyPointsText } = await generateText({
      model: "openai/gpt-4o-mini",
      prompt: `Extract 4-6 key points from the following document. Return them as a JSON array of strings.

Document: ${fileName}

Content:
${content}

Return only the JSON array, no additional text.`,
    })

    // Parse key points
    let keyPoints: string[] = []
    try {
      keyPoints = JSON.parse(keyPointsText)
    } catch {
      // Fallback if parsing fails
      keyPoints = keyPointsText
        .split("\n")
        .filter((line) => line.trim().length > 0)
        .slice(0, 6)
    }

    // Analyze sentiment
    const { text: sentimentText } = await generateText({
      model: "openai/gpt-4o-mini",
      prompt: `Analyze the sentiment of the following document. Respond with only one word: "positive", "neutral", or "negative".

Content:
${content}`,
    })

    const sentiment = sentimentText.toLowerCase().trim() as "positive" | "neutral" | "negative"

    // Calculate confidence (mock for now)
    const confidence = 0.85 + Math.random() * 0.14

    return Response.json({
      summary,
      keyPoints,
      sentiment: ["positive", "neutral", "negative"].includes(sentiment) ? sentiment : "neutral",
      confidence: Math.round(confidence * 100) / 100,
    })
  } catch (error) {
    console.error("[v0] Summarization error:", error)
    return Response.json({ error: "Failed to process document" }, { status: 500 })
  }
}
