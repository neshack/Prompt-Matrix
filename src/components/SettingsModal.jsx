import React, { useState, useEffect } from 'react';
import { 
  X, 
  Settings, 
  Lock, 
  Download, 
  Upload, 
  HardDrive, 
  ShieldCheck, 
  Save, 
  Plus,
  Trash2,
  FolderPlus,
  Cpu,
  Edit2,
  Check,
  Key,
  Copy,
  Palette,
  FolderOpen,
  Bot,
  Sparkles
} from 'lucide-react';
import { StorageService } from '../services/storage';
import { CryptoService } from '../services/crypto';
import { AuthService } from '../services/auth';
import { VSCODE_THEMES } from '../services/theme';
import { AIProviderService } from '../services/aiProvider';

export const SettingsModal = ({
  isOpen,
  onClose,
  themeMode,
  onThemeChange,
  currentDbPath,
  onSaveDbPath,
  onExportJson,
  onImportJsonString,
  onResetDefault,
  stats,
  showToast,
  onDataChanged
}) => {
  const [activeTab, setActiveTab] = useState('categories');
  const [customPath, setCustomPath] = useState(currentDbPath);
  
  // Categories state
  const [categoriesList, setCategoriesList] = useState([]);
  const [newCategoryInput, setNewCategoryInput] = useState('');
  const [editingCategory, setEditingCategory] = useState(null);

  // Models state
  const [modelsList, setModelsList] = useState([]);
  const [newModelInput, setNewModelInput] = useState('');
  const [editingModel, setEditingModel] = useState(null);

  // Custom AI Provider state (e.g. Agnes AI)
  const [aiConfig, setAiConfig] = useState({
    providerName: 'Agnes AI',
    baseUrl: 'https://api.agnes.ai/v1',
    apiKey: '',
    modelId: 'agnes-pro-v1',
    systemPrompt: ''
  });

  // Master Password Security state
  const [masterPasswordInput, setMasterPasswordInput] = useState('');
  const [generatedRecoveryCodes, setGeneratedRecoveryCodes] = useState([]);
  const [hasPasswordSet, setHasPasswordSet] = useState(false);

  // Encryption state for Export
  const [exportPassword, setExportPassword] = useState('');
  const [useEncryptionForExport, setUseEncryptionForExport] = useState(false);

  // Import state
  const [importJsonText, setImportJsonText] = useState('');
  const [importPassword, setImportPassword] = useState('');
  const [importMode, setImportMode] = useState('merge');
  const [isImportEncrypted, setIsImportEncrypted] = useState(false);

  useEffect(() => {
    setCustomPath(currentDbPath);
    if (isOpen) {
      setCategoriesList(StorageService.getCategories());
      setModelsList(StorageService.getModels());
      setHasPasswordSet(AuthService.hasMasterPassword());
      setGeneratedRecoveryCodes(AuthService.getRecoveryCodes());
      setAiConfig(AIProviderService.getAIConfig());
    }
  }, [currentDbPath, isOpen]);

  if (!isOpen) return null;

  // AI Provider Config Handler
  const handleSaveAIConfig = (e) => {
    e.preventDefault();
    AIProviderService.saveAIConfig(aiConfig);
    showToast('Configuración del Proveedor de IA guardada.', 'success');
  };

  // Native Directory Picker Dialog Handler
  const handleOpenFolderPicker = async () => {
    try {
      if (window.require) {
        const { ipcRenderer } = window.require('electron');
        const selectedPath = await ipcRenderer.invoke('select-db-directory');
        if (selectedPath) {
          setCustomPath(selectedPath);
          onSaveDbPath(selectedPath);
          showToast('Ubicación de base de datos actualizada.', 'success');
        }
      } else {
        showToast('Para navegar por directorios del sistema, ejecuta la aplicación nativa.', 'info');
      }
    } catch (err) {
      console.error('Folder picker error:', err);
      showToast('Error al abrir el explorador de archivos.', 'error');
    }
  };

  // Category Handlers
  const handleAddCategory = (e) => {
    e.preventDefault();
    if (!newCategoryInput.trim()) return;
    const updated = StorageService.addCategory(newCategoryInput.trim());
    setCategoriesList(updated);
    setNewCategoryInput('');
    showToast('Categoría agregada correctamente.', 'success');
    if (onDataChanged) onDataChanged();
  };

  const handleSaveRenameCategory = () => {
    if (!editingCategory || !editingCategory.newName.trim()) return;
    const res = StorageService.renameCategory(editingCategory.oldName, editingCategory.newName.trim());
    setCategoriesList(res.categories);
    setEditingCategory(null);
    showToast(`Categoría renombrada. Se actualizaron ${res.migratedCount} prompts.`, 'success');
    if (onDataChanged) onDataChanged();
  };

  const handleDeleteCategory = (cat) => {
    const updated = StorageService.deleteCategory(cat);
    setCategoriesList(updated);
    showToast('Categoría eliminada.', 'info');
    if (onDataChanged) onDataChanged();
  };

  // Model Handlers
  const handleAddModel = (e) => {
    e.preventDefault();
    if (!newModelInput.trim()) return;
    const updated = StorageService.addModel(newModelInput.trim());
    setModelsList(updated);
    setNewModelInput('');
    showToast('Modelo de IA agregado.', 'success');
    if (onDataChanged) onDataChanged();
  };

  const handleSaveRenameModel = () => {
    if (!editingModel || !editingModel.newName.trim()) return;
    const res = StorageService.renameModel(editingModel.oldName, editingModel.newName.trim());
    setModelsList(res.models);
    setEditingModel(null);
    showToast(`Modelo de IA renombrado. Se actualizaron ${res.migratedCount} prompts.`, 'success');
    if (onDataChanged) onDataChanged();
  };

  const handleDeleteModel = (model) => {
    const updated = StorageService.deleteModel(model);
    setModelsList(updated);
    showToast('Modelo eliminado.', 'info');
    if (onDataChanged) onDataChanged();
  };

  // Master Password Setup
  const handleSaveMasterPassword = async (e) => {
    e.preventDefault();
    const res = await AuthService.setMasterPassword(masterPasswordInput);
    if (res.success) {
      setHasPasswordSet(AuthService.hasMasterPassword());
      setGeneratedRecoveryCodes(res.recoveryCodes);
      setMasterPasswordInput('');
      showToast(
        res.recoveryCodes.length > 0
          ? 'Contraseña Maestra y 5 Códigos de Seguridad generados.'
          : 'Protección por contraseña deshabilitada.',
        'success'
      );
      if (onDataChanged) onDataChanged();
    }
  };

  const handleCopyRecoveryCodes = () => {
    const text = `PROMPT MATRIX - CÓDIGOS DE SEGURIDAD DE EMERGENCIA\n\n` +
      generatedRecoveryCodes.map((c, i) => `${i + 1}. ${c}`).join('\n') +
      `\n\nGuarda estos códigos en un lugar seguro para desbloquear tu aplicación si olvidas tu contraseña.`;
    navigator.clipboard.writeText(text);
    showToast('Códigos de seguridad copiados al portapapeles.', 'success');
  };

  const handleSavePath = (e) => {
    e.preventDefault();
    if (!customPath.trim()) return;
    onSaveDbPath(customPath);
    showToast('Ubicación de directorio DB guardada correctamente.', 'success');
  };

  const handleExportWithEncryption = async () => {
    try {
      const pwd = useEncryptionForExport ? exportPassword : null;
      if (useEncryptionForExport && (!pwd || pwd.trim().length === 0)) {
        showToast('Ingresa una contraseña para encriptar la exportación.', 'error');
        return;
      }
      await StorageService.exportToJson(pwd);
      showToast(useEncryptionForExport ? 'Exportación encriptada generada exitosamente.' : 'Base de datos exportada en formato JSON.', 'success');
    } catch (err) {
      showToast(err.message || 'Error al exportar.', 'error');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in select-none">
      <div className="theme-app-panel border theme-app-border w-full max-w-4xl max-h-[90vh] rounded-2xl shadow-2xl overflow-hidden flex flex-col transition-colors">
        
        {/* Header */}
        <div className="px-6 py-4 border-b theme-app-border flex items-center justify-between theme-app-card">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#107C10] text-white flex items-center justify-center font-bold">
              <Settings className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold theme-app-text">
                Pantalla de Configuración
              </h2>
              <p className="text-xs opacity-60 theme-app-text">
                Proveedores de IA (Agnes AI), temas de VS Code, categorías, encriptación y directorios
              </p>
            </div>
          </div>

          <button 
            onClick={onClose}
            className="p-1.5 opacity-60 hover:opacity-100 theme-app-text rounded-lg transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b theme-app-border theme-app-card px-6 overflow-x-auto">
          {[
            { id: 'categories', label: 'Categorías & Modelos', icon: FolderPlus },
            { id: 'aiprovider', label: 'Proveedor IA & Agnes AI', icon: Bot },
            { id: 'storage', label: 'Directorio Base Datos', icon: HardDrive },
            { id: 'theme', label: '10 Temas VS Code IDE', icon: Palette },
            { id: 'security', label: 'Contraseña & Códigos', icon: Lock },
            { id: 'backup', label: 'Importar / Exportar JSON', icon: Download }
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-3 text-xs font-bold border-b-2 transition-all flex items-center gap-2 whitespace-nowrap ${
                  isActive
                    ? 'border-[#107C10] text-[#107C10] dark:text-[#00D757]'
                    : 'border-transparent opacity-60 hover:opacity-100 theme-app-text'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Body Content */}
        <div className="flex-1 overflow-y-auto p-6 text-xs theme-app-text">
          
          {/* TAB 1: Categories & Models */}
          {activeTab === 'categories' && (
            <div className="space-y-6">
              
              {/* Category Config */}
              <div className="p-4 theme-app-card border theme-app-border rounded-xl space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider flex items-center gap-2 theme-app-text">
                  <FolderPlus className="w-4 h-4 text-[#107C10] dark:text-[#00D757]" /> Editar o Agregar Categorías ({categoriesList.length})
                </h3>

                <form onSubmit={handleAddCategory} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={newCategoryInput}
                    onChange={(e) => setNewCategoryInput(e.target.value)}
                    placeholder="Nueva categoría..."
                    className="flex-1 px-3 py-2 theme-app-panel border theme-app-border rounded-xl text-xs theme-app-text"
                  />
                  <button
                    type="submit"
                    className="px-3.5 py-2 bg-[#107C10] hover:bg-[#0E9F6E] text-white text-xs font-bold rounded-xl transition-all flex items-center gap-1.5"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Agregar</span>
                  </button>
                </form>

                <div className="space-y-2 pt-1">
                  {categoriesList.map(cat => {
                    const isEditing = editingCategory?.oldName === cat;
                    return (
                      <div key={cat} className="flex items-center justify-between p-2.5 theme-app-panel border theme-app-border rounded-xl text-xs font-semibold">
                        {isEditing ? (
                          <div className="flex items-center gap-2 flex-1 mr-2">
                            <input
                              type="text"
                              value={editingCategory.newName}
                              onChange={(e) => setEditingCategory({ ...editingCategory, newName: e.target.value })}
                              className="flex-1 px-2.5 py-1 theme-app-card border border-[#107C10] rounded-lg text-xs font-bold theme-app-text"
                              autoFocus
                            />
                            <button
                              type="button"
                              onClick={handleSaveRenameCategory}
                              className="p-1 bg-[#107C10] text-white rounded-lg"
                            >
                              <Check className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setEditingCategory(null)}
                              className="p-1 opacity-60 theme-app-text rounded-lg"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ) : (
                          <>
                            <span className="theme-app-text font-bold">{cat}</span>
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => setEditingCategory({ oldName: cat, newName: cat })}
                                className="p-1 opacity-50 hover:opacity-100 theme-app-text hover:text-[#107C10] rounded"
                              >
                                <Edit2 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteCategory(cat)}
                                className="p-1 opacity-50 hover:opacity-100 text-rose-500 rounded"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Models Config */}
              <div className="p-4 theme-app-card border theme-app-border rounded-xl space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider flex items-center gap-2 theme-app-text">
                  <Cpu className="w-4 h-4 text-[#00D757]" /> Editar o Agregar Modelos de IA ({modelsList.length})
                </h3>

                <form onSubmit={handleAddModel} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={newModelInput}
                    onChange={(e) => setNewModelInput(e.target.value)}
                    placeholder="Nuevo Modelo de IA..."
                    className="flex-1 px-3 py-2 theme-app-panel border theme-app-border rounded-xl text-xs theme-app-text"
                  />
                  <button
                    type="submit"
                    className="px-3.5 py-2 bg-[#107C10] hover:bg-[#0E9F6E] text-white text-xs font-bold rounded-xl transition-all flex items-center gap-1.5"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Agregar</span>
                  </button>
                </form>

                <div className="space-y-2 pt-1">
                  {modelsList.map(m => {
                    const isEditing = editingModel?.oldName === m;
                    return (
                      <div key={m} className="flex items-center justify-between p-2.5 theme-app-panel border theme-app-border rounded-xl text-xs font-semibold">
                        {isEditing ? (
                          <div className="flex items-center gap-2 flex-1 mr-2">
                            <input
                              type="text"
                              value={editingModel.newName}
                              onChange={(e) => setEditingModel({ ...editingModel, newName: e.target.value })}
                              className="flex-1 px-2.5 py-1 theme-app-card border border-[#107C10] rounded-lg text-xs font-bold theme-app-text"
                              autoFocus
                            />
                            <button
                              type="button"
                              onClick={handleSaveRenameModel}
                              className="p-1 bg-[#107C10] text-white rounded-lg"
                            >
                              <Check className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setEditingModel(null)}
                              className="p-1 opacity-60 theme-app-text rounded-lg"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ) : (
                          <>
                            <span className="theme-app-text font-bold">{m}</span>
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => setEditingModel({ oldName: m, newName: m })}
                                className="p-1 opacity-50 hover:opacity-100 theme-app-text hover:text-[#107C10] rounded"
                              >
                                <Edit2 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteModel(m)}
                                className="p-1 opacity-50 hover:opacity-100 text-rose-500 rounded"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: Custom AI Provider & System Prompt (e.g. Agnes AI) */}
          {activeTab === 'aiprovider' && (
            <form onSubmit={handleSaveAIConfig} className="space-y-5">
              <div className="p-4 theme-app-card border theme-app-border rounded-xl space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider flex items-center gap-2 theme-app-text">
                  <Bot className="w-4 h-4 text-[#107C10] dark:text-[#00D757]" /> Configuración del Proveedor de IA (Agnes AI / Custom)
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold mb-1 theme-app-text">Nombre del Proveedor</label>
                    <input
                      type="text"
                      value={aiConfig.providerName}
                      onChange={(e) => setAiConfig({ ...aiConfig, providerName: e.target.value })}
                      placeholder="Agnes AI"
                      className="w-full px-3 py-2 theme-app-panel border theme-app-border rounded-xl text-xs theme-app-text font-semibold"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold mb-1 theme-app-text">ID del Modelo de IA</label>
                    <input
                      type="text"
                      value={aiConfig.modelId}
                      onChange={(e) => setAiConfig({ ...aiConfig, modelId: e.target.value })}
                      placeholder="agnes-pro-v1"
                      className="w-full px-3 py-2 theme-app-panel border theme-app-border rounded-xl text-xs theme-app-text font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold mb-1 theme-app-text">URL Base del API Endpoint</label>
                  <input
                    type="text"
                    value={aiConfig.baseUrl}
                    onChange={(e) => setAiConfig({ ...aiConfig, baseUrl: e.target.value })}
                    placeholder="https://api.agnes.ai/v1"
                    className="w-full px-3.5 py-2 theme-app-panel border theme-app-border rounded-xl text-xs theme-app-text font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold mb-1 theme-app-text">API Key / Token de Acceso</label>
                  <input
                    type="password"
                    value={aiConfig.apiKey}
                    onChange={(e) => setAiConfig({ ...aiConfig, apiKey: e.target.value })}
                    placeholder="sk-agnes-..."
                    className="w-full px-3.5 py-2 theme-app-panel border theme-app-border rounded-xl text-xs theme-app-text font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold mb-1 theme-app-text flex items-center justify-between">
                    <span>System Prompt Personalizado para el Wizard</span>
                    <span className="text-[10px] opacity-60">Instrucciones para la IA al transformar prompts</span>
                  </label>
                  <textarea
                    rows={6}
                    value={aiConfig.systemPrompt}
                    onChange={(e) => setAiConfig({ ...aiConfig, systemPrompt: e.target.value })}
                    placeholder="Instrucciones para la IA..."
                    className="w-full px-3.5 py-2 theme-app-panel border theme-app-border rounded-xl text-xs font-mono theme-app-text leading-relaxed"
                  />
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-[#107C10] hover:bg-[#0E9F6E] text-white font-bold rounded-xl transition-all shadow-md flex items-center gap-1.5"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Guardar Configuración de IA</span>
                  </button>
                </div>
              </div>
            </form>
          )}

          {/* TAB 3: Custom Storage Directory */}
          {activeTab === 'storage' && (
            <div className="space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3 theme-app-card border theme-app-border rounded-xl space-y-1">
                  <span className="text-[10px] font-bold opacity-60 uppercase">Prompts Totales</span>
                  <p className="text-xl font-extrabold theme-app-text">{stats.totalPrompts}</p>
                </div>
                <div className="p-3 theme-app-card border theme-app-border rounded-xl space-y-1">
                  <span className="text-[10px] font-bold opacity-60 uppercase">Tamaño en Disco</span>
                  <p className="text-xl font-extrabold text-[#107C10] dark:text-[#00D757]">{stats.sizeInKB}</p>
                </div>
                <div className="p-3 theme-app-card border theme-app-border rounded-xl space-y-1">
                  <span className="text-[10px] font-bold opacity-60 uppercase">Último Guardado</span>
                  <p className="text-xs font-mono text-[#107C10] dark:text-[#00D757] truncate">{stats.lastSync}</p>
                </div>
              </div>

              <form onSubmit={handleSavePath} className="p-4 theme-app-card border theme-app-border rounded-xl space-y-4">
                <label className="block text-xs font-bold uppercase tracking-wider flex items-center justify-between theme-app-text">
                  <span className="flex items-center gap-2">
                    <HardDrive className="w-4 h-4 text-[#107C10] dark:text-[#00D757]" /> Ruta de la Base de Datos Local
                  </span>
                </label>
                
                <p className="text-[11px] opacity-70 leading-relaxed">
                  Puedes seleccionar cualquier directorio o carpeta en tu disco duro para almacenar la base de datos de prompts.
                </p>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                  <input
                    type="text"
                    value={customPath}
                    onChange={(e) => setCustomPath(e.target.value)}
                    className="flex-1 px-3.5 py-2.5 theme-app-panel border theme-app-border rounded-xl text-xs font-mono theme-app-text focus:outline-none focus:border-[#107C10]"
                    placeholder="/Users/usuario/PromptDatabase"
                  />

                  {/* Native Folder Dialog Browser Button */}
                  <button
                    type="button"
                    onClick={handleOpenFolderPicker}
                    className="px-4 py-2.5 bg-slate-200 dark:bg-slate-800 hover:bg-[#107C10] hover:text-white text-slate-800 dark:text-slate-200 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-2 shadow-sm"
                    title="Abrir explorador nativo para seleccionar carpeta"
                  >
                    <FolderOpen className="w-4 h-4" />
                    <span>Examinar...</span>
                  </button>

                  <button
                    type="submit"
                    className="px-4 py-2.5 bg-[#107C10] hover:bg-[#0E9F6E] text-white text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-md"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Guardar Ruta</span>
                  </button>
                </div>
              </form>

            </div>
          )}

          {/* TAB 4: 10 VS Code IDE Themes Gallery */}
          {activeTab === 'theme' && (
            <div className="space-y-6">
              
              {/* Dark Themes (5) */}
              <div className="space-y-3">
                <h4 className="font-bold theme-app-text flex items-center gap-2 text-xs">
                  🌙 5 Temas Oscuros de VS Code IDE
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {Object.values(VSCODE_THEMES).filter(t => t.type === 'dark').map(t => {
                    const selected = themeMode === t.id;
                    return (
                      <button
                        key={t.id}
                        onClick={() => onThemeChange(t.id)}
                        className={`p-3.5 rounded-xl border text-left flex flex-col justify-between space-y-2 transition-all ${
                          selected
                            ? 'border-[#107C10] bg-[#107C10]/15 ring-2 ring-[#107C10] font-bold shadow-sm'
                            : 'theme-app-card border theme-app-border'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold theme-app-text text-xs">{t.name}</span>
                          {selected && <Check className="w-4 h-4 text-[#107C10] dark:text-[#00D757]" />}
                        </div>
                        <div className="flex items-center gap-1.5">
                          <div className="w-4 h-4 rounded-full border border-white/20" style={{ backgroundColor: t.bg }} title="Color de Fondo"></div>
                          <div className="w-4 h-4 rounded-full border border-white/20" style={{ backgroundColor: t.panel }} title="Color de Panel"></div>
                          <div className="w-4 h-4 rounded-full border border-white/20" style={{ backgroundColor: t.card }} title="Color de Tarjeta"></div>
                          <div className="w-4 h-4 rounded-full border border-white/20" style={{ backgroundColor: t.accent }} title="Color de Acento"></div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Light Themes (5) */}
              <div className="space-y-3 pt-4 border-t theme-app-border">
                <h4 className="font-bold theme-app-text flex items-center gap-2 text-xs">
                  ☀️ 5 Temas Luminosos de VS Code IDE
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {Object.values(VSCODE_THEMES).filter(t => t.type === 'light').map(t => {
                    const selected = themeMode === t.id;
                    return (
                      <button
                        key={t.id}
                        onClick={() => onThemeChange(t.id)}
                        className={`p-3.5 rounded-xl border text-left flex flex-col justify-between space-y-2 transition-all ${
                          selected
                            ? 'border-[#107C10] bg-[#107C10]/15 ring-2 ring-[#107C10] font-bold shadow-sm'
                            : 'theme-app-card border theme-app-border'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold theme-app-text text-xs">{t.name}</span>
                          {selected && <Check className="w-4 h-4 text-[#107C10] dark:text-[#00D757]" />}
                        </div>
                        <div className="flex items-center gap-1.5">
                          <div className="w-4 h-4 rounded-full border border-black/10" style={{ backgroundColor: t.bg }} title="Color de Fondo"></div>
                          <div className="w-4 h-4 rounded-full border border-black/10" style={{ backgroundColor: t.panel }} title="Color de Panel"></div>
                          <div className="w-4 h-4 rounded-full border border-black/10" style={{ backgroundColor: t.card }} title="Color de Tarjeta"></div>
                          <div className="w-4 h-4 rounded-full border border-black/10" style={{ backgroundColor: t.accent }} title="Color de Acento"></div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

            </div>
          )}

          {/* TAB 5: Security */}
          {activeTab === 'security' && (
            <div className="space-y-6">
              <form onSubmit={handleSaveMasterPassword} className="p-4 theme-app-card border theme-app-border rounded-xl space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider flex items-center gap-2 theme-app-text">
                  <Lock className="w-4 h-4 text-[#107C10] dark:text-[#00D757]" /> Contraseña Maestra de la Aplicación
                </h3>
                <input
                  type="password"
                  value={masterPasswordInput}
                  onChange={(e) => setMasterPasswordInput(e.target.value)}
                  placeholder={hasPasswordSet ? 'Nueva contraseña (o déjalo en blanco para quitar)' : 'Escribe tu contraseña maestra...'}
                  className="w-full px-3.5 py-2 theme-app-panel border theme-app-border rounded-xl text-xs font-mono theme-app-text"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#107C10] hover:bg-[#0E9F6E] text-white text-xs font-bold rounded-xl"
                >
                  Guardar Contraseña
                </button>
              </form>

              {generatedRecoveryCodes.length > 0 && (
                <div className="p-4 bg-amber-50 dark:bg-amber-950/40 border border-amber-500/30 rounded-xl space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-amber-900 dark:text-amber-300 flex items-center gap-2 text-xs">
                      <Key className="w-4 h-4 text-amber-500" /> 5 Códigos de Seguridad de Emergencia
                    </h4>
                    <button
                      type="button"
                      onClick={handleCopyRecoveryCodes}
                      className="px-2.5 py-1 bg-amber-500 text-slate-950 font-bold rounded-lg text-[11px] flex items-center gap-1"
                    >
                      <Copy className="w-3 h-3" /> Copiar Códigos
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-mono text-xs pt-1">
                    {generatedRecoveryCodes.map((code, idx) => (
                      <div key={code} className="p-2 theme-app-panel border border-amber-500/30 rounded-lg text-amber-950 dark:text-amber-100 font-bold">
                        {idx + 1}. {code}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 6: Backup */}
          {activeTab === 'backup' && (
            <div className="space-y-6">
              <div className="p-4 theme-app-card border theme-app-border rounded-xl flex items-center justify-between gap-4">
                <div>
                  <h4 className="font-bold theme-app-text flex items-center gap-2">
                    <Download className="w-4 h-4 text-[#107C10] dark:text-[#00D757]" /> Exportar Base de Datos
                  </h4>
                </div>
                <button
                  onClick={handleExportWithEncryption}
                  className="px-4 py-2 bg-[#107C10] text-white text-xs font-bold rounded-xl"
                >
                  Descargar JSON
                </button>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
