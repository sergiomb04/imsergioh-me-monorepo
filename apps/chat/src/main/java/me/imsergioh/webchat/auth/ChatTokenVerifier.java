package me.imsergioh.webchat.auth;

import com.google.gson.JsonElement;
import com.google.gson.JsonObject;
import com.google.gson.JsonParser;

import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.time.Instant;
import java.util.Base64;

public final class ChatTokenVerifier {

    private static final String HMAC_ALGORITHM = "HmacSHA256";

    private ChatTokenVerifier() {
    }

    public record VerifiedUser(
            String discordId,
            String username,
            String avatar,
            boolean isAdmin,
            long expiresAt
    ) {
    }

    public static VerifiedUser verify(String token) {
        String secret = System.getenv("CHAT_AUTH_SECRET");
        return verifyWithSecret(token, secret);
    }

    public static VerifiedUser verifyWithSecret(String token, String secret) {
        if (token == null || token.isBlank() || secret == null || secret.isBlank()) {
            return null;
        }

        String trimmedSecret = secret.trim();
        String[] parts = token.trim().split("\\.");
        if (parts.length != 3) {
            return null;
        }

        try {
            Base64.Decoder urlDecoder = Base64.getUrlDecoder();

            String headerJson = new String(urlDecoder.decode(parts[0]), StandardCharsets.UTF_8);
            JsonObject header = JsonParser.parseString(headerJson).getAsJsonObject();
            String alg = getAsString(header, "alg");
            if (!"HS256".equals(alg)) {
                return null;
            }

            byte[] expectedSignature = computeHmacSha256(parts[0] + "." + parts[1], trimmedSecret);
            byte[] providedSignature = urlDecoder.decode(parts[2]);

            if (!MessageDigest.isEqual(expectedSignature, providedSignature)) {
                return null;
            }

            String payloadJson = new String(urlDecoder.decode(parts[1]), StandardCharsets.UTF_8);
            JsonObject payload = JsonParser.parseString(payloadJson).getAsJsonObject();

            String discordId = getAsString(payload, "discord_id");
            String username = getAsString(payload, "username");
            String avatar = getAsString(payload, "avatar");
            boolean isAdmin = getAsBoolean(payload, "is_admin");
            long exp = getAsLong(payload, "exp");

            if (discordId == null || discordId.isBlank() || username == null || username.isBlank()) {
                return null;
            }

            long now = Instant.now().getEpochSecond();
            if (exp <= now) {
                return null;
            }

            return new VerifiedUser(discordId, username, avatar, isAdmin, exp);
        } catch (Exception e) {
            return null;
        }
    }

    private static byte[] computeHmacSha256(String data, String secret) throws Exception {
        Mac mac = Mac.getInstance(HMAC_ALGORITHM);
        SecretKeySpec keySpec = new SecretKeySpec(secret.getBytes(StandardCharsets.UTF_8), HMAC_ALGORITHM);
        mac.init(keySpec);
        return mac.doFinal(data.getBytes(StandardCharsets.UTF_8));
    }

    private static String getAsString(JsonObject obj, String key) {
        JsonElement el = obj.get(key);
        if (el == null || el.isJsonNull()) {
            return null;
        }
        return el.getAsString();
    }

    private static long getAsLong(JsonObject obj, String key) {
        JsonElement el = obj.get(key);
        if (el == null || el.isJsonNull()) {
            return 0L;
        }
        return el.getAsLong();
    }

    private static boolean getAsBoolean(JsonObject obj, String key) {
        JsonElement el = obj.get(key);
        if (el == null || el.isJsonNull()) {
            return false;
        }
        return el.getAsBoolean();
    }
}
