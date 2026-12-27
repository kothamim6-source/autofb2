package com.fast.create.tool;

import java.nio.ByteBuffer;
import java.security.SecureRandom;
import java.util.Locale;
import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;

public final class TotpHelper {
    private static final String BASE32_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
    private static final SecureRandom SECURE_RANDOM = new SecureRandom();

    private TotpHelper() {}

    public static String sanitizeSecret(String raw) {
        if (raw == null) return "";
        return raw.toUpperCase(Locale.US).replaceAll("[=\\s-]+", "").trim();
    }

    public static String generateRandomSecret(int length) {
        int len = Math.max(16, length);
        StringBuilder sb = new StringBuilder(len);
        for (int i = 0; i < len; i++) {
            sb.append(BASE32_CHARS.charAt(SECURE_RANDOM.nextInt(BASE32_CHARS.length())));
        }
        return sb.toString();
    }

    public static int getRemainingSeconds() {
        long sec = System.currentTimeMillis() / 1000L;
        int rem = (int) (30L - (sec % 30L));
        return rem <= 0 ? 30 : rem;
    }

    public static String formatSixDigits(String code) {
        if (code == null || code.length() != 6) return "--- ---";
        return code.substring(0, 3) + " " + code.substring(3, 6);
    }

    public static byte[] base32Decode(String input) {
        String cleaned = sanitizeSecret(input);
        if (cleaned.isEmpty()) return new byte[0];

        byte[] out = new byte[(cleaned.length() * 5) / 8];
        int buffer = 0;
        int bitsLeft = 0;
        int idx = 0;

        for (int i = 0; i < cleaned.length(); i++) {
            int val = BASE32_CHARS.indexOf(cleaned.charAt(i));
            if (val < 0) {
                throw new IllegalArgumentException("Invalid Base32 character: " + cleaned.charAt(i));
            }
            buffer = (buffer << 5) | val;
            bitsLeft += 5;
            if (bitsLeft >= 8) {
                bitsLeft -= 8;
                out[idx++] = (byte) ((buffer >> bitsLeft) & 0xFF);
            }
        }
        return out;
    }

    public static String generateTOTP(String secret) throws Exception {
        byte[] key = base32Decode(secret);
        if (key.length == 0) {
            throw new IllegalArgumentException("Empty 2FA secret key");
        }
        long counter = (System.currentTimeMillis() / 1000L) / 30L;
        byte[] msg = ByteBuffer.allocate(8).putLong(counter).array();

        Mac mac = Mac.getInstance("HmacSHA1");
        mac.init(new SecretKeySpec(key, "HmacSHA1"));
        byte[] hash = mac.doFinal(msg);

        int offset = hash[hash.length - 1] & 0x0F;
        int binary = ((hash[offset] & 0x7F) << 24)
                | ((hash[offset + 1] & 0xFF) << 16)
                | ((hash[offset + 2] & 0xFF) << 8)
                | (hash[offset + 3] & 0xFF);

        int otp = binary % 1000000;
        return String.format(Locale.US, "%06d", otp);
    }
}
