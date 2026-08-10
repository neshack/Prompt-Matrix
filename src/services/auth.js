/**
 * Authentication and Security Manager for Master Password and Recovery Codes.
 */

const AUTH_KEYS = {
  MASTER_PASSWORD_HASH: 'prompt_matrix_master_pwd_hash',
  RECOVERY_CODES: 'prompt_matrix_recovery_codes',
  IS_LOCKED: 'prompt_matrix_is_locked'
};

/**
 * Hash a password using SHA-256
 */
async function hashPassword(password) {
  const msgUint8 = new TextEncoder().encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-256', msgUint8);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

/**
 * Generate 5 Emergency Security Recovery Codes (Format: PMX-XXXX-XXXX)
 */
function generateRecoveryCodes() {
  const codes = [];
  for (let i = 0; i < 5; i++) {
    const part1 = Math.floor(1000 + Math.random() * 9000);
    const part2 = Math.random().toString(36).substring(2, 6).toUpperCase();
    codes.push(`PMX-${part1}-${part2}`);
  }
  return codes;
}

export const AuthService = {
  /**
   * Check if a master password is configured
   */
  hasMasterPassword: () => {
    return Boolean(localStorage.getItem(AUTH_KEYS.MASTER_PASSWORD_HASH));
  },

  /**
   * Set or update Master Password and generate 5 Emergency Recovery Codes
   */
  setMasterPassword: async (password) => {
    if (!password || password.trim().length === 0) {
      // Remove password protection
      localStorage.removeItem(AUTH_KEYS.MASTER_PASSWORD_HASH);
      localStorage.removeItem(AUTH_KEYS.RECOVERY_CODES);
      localStorage.removeItem(AUTH_KEYS.IS_LOCKED);
      return { success: true, recoveryCodes: [] };
    }

    const hash = await hashPassword(password.trim());
    const recoveryCodes = generateRecoveryCodes();

    localStorage.setItem(AUTH_KEYS.MASTER_PASSWORD_HASH, hash);
    localStorage.setItem(AUTH_KEYS.RECOVERY_CODES, JSON.stringify(recoveryCodes));
    localStorage.setItem(AUTH_KEYS.IS_LOCKED, 'false');

    return {
      success: true,
      recoveryCodes
    };
  },

  /**
   * Verify password input against master hash
   */
  verifyPassword: async (passwordInput) => {
    const storedHash = localStorage.getItem(AUTH_KEYS.MASTER_PASSWORD_HASH);
    if (!storedHash) return true; // No password set

    const inputHash = await hashPassword(passwordInput.trim());
    return inputHash === storedHash;
  },

  /**
   * Verify and consume an emergency recovery code
   */
  verifyRecoveryCode: (codeInput) => {
    try {
      const storedCodes = JSON.parse(localStorage.getItem(AUTH_KEYS.RECOVERY_CODES) || '[]');
      const normalizedInput = codeInput.trim().toUpperCase();

      const index = storedCodes.findIndex(c => c === normalizedInput);
      if (index !== -1) {
        // Single-use recovery code match: consume it!
        const remaining = storedCodes.filter((_, i) => i !== index);
        localStorage.setItem(AUTH_KEYS.RECOVERY_CODES, JSON.stringify(remaining));
        
        // Unlock session
        localStorage.setItem(AUTH_KEYS.IS_LOCKED, 'false');

        return {
          success: true,
          remainingCodes: remaining.length
        };
      }
      return { success: false, error: 'Código de seguridad inválido o ya utilizado.' };
    } catch (err) {
      return { success: false, error: 'Error al verificar el código.' };
    }
  },

  /**
   * Get active recovery codes list
   */
  getRecoveryCodes: () => {
    try {
      return JSON.parse(localStorage.getItem(AUTH_KEYS.RECOVERY_CODES) || '[]');
    } catch {
      return [];
    }
  },

  /**
   * Lock session state
   */
  lockSession: () => {
    if (AuthService.hasMasterPassword()) {
      localStorage.setItem(AUTH_KEYS.IS_LOCKED, 'true');
    }
  },

  /**
   * Unlock session state
   */
  unlockSession: () => {
    localStorage.setItem(AUTH_KEYS.IS_LOCKED, 'false');
  },

  /**
   * Check if currently locked
   */
  isLocked: () => {
    if (!AuthService.hasMasterPassword()) return false;
    return localStorage.getItem(AUTH_KEYS.IS_LOCKED) === 'true';
  }
};
