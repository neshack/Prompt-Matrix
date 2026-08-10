import React, { useState } from 'react';
import { Palette, ChevronDown, Check } from 'lucide-react';
import { ThemeService, VSCODE_THEMES } from '../services/theme';

export const ThemeSwitcher = ({ themeMode, setThemeMode }) => {
  const [isOpen, setIsOpen] = useState(false);

  const currentTheme = VSCODE_THEMES[themeMode] || {
    name: themeMode === 'system' ? 'Sistema' : 'Atom One Dark',
    accent: '#107C10'
  };

  const handleSelectTheme = (id) => {
    setThemeMode(id);
    ThemeService.setThemeMode(id);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-[#1e2227] dark:hover:bg-[#353b45] text-slate-700 dark:text-[#abb2bf] text-xs font-semibold rounded-xl border border-slate-200 dark:border-[#353b45] transition-all flex items-center gap-1.5 shadow-sm"
        title="Seleccionar Tema de VS Code / IDE"
      >
        <Palette className="w-3.5 h-3.5 text-[#107C10] dark:text-[#00D757]" />
        <span className="hidden md:inline truncate max-w-[110px]">{currentTheme.name}</span>
        <ChevronDown className="w-3 h-3 text-slate-400" />
      </button>

      {isOpen && (
        <div 
          className="absolute right-0 top-9 z-50 w-64 bg-white dark:bg-[#21252b] border border-slate-200 dark:border-[#353b45] rounded-2xl shadow-2xl p-2 space-y-2 animate-fade-in"
          onMouseLeave={() => setIsOpen(false)}
        >
          <div className="px-2 py-1 flex items-center justify-between border-b border-slate-100 dark:border-[#353b45]">
            <span className="text-[10px] font-bold text-slate-400 dark:text-[#5c6370] uppercase tracking-wider">
              Temas de VS Code IDE
            </span>
          </div>

          <div className="max-h-72 overflow-y-auto space-y-2 pr-1">
            
            {/* 5 Dark Themes */}
            <div className="space-y-1">
              <span className="text-[9px] font-mono font-bold text-slate-400 px-2 uppercase">🌙 5 Temas Oscuros</span>
              {Object.values(VSCODE_THEMES).filter(t => t.type === 'dark').map(t => (
                <button
                  key={t.id}
                  onClick={() => handleSelectTheme(t.id)}
                  className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-xl text-xs transition-all ${
                    themeMode === t.id
                      ? 'bg-[#107C10] text-white font-bold shadow-sm'
                      : 'text-slate-700 dark:text-[#abb2bf] hover:bg-slate-100 dark:hover:bg-[#1e2227]'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full border border-white/20" style={{ backgroundColor: t.accent }}></span>
                    <span className="truncate">{t.name}</span>
                  </div>
                  {themeMode === t.id && <Check className="w-3.5 h-3.5" />}
                </button>
              ))}
            </div>

            {/* 5 Light Themes */}
            <div className="space-y-1 pt-1 border-t border-slate-100 dark:border-[#353b45]">
              <span className="text-[9px] font-mono font-bold text-slate-400 px-2 uppercase">☀️ 5 Temas Luminosos</span>
              {Object.values(VSCODE_THEMES).filter(t => t.type === 'light').map(t => (
                <button
                  key={t.id}
                  onClick={() => handleSelectTheme(t.id)}
                  className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-xl text-xs transition-all ${
                    themeMode === t.id
                      ? 'bg-[#107C10] text-white font-bold shadow-sm'
                      : 'text-slate-700 dark:text-[#abb2bf] hover:bg-slate-100 dark:hover:bg-[#1e2227]'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full border border-black/10" style={{ backgroundColor: t.accent }}></span>
                    <span className="truncate">{t.name}</span>
                  </div>
                  {themeMode === t.id && <Check className="w-3.5 h-3.5" />}
                </button>
              ))}
            </div>

          </div>
        </div>
      )}
    </div>
  );
};
