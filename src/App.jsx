import React, { useState, useEffect, useMemo } from 'react';
import { StorageService } from './services/storage';
import { ThemeService } from './services/theme';
import { AuthService } from './services/auth';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { PromptCard } from './components/PromptCard';
import { PromptEditorModal } from './components/PromptEditorModal';
import { VariableFillerModal } from './components/VariableFillerModal';
import { SettingsModal } from './components/SettingsModal';
import { HelpModal } from './components/HelpModal';
import { AboutModal } from './components/AboutModal';
import { LoginModal } from './components/LoginModal';
import { PromptWizardModal } from './components/PromptWizardModal';
import { Footer } from './components/Footer';
import { AnalyticsDashboard } from './components/AnalyticsDashboard';
import { Toast } from './components/Toast';
import { Plus, Inbox, Star, Play, Edit3, Wand2 } from 'lucide-react';

export function App() {
  // Authentication & Session Lock State
  const [isLocked, setIsLocked] = useState(() => AuthService.isLocked());

  // Theme State
  const [themeMode, setThemeModeState] = useState(() => ThemeService.getThemeMode());

  // Prompts & Search State
  const [prompts, setPrompts] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [categoriesList, setCategoriesList] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedTag, setSelectedTag] = useState(null);
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [activeView, setActiveView] = useState('grid'); // 'grid' | 'table' | 'analytics'

  // Modals state
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editingPrompt, setEditingPrompt] = useState(null);
  
  const [isFillerOpen, setIsFillerOpen] = useState(false);
  const [fillingPrompt, setFillingPrompt] = useState(null);

  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);

  // Toast state
  const [toast, setToast] = useState({ message: '', type: 'success' });

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  // Refresh data helper
  const refreshData = () => {
    setPrompts(StorageService.getPrompts());
    setFavorites(StorageService.getFavorites());
    setCategoriesList(['All', ...StorageService.getCategories()]);
    setIsLocked(AuthService.isLocked());
  };

  // Initialize Theme & Data on Mount
  useEffect(() => {
    ThemeService.initTheme();
    refreshData();
  }, []);

  // Theme switcher handler
  const handleThemeChange = (newMode) => {
    setThemeModeState(newMode);
    ThemeService.setThemeMode(newMode);
  };

  const handleLockSession = () => {
    AuthService.lockSession();
    setIsLocked(true);
    showToast('Sesión bloqueada correctamente.', 'info');
  };

  // Compute all unique tags
  const allTags = useMemo(() => {
    const set = new Set();
    prompts.forEach(p => (p.tags || []).forEach(t => set.add(t)));
    return Array.from(set);
  }, [prompts]);

  // Filtered prompts
  const filteredPrompts = useMemo(() => {
    return prompts.filter(p => {
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = (p.title || '').toLowerCase().includes(q);
        const matchesDesc = (p.description || '').toLowerCase().includes(q);
        const matchesUserPrompt = (p.userPrompt || '').toLowerCase().includes(q);
        const matchesSystemPrompt = (p.systemPrompt || '').toLowerCase().includes(q);
        const matchesCategory = (p.category || '').toLowerCase().includes(q);
        const matchesModels = (p.targetModels || []).some(m => m.toLowerCase().includes(q));
        const matchesTags = (p.tags || []).some(t => t.toLowerCase().includes(q));

        if (!matchesTitle && !matchesDesc && !matchesUserPrompt && !matchesSystemPrompt && !matchesCategory && !matchesModels && !matchesTags) {
          return false;
        }
      }

      if (selectedCategory !== 'All' && p.category !== selectedCategory) {
        return false;
      }

      if (statusFilter !== 'all' && p.status !== statusFilter) {
        return false;
      }

      if (selectedTag && !(p.tags || []).includes(selectedTag)) {
        return false;
      }

      if (onlyFavorites && !favorites.includes(p.id)) {
        return false;
      }

      return true;
    });
  }, [prompts, searchQuery, selectedCategory, statusFilter, selectedTag, onlyFavorites, favorites]);

  // Handlers
  const handleSavePrompt = (formData) => {
    if (editingPrompt) {
      StorageService.updatePrompt(editingPrompt.id, formData);
      refreshData();
      showToast('Prompt actualizado correctamente.');
    } else {
      StorageService.addPrompt(formData);
      refreshData();
      showToast('¡Nuevo prompt creado exitosamente!');
    }
    setEditingPrompt(null);
  };

  const handleEditPrompt = (prompt) => {
    setEditingPrompt(prompt);
    setIsEditorOpen(true);
  };

  const handleDuplicatePrompt = (id) => {
    StorageService.duplicatePrompt(id);
    refreshData();
    showToast('Prompt duplicado.');
  };

  const handleDeletePrompt = (id) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este prompt?')) {
      StorageService.deletePrompt(id);
      refreshData();
      showToast('Prompt eliminado.', 'info');
    }
  };

  const handleToggleFavorite = (id) => {
    const updatedFavs = StorageService.toggleFavorite(id);
    setFavorites(updatedFavs);
  };

  const handleUsePrompt = (prompt) => {
    setFillingPrompt(prompt);
    setIsFillerOpen(true);
  };

  const handleExportJson = async (password = null) => {
    await StorageService.exportToJson(password);
    showToast('Base de datos exportada a archivo JSON.', 'success');
  };

  const handleImportJsonString = async (jsonStr, password = null, mode = 'merge') => {
    const result = await StorageService.importFromJsonString(jsonStr, password, mode);
    if (result.success) {
      refreshData();
    }
    return result;
  };

  const handleSaveDbPath = (path) => {
    StorageService.setDbLocation(path);
    refreshData();
  };

  const handleResetDefault = () => {
    StorageService.resetToDefault();
    refreshData();
  };

  const stats = StorageService.getStorageStats();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#090B10] text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200">
      
      {/* Login Lock Screen Gatekeeper */}
      {isLocked && (
        <LoginModal
          isOpen={true}
          onUnlockSuccess={() => setIsLocked(false)}
        />
      )}

      {/* Top Navbar */}
      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        activeView={activeView}
        setActiveView={setActiveView}
        themeMode={themeMode}
        setThemeMode={handleThemeChange}
        onOpenNewModal={() => {
          setEditingPrompt(null);
          setIsEditorOpen(true);
        }}
        onOpenWizard={() => setIsWizardOpen(true)}
        onLockSession={handleLockSession}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onOpenHelp={() => setIsHelpOpen(true)}
        onOpenAbout={() => setIsAboutOpen(true)}
        customDbPath={stats.dbLocation}
      />

      {/* Main Layout Body */}
      <div className="flex-1 max-w-7xl w-full mx-auto flex flex-col lg:flex-row">
        
        {/* Left Sidebar */}
        <Sidebar
          categories={categoriesList}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          selectedTag={selectedTag}
          setSelectedTag={setSelectedTag}
          onlyFavorites={onlyFavorites}
          setOnlyFavorites={setOnlyFavorites}
          allTags={allTags}
          stats={stats}
          onResetDefault={handleResetDefault}
        />

        {/* Content Area */}
        <main className="flex-1 p-6 space-y-6">
          
          {/* Header Banner */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-slate-200 dark:border-slate-800">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                {selectedCategory === 'All' ? 'Todos los Prompts' : `Categoría: ${selectedCategory}`}
                {selectedTag && <span className="text-xs font-normal text-indigo-600 dark:text-indigo-400">(#{selectedTag})</span>}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Mostrando {filteredPrompts.length} de {prompts.length} prompts registrados
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsWizardOpen(true)}
                className="px-3 py-1.5 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800 rounded-xl text-xs font-bold flex items-center gap-1.5 hover:bg-indigo-100 transition-colors"
              >
                <Wand2 className="w-3.5 h-3.5" />
                <span>Asistente Wizard</span>
              </button>
            </div>
          </div>

          {/* VIEW MODE 1: GRID */}
          {activeView === 'grid' && (
            filteredPrompts.length === 0 ? (
              <div className="py-16 text-center border border-dashed border-slate-300 dark:border-slate-800 rounded-xl p-8 bg-white dark:bg-slate-900">
                <Inbox className="w-10 h-10 text-slate-400 mx-auto mb-3" />
                <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300">No se encontraron prompts</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-sm mx-auto">
                  Prueba cambiando los filtros de búsqueda o usa el Asistente Wizard.
                </p>
                <button
                  onClick={() => setIsWizardOpen(true)}
                  className="mt-4 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-xl transition-all inline-flex items-center gap-1.5"
                >
                  <Wand2 className="w-4 h-4" /> Usar Asistente Wizard
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {filteredPrompts.map(prompt => (
                  <PromptCard
                    key={prompt.id}
                    prompt={prompt}
                    onUsePrompt={handleUsePrompt}
                    onEditPrompt={handleEditPrompt}
                    onDuplicatePrompt={handleDuplicatePrompt}
                    onDeletePrompt={handleDeletePrompt}
                    onToggleFavorite={handleToggleFavorite}
                    isFavorite={favorites.includes(prompt.id)}
                  />
                ))}
              </div>
            )
          )}

          {/* VIEW MODE 2: TABLE */}
          {activeView === 'table' && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                    <tr>
                      <th className="p-3 font-bold">Título</th>
                      <th className="p-3 font-bold">Categoría</th>
                      <th className="p-3 font-bold">Estado</th>
                      <th className="p-3 font-bold">Modelos</th>
                      <th className="p-3 font-bold">Uso</th>
                      <th className="p-3 font-bold text-right">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                    {filteredPrompts.map(p => (
                      <tr key={p.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                        <td className="p-3 font-bold text-slate-900 dark:text-white">
                          <div className="flex items-center gap-2">
                            <Star 
                              onClick={() => handleToggleFavorite(p.id)}
                              className={`w-3.5 h-3.5 cursor-pointer ${favorites.includes(p.id) ? 'fill-amber-400 text-amber-500' : 'text-slate-300 dark:text-slate-600'}`} 
                            />
                            <span>{p.title}</span>
                          </div>
                        </td>
                        <td className="p-3 text-slate-600 dark:text-slate-300 font-medium">{p.category}</td>
                        <td className="p-3">
                          <span className="px-2 py-0.5 text-[10px] font-semibold bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md">
                            {p.status}
                          </span>
                        </td>
                        <td className="p-3 text-slate-500 dark:text-slate-400">{ (p.targetModels || []).join(', ') }</td>
                        <td className="p-3 font-mono text-indigo-600 dark:text-indigo-400">{p.usageCount || 0}</td>
                        <td className="p-3 text-right">
                          <div className="flex items-center justify-end gap-1">
                            <button 
                              onClick={() => handleUsePrompt(p)}
                              className="px-2 py-1 bg-slate-900 dark:bg-indigo-600 hover:opacity-90 text-white rounded-lg font-bold text-[11px] flex items-center gap-1"
                            >
                              <Play className="w-3 h-3 fill-current" /> Usar
                            </button>
                            <button 
                              onClick={() => handleEditPrompt(p)}
                              className="p-1 text-slate-400 hover:text-slate-900 dark:hover:text-white rounded"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* VIEW MODE 3: ANALYTICS DASHBOARD */}
          {activeView === 'analytics' && (
            <AnalyticsDashboard prompts={prompts} stats={stats} />
          )}

        </main>

      </div>

      {/* Footer Bar */}
      <Footer
        dbLocation={stats.dbLocation}
        onLockSession={handleLockSession}
        onOpenHelp={() => setIsHelpOpen(true)}
        onOpenAbout={() => setIsAboutOpen(true)}
      />

      {/* Modals */}
      <PromptEditorModal
        isOpen={isEditorOpen}
        onClose={() => setIsEditorOpen(false)}
        onSave={handleSavePrompt}
        editingPrompt={editingPrompt}
      />

      <VariableFillerModal
        isOpen={isFillerOpen}
        onClose={() => setIsFillerOpen(false)}
        prompt={fillingPrompt}
        onCopySuccess={(msg) => showToast(msg, 'success')}
        onIncrementUsage={(id) => {
          StorageService.incrementUsage(id);
          refreshData();
        }}
      />

      <PromptWizardModal
        isOpen={isWizardOpen}
        onClose={() => setIsWizardOpen(false)}
        onSaveSuccess={(newPrompt) => {
          refreshData();
          showToast(`¡Prompt "${newPrompt.title}" importado y convertido exitosamente!`, 'success');
        }}
      />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        themeMode={themeMode}
        onThemeChange={handleThemeChange}
        currentDbPath={stats.dbLocation}
        onSaveDbPath={handleSaveDbPath}
        onExportJson={handleExportJson}
        onImportJsonString={handleImportJsonString}
        onResetDefault={handleResetDefault}
        stats={stats}
        showToast={showToast}
        onDataChanged={refreshData}
      />

      <HelpModal
        isOpen={isHelpOpen}
        onClose={() => setIsHelpOpen(false)}
      />

      <AboutModal
        isOpen={isAboutOpen}
        onClose={() => setIsAboutOpen(false)}
      />

      {/* Toast Notifications */}
      <Toast
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ message: '', type: 'success' })}
      />

    </div>
  );
}

export default App;
