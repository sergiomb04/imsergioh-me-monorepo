const DEFAULT_GUILD_ID = "852214710564683817";
const MEMBER_CACHE_TTL_MS = 60 * 1000; // 60 seconds
const GUILD_META_CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes
const RATE_LIMIT_CACHE_TTL_MS = 15 * 1000; // 15 seconds on 429
const MAX_CACHE_ENTRIES = 1000;
const DISCORD_ADMINISTRATOR_PERMISSION = BigInt(8); // 1 << 3

export interface DiscordGuildMemberStatus {
  isInGuild: boolean;
  isAdmin: boolean;
}

interface MemberCacheEntry extends DiscordGuildMemberStatus {
  expiresAt: number;
}

interface GuildMetaCacheEntry {
  ownerId: string | null;
  adminRoleIds: Set<string>;
  everyoneIsAdmin: boolean;
  expiresAt: number;
}

interface DiscordMemberApiResponse {
  roles?: string[];
}

interface DiscordGuildApiResponse {
  owner_id?: string;
}

interface DiscordRoleApiResponse {
  id: string;
  permissions: string;
}

const memberStatusCache = new Map<string, MemberCacheEntry>();
const guildMetaCache = new Map<string, GuildMetaCacheEntry>();

function pruneCacheIfNeeded() {
  if (memberStatusCache.size < MAX_CACHE_ENTRIES) return;
  const now = Date.now();
  for (const [key, entry] of memberStatusCache.entries()) {
    if (entry.expiresAt <= now) {
      memberStatusCache.delete(key);
    }
  }
  if (memberStatusCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = memberStatusCache.keys().next().value;
    if (oldestKey) memberStatusCache.delete(oldestKey);
  }
}

function hasAdministratorBit(permissionsRaw: string | undefined): boolean {
  if (!permissionsRaw) return false;
  try {
    return (
      (BigInt(permissionsRaw) & DISCORD_ADMINISTRATOR_PERMISSION) ===
      DISCORD_ADMINISTRATOR_PERMISSION
    );
  } catch {
    return false;
  }
}

async function getGuildMeta(
  guildId: string,
  botToken: string
): Promise<GuildMetaCacheEntry | null> {
  const now = Date.now();
  const cached = guildMetaCache.get(guildId);
  if (cached && cached.expiresAt > now) {
    return cached;
  }

  try {
    const [guildRes, rolesRes] = await Promise.all([
      fetch(`https://discord.com/api/v10/guilds/${encodeURIComponent(guildId)}`, {
        method: "GET",
        headers: { Authorization: `Bot ${botToken}` },
        cache: "no-store",
        signal: AbortSignal.timeout(5000),
      }),
      fetch(
        `https://discord.com/api/v10/guilds/${encodeURIComponent(guildId)}/roles`,
        {
          method: "GET",
          headers: { Authorization: `Bot ${botToken}` },
          cache: "no-store",
          signal: AbortSignal.timeout(5000),
        }
      ),
    ]);

    if (!guildRes.ok || !rolesRes.ok) {
      return null;
    }

    const guildData = (await guildRes.json()) as DiscordGuildApiResponse;
    const rolesData = (await rolesRes.json()) as DiscordRoleApiResponse[];

    const adminRoleIds = new Set<string>();
    let everyoneIsAdmin = false;

    if (Array.isArray(rolesData)) {
      for (const role of rolesData) {
        if (hasAdministratorBit(role.permissions)) {
          if (role.id === guildId) {
            everyoneIsAdmin = true;
          } else {
            adminRoleIds.add(role.id);
          }
        }
      }
    }

    const entry: GuildMetaCacheEntry = {
      ownerId: guildData.owner_id ?? null,
      adminRoleIds,
      everyoneIsAdmin,
      expiresAt: now + GUILD_META_CACHE_TTL_MS,
    };

    guildMetaCache.set(guildId, entry);
    return entry;
  } catch {
    return null;
  }
}

/**
 * Checks whether a Discord user is a member of the configured guild and whether
 * they hold the ADMINISTRATOR permission (or are the guild owner).
 * Fails safely returning { isInGuild: false, isAdmin: false } on missing config,
 * rate limits, or network errors.
 */
export async function getDiscordGuildMemberStatus(
  userId: string
): Promise<DiscordGuildMemberStatus> {
  if (!userId || !/^\d{15,22}$/.test(userId)) {
    return { isInGuild: false, isAdmin: false };
  }

  const botToken = process.env.DISCORD_BOT_TOKEN?.trim();
  const guildId = (process.env.DISCORD_GUILD_ID || DEFAULT_GUILD_ID).trim();

  if (!botToken || !guildId) {
    return { isInGuild: false, isAdmin: false };
  }

  const cacheKey = `${guildId}:${userId}`;
  const now = Date.now();
  const cached = memberStatusCache.get(cacheKey);
  if (cached && cached.expiresAt > now) {
    return { isInGuild: cached.isInGuild, isAdmin: cached.isAdmin };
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
      const memberData = (await response.json()) as DiscordMemberApiResponse;
      let isAdmin = false;

      const meta = await getGuildMeta(guildId, botToken);
      if (meta) {
        if (meta.ownerId === userId || meta.everyoneIsAdmin) {
          isAdmin = true;
        } else if (Array.isArray(memberData.roles)) {
          isAdmin = memberData.roles.some((roleId) =>
            meta.adminRoleIds.has(roleId)
          );
        }
      }

      pruneCacheIfNeeded();
      memberStatusCache.set(cacheKey, {
        isInGuild: true,
        isAdmin,
        expiresAt: now + MEMBER_CACHE_TTL_MS,
      });
      return { isInGuild: true, isAdmin };
    }

    if (response.status === 404) {
      pruneCacheIfNeeded();
      memberStatusCache.set(cacheKey, {
        isInGuild: false,
        isAdmin: false,
        expiresAt: now + MEMBER_CACHE_TTL_MS,
      });
      return { isInGuild: false, isAdmin: false };
    }

    if (response.status === 429) {
      pruneCacheIfNeeded();
      memberStatusCache.set(cacheKey, {
        isInGuild: false,
        isAdmin: false,
        expiresAt: now + RATE_LIMIT_CACHE_TTL_MS,
      });
      return { isInGuild: false, isAdmin: false };
    }

    return { isInGuild: false, isAdmin: false };
  } catch {
    return { isInGuild: false, isAdmin: false };
  }
}

export async function checkDiscordGuildMembership(
  userId: string
): Promise<boolean> {
  const status = await getDiscordGuildMemberStatus(userId);
  return status.isInGuild;
}
