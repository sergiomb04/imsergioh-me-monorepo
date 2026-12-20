import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  DISCORD_SESSION_COOKIE_NAME,
  verifyDiscordSessionToken,
} from "@/lib/discordAuth";
import { getDiscordGuildMemberStatus } from "@/lib/discord-guild";

export async function GET() {
  const cookieStore = await cookies();
  const rawToken = cookieStore.get(DISCORD_SESSION_COOKIE_NAME)?.value;
  const user = verifyDiscordSessionToken(rawToken);

  if (!user) {
    return NextResponse.json(
      { isInGuild: false, isAdmin: false, authenticated: false },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  }

  const { isInGuild, isAdmin } = await getDiscordGuildMemberStatus(
    user.discord_id
  );

  return NextResponse.json(
    { isInGuild, isAdmin, authenticated: true },
    {
      headers: {
        "Cache-Control": "private, max-age=60",
      },
    }
  );
}
