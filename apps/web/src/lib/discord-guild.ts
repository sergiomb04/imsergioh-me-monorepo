const DEFAULT_GUILD_ID = "852214710564683817";
const CACHE_TTL_MS = 60 * 1000; // 60 seconds
const RATE_LIMIT_CACHE_TTL_MS = 15 * 1000; // 15 seconds on 429
const MAX_CACHE_ENTRIES = 1000;

interface CacheEntry {
  isInGuild: boolean;
  expiresAt: number;
}

const membershipCache = new Map<string, CacheEntry>();

function pruneCacheIfNeeded() {
  if (membershipCache.size < MAX_CACHE_ENTRIES) return;
  const now = Date.now();
  for (const [key, entry] of membershipCache.entries()) {
    if (entry.expiresAt <= now) {
      membershipCache.delete(key);
    }
  }
  if (membershipCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = membershipCache.keys().next().value;
    if (oldestKey) membershipCache.delete(oldestKey);
  }
}

/**
 * Checks whether a Discord user is a member of the configured guild using the Bot token.
 * Decoupled from OAuth2 and fails safely (returns false) on missing config, rate limits, or network errors.
 */
export async function checkDiscordGuildMembership(
  userId: string
): Promise<boolean> {
  if (!userId || !/^\d{15,22}$/.test(userId)) {
    return false;
  }

  const botToken = process.env.DISCORD_BOT_TOKEN?.trim();
  const guildId = (process.env.DISCORD_GUILD_ID || DEFAULT_GUILD_ID).trim();

  if (!botToken || !guildId) {
    return false;
  }

  const cacheKey = `${guildId}:${userId}`;
  const now = Date.now();
  const cached = membershipCache.get(cacheKey);
  if (cached && cached.expiresAt > now) {
    return cached.isInGuild;
  }

  try {
    const response = await fetch(
      `https://discord.com/api/v10/guilds/${encodeURIComponent(guildId)}/members/${encodeURIComponent(userId)}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bot ${botToken}`,
        },
        cache: "no-store",
        signal: AbortSignal.timeout(5000),
      }
    );

    if (response.status === 200) {
      pruneCacheIfNeeded();
      membershipCache.set(cacheKey, {
        isInGuild: true,
        expiresAt: now + CACHE_TTL_MS,
      });
      return true;
    }

    if (response.status === 404) {
      pruneCacheIfNeeded();
      membershipCache.set(cacheKey, {
        isInGuild: false,
        expiresAt: now + CACHE_TTL_MS,
      });
      return false;
    }

    if (response.status === 429) {
      pruneCacheIfNeeded();
      membershipCache.set(cacheKey, {
        isInGuild: false,
        expiresAt: now + RATE_LIMIT_CACHE_TTL_MS,
      });
      return false;
    }

    return false;
  } catch {
    return false;
  }
}
