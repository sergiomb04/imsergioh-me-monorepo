import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  DISCORD_OAUTH_STATE_COOKIE_NAME,
  DISCORD_SESSION_COOKIE_NAME,
  createDiscordSessionToken,
  getDiscordAvatarUrl,
  getDiscordRedirectUri,
  getDiscordSessionCookieOptions,
  verifyDiscordOAuthState,
} from "@/lib/discordAuth";

interface DiscordTokenResponse {
  access_token?: string;
  token_type?: string;
}

interface DiscordUserApiResponse {
  id: string;
  username: string;
  global_name?: string | null;
  avatar?: string | null;
}

function redirectAndClearState(origin: string, targetPath: string) {
  const response = NextResponse.redirect(new URL(targetPath, origin));
  response.cookies.set(DISCORD_OAUTH_STATE_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  response.headers.set("Cache-Control", "no-store");
  return response;
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const origin = url.origin;
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const oauthError = url.searchParams.get("error");

  const cookieStore = await cookies();
  const stateCookie = cookieStore.get(DISCORD_OAUTH_STATE_COOKIE_NAME)?.value;
  const verifiedState = verifyDiscordOAuthState(stateCookie, state);
  const nextPath = verifiedState?.next || "/";

  if (oauthError || !code || !verifiedState) {
    return redirectAndClearState(origin, nextPath);
  }

  const clientId = process.env.DISCORD_CLIENT_ID?.trim();
  const clientSecret = process.env.DISCORD_CLIENT_SECRET?.trim();

  if (!clientId || !clientSecret) {
    return redirectAndClearState(origin, nextPath);
  }

  try {
    const redirectUri = getDiscordRedirectUri(request.url);
    const tokenBody = new URLSearchParams({
      client_id: clientId,
      client_secret: clientSecret,
      grant_type: "authorization_code",
      code,
      redirect_uri: redirectUri,
    });

    const tokenRes = await fetch("https://discord.com/api/v10/oauth2/token", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: tokenBody.toString(),
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });

    if (!tokenRes.ok) {
      return redirectAndClearState(origin, nextPath);
    }

    const tokenData = (await tokenRes.json()) as DiscordTokenResponse;
    if (!tokenData.access_token) {
      return redirectAndClearState(origin, nextPath);
    }

    const userRes = await fetch("https://discord.com/api/v10/users/@me", {
      headers: {
        Authorization: `Bearer ${tokenData.access_token}`,
      },
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });

    if (!userRes.ok) {
      return redirectAndClearState(origin, nextPath);
    }

    const discordUser = (await userRes.json()) as DiscordUserApiResponse;
    if (!discordUser.id || !discordUser.username) {
      return redirectAndClearState(origin, nextPath);
    }

    const sessionToken = createDiscordSessionToken({
      discord_id: discordUser.id,
      username: discordUser.username,
      global_name: discordUser.global_name ?? null,
      avatar: getDiscordAvatarUrl(discordUser.id, discordUser.avatar),
    });

    const response = redirectAndClearState(origin, nextPath);
    response.cookies.set(
      DISCORD_SESSION_COOKIE_NAME,
      sessionToken,
      getDiscordSessionCookieOptions()
    );
    return response;
  } catch {
    return redirectAndClearState(origin, nextPath);
  }
}
