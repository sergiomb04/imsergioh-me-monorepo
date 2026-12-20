package me.imsergioh.webchat.server;

import com.google.gson.Gson;
import me.imsergioh.webchat.auth.ChatTokenVerifier;
import me.imsergioh.webchat.instance.ClientConnection;
import me.imsergioh.webchat.instance.Message;
import me.imsergioh.webchat.instance.request.Request;
import me.imsergioh.webchat.instance.request.RequestType;
import me.imsergioh.webchat.manager.ConnectionsManager;
import me.imsergioh.webchat.manager.MessagesManager;
import org.java_websocket.WebSocket;
import org.java_websocket.handshake.ClientHandshake;

import java.net.InetSocketAddress;
import java.util.Map;

public class WebSocketServer extends org.java_websocket.server.WebSocketServer {

    private static final Gson gson = new Gson();

    public WebSocketServer() {
        super(new InetSocketAddress(resolvePort()));
    }

    private static int resolvePort() {
        String envPort = System.getenv("PORT");
        if (envPort != null && !envPort.isBlank()) {
            try {
                return Integer.parseInt(envPort);
            } catch (NumberFormatException ignored) {
            }
        }
        return 8080;
    }

    @Override
    public void onOpen(WebSocket webSocket, ClientHandshake handshake) {
        String realIp = handshake.getFieldValue("X-Real-IP");
        if (realIp == null || realIp.isEmpty()) {
            realIp = webSocket.getRemoteSocketAddress().getAddress().getHostAddress();
        }

        System.out.println("Cliente conectado desde: " + realIp);

        ConnectionsManager.register(webSocket, realIp);
    }

    @Override
    public void onClose(WebSocket webSocket, int i, String s, boolean b) {
        ConnectionsManager.disconnect(webSocket);
    }

    @Override
    public void onMessage(WebSocket webSocket, String message) {
        try {
            Request request = gson.fromJson(message, Request.class);
            if (request == null || request.getType() == null) {
                return;
            }

            ClientConnection connection = ConnectionsManager.getConnection(webSocket);
            if (connection == null) {
                return;
            }

            switch (request.getType()) {
                case LOGOUT -> ConnectionsManager.disconnect(webSocket);
                case ENTER -> {
                    String token = request.getPayloadString("token");
                    ChatTokenVerifier.VerifiedUser verified = ChatTokenVerifier.verify(token);
                    if (verified == null) {
                        connection.sendRequest(new Request(
                                RequestType.AUTH_STATUS,
                                Map.of("authenticated", false, "reason", "invalid_token")
                        ));
                        return;
                    }

                    connection.authenticate(verified);
                    connection.sendRequest(new Request(
                            RequestType.AUTH_STATUS,
                            Map.of(
                                    "authenticated", true,
                                    "discordId", verified.discordId(),
                                    "username", verified.username(),
                                    "admin", verified.isAdmin()
                            )
                    ));
                    ConnectionsManager.broadcastMembers();
                }
                case MEMBERS -> ConnectionsManager.sendActiveMembers(connection);
                case MESSAGES -> connection.sendMessages();
                case SEND -> {
                    // Also allow authenticating via token attached to SEND frame if not yet authenticated
                    if (!connection.isAuthenticated()) {
                        String token = request.getPayloadString("token");
                        ChatTokenVerifier.VerifiedUser verified = ChatTokenVerifier.verify(token);
                        if (verified != null) {
                            connection.authenticate(verified);
                            ConnectionsManager.broadcastMembers();
                        }
                    }

                    if (!connection.isAuthenticated()) {
                        connection.sendRequest(new Request(
                                RequestType.ERROR,
                                Map.of(
                                        "code", "UNAUTHORIZED",
                                        "message", "Debes iniciar sesión con Discord para enviar mensajes."
                                )
                        ));
                        return;
                    }

                    String text = request.getPayloadMessageText();
                    if (text == null || text.isBlank()) {
                        return;
                    }

                    Message chatMessage = new Message(
                            connection.getDiscordId(),
                            connection.getUsername(),
                            connection.getAvatar(),
                            text,
                            connection.isAdmin()
                    );
                    chatMessage.registerDate();
                    MessagesManager.register(chatMessage);
                }
                default -> {
                    // Ignore client-sent server-only frame types
                }
            }
        } catch (Exception e) {
            e.printStackTrace(System.out);
            ConnectionsManager.disconnect(webSocket, e);
        }
    }

    @Override
    public void onError(WebSocket webSocket, Exception e) {
        e.printStackTrace(System.out);
    }

    @Override
    public void onStart() {
        System.out.println("Web chat iniciado correctamente!");
    }
}
