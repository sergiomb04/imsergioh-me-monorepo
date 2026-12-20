package me.imsergioh.webchat.instance;

import com.google.gson.Gson;
import me.imsergioh.webchat.auth.ChatTokenVerifier;
import me.imsergioh.webchat.instance.request.Request;
import me.imsergioh.webchat.instance.request.RequestType;
import me.imsergioh.webchat.manager.ConnectionsManager;
import me.imsergioh.webchat.manager.MessagesManager;
import org.java_websocket.WebSocket;

import java.time.Instant;
import java.util.Map;

public class ClientConnection {

    private static final Gson gson = new Gson();

    private final WebSocket connection;
    private final String ip;

    private boolean authenticated;
    private String discordId;
    private String username;
    private String avatar;
    private boolean admin;
    private long tokenExpiresAt;

    public ClientConnection(WebSocket connection, String realIP) {
        this.connection = connection;
        this.ip = realIP;
        this.authenticated = false;
        this.admin = false;
    }

    public void postLogin() {
        sendMessages();
        ConnectionsManager.sendActiveMembers(this);
    }

    public void authenticate(ChatTokenVerifier.VerifiedUser user) {
        this.authenticated = true;
        this.discordId = user.discordId();
        this.username = user.username();
        this.avatar = user.avatar();
        this.admin = user.isAdmin();
        this.tokenExpiresAt = user.expiresAt();
    }

    public boolean isAuthenticated() {
        if (!authenticated) {
            return false;
        }
        if (Instant.now().getEpochSecond() >= tokenExpiresAt) {
            this.authenticated = false;
            this.admin = false;
            return false;
        }
        return true;
    }

    public void logout() {
        String label = username != null ? username : "read-only";
        System.out.println("Disconnected " + label + " (" + ip + ")");
    }

    public void sendMessages() {
        Request request = new Request(RequestType.MESSAGES, Map.of("messages", MessagesManager.getMessageList()));
        sendRequest(request);
    }

    public void sendRequest(Request request) {
        if (!connection.isOpen()) {
            return;
        }
        String jsonString = gson.toJson(request);
        connection.send(jsonString);
    }

    public WebSocket getConnection() {
        return connection;
    }

    public String getDiscordId() {
        return discordId;
    }

    public String getUsername() {
        return username;
    }

    public String getAvatar() {
        return avatar;
    }

    public boolean isAdmin() {
        return admin;
    }

    public String getIp() {
        return ip;
    }

}
