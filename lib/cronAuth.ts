export function isCronAuthorized(req: Request) {
  // Deployed Vercel Cron will send this header automatically.
  const vercelCron = req.headers.get("x-vercel-cron");
  if (vercelCron) return true;

  // Vercel Cron "Run" button can use a dedicated User-Agent.
  const ua = req.headers.get("user-agent") ?? "";
  if (ua.startsWith("vercel-cron/")) return true;

  const secret = process.env.CRON_SECRET;
  if (!secret) return false;

  const headerSecret = req.headers.get("x-cron-secret");
  if (headerSecret && headerSecret === secret) return true;

  const url = new URL(req.url);
  const qsSecret = url.searchParams.get("secret");
  if (qsSecret && qsSecret === secret) return true;

  return false;
}


