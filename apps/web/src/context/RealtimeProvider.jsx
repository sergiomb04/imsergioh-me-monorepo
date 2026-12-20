"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  connect,
  getConnectionState,
  sendAction,
  subscribeConnectionState,
} from "@/lib/livestate/src/realtime";
import { RealtimeContext } from "@/context/AnalyticsContext";

const realtimeUrl =
  process.env.NEXT_PUBLIC_LIVESTATE_URL || "https://livestate.imsergioh.me";

export function RealtimeProvider({ children, token }) {
  const [connectionState, setConnectionState] = useState(() =>
    getConnectionState()
  );

  useEffect(() => {
    connect(`${realtimeUrl.replace(/\/$/, "")}/realtime`, token);
  }, [token]);

  useEffect(() => {
    return subscribeConnectionState((nextState) => {
      setConnectionState(nextState);
    });
  }, []);

  const send = useCallback((action, data) => {
    sendAction(action, data);
  }, []);

  const contextValue = useMemo(
    () => ({
      send,
      connectionState,
    }),
    [send, connectionState]
  );

  return (
    <RealtimeContext.Provider value={contextValue}>
      {children}
    </RealtimeContext.Provider>
  );
}
