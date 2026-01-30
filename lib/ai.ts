import OpenAI from "openai";
import { DigestItemsSchema, type DigestItem } from "@/lib/types";
import { AI_PROMPT_TEMPLATE } from "@/lib/prompt";

function getEnv(name: string) {
  const v = process.env[name];
  if (!v) throw new Error(`Missing env: ${name}`);
  return v;
}

function createClient() {
  return new OpenAI({
    apiKey: getEnv("LLM_API_KEY"),
    baseURL: getEnv("LLM_BASE_URL")
  });
}

function stripCodeFences(s: string) {
  return s.replace(/```json\s*/g, "").replace(/```\s*/g, "").trim();
}

function extractJsonArray(s: string) {
  const cleaned = stripCodeFences(s);
  const match = cleaned.match(/\[\s*\{[\s\S]*\}\s*\]/);
  return match ? match[0] : cleaned;
}

function chunkTweets(tweets: string[], maxChars = 40_000) {
  const chunks: string[][] = [];
  let current: string[] = [];
  let len = 0;

  for (const t of tweets) {
    if (len + t.length > maxChars && current.length > 0) {
      chunks.push(current);
      current = [t];
      len = t.length;
      continue;
    }
    current.push(t);
    len += t.length;
  }

  if (current.length > 0) chunks.push(current);
  return chunks;
}

export async function analyzeTweetsToDigestItems(tweets: string[]): Promise<DigestItem[]> {
  const client = createClient();
  const model = getEnv("LLM_MODEL");

  const tweetChunks = chunkTweets(tweets);
  const all: DigestItem[] = [];

  for (const chunk of tweetChunks) {
    const prompt = AI_PROMPT_TEMPLATE.replace("{{TWEETS_DATA}}", JSON.stringify(chunk, null, 2));

    const completion = await client.chat.completions.create({
      model,
      messages: [
        { role: "system", content: "You are a helpful assistant." },
        { role: "user", content: prompt }
      ]
    });

    const content = completion.choices[0]?.message?.content ?? "";
    const jsonText = extractJsonArray(content);

    let parsed: unknown;
    try {
      parsed = JSON.parse(jsonText);
    } catch {
      // 如果模型没严格返回 JSON，直接跳过该 chunk
      continue;
    }

    const validated = DigestItemsSchema.safeParse(parsed);
    if (!validated.success) continue;
    all.push(...validated.data);
  }

  // 合并后按重要度排序、截断到 10 条
  const merged = all
    .filter((i) => i.title && i.content)
    .sort((a, b) => (b.importance ?? 0) - (a.importance ?? 0))
    .slice(0, 10);

  return merged;
}




