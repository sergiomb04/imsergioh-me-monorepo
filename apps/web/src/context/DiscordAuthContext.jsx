"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const DiscordAuthContext = createContext({
  user: null,
  authenticated: false,
  loading: true,
  isInGuild: false,
  membershipLoading: false,
  login: () => {},
  logout: async () => {},
  refresh: async () => {},
});

export function DiscordAuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isInGuild, setIsInGuild] = useState(false);
  const [membershipLoading, setMembershipLoading] = useState(false);

  const fetchMembership = useCallback(async () => {
    setMembershipLoading(true);
    try {
      const res = await fetch("/api/discord/membership", {
        method: "GET",
        credentials: "same-origin",
      });
      if (!res.ok) {
        setIsInGuild(false);
        return;
      }
      const data = await res.json();
      setIsInGuild(Boolean(data?.isInGuild));
    } catch {
      setIsInGuild(false);
    } finally {
      setMembershipLoading(false);
    }
  }, []);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/discord/session", {
        method: "GET",
        credentials: "same-origin",
        cache: "no-store",
      });

      if (!res.ok) {
        setUser(null);
        setIsInGuild(false);
        return;
      }

      const data = await res.json();
      if (data?.authenticated && data?.user) {
        setUser(data.user);
        fetchMembership();
      } else {
        setUser(null);
        setIsInGuild(false);
      }
    } catch {
      setUser(null);
      setIsInGuild(false);
    } finally {
      setLoading(false);
    }
  }, [fetchMembership]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const login = useCallback((nextPath) => {
    const target =
      typeof nextPath === "string" && nextPath.startsWith("/")
        ? nextPath
        : typeof window !== "undefined"
          ? `${window.location.pathname}${window.location.search}`
          : "/";

    window.location.href = `/api/discord/login?next=${encodeURIComponent(target)}`;
  }, []);

  const logout = useCallback(async () => {
    try {
      await fetch("/api/discord/logout", {
        method: "POST",
        credentials: "same-origin",
      });
    } finally {
      setUser(null);
      setIsInGuild(false);
    }
  }, []);

  const value = useMemo(
    () => ({
      user,
      authenticated: Boolean(user),
      loading,
      isInGuild,
      membershipLoading,
      login,
      logout,
      refresh,
    }),
    [user, loading, isInGuild, membershipLoading, login, logout, refresh]
  );

  return (
    <DiscordAuthContext.Provider value={value}>
      {children}
    </DiscordAuthContext.Provider>
  );
}

export function useDiscordAuth() {
  return useContext(DiscordAuthContext);
}
