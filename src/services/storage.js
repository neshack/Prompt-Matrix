import starterPrompts from '../data/starterPrompts.json';
import { CryptoService } from './crypto';

const STORAGE_KEYS = {
  PROMPTS: 'prompt_matrix_prompts_db',
  SETTINGS: 'prompt_matrix_settings',
  DB_LOCATION: 'prompt_matrix_custom_db_location',
  FAVORITES: 'prompt_matrix_favorites',
  CATEGORIES: 'prompt_matrix_custom_categories',
  MODELS: 'prompt_matrix_custom_models'
};

const DEFAULT_CATEGORIES = [
  'Coding', 
  'Analysis', 
  'Productivity', 
  'Writing', 
  'System Prompts', 
  'Marketing'
];

const DEFAULT_MODELS = [
  'Claude 3.5 Sonnet',
  'GPT-4o',
  'Codex',
  'OpenCode',
  'Gemini 1.5 Pro',
  'Ollama / DeepSeek',
  'Llama 3'
];

const DEFAULT_SETTINGS = {
  dbPath: 'Prompt Matrix/db',
  autoSave: true,
  themeMode: 'system',
  isEncryptionEnabled: false,
  masterPasswordHash: '',
  defaultModel: 'Claude 3.5 Sonnet'
};

/**
 * Service to manage local database, custom categories, AI models, custom directory storage, encryption, export and import JSON.
 */
