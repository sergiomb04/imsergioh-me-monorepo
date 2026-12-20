import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  DISCORD_SESSION_COOKIE_NAME,
  verifyDiscordSessionToken,
} from "@/lib/discordAuth";
import { createChatAuthToken } from "@/lib/chatAuthToken";
import { getDiscordGuildMemberStatus } from "@/lib/discord-guild";

export async function GET() {
  const cookieStore = await cookies();
  const rawToken = cookieStore.get(DISCORD_SESSION_COOKIE_NAME)?.value;
  const user = verifyDiscordSessionToken(rawToken);

  if (!user) {
    return NextResponse.json(
      { error: "Unauthorized" },
      {
        status: 401,
        headers: { "Cache-Control": "no-store" },
      }
    );
  }

  try {
    const { isAdmin } = await getDiscordGuildMemberStatus(user.discord_id);
    const { token, expiresAt } = createChatAuthToken(user, isAdmin);
    return NextResponse.json(
      { token, expiresAt, isAdmin },
      {
        headers: { "Cache-Control": "no-store" },
      }
    );
  } catch {
    return NextResponse.json(
      { error: "Chat authentication is not configured." },
      {
        status: 503,
        headers: { "Cache-Control": "no-store" },
      }
    );
  }
}
