/**
 * Utility service for AES-GCM encryption and decryption using Web Crypto API.
 * Allows encrypting JSON data and exports with a user master password.
 */

async function getPasswordKey(password, salt) {
  const enc = new TextEncoder();
  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    enc.encode(password),
    'PBKDF2',
    false,
    ['deriveKey']
  );
  return crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt: salt,
      iterations: 100000,
      hash: 'SHA-256'
    },
    keyMaterial,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
}

export const CryptoService = {
  /**
   * Encrypt plain text or JSON string with password using AES-256-GCM
   */
  encrypt: async (textData, password) => {
    try {
      const enc = new TextEncoder();
      const salt = crypto.getRandomValues(new Uint8Array(16));
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const key = await getPasswordKey(password, salt);

      const encrypted = await crypto.subtle.encrypt(
        { name: 'AES-GCM', iv: iv },
        key,
        enc.encode(textData)
      );

      // Return JSON containing base64 payloads
      const payload = {
        encrypted: true,
        algorithm: 'AES-256-GCM',
        salt: btoa(String.fromCharCode(...salt)),
        iv: btoa(String.fromCharCode(...iv)),
        ciphertext: btoa(String.fromCharCode(...new Uint8Array(encrypted)))
      };

      return JSON.stringify(payload, null, 2);
    } catch (err) {
      console.error('Encryption error:', err);
      throw new Error('Error al encriptar los datos. Verifica la contraseña.');
    }
  },

  /**
   * Decrypt payload string with password
   */
  decrypt: async (encryptedPayloadString, password) => {
    try {
      const payload = typeof encryptedPayloadString === 'string' 
        ? JSON.parse(encryptedPayloadString) 
        : encryptedPayloadString;

      if (!payload || !payload.ciphertext || !payload.iv || !payload.salt) {
        throw new Error('Formato encriptado no válido.');
      }

      const salt = Uint8Array.from(atob(payload.salt), c => c.charCodeAt(0));
      const iv = Uint8Array.from(atob(payload.iv), c => c.charCodeAt(0));
      const ciphertext = Uint8Array.from(atob(payload.ciphertext), c => c.charCodeAt(0));

      const key = await getPasswordKey(password, salt);
      const decrypted = await crypto.subtle.decrypt(
        { name: 'AES-GCM', iv: iv },
        key,
        ciphertext
      );

      const dec = new TextDecoder();
      return dec.decode(decrypted);
    } catch (err) {
      console.error('Decryption error:', err);
      throw new Error('Contraseña incorrecta o archivo encriptado dañado.');
    }
  },

  /**
   * Check if a payload is encrypted
   */
  isEncrypted: (data) => {
    try {
      const parsed = typeof data === 'string' ? JSON.parse(data) : data;
      return Boolean(parsed && parsed.encrypted && parsed.ciphertext);
    } catch {
      return false;
    }
  }
};
