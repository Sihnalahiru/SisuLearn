// Lightweight Parent PIN hashing using Web Crypto SHA-256 (never store raw PIN)

const SALT = 'sisulearn10::parent-lock::v1::';

export async function hashParentPin(pin: string): Promise<string> {
  const clean = pin.trim();
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const encoder = new TextEncoder();
    const data = encoder.encode(SALT + clean);
    const buffer = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(buffer))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  // Fallback deterministic digest if Web Crypto is unavailable in insecure context
  let h = 2166136261;
  const str = SALT + clean;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return `fnv1a_${(h >>> 0).toString(16).padStart(8, '0')}`;
}

export const DEFAULT_PARENT_PIN = '881125';
export const DEFAULT_WHATSAPP_PHONE = '+94712500564';
