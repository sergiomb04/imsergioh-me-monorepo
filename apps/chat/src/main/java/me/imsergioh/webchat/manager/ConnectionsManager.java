package me.imsergioh.webchat.manager;

import me.imsergioh.webchat.instance.ClientConnection;
import me.imsergioh.webchat.instance.request.Request;
import me.imsergioh.webchat.instance.request.RequestType;
import org.java_websocket.WebSocket;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.function.Consumer;

public class ConnectionsManager {

    private static final Map<WebSocket, ClientConnection> connections = new ConcurrentHashMap<>();

    public static void register(WebSocket webSocket, String realIP) {
        ClientConnection connection = new ClientConnection(webSocket, realIP);
        connections.put(webSocket, connection);
        connection.postLogin();
    }

    public static void disconnect(WebSocket webSocket) {
        disconnect(webSocket, null);
        ConnectionsManager.broadcastMembers();
    }

    public static void disconnect(WebSocket webSocket, Exception e) {
        if (e != null) e.printStackTrace(System.out);

        ClientConnection connection = getConnection(webSocket);
        if (connection == null) {
            if (webSocket.isOpen()) {
                webSocket.close();
            }
            return;
        }
        connection.logout();
        connections.remove(webSocket);
        if (webSocket.isOpen()) {
            webSocket.close();
        }
    }

    public static ClientConnection getConnection(WebSocket webSocket) {
        return connections.get(webSocket);
    }

    public static void broadcastMembers() {
        connections.forEach((webSocket, connection) -> sendActiveMembers(connection));
    }

    public static void sendActiveMembers(ClientConnection connection) {
        List<String> names = new ArrayList<>();
        List<Map<String, Object>> members = new ArrayList<>();
        Map<String, ClientConnection> uniqueAuthenticated = new LinkedHashMap<>();

        for (ClientConnection c : connections.values()) {
            if (c.isAuthenticated() && c.getDiscordId() != null && c.getUsername() != null) {
                uniqueAuthenticated.putIfAbsent(c.getDiscordId(), c);
            }
        }

        for (ClientConnection c : uniqueAuthenticated.values()) {
            names.add(c.getUsername());
            Map<String, Object> member = new LinkedHashMap<>();
            member.put("discordId", c.getDiscordId());
            member.put("username", c.getUsername());
            member.put("avatar", c.getAvatar());
            member.put("admin", c.isAdmin());
            members.add(member);
        }

        Request request = new Request(
                RequestType.MEMBERS,
                Map.of("names", names, "members", members)
        );
        connection.sendRequest(request);
    }

    public static void forEach(Consumer<ClientConnection> consumer) {
        connections.values().forEach(consumer);
    }

}