export const StorageService = {
  /**
   * Get all stored prompts
   */
  getPrompts: () => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.PROMPTS);
      if (!data) {
        localStorage.setItem(STORAGE_KEYS.PROMPTS, JSON.stringify(starterPrompts));
        return starterPrompts;
      }
      return JSON.parse(data);
    } catch (err) {
      console.error('Error reading prompts from storage:', err);
      return starterPrompts;
    }
  },

  /**
   * Save all prompts
   */
  savePrompts: (prompts) => {
    try {
      localStorage.setItem(STORAGE_KEYS.PROMPTS, JSON.stringify(prompts));
      StorageService.updateLastSync();
      return true;
    } catch (err) {
      console.error('Error saving prompts:', err);
      return false;
    }
  },

  /**
   * Category Management (Add, Rename, Delete)
   */
  getCategories: () => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.CATEGORIES);
      return data ? JSON.parse(data) : DEFAULT_CATEGORIES;
    } catch {
      return DEFAULT_CATEGORIES;
    }
  },

  addCategory: (categoryName) => {
    const trimmed = categoryName.trim();
    if (!trimmed) return StorageService.getCategories();
    const categories = StorageService.getCategories();
    if (!categories.includes(trimmed)) {
      const updated = [...categories, trimmed];
      localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(updated));
      return updated;
    }
    return categories;
  },

  renameCategory: (oldName, newName) => {
    const trimmedOld = oldName.trim();
    const trimmedNew = newName.trim();
    if (!trimmedOld || !trimmedNew || trimmedOld === trimmedNew) {
      return StorageService.getCategories();
    }

    const categories = StorageService.getCategories();
    const updatedCategories = categories.map(c => c === trimmedOld ? trimmedNew : c);
    localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(updatedCategories));

    // Migrate prompts with old category name
    const prompts = StorageService.getPrompts();
    let migratedCount = 0;
    const updatedPrompts = prompts.map(p => {
      if (p.category === trimmedOld) {
        migratedCount++;
        return { ...p, category: trimmedNew, updatedAt: new Date().toISOString() };
      }
      return p;
    });

    if (migratedCount > 0) {
      StorageService.savePrompts(updatedPrompts);
    }

    return {
      categories: updatedCategories,
      migratedCount
    };
  },

  deleteCategory: (categoryName) => {
    const categories = StorageService.getCategories();
    const updated = categories.filter(c => c !== categoryName);
    localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(updated));
    return updated;
  },

  /**
   * AI Model Management (Add, Rename, Delete)
   */
  getModels: () => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.MODELS);
      return data ? JSON.parse(data) : DEFAULT_MODELS;
    } catch {
      return DEFAULT_MODELS;
    }
  },

  addModel: (modelName) => {
    const trimmed = modelName.trim();
    if (!trimmed) return StorageService.getModels();
    const models = StorageService.getModels();
    if (!models.includes(trimmed)) {
      const updated = [...models, trimmed];
      localStorage.setItem(STORAGE_KEYS.MODELS, JSON.stringify(updated));
      return updated;
    }
    return models;
  },

  renameModel: (oldName, newName) => {
    const trimmedOld = oldName.trim();
    const trimmedNew = newName.trim();
    if (!trimmedOld || !trimmedNew || trimmedOld === trimmedNew) {
      return StorageService.getModels();
    }

    const models = StorageService.getModels();
    const updatedModels = models.map(m => m === trimmedOld ? trimmedNew : m);
    localStorage.setItem(STORAGE_KEYS.MODELS, JSON.stringify(updatedModels));

    // Migrate prompts targetModels array
    const prompts = StorageService.getPrompts();
    let migratedCount = 0;
    const updatedPrompts = prompts.map(p => {
      if (Array.isArray(p.targetModels) && p.targetModels.includes(trimmedOld)) {
        migratedCount++;
        const newTargetModels = p.targetModels.map(m => m === trimmedOld ? trimmedNew : m);
        return { ...p, targetModels: newTargetModels, updatedAt: new Date().toISOString() };
      }
      return p;
    });

    if (migratedCount > 0) {
      StorageService.savePrompts(updatedPrompts);
    }

    return {
      models: updatedModels,
      migratedCount
    };
  },

  deleteModel: (modelName) => {
    const models = StorageService.getModels();
    const updated = models.filter(m => m !== modelName);
    localStorage.setItem(STORAGE_KEYS.MODELS, JSON.stringify(updated));
    return updated;
  },

  /**
   * Add a new prompt
   */
  addPrompt: (newPrompt) => {
    const prompts = StorageService.getPrompts();
    const promptWithMeta = {
      ...newPrompt,
      id: `prompt-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      usageCount: 0,
      rating: newPrompt.rating || 5,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    const updated = [promptWithMeta, ...prompts];
    StorageService.savePrompts(updated);
    return promptWithMeta;
  },

  /**
   * Update an existing prompt
   */
  updatePrompt: (id, updatedFields) => {
    const prompts = StorageService.getPrompts();
    const index = prompts.findIndex(p => p.id === id);
    if (index === -1) return null;

    prompts[index] = {
      ...prompts[index],
      ...updatedFields,
      updatedAt: new Date().toISOString()
    };
    StorageService.savePrompts(prompts);
    return prompts[index];
  },

  /**
   * Delete a prompt by ID
   */
  deletePrompt: (id) => {
    const prompts = StorageService.getPrompts();
    const filtered = prompts.filter(p => p.id !== id);
    StorageService.savePrompts(filtered);
    return filtered;
  },

  /**
   * Duplicate a prompt
   */
  duplicatePrompt: (id) => {
    const prompts = StorageService.getPrompts();
    const original = prompts.find(p => p.id === id);
    if (!original) return null;

    const copy = {
      ...original,
      id: `prompt-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      title: `${original.title} (Copia)`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    const updated = [copy, ...prompts];
    StorageService.savePrompts(updated);
    return copy;
  },

  /**
   * Toggle favorite prompt status
   */
  toggleFavorite: (id) => {
    const favorites = StorageService.getFavorites();
    const exists = favorites.includes(id);
    const updated = exists ? favorites.filter(favId => favId !== id) : [...favorites, id];
    localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(updated));
    return updated;
  },

  getFavorites: () => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.FAVORITES);
      return data ? JSON.parse(data) : ['prompt-codex-1', 'prompt-claude-1'];
    } catch {
      return ['prompt-codex-1', 'prompt-claude-1'];
    }
  },

  /**
   * Increment usage count for prompt
   */
  incrementUsage: (id) => {
    const prompts = StorageService.getPrompts();
    const prompt = prompts.find(p => p.id === id);
    if (prompt) {
      StorageService.updatePrompt(id, { usageCount: (prompt.usageCount || 0) + 1 });
    }
  },

  /**
   * Custom Database Directory Location settings
   */
  getDbLocation: () => {
    return localStorage.getItem(STORAGE_KEYS.DB_LOCATION) || DEFAULT_SETTINGS.dbPath;
  },

  setDbLocation: (path) => {
    localStorage.setItem(STORAGE_KEYS.DB_LOCATION, path);
    StorageService.updateLastSync();
  },

  getSettings: () => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      return data ? { ...DEFAULT_SETTINGS, ...JSON.parse(data) } : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  },

  saveSettings: (settings) => {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  },

  updateLastSync: () => {
    const settings = StorageService.getSettings();
    settings.lastSync = new Date().toISOString();
    StorageService.saveSettings(settings);
  },

  /**
   * EXPORT COMPLETE DATABASE & CONFIGURATION
   */
  exportToJson: async (password = null) => {
    const prompts = StorageService.getPrompts();
    const categories = StorageService.getCategories();
    const models = StorageService.getModels();
    const settings = StorageService.getSettings();
    const dbLocation = StorageService.getDbLocation();
    const favorites = StorageService.getFavorites();

    const plainData = {
      app: "Prompt Matrix",
      version: "1.0.0",
      exportedAt: new Date().toISOString(),
      config: {
        dbLocation,
        settings,
        categories,
        models,
        favoritesCount: favorites.length,
        totalPrompts: prompts.length
      },
      favorites,
      categories,
      models,
      prompts
    };

    let contentToDownload = JSON.stringify(plainData, null, 2);
    let fileName = `prompt-matrix-export-${new Date().toISOString().slice(0, 10)}.json`;

    if (password && password.trim().length > 0) {
      contentToDownload = await CryptoService.encrypt(contentToDownload, password.trim());
      fileName = `prompt-matrix-export-encrypted-${new Date().toISOString().slice(0, 10)}.json`;
    }

    const blob = new Blob([contentToDownload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    return plainData;
  },

  /**
   * IMPORT DATABASE & CONFIGURATION FROM JSON
   */
  importFromJsonString: async (rawString, password = null, mode = 'merge') => {
    try {
      let jsonContent = rawString;

      if (CryptoService.isEncrypted(rawString)) {
        if (!password) {
          throw new Error('El archivo está encriptado. Requiere contraseña para desencriptar.');
        }
        jsonContent = await CryptoService.decrypt(rawString, password);
      }

      const parsed = JSON.parse(jsonContent);

      if (!parsed || (!parsed.prompts && !Array.isArray(parsed))) {
        throw new Error('Formato JSON inválido. No contiene prompts válidos.');
      }

      const importedPrompts = Array.isArray(parsed) ? parsed : parsed.prompts;
      const currentPrompts = StorageService.getPrompts();

      let finalPrompts = [];
      if (mode === 'overwrite') {
        finalPrompts = importedPrompts;
      } else {
        const existingMap = new Map(currentPrompts.map(p => [p.id, p]));
        importedPrompts.forEach(p => {
          const id = p.id || `prompt-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`;
          existingMap.set(id, { ...p, id });
        });
        finalPrompts = Array.from(existingMap.values());
      }

      StorageService.savePrompts(finalPrompts);

      if (parsed.categories && Array.isArray(parsed.categories)) {
        localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(parsed.categories));
      }
      if (parsed.models && Array.isArray(parsed.models)) {
        localStorage.setItem(STORAGE_KEYS.MODELS, JSON.stringify(parsed.models));
      }
      if (parsed.config?.dbLocation) {
        StorageService.setDbLocation(parsed.config.dbLocation);
      }
      if (parsed.favorites && Array.isArray(parsed.favorites)) {
        localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(parsed.favorites));
      }

      return {
        success: true,
        count: importedPrompts.length,
        totalNow: finalPrompts.length
      };
    } catch (err) {
      console.error('Error importing JSON:', err);
      return {
        success: false,
        error: err.message || 'Error al procesar el archivo JSON.'
      };
    }
  },

  /**
   * Reset database to factory default
   */
  resetToDefault: () => {
    localStorage.setItem(STORAGE_KEYS.PROMPTS, JSON.stringify(starterPrompts));
    localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(['prompt-codex-1', 'prompt-claude-1']));
    localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(DEFAULT_CATEGORIES));
    localStorage.setItem(STORAGE_KEYS.MODELS, JSON.stringify(DEFAULT_MODELS));
    return starterPrompts;
  },

  /**
   * Storage metrics
   */
  getStorageStats: () => {
    const prompts = StorageService.getPrompts();
    const rawData = localStorage.getItem(STORAGE_KEYS.PROMPTS) || '';
    const sizeInBytes = new Blob([rawData]).size;
    const sizeInKB = (sizeInBytes / 1024).toFixed(2);
    const settings = StorageService.getSettings();

    return {
      totalPrompts: prompts.length,
      sizeInKB: `${sizeInKB} KB`,
      dbLocation: StorageService.getDbLocation(),
      lastSync: settings.lastSync || 'Nunca',
      productionReadyCount: prompts.filter(p => p.status === 'production').length,
      categoriesCount: StorageService.getCategories().length
    };
  }
};
