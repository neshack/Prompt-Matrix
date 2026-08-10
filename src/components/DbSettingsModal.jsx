import React, { useState, useEffect } from 'react';
import { 
  X, 
  FolderSearch, 
  Download, 
  Upload, 
  Database, 
  Check, 
  RefreshCcw, 
  Code, 
  FileJson, 
  Save, 
  HardDrive
} from 'lucide-react';
import { StorageService } from '../services/storage';

export const DbSettingsModal = ({
  isOpen,
  onClose,
  currentDbPath,
  onSaveDbPath,
  onExportJson,
  onImportJsonString,
  onResetDefault,
  stats,
  showToast
}) => {
  const [customPath, setCustomPath] = useState(currentDbPath);
  const [activeTab, setActiveTab] = useState('path'); // 'path' | 'raw_json' | 'backup'
  const [rawJsonText, setRawJsonText] = useState('');
  const [importJsonInput, setImportJsonInput] = useState('');
  const [importMode, setImportMode] = useState('merge'); // 'merge' | 'overwrite'

  useEffect(() => {
    setCustomPath(currentDbPath);
    if (isOpen) {
      const prompts = StorageService.getPrompts();
      const settings = StorageService.getSettings();
      setRawJsonText(JSON.stringify({ config: settings, prompts }, null, 2));
    }
  }, [currentDbPath, isOpen]);

  if (!isOpen) return null;

  const handleSavePath = (e) => {
    e.preventDefault();
    if (!customPath.trim()) return;
    onSaveDbPath(customPath);
    showToast('Ubicación de base de datos actualizada.', 'success');
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target.result;
      const res = onImportJsonString(content, importMode);
      if (res.success) {
        showToast(`¡Se importaron ${res.count} prompts exitosamente!`, 'success');
        onClose();
      } else {
        showToast(`Error al importar: ${res.error}`, 'error');
      }
    };
    reader.readAsText(file);
  };

  const handleTextImportSubmit = () => {
    if (!importJsonInput.trim()) return;
    const res = onImportJsonString(importJsonInput, importMode);
    if (res.success) {
      showToast(`¡Se importaron ${res.count} prompts exitosamente!`, 'success');
      onClose();
    } else {
      showToast(`Error al importar: ${res.error}`, 'error');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="bg-slate-900 border border-white/10 w-full max-w-3xl max-h-[90vh] rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-slate-950/60">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-amber-600/30 border border-amber-500/50 flex items-center justify-center text-amber-300">
              <Database className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">
                Gestión de Base de Datos y Ubicación de Almacenamiento
              </h2>
              <p className="text-xs text-slate-400">
                Personaliza la ruta del directorio, importa y exporta archivos JSON de configuración
              </p>
            </div>
          </div>

          <button 
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="flex border-b border-white/10 bg-slate-950/40 px-6">
          <button
            onClick={() => setActiveTab('path')}
            className={`px-4 py-3 text-xs font-bold border-b-2 transition-all flex items-center gap-2 ${
              activeTab === 'path'
                ? 'border-amber-500 text-amber-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <FolderSearch className="w-4 h-4" />
            <span>Ubicación de Directorio DB</span>
          </button>
          <button
            onClick={() => setActiveTab('backup')}
            className={`px-4 py-3 text-xs font-bold border-b-2 transition-all flex items-center gap-2 ${
              activeTab === 'backup'
                ? 'border-amber-500 text-amber-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <FileJson className="w-4 h-4" />
            <span>Importar / Exportar JSON</span>
          </button>
          <button
            onClick={() => setActiveTab('raw_json')}
            className={`px-4 py-3 text-xs font-bold border-b-2 transition-all flex items-center gap-2 ${
              activeTab === 'raw_json'
                ? 'border-amber-500 text-amber-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Code className="w-4 h-4" />
            <span>Ver JSON Raw</span>
          </button>
        </div>

        {/* Body Content */}
        <div className="flex-1 overflow-y-auto p-6">
          
          {/* TAB 1: Custom DB Directory Location */}
          {activeTab === 'path' && (
            <div className="space-y-6">
              
              {/* Storage Stats Box */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 bg-slate-950 border border-white/10 rounded-xl space-y-1">
                  <span className="text-[11px] font-semibold text-slate-400">Total Prompts</span>
                  <p className="text-xl font-extrabold text-white">{stats.totalPrompts}</p>
                </div>
                <div className="p-4 bg-slate-950 border border-white/10 rounded-xl space-y-1">
                  <span className="text-[11px] font-semibold text-slate-400">Tamaño en Disco</span>
                  <p className="text-xl font-extrabold text-emerald-400">{stats.sizeInKB}</p>
                </div>
                <div className="p-4 bg-slate-950 border border-white/10 rounded-xl space-y-1">
                  <span className="text-[11px] font-semibold text-slate-400">Última Sincronización</span>
                  <p className="text-xs font-mono text-cyan-300 truncate pt-1">{stats.lastSync}</p>
                </div>
              </div>

              {/* Form to change DB directory */}
              <form onSubmit={handleSavePath} className="space-y-4 bg-slate-950 p-5 border border-white/10 rounded-xl">
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
                  <HardDrive className="w-4 h-4 text-amber-400" /> Ruta del Directorio para la Base de Datos
                </label>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Especifica cualquier carpeta de tu sistema de archivos (local o sincronizada como iCloud/Google Drive) donde deseas ubicar el archivo de persistencia de tu base de datos.
                </p>

                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={customPath}
                    onChange={(e) => setCustomPath(e.target.value)}
                    placeholder="/Users/usuario/MiRutaPrompts"
                    className="flex-1 px-4 py-2.5 bg-slate-900 border border-white/10 rounded-xl text-sm font-mono text-white focus:outline-none focus:border-amber-500"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold rounded-xl transition-all shadow-glow-amber flex items-center gap-1.5"
                  >
                    <Save className="w-4 h-4" />
                    <span>Guardar Ruta</span>
                  </button>
                </div>
              </form>

              {/* Reset Database Button */}
              <div className="pt-4 border-t border-white/10 flex justify-between items-center">
                <div className="text-xs text-slate-400">
                  ¿Quieres restaurar los prompts iniciales de fábrica?
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onResetDefault();
                    showToast('Base de datos restablecida a valores por defecto.', 'info');
                    onClose();
                  }}
                  className="px-3 py-2 bg-rose-950/60 hover:bg-rose-900 text-rose-300 text-xs font-semibold rounded-xl border border-rose-500/30 transition-all flex items-center gap-1.5"
                >
                  <RefreshCcw className="w-3.5 h-3.5" />
                  <span>Restablecer Fábrica</span>
                </button>
              </div>

            </div>
          )}

          {/* TAB 2: Export & Import JSON */}
          {activeTab === 'backup' && (
            <div className="space-y-6">
              
              {/* Export Section */}
              <div className="p-5 bg-slate-950 border border-white/10 rounded-xl space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-white flex items-center gap-2">
                      <Download className="w-4 h-4 text-cyan-400" /> Exportar Base de Datos a JSON
                    </h3>
                    <p className="text-xs text-slate-400">
                      Descarga un archivo `.json` listo con todas tus configuraciones, etiquetas y prompts.
                    </p>
                  </div>
                  <button
                    onClick={onExportJson}
                    className="px-4 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold rounded-xl transition-all shadow-glow-cyan flex items-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    <span>Descargar JSON</span>
                  </button>
                </div>
              </div>

              {/* Import Section */}
              <div className="p-5 bg-slate-950 border border-white/10 rounded-xl space-y-4">
                <div>
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <Upload className="w-4 h-4 text-emerald-400" /> Importar desde Archivo JSON
                  </h3>
                  <p className="text-xs text-slate-400">
                    Carga un archivo de respaldo previo para restaurar o fusionar tus prompts.
                  </p>
                </div>

                {/* Import Mode Selector */}
                <div className="flex items-center gap-4 text-xs">
                  <span className="font-semibold text-slate-300">Modo de Importación:</span>
                  <label className="flex items-center gap-1.5 text-slate-300 cursor-pointer">
                    <input 
                      type="radio" 
                      name="importMode" 
                      value="merge" 
                      checked={importMode === 'merge'} 
                      onChange={() => setImportMode('merge')} 
                    />
                    <span>Fusionar (Conservar existentes)</span>
                  </label>
                  <label className="flex items-center gap-1.5 text-slate-300 cursor-pointer">
                    <input 
                      type="radio" 
                      name="importMode" 
                      value="overwrite" 
                      checked={importMode === 'overwrite'} 
                      onChange={() => setImportMode('overwrite')} 
                    />
                    <span className="text-rose-400 font-semibold">Sobrescribir Completo</span>
                  </label>
                </div>

                {/* File Upload Input */}
                <div className="border-2 border-dashed border-white/10 hover:border-emerald-500/50 rounded-xl p-6 text-center transition-all">
                  <Upload className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
                  <label className="cursor-pointer text-xs font-bold text-emerald-300 hover:underline">
                    Seleccionar Archivo JSON de tu equipo
                    <input 
                      type="file" 
                      accept=".json" 
                      onChange={handleFileUpload} 
                      className="hidden" 
                    />
                  </label>
                  <p className="text-[11px] text-slate-500 mt-1">Soporta formato prompt-matrix-export.json</p>
                </div>

                {/* Paste JSON text option */}
                <div className="space-y-2 pt-2">
                  <span className="text-xs font-semibold text-slate-400">O pega el contenido JSON directamente:</span>
                  <textarea
                    rows={4}
                    value={importJsonInput}
                    onChange={(e) => setImportJsonInput(e.target.value)}
                    placeholder='Pega tu JSON aquí {"prompts": [...]}'
                    className="w-full px-3 py-2 bg-slate-900 border border-white/10 rounded-xl text-xs font-mono text-slate-200 focus:outline-none focus:border-emerald-500"
                  />
                  <button
                    onClick={handleTextImportSubmit}
                    disabled={!importJsonInput.trim()}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-xs font-bold rounded-xl transition-all shadow-glow-emerald"
                  >
                    Procesar e Importar JSON
                  </button>
                </div>

              </div>

            </div>
          )}

          {/* TAB 3: Raw JSON Viewer */}
          {activeTab === 'raw_json' && (
            <div className="space-y-3">
              <span className="text-xs font-semibold text-slate-400">Representación completa en formato JSON:</span>
              <pre className="p-4 bg-slate-950 border border-white/10 rounded-xl text-xs font-mono text-cyan-300 overflow-x-auto max-h-[400px]">
                {rawJsonText}
              </pre>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
