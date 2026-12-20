const rawChatWsUrl =
  process.env.NEXT_PUBLIC_CHAT_WS_URL || "wss://chat.imsergioh.me";
const CHAT_WS_URL = rawChatWsUrl
  .replace(/^http:\/\//i, "ws://")
  .replace(/^https:\/\//i, "wss://");

export function createChatSocket(authToken, onMessage, onStatusChange) {
  const socket = new WebSocket(CHAT_WS_URL);
  let closedByClient = false;

  socket.onopen = () => {
    if (closedByClient) {
      socket.close();
      return;
    }

    if (onStatusChange) onStatusChange("connected");

    if (authToken) {
      socket.send(
        JSON.stringify({
          type: "ENTER",
          payload: { token: authToken },
        })
      );
    }
  };

  socket.onmessage = (event) => {
    if (closedByClient) return;
    try {
      const data = JSON.parse(event.data);
      if (onMessage) onMessage(data);
    } catch (e) {
      console.error("Error al parsear mensaje:", e);
    }
  };

  socket.onclose = () => {
    if (!closedByClient && onStatusChange) {
      onStatusChange("disconnected");
    }
  };

  socket.onerror = (err) => {
    if (closedByClient) return;
    console.error("Error WebSocket:", err);
    if (onStatusChange) onStatusChange("error");
  };

  return {
    socket,
    send: (msg) => {
      if (!closedByClient && socket.readyState === WebSocket.OPEN) {
        socket.send(JSON.stringify(msg));
        return true;
      }
      return false;
    },
    close: () => {
      closedByClient = true;
      if (socket.readyState === WebSocket.OPEN) {
        socket.close();
      }
    },
  };
}
