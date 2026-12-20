package me.imsergioh.webchat.instance.request;

import com.google.gson.JsonElement;
import com.google.gson.JsonObject;
import com.google.gson.JsonParser;

import java.util.Map;

public class Request {

    private static final int MAX_MESSAGE_LENGTH = 500;

    private final RequestType type;
    private final Map<String, Object> payload;

    public Request(RequestType type, Map<String, Object> payload) {
        this.type = type;
        this.payload = payload;
    }

    public String getPayloadString(String key) {
        if (payload == null) return null;
        Object value = payload.get(key);
        if (value == null) return null;
        if (value instanceof String) return (String) value;
        return value.toString();
    }

    /**
     * Extracts only the message text from the SEND payload.
     * Owner, discordId and avatar are NEVER trusted from the client payload.
     */
    public String getPayloadMessageText() {
        if (payload == null) return null;
        Object value = payload.get("message");
        if (value == null) return null;

        String raw = value.toString().trim();
        if (raw.isEmpty()) return null;

        // Backward compatibility if a client sends a JSON string containing {"message": "..."}
        if (raw.startsWith("{") && raw.endsWith("}")) {
            try {
                JsonElement parsed = JsonParser.parseString(raw);
                if (parsed.isJsonObject()) {
                    JsonObject obj = parsed.getAsJsonObject();
                    if (obj.has("message") && !obj.get("message").isJsonNull()) {
                        raw = obj.get("message").getAsString().trim();
                    }
                }
            } catch (Exception ignored) {
                // Treat as plain text if it's not valid JSON
            }
        }

        if (raw.isEmpty()) return null;
        if (raw.length() > MAX_MESSAGE_LENGTH) {
            return raw.substring(0, MAX_MESSAGE_LENGTH);
        }
        return raw;
    }

    public Map<String, Object> getPayload() {
        return payload;
    }

    public RequestType getType() {
        return type;
    }
}
