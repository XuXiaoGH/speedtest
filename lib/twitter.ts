import axios from "axios";

function getRapidApiKey() {
  const v = process.env.RAPIDAPI_KEY;
  if (!v) throw new Error("Missing env: RAPIDAPI_KEY");
  return v;
}

function getRapidApiHost() {
  return process.env.RAPIDAPI_HOST ?? "twitter-api45.p.rapidapi.com";
}

function get24HoursAgo() {
  const now = new Date();
  now.setHours(now.getHours() - 24);
  return now;
}

function isWithin24Hours(tweetDate: string) {
  const tweetTime = new Date(tweetDate);
  return tweetTime > get24HoursAgo();
}

export async function fetchUserTweets(username: string, name: string) {
  const url = `https://${getRapidApiHost()}/timeline.php`;
  const response = await axios.request({
    method: "GET",
    url,
    params: { screenname: username },
    headers: {
      "x-rapidapi-key": getRapidApiKey(),
      "x-rapidapi-host": getRapidApiHost()
    },
    timeout: 25_000
  });

  const timeline = response.data?.timeline ?? [];
  if (!Array.isArray(timeline)) return [];

  return timeline
    .filter((t: any) => typeof t?.created_at === "string" && isWithin24Hours(t.created_at))
    .map((t: any) => {
      const tweetId = String(t?.tweet_id ?? "").trim();
      const text = String(t?.text ?? "")
        .replace(/\n/g, " ")
        .replace(/\s+/g, " ")
        .trim();
      const link = tweetId ? `https://x.com/${username}/status/${tweetId}` : "";
      // 给 LLM 更明确的结构：显示名 + 文本 + 链接（source 会从这里提取）
      return `${name}：${text}${link ? ` (推文链接：${link})` : ""}`;
    })
    .filter((s: string) => s.length > 0);
}




