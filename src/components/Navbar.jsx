import React from 'react';
import { 
  Plus, 
  Search, 
  LayoutGrid, 
  Table as TableIcon, 
  BarChart3,
  Terminal,
  Settings,
  HelpCircle,
  Info,
  Lock,
  Wand2
} from 'lucide-react';
import { ThemeSwitcher } from './ThemeSwitcher';
import { AuthService } from '../services/auth';

export const Navbar = ({
  searchQuery,
  setSearchQuery,
  activeView,
  setActiveView,
  themeMode,
  setThemeMode,
  onOpenNewModal,
  onOpenWizard,
  onLockSession,
  onOpenSettings,
  onOpenHelp,
  onOpenAbout
}) => {
  const hasMasterPassword = AuthService.hasMasterPassword();

  return (
    <header className="sticky top-0 z-30 drag-region theme-app-panel backdrop-blur-md border-b theme-app-border px-6 py-3 transition-colors select-none">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Brand Logo & Clearance for macOS Native Window Traffic Lights */}
        <div className="flex items-center gap-3 pl-20 md:pl-24 transition-all">
          
          {/* Logo icon box ALWAYS keeps iconic Xbox Green background with black details */}
          <div className="w-8 h-8 rounded-lg bg-[#107C10] dark:bg-[#00D757] text-black flex items-center justify-center font-mono font-extrabold text-sm shadow-md flex-shrink-0">
            <Terminal className="w-4 h-4 text-black stroke-[2.8]" />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base font-extrabold tracking-tight theme-app-text">
                Prompt Matrix
              </h1>
              <span className="px-2 py-0.5 text-[10px] font-mono font-bold bg-[#107C10]/15 dark:bg-[#00D757]/20 text-[#107C10] dark:text-[#00D757] border border-[#107C10]/30 dark:border-[#00D757]/40 rounded-md uppercase">
                PRO
              </span>
            </div>
          </div>

        </div>

        {/* Global Search Bar (no-drag-region to allow typing & selecting text) */}
        <div className="relative flex-1 max-w-md w-full no-drag-region">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 opacity-50 theme-app-text" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar por título, modelo o variables..."
            className="w-full pl-9 pr-4 py-1.5 theme-app-card border theme-app-border rounded-xl text-xs theme-app-text placeholder:opacity-50 focus:outline-none focus:border-[#107C10] transition-colors"
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs opacity-60 hover:opacity-100 theme-app-text"
            >
              Limpiar
            </button>
          )}
        </div>

        {/* Control Buttons (no-drag-region so clicks register properly) */}
        <div className="flex items-center gap-2 flex-wrap justify-end no-drag-region">
          
          {/* Theme Switcher Component */}
          <ThemeSwitcher themeMode={themeMode} setThemeMode={setThemeMode} />

          <div className="h-5 w-px theme-app-border mx-0.5 hidden sm:block opacity-40" />

          {/* View Mode Toggle */}
          <div className="flex items-center theme-app-card border theme-app-border rounded-xl p-1">
            <button
              onClick={() => setActiveView('grid')}
              className={`p-1.5 rounded-lg text-xs transition-all ${
                activeView === 'grid' 
                  ? 'bg-[#107C10] text-white font-bold shadow-sm' 
                  : 'opacity-70 hover:opacity-100 theme-app-text'
              }`}
              title="Vista de Tarjetas"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setActiveView('table')}
              className={`p-1.5 rounded-lg text-xs transition-all ${
                activeView === 'table' 
                  ? 'bg-[#107C10] text-white font-bold shadow-sm' 
                  : 'opacity-70 hover:opacity-100 theme-app-text'
              }`}
              title="Vista de Tabla Compacta"
            >
              <TableIcon className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setActiveView('analytics')}
              className={`p-1.5 rounded-lg text-xs transition-all ${
                activeView === 'analytics' 
                  ? 'bg-[#107C10] text-white font-bold shadow-sm' 
                  : 'opacity-70 hover:opacity-100 theme-app-text'
              }`}
              title="Métricas & Dashboard"
            >
              <BarChart3 className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="h-5 w-px theme-app-border mx-0.5 hidden sm:block opacity-40" />

          {/* Lock App Button */}
          {hasMasterPassword && (
            <button
              onClick={onLockSession}
              className="p-2 bg-rose-50 text-rose-600 dark:bg-rose-950/40 dark:text-rose-400 hover:bg-rose-100 border border-rose-200 dark:border-rose-800 text-xs rounded-xl transition-colors flex items-center gap-1 font-bold"
              title="Bloquear Aplicación"
            >
              <Lock className="w-3.5 h-3.5" />
              <span className="hidden xl:inline">Bloquear</span>
            </button>
          )}

          {/* Wizard Conversion Button */}
          <button
            onClick={onOpenWizard}
            className="p-2 bg-[#107C10]/10 text-[#107C10] dark:bg-[#107C10]/20 dark:text-[#00D757] hover:bg-[#107C10]/20 border border-[#107C10]/30 text-xs rounded-xl transition-colors flex items-center gap-1 font-bold"
            title="Asistente Wizard: Importar y Convertir Prompt"
          >
            <Wand2 className="w-3.5 h-3.5" />
            <span className="hidden xl:inline">Wizard</span>
          </button>

          {/* Settings Button */}
          <button
            onClick={onOpenSettings}
            className="p-2 theme-app-card hover:opacity-80 text-xs rounded-xl border theme-app-border transition-colors theme-app-text"
            title="Configuración"
          >
            <Settings className="w-4 h-4" />
          </button>

          {/* Help Button */}
          <button
            onClick={onOpenHelp}
            className="p-2 theme-app-card hover:opacity-80 text-xs rounded-xl border theme-app-border transition-colors theme-app-text"
            title="Centro de Ayuda"
          >
            <HelpCircle className="w-4 h-4" />
          </button>

          {/* About Button */}
          <button
            onClick={onOpenAbout}
            className="p-2 theme-app-card hover:opacity-80 text-xs rounded-xl border theme-app-border transition-colors theme-app-text"
            title="Acerca de"
          >
            <Info className="w-4 h-4" />
          </button>

          {/* New Prompt Action - Xbox Green CTA */}
          <button
            onClick={onOpenNewModal}
            className="flex items-center gap-1.5 px-3.5 py-1.5 bg-[#107C10] hover:bg-[#0E9F6E] text-white text-xs font-bold rounded-xl transition-all shadow-md active:scale-95"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Nuevo Prompt</span>
          </button>

        </div>
      </div>
    </header>
  );
};
