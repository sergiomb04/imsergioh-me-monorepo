package me.imsergioh.webchat.instance;

import me.imsergioh.webchat.manager.ConnectionsManager;
import org.java_websocket.WebSocket;

import java.util.List;

public class Message {

    private static final List<String> DEFAULT_ADMIN_IPS = List.of("127.0.0.1");

    private static List<String> getAdminIps() {
        String env = System.getenv("ADMIN_IPS");
        if (env != null && !env.isBlank()) {
            return java.util.Arrays.stream(env.split(","))
                    .map(String::trim)
                    .filter(s -> !s.isEmpty())
                    .toList();
        }
        return DEFAULT_ADMIN_IPS;
    }

    private final String discordId;
    private final String owner;
    private final String avatar;
    private final String message;
    private long date;
    private boolean admin;

    public Message(String discordId, String owner, String avatar, String message) {
        this.discordId = discordId;
        this.owner = owner;
        this.avatar = avatar;
        this.message = message;
        this.admin = false;
    }

    public void registerDate() {
        date = System.currentTimeMillis();
    }

    public void checkAdmin(WebSocket conn) {
        admin = false;
        try {
            ClientConnection client = ConnectionsManager.getConnection(conn);
            String ip = client != null ? client.getIp() : null;
            if (ip != null && getAdminIps().contains(ip)) {
                admin = true;
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public boolean isAdmin() {
        return admin;
    }

    public String getDiscordId() {
        return discordId;
    }

    public String getOwner() {
        return owner;
    }

    public String getAvatar() {
        return avatar;
    }

    public String getMessage() {
        return message;
    }

    public long getDate() {
        return date;
    }
}
