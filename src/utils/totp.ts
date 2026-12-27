const BASE32_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';

export function sanitizeBase32Secret(raw: string): string {
  return raw.toUpperCase().replace(/[=\s-]+/g, '').trim();
}

export function decodeBase32(input: string): Uint8Array {
  const cleaned = sanitizeBase32Secret(input);
  if (!cleaned) return new Uint8Array(0);

  let bits = 0;
  let value = 0;
  const output: number[] = [];

  for (let i = 0; i < cleaned.length; i++) {
    const idx = BASE32_ALPHABET.indexOf(cleaned[i]);
    if (idx === -1) {
      throw new Error('অবৈধ Base32 অক্ষর রয়েছে (শুধু A-Z ও 2-7 অনুমোদিত)');
    }
    value = (value << 5) | idx;
    bits += 5;
    if (bits >= 8) {
      bits -= 8;
      output.push((value >>> bits) & 0xff);
    }
  }

  return new Uint8Array(output);
}

export async function generateTOTP(secret: string): Promise<{
  code: string;
  formatted: string;
  remainingSeconds: number;
}> {
  const cleaned = sanitizeBase32Secret(secret);
  const keyBytes = decodeBase32(cleaned);
  if (keyBytes.length === 0) {
    throw new Error('Secret Key খালি');
  }

  const nowSeconds = Math.floor(Date.now() / 1000);
  const timeStep = Math.floor(nowSeconds / 30);
  const remainingSeconds = 30 - (nowSeconds % 30);

  const counterBuffer = new ArrayBuffer(8);
  const view = new DataView(counterBuffer);
  view.setUint32(0, Math.floor(timeStep / 0x100000000), false);
  view.setUint32(4, timeStep >>> 0, false);

  const cryptoKey = await crypto.subtle.importKey(
    'raw',
    keyBytes.buffer as ArrayBuffer,
    { name: 'HMAC', hash: 'SHA-1' },
    false,
    ['sign']
  );

  const signature = await crypto.subtle.sign('HMAC', cryptoKey, counterBuffer);
  const hmac = new Uint8Array(signature);

  const offset = hmac[hmac.length - 1] & 0x0f;
  const binary =
    ((hmac[offset] & 0x7f) << 24) |
    ((hmac[offset + 1] & 0xff) << 16) |
    ((hmac[offset + 2] & 0xff) << 8) |
    (hmac[offset + 3] & 0xff);

  const otp = (binary % 1_000_000).toString().padStart(6, '0');
  return {
    code: otp,
    formatted: `${otp.slice(0, 3)} ${otp.slice(3)}`,
    remainingSeconds,
  };
}

export function generateRandomBase32Secret(length = 32): string {
  const bytes = new Uint8Array(length);
  crypto.getRandomValues(bytes);
  let out = '';
  for (let i = 0; i < length; i++) {
    out += BASE32_ALPHABET[bytes[i] % BASE32_ALPHABET.length];
  }
  return out;
}
