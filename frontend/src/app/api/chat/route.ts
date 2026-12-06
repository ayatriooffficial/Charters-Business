import { NextResponse } from "next/server";
import askBot from "@/lib/bot/askBot";

const rateLimit = 30;
const windowMs = 5 * 60 * 1000;
const requestsByIp = new Map<string, { count: number; resetAt: number }>();

export async function POST(req: Request) {
  const now = Date.now();
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip")?.trim() ||
    "unknown";

  if (requestsByIp.size > 1000) {
    for (const [key, entry] of requestsByIp) {
      if (entry.resetAt <= now) requestsByIp.delete(key);
    }
  }

  let entry = requestsByIp.get(ip);
  if (!entry || entry.resetAt <= now) {
    entry = { count: 0, resetAt: now + windowMs };
    requestsByIp.set(ip, entry);
  }

  const headers = new Headers({ "X-RateLimit-Limit": String(rateLimit) });
  if (entry.count >= rateLimit) {
    headers.set("X-RateLimit-Remaining", "0");
    headers.set("Retry-After", String(Math.ceil((entry.resetAt - now) / 1000)));

    return NextResponse.json(
      { reply: "You're sending messages a bit too quickly. Please wait a moment and try again, or contact us at info.chartersunion@gmail.com." },
      { status: 429, headers },
    );
  }

  entry.count += 1;
  headers.set("X-RateLimit-Remaining", String(rateLimit - entry.count));

  const body: { message?: unknown } | null = await req.json().catch(() => null);
  const message = body?.message;
  if (typeof message !== "string" || !message.trim()) {
    return NextResponse.json(
      { reply: "Please type a message so I can help you." },
      { status: 400, headers },
    );
  }

  if (message.length > 2000) {
    return NextResponse.json(
      { reply: "Your message is too long. Please keep it to 2,000 characters or fewer." },
      { status: 400, headers },
    );
  }

  try {
    const reply = await askBot(message);

    return NextResponse.json({ reply: String(reply) }, { headers });
  } catch {
    return NextResponse.json(
      { reply: "Please contact our admissions team at info.chartersunion@gmail.com or +91 9810204292 for more details." },
      { headers },
    );
  }
}
