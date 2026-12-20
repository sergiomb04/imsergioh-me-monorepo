import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";

export const DISCORD_SESSION_COOKIE_NAME = "discord_session";
export const DISCORD_OAUTH_STATE_COOKIE_NAME = "discord_oauth_state";

const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days
const OAUTH_STATE_TTL_SECONDS = 60 * 10; // 10 minutes

export interface DiscordUser {
  discord_id: string;
  username: string;
  global_name: string | null;
  avatar: string | null;
}

interface DiscordSessionPayload extends DiscordUser {
  iat: number;
  exp: number;
}

interface DiscordOAuthStatePayload {
  state: string;
  next: string;
  exp: number;
}

function getSessionSecret(): string {
  const secret =
    process.env.DISCORD_SESSION_SECRET ||
    process.env.AUTH_SECRET ||
    process.env.NEXT_AUTH_SECRET ||
    process.env.CHAT_AUTH_SECRET;

  if (!secret) {
    throw new Error(
      "Missing DISCORD_SESSION_SECRET, AUTH_SECRET, NEXT_AUTH_SECRET, or CHAT_AUTH_SECRET"
    );
  }

  return secret;
}

function base64UrlEncode(input: string | Buffer): string {
  return Buffer.from(input).toString("base64url");
}

function base64UrlDecode(input: string): string {
  return Buffer.from(input, "base64url").toString("utf8");
}

function sign(data: string, secret: string): string {
  return createHmac("sha256", secret).update(data).digest("base64url");
}

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

function createSignedCookieValue<T extends object>(payload: T): string {
  const encoded = base64UrlEncode(JSON.stringify(payload));
  const signature = sign(encoded, getSessionSecret());
  return `${encoded}.${signature}`;
}

function verifySignedCookieValue<T extends { exp?: number }>(
  token: string | undefined | null
): T | null {
  if (!token || typeof token !== "string") return null;

  const dotIndex = token.indexOf(".");
  if (dotIndex <= 0 || dotIndex !== token.lastIndexOf(".")) return null;

  const encoded = token.slice(0, dotIndex);
  const providedSig = token.slice(dotIndex + 1);
  if (!encoded || !providedSig) return null;

  try {
    const expectedSig = sign(encoded, getSessionSecret());
    if (!safeEqual(providedSig, expectedSig)) return null;

    const payload = JSON.parse(base64UrlDecode(encoded)) as T;
    if (
      typeof payload.exp !== "number" ||
      !Number.isFinite(payload.exp) ||
      payload.exp <= Math.floor(Date.now() / 1000)
    ) {
      return null;
    }

    return payload;
  } catch {
    return null;
  }
}

export function getDiscordAvatarUrl(
  discordId: string,
  avatarHash: string | null | undefined
): string {
  if (avatarHash) {
    const ext = avatarHash.startsWith("a_") ? "gif" : "png";
    return `https://cdn.discordapp.com/avatars/${discordId}/${avatarHash}.${ext}?size=128`;
  }

  try {
    const index = Number((BigInt(discordId) >> BigInt(22)) % BigInt(6));
    return `https://cdn.discordapp.com/embed/avatars/${index}.png`;
  } catch {
    return "https://cdn.discordapp.com/embed/avatars/0.png";
  }
}

export function sanitizeNextPath(next: string | null | undefined): string {
  if (!next || typeof next !== "string") return "/";
  const trimmed = next.trim();
  if (!trimmed.startsWith("/") || trimmed.startsWith("//")) return "/";
  return trimmed;
}

export function getDiscordRedirectUri(requestUrl: string): string {
  if (process.env.DISCORD_REDIRECT_URI) {
    return process.env.DISCORD_REDIRECT_URI.trim();
  }
  const url = new URL(requestUrl);
  return `${url.origin}/api/discord/callback`;
}

export function createDiscordSessionToken(user: DiscordUser): string {
  const now = Math.floor(Date.now() / 1000);
  const payload: DiscordSessionPayload = {
    discord_id: user.discord_id,
    username: user.username,
    global_name: user.global_name ?? null,
    avatar: user.avatar ?? null,
    iat: now,
    exp: now + SESSION_TTL_SECONDS,
  };
  return createSignedCookieValue(payload);
}

export function verifyDiscordSessionToken(
  token: string | undefined | null
): DiscordUser | null {
  const payload = verifySignedCookieValue<DiscordSessionPayload>(token);
  if (!payload || !payload.discord_id || !payload.username) {
    return null;
  }

  return {
    discord_id: String(payload.discord_id),
    username: String(payload.username),
    global_name: payload.global_name ? String(payload.global_name) : null,
    avatar: payload.avatar ? String(payload.avatar) : null,
  };
}

export function createDiscordOAuthState(next: string): {
  state: string;
  cookieValue: string;
} {
  const state = randomBytes(24).toString("hex");
  const payload: DiscordOAuthStatePayload = {
    state,
    next: sanitizeNextPath(next),
    exp: Math.floor(Date.now() / 1000) + OAUTH_STATE_TTL_SECONDS,
  };
  return {
    state,
    cookieValue: createSignedCookieValue(payload),
  };
}

export function verifyDiscordOAuthState(
  cookieValue: string | undefined | null,
  providedState: string | null | undefined
): { next: string } | null {
  if (!providedState) return null;
  const payload = verifySignedCookieValue<DiscordOAuthStatePayload>(cookieValue);
  if (!payload || !payload.state) return null;
  if (!safeEqual(payload.state, providedState)) return null;
  return { next: sanitizeNextPath(payload.next) };
}

export function getDiscordSessionCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  };
}

export function getDiscordOAuthStateCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: OAUTH_STATE_TTL_SECONDS,
  };
}
