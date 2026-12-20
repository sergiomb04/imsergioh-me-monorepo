import { NextResponse } from "next/server";
import {
  DISCORD_OAUTH_STATE_COOKIE_NAME,
  createDiscordOAuthState,
  getDiscordOAuthStateCookieOptions,
  getDiscordRedirectUri,
  sanitizeNextPath,
} from "@/lib/discordAuth";

export async function GET(request: Request) {
  const clientId = process.env.DISCORD_CLIENT_ID?.trim();
  const url = new URL(request.url);
  const nextPath = sanitizeNextPath(url.searchParams.get("next"));

  if (!clientId) {
    return NextResponse.json(
      { error: "Discord OAuth is not configured (missing DISCORD_CLIENT_ID)." },
      { status: 503 }
    );
  }

  const redirectUri = getDiscordRedirectUri(request.url);
  const { state, cookieValue } = createDiscordOAuthState(nextPath);

  const authorizeUrl = new URL("https://discord.com/oauth2/authorize");
  authorizeUrl.searchParams.set("client_id", clientId);
  authorizeUrl.searchParams.set("redirect_uri", redirectUri);
  authorizeUrl.searchParams.set("response_type", "code");
  authorizeUrl.searchParams.set("scope", "identify");
  authorizeUrl.searchParams.set("state", state);

  const response = NextResponse.redirect(authorizeUrl.toString());
  response.cookies.set(
    DISCORD_OAUTH_STATE_COOKIE_NAME,
    cookieValue,
    getDiscordOAuthStateCookieOptions()
  );
  response.headers.set("Cache-Control", "no-store");

  return response;
}
