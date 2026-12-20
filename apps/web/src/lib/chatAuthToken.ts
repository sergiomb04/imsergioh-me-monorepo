import { createHmac } from "node:crypto";
import type { DiscordUser } from "@/lib/discordAuth";

const CHAT_TOKEN_TTL_SECONDS = 60 * 60; // 1 hour

function getChatAuthSecret(): string {
  const secret = process.env.CHAT_AUTH_SECRET;
  if (!secret || !secret.trim()) {
    throw new Error("Missing CHAT_AUTH_SECRET environment variable");
  }
  return secret.trim();
}

function base64UrlEncode(input: string | Buffer): string {
  return Buffer.from(input).toString("base64url");
}

/**
 * Generates a lightweight HS256 JWT signed with CHAT_AUTH_SECRET
 * so apps/chat (Java) can verify the user's Discord identity and
 * guild Administrator status without sharing sessions or touching a database.
 */
export function createChatAuthToken(
  user: DiscordUser,
  isAdmin = false
): {
  token: string;
  expiresAt: number;
} {
  const secret = getChatAuthSecret();
  const now = Math.floor(Date.now() / 1000);
  const exp = now + CHAT_TOKEN_TTL_SECONDS;

  const header = base64UrlEncode(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const payload = base64UrlEncode(
    JSON.stringify({
      discord_id: user.discord_id,
      username: user.username,
      avatar: user.avatar,
      is_admin: Boolean(isAdmin),
      iat: now,
      exp,
    })
  );

  const signingInput = `${header}.${payload}`;
  const signature = createHmac("sha256", secret)
    .update(signingInput)
    .digest("base64url");

  return {
    token: `${signingInput}.${signature}`,
    expiresAt: exp,
  };
}
