package me.imsergioh.webchat.instance;

public class Message {

    private final String discordId;
    private final String owner;
    private final String avatar;
    private final String message;
    private long date;
    private final boolean admin;

    public Message(String discordId, String owner, String avatar, String message, boolean admin) {
        this.discordId = discordId;
        this.owner = owner;
        this.avatar = avatar;
        this.message = message;
        this.admin = admin;
    }

    public void registerDate() {
        date = System.currentTimeMillis();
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
