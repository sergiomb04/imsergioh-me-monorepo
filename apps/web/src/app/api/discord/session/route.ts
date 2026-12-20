import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  DISCORD_SESSION_COOKIE_NAME,
  verifyDiscordSessionToken,
} from "@/lib/discordAuth";

export async function GET() {
  const cookieStore = await cookies();
  const rawToken = cookieStore.get(DISCORD_SESSION_COOKIE_NAME)?.value;
  const user = verifyDiscordSessionToken(rawToken);

  return NextResponse.json(
    {
      authenticated: Boolean(user),
      user,
    },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}
