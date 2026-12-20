package me.imsergioh.webchat.auth;

import org.junit.jupiter.api.Test;

import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.Base64;

import static org.junit.jupiter.api.Assertions.*;

class ChatTokenVerifierTest {

    private static final String SECRET = "super-secret-chat-key-for-tests";

    private static String signJwt(String headerJson, String payloadJson, String secret) throws Exception {
        Base64.Encoder encoder = Base64.getUrlEncoder().withoutPadding();
        String header = encoder.encodeToString(headerJson.getBytes(StandardCharsets.UTF_8));
        String payload = encoder.encodeToString(payloadJson.getBytes(StandardCharsets.UTF_8));
        String signingInput = header + "." + payload;

        Mac mac = Mac.getInstance("HmacSHA256");
        mac.init(new SecretKeySpec(secret.getBytes(StandardCharsets.UTF_8), "HmacSHA256"));
        String signature = encoder.encodeToString(mac.doFinal(signingInput.getBytes(StandardCharsets.UTF_8)));

        return signingInput + "." + signature;
    }

    @Test
    void verifiesValidTokenWithAdminFlag() throws Exception {
        long exp = Instant.now().getEpochSecond() + 3600;
        String payload = String.format(
                "{\"discord_id\":\"123456789012345678\",\"username\":\"imsergioh\",\"avatar\":\"https://cdn.discordapp.com/avatars/123/abc.png\",\"is_admin\":true,\"exp\":%d}",
                exp
        );
        String token = signJwt("{\"alg\":\"HS256\",\"typ\":\"JWT\"}", payload, SECRET);

        ChatTokenVerifier.VerifiedUser user = ChatTokenVerifier.verifyWithSecret(token, SECRET);
        assertNotNull(user);
        assertEquals("123456789012345678", user.discordId());
        assertEquals("imsergioh", user.username());
        assertEquals("https://cdn.discordapp.com/avatars/123/abc.png", user.avatar());
        assertTrue(user.isAdmin());
        assertEquals(exp, user.expiresAt());
    }

    @Test
    void defaultsIsAdminToFalseWhenMissing() throws Exception {
        long exp = Instant.now().getEpochSecond() + 3600;
        String payload = String.format(
                "{\"discord_id\":\"123456789012345678\",\"username\":\"guest\",\"avatar\":null,\"exp\":%d}",
                exp
        );
        String token = signJwt("{\"alg\":\"HS256\",\"typ\":\"JWT\"}", payload, SECRET);

        ChatTokenVerifier.VerifiedUser user = ChatTokenVerifier.verifyWithSecret(token, SECRET);
        assertNotNull(user);
        assertFalse(user.isAdmin());
    }

    @Test
    void rejectsExpiredToken() throws Exception {
        long exp = Instant.now().getEpochSecond() - 10;
        String payload = String.format(
                "{\"discord_id\":\"123456789012345678\",\"username\":\"imsergioh\",\"avatar\":null,\"exp\":%d}",
                exp
        );
        String token = signJwt("{\"alg\":\"HS256\",\"typ\":\"JWT\"}", payload, SECRET);

        assertNull(ChatTokenVerifier.verifyWithSecret(token, SECRET));
    }

    @Test
    void rejectsInvalidSecretOrTamperedToken() throws Exception {
        long exp = Instant.now().getEpochSecond() + 3600;
        String payload = String.format(
                "{\"discord_id\":\"123456789012345678\",\"username\":\"imsergioh\",\"avatar\":null,\"exp\":%d}",
                exp
        );
        String token = signJwt("{\"alg\":\"HS256\",\"typ\":\"JWT\"}", payload, SECRET);

        assertNull(ChatTokenVerifier.verifyWithSecret(token, "wrong-secret"));
        assertNull(ChatTokenVerifier.verifyWithSecret(token + "tampered", SECRET));
    }
}
